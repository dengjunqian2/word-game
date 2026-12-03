// The game engine: state, validation, scoring, furnace, chain, badges,
// level/round flow and persistence. No drawing here — render.js draws it.
import {
  BADGES, BLITZ_SECONDS, CHAIN_CAP, CHAIN_STEP, HEAT_PER_WORD, HINTS_PER_ROUND, LENGTH_BONUS_PER_LETTER,
  LEVELS, LINK_MULTIPLIER, LOOP_MULTIPLIER, MASTER_BONUS, MAX_WORD, MIN_WORD, MOLTEN_BONUS_SECONDS, MOLTEN_MAX_SECONDS,
  MOLTEN_MULTIPLIER, MOLTEN_SECONDS, REDRAW_COST, REDRAW_TILES, HINT_COST,
  STREAK_CAP, STREAK_STEP, THEME_MULTIPLIER, ZEN_GOAL,
} from './config.js';
import { makeRng } from './random.js';
import { DICTIONARY, baseScore, canSpell, dealMasterRack, dealRack, ensureAnchor, ensureForgeable, findHint, refillRack } from './letters.js';
import { MASTER_WORDS, THEMES } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_HOWTO = 'howto';
export const SCREEN_LEVELS = 'levels';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSE = 'pause';
export const SCREEN_LEVEL_DONE = 'level-done';
export const SCREEN_ROUND_OVER = 'round-over';
export const SCREEN_CAMPAIGN_DONE = 'campaign-done';

const STORE_KEY = 'lexiforge-save-v1';

export function loadSave() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return { best: {}, unlocked: 1, badges: [], blitzBest: 0, zenBest: 0 };
    const save = JSON.parse(raw);
    return {
      best: save.best || {},
      unlocked: save.unlocked || 1,
      badges: save.badges || [],
      blitzBest: save.blitzBest || 0,
      zenBest: save.zenBest || 0,
    };
  } catch {
    return { best: {}, unlocked: 1, badges: [], blitzBest: 0, zenBest: 0 };
  }
}

export function saveSave(save) {
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(save));
  } catch {
    // Private mode or no storage: the game still plays, nothing persists.
  }
}

export function makeEngine(seed) {
  const rng = makeRng(seed);
  const save = loadSave();
  const engine = {
    rng,
    save,
    screen: SCREEN_TITLE,
    mode: 'campaign',
    levelIndex: 0,
    score: 0,
    // A round in progress.
    round: null,
    // Floating "+120" feedback entries, drawn by render.js.
    floats: [],
    // Rising ember particles, drawn by render.js.
    embers: [],
    // The last message shown to the player ("Not a word", ...).
    message: '',
    messageKind: '',
    // Badges earned this round, for the end screen.
    newBadges: [],
    muted: false,
    // Title screen menu selection (0 Campaign, 1 Blitz, 2 Zen, 3 How to Play).
    titleChoice: 0,
    // Level select selection.
    levelChoice: 0,
    // How-to page scroll is fixed; nothing to track.
    stats: { forged: 0, bestWord: '', bestWordScore: 0, themeWords: 0, links: 0, loops: 0, maxChainCombo: 0, moltenCount: 0, misses: 0, consecMisses: 0, moltenWords: 0, startTime: 0, lastForgeAt: 0, forgeTimes: [] },
  };

  for (let i = 0; i < 26; i += 1) {
    engine.embers.push({ x: rng.next() * 1280, y: rng.next() * 800, s: 0.5 + rng.next() * 1.5, r: 1 + rng.next() * 2.5 });
  }
  return engine;
}

/** Start a round: campaign level, blitz or zen. */
export function startRound(engine, mode, levelIndex) {
  const rng = engine.rng;
  engine.mode = mode;
  engine.levelIndex = levelIndex;
  engine.score = 0;
  engine.floats = [];
  engine.message = '';
  engine.newBadges = [];
  engine.stats = { forged: 0, bestWord: '', bestWordScore: 0, themeWords: 0, links: 0, loops: 0, maxChainCombo: 0, moltenCount: 0, misses: 0, consecMisses: 0, moltenWords: 0, startTime: 0, lastForgeAt: 0, forgeTimes: [] };

  const level = mode === 'campaign' ? LEVELS[levelIndex] : null;
  const master = level ? level.master : '';
  const themeKey = level ? level.theme : 'mixed';
  const themeSet = new Set((THEMES[themeKey] || '').split(' ').filter(Boolean).map((w) => w.toUpperCase()));
  const goal = mode === 'campaign' ? level.goal : mode === 'zen' ? ZEN_GOAL : Infinity;
  const seconds = mode === 'campaign' ? level.seconds : mode === 'blitz' ? BLITZ_SECONDS : Infinity;

  // The first rack holds the master word's letters in campaign; any rack in blitz/zen.
  const rack = mode === 'campaign' ? dealMasterRack(rng, master) : dealRack(rng, '');
  // The anchor starts as the master word's first letter in campaign, else random.
  const anchor = mode === 'campaign' ? master[0] : rack[rng.int(rack.length)].letter;
  ensureAnchor(rack, anchor, rng);
  ensureForgeable(rack, anchor, rng);

  engine.round = {
    mode,
    levelIndex,
    level,
    master,
    themeKey,
    themeSet,
    goal,
    secondsLeft: seconds,
    totalSeconds: seconds,
    rack,
    anchor,
    word: [], // rack indices of the current word, in order
    chain: [], // forged words this round
    heat: 0,
    moltenLeft: 0,
    streak: 0,
    chainCombo: 0,
    hintsLeft: HINTS_PER_ROUND,
    hintWord: '',
    hintAt: 0,
    timeLeft: seconds,
    over: false,
    won: false,
    startedAt: Date.now(),
    lastTickSecond: -1,
    moltenActive: false,
    forgedAt: [],
  };
  engine.screen = SCREEN_PLAY;
  return engine.round;
}

export function currentWord(engine) {
  const round = engine.round;
  if (!round) return '';
  return round.word.map((i) => round.rack[i].letter).join('');
}

/** Add a rack tile to the current word. */
export function pickTile(engine, index) {
  const round = engine.round;
  if (!round || round.over || engine.screen !== SCREEN_PLAY) return false;
  const tile = round.rack[index];
  if (!tile || tile.used) return false;
  if (round.word.length >= MAX_WORD) return false;
  tile.used = true;
  round.word.push(index);
  return true;
}

/** Take the last letter of the current word back to the rack. */
export function unpickLast(engine) {
  const round = engine.round;
  if (!round || round.word.length === 0) return false;
  const index = round.word.pop();
  round.rack[index].used = false;
  return true;
}

/** Clear the whole current word back to the rack. */
export function clearWord(engine) {
  const round = engine.round;
  if (!round) return;
  while (round.word.length > 0) unpickLast(engine);
}

/** Shuffle the rack tiles (free). Unused tiles only; the word stays put. */
export function shuffleRack(engine) {
  const round = engine.round;
  if (!round || round.over) return;
  const free = round.rack.map((t, i) => i).filter((i) => !round.rack[i].used);
  const letters = engine.rng.shuffle(free.map((i) => round.rack[i].letter));
  free.forEach((idx, k) => { round.rack[idx].letter = letters[k]; });
}

/** Redraw up to 3 unused tiles: costs points, breaks the streak. */
export function redrawTiles(engine) {
  const round = engine.round;
  if (!round || round.over) return { ok: false };
  const free = round.rack.map((t, i) => i).filter((i) => !round.rack[i].used);
  if (free.length === 0) return { ok: false, reason: 'No free tiles to redraw' };
  const n = Math.min(REDRAW_TILES, free.length);
  const picked = engine.rng.shuffle(free).slice(0, n);
  for (const i of picked) round.rack[i].letter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[engine.rng.int(26)];
  ensureAnchor(round.rack, round.anchor, engine.rng);
  ensureForgeable(round.rack, round.anchor, engine.rng);
  engine.score = Math.max(0, engine.score - REDRAW_COST);
  round.streak = 0;
  return { ok: true, n };
}

/** Show a hint word the rack can forge (contains the anchor). */
export function useHint(engine) {
  const round = engine.round;
  if (!round || round.over) return { ok: false };
  if (round.hintsLeft <= 0) return { ok: false, reason: 'No hints left this round' };
  const hint = findHint(round.rack, round.anchor, engine.rng);
  if (!hint) return { ok: false, reason: 'No word to hint at' };
  round.hintsLeft -= 1;
  engine.score = Math.max(0, engine.score - HINT_COST);
  round.hintWord = hint;
  round.hintAt = Date.now();
  return { ok: true, hint };
}

/**
 * Forge the current word. Returns { ok, reason } — and on success the
 * points, tags and whether the round ended. The anchor becomes the last
 * letter of the forged word, chaining the next word to this one.
 */
export function forgeWord(engine) {
  const round = engine.round;
  if (!round || round.over || engine.screen !== SCREEN_PLAY) return { ok: false };
  const word = currentWord(engine);
  const stats = engine.stats;

  const fail = (reason) => {
    stats.misses += 1;
    stats.consecMisses += 1;
    round.streak = 0;
    round.chainCombo = 0;
    engine.message = reason;
    engine.messageKind = 'bad';
    return { ok: false, reason };
  };

  if (word.length < MIN_WORD) return fail(`Too short — ${MIN_WORD} letters min`);
  if (!round.anchor || !word.includes(round.anchor)) return fail(`Needs the anchor ${round.anchor}`);
  const isMaster = round.master && word === round.master;
  if (!isMaster && !DICTIONARY.has(word.toLowerCase())) return fail('Not a word');
  if (round.chain.includes(word)) return fail('Already forged this round');

  // Score: letter values, length bonus, streak, theme, link, loop, chain, molten.
  // A linked word starts with the anchor — the chain played deliberately.
  // A LOOP word starts AND ends with the anchor: double points, and the
  // anchor stays put for the next word. LINKs in a row build a chain:
  // each one in a row adds 10%, up to +50%; a non-LINK forge breaks it.
  const isTheme = round.themeSet.has(word);
  const isLink = word[0] === round.anchor;
  const isLoop = isLink && word[word.length - 1] === round.anchor;
  const newCombo = isLink ? (round.chainCombo || 0) + 1 : 0;
  const comboMult = isLink ? Math.min(1 + CHAIN_STEP * (newCombo - 1), CHAIN_CAP) : 1;
  let points = baseScore(word);
  points *= 1 + LENGTH_BONUS_PER_LETTER * (word.length - MIN_WORD);
  const streakMult = 1 + Math.min(round.streak, 10) * STREAK_STEP;
  points *= Math.min(streakMult, STREAK_CAP);
  if (isTheme) points *= THEME_MULTIPLIER;
  if (isLink) points *= LINK_MULTIPLIER;
  if (isLoop) points *= LOOP_MULTIPLIER;
  points *= comboMult;
  if (round.moltenLeft > 0) points *= MOLTEN_MULTIPLIER;
  points = Math.round(points);
  if (isMaster) points += MASTER_BONUS;

  engine.score += points;
  stats.forged += 1;
  if (isTheme) stats.themeWords += 1;
  if (isLink) {
    stats.links += 1;
    if (stats.links === 3) grantBadge(engine, 'link-smith');
  }
  if (isLoop) {
    stats.loops += 1;
    grantBadge(engine, 'loop-smith');
    if (round.moltenLeft > 0) grantBadge(engine, 'molten-loop');
  }
  round.chainCombo = newCombo;
  if (newCombo > stats.maxChainCombo) stats.maxChainCombo = newCombo;
  if (newCombo === 5) grantBadge(engine, 'chain-reaction');
  if (stats.forged === 15) grantBadge(engine, 'marathon');
  if (points > stats.bestWordScore) { stats.bestWordScore = points; stats.bestWord = word; }
  if (word.length >= MAX_WORD) grantBadge(engine, 'big-word');
  if (points >= 120) grantBadge(engine, 'high-roller');
  if (isMaster) grantBadge(engine, 'master-smith');
  if (isMaster && engine.levelIndex === LEVELS.length - 1) grantBadge(engine, 'grand-smith');
  if (stats.forged === 1) grantBadge(engine, 'first-forge');
  if (stats.forged === 5) grantBadge(engine, 'chain-5');
  if (stats.forged === 10) grantBadge(engine, 'chain-10');
  if (stats.forged === 12) grantBadge(engine, 'hoarder');
  if (stats.themeWords === 3) grantBadge(engine, 'theme-hunter');
  if (stats.consecMisses >= 2) grantBadge(engine, 'comeback');
  stats.consecMisses = 0;
  // Speedy: 3 words within the first 20 seconds of the round.
  stats.forgeTimes.push((Date.now() - round.startedAt) / 1000);
  if (stats.forgeTimes.length >= 3 && stats.forgeTimes[2] <= 20) grantBadge(engine, 'speedy');

  const tags = [];
  if (isMaster) tags.push('MASTER!');
  if (isTheme) tags.push('THEME!');
  if (isLoop) tags.push('LOOP!');
  else if (isLink) tags.push('LINK!');
  if (newCombo >= 2) tags.push(`CHAIN x${newCombo}`);
  if (round.moltenLeft > 0) tags.push('MOLTEN x2');
  if (streakMult > 1.01) tags.push(`STREAK x${Math.min(streakMult, STREAK_CAP).toFixed(1)}`);
  engine.floats.push({ text: `+${points}`, tags, at: Date.now(), y: 0 });
  engine.message = isMaster ? `${word} — the Master Word! +${MASTER_BONUS}` : `${word} forged!`;
  engine.messageKind = 'good';

  // The chain grows; the anchor becomes this word's last letter.
  round.chain.push(word);
  round.anchor = word[word.length - 1];

  // Furnace: heat up, molten when full; forging in molten extends it.
  if (round.moltenLeft > 0) {
    round.moltenLeft = Math.min(MOLTEN_MAX_SECONDS, round.moltenLeft + MOLTEN_BONUS_SECONDS);
    stats.moltenWords += 1;
    if (stats.moltenWords === 5) grantBadge(engine, 'molten-master');
  } else {
    round.heat += HEAT_PER_WORD;
    if (round.heat >= 100) {
      round.heat = 0;
      round.moltenLeft = MOLTEN_SECONDS;
      round.moltenActive = true;
      stats.moltenCount += 1;
      if (stats.moltenCount === 2) grantBadge(engine, 'molten-keeper');
      engine.message = 'MOLTEN! Double points for 20 seconds!';
    }
  }

  round.streak += 1;
  round.hintWord = '';
  refillRack(round.rack, engine.rng, round.anchor);
  round.word = [];

  // Did the round end? Master word or goal reached wins; blitz/zen run on.
  if (isMaster || stats.forged >= round.goal) {
    endRound(engine, true);
    return { ok: true, points, tags, won: true, master: isMaster };
  }
  return { ok: true, points, tags, won: false };
}

/** Grant a badge once, recording it for the end screen and the save. */
export function grantBadge(engine, id) {
  if (!BADGES.some((b) => b.id === id)) return;
  if (engine.save.badges.includes(id)) return;
  engine.save.badges.push(id);
  engine.newBadges.push(id);
  saveSave(engine.save);
}

/** Finish a round: record bests, unlock the next level, set the screen. */
export function endRound(engine, won) {
  const round = engine.round;
  if (!round || round.over) return;
  round.over = true;
  round.won = won;
  const stats = engine.stats;

  if (engine.mode === 'campaign') {
    const prev = engine.save.best[engine.levelIndex] || 0;
    if (engine.score > prev) engine.save.best[engine.levelIndex] = engine.score;
    if (won) {
      if (stats.misses === 0) grantBadge(engine, 'perfect');
      if (engine.levelIndex === LEVELS.length - 1) grantBadge(engine, 'legend');
      engine.save.unlocked = Math.max(engine.save.unlocked, Math.min(LEVELS.length, engine.levelIndex + 2));
    }
  } else if (engine.mode === 'blitz') {
    if (engine.score > engine.save.blitzBest) engine.save.blitzBest = engine.score;
  } else if (engine.mode === 'zen') {
    if (engine.score > engine.save.zenBest) engine.save.zenBest = engine.score;
  }
  saveSave(engine.save);

  if (engine.mode === 'campaign' && won && engine.levelIndex === LEVELS.length - 1) {
    engine.screen = SCREEN_CAMPAIGN_DONE;
  } else if (won) {
    engine.screen = SCREEN_LEVEL_DONE;
  } else {
    engine.screen = SCREEN_ROUND_OVER;
  }
}

/** Advance timers by dt seconds; called every frame while playing. */
export function tick(engine, dt) {
  const round = engine.round;
  if (!round || round.over || engine.screen !== SCREEN_PLAY) return { tickSecond: false };
  let tickSecond = false;
  if (Number.isFinite(round.timeLeft)) {
    const before = Math.ceil(round.timeLeft);
    round.timeLeft = Math.max(0, round.timeLeft - dt);
    const after = Math.ceil(round.timeLeft);
    if (after !== before && after <= 10 && after > 0) tickSecond = true;
    if (round.timeLeft <= 0) {
      endRound(engine, false);
      return { tickSecond, ended: true };
    }
  }
  if (round.moltenLeft > 0) {
    round.moltenLeft = Math.max(0, round.moltenLeft - dt);
    if (round.moltenLeft === 0) round.moltenActive = false;
  }
  // Embers drift upward, faster in molten mode.
  const speed = round.moltenLeft > 0 ? 2.2 : 1;
  for (const e of engine.embers) {
    e.y -= e.s * 22 * speed * dt;
    e.x += Math.sin((e.y + e.s * 90) / 40) * 8 * dt;
    if (e.y < -4) { e.y = 804; e.x = engine.rng.next() * 1280; }
  }
  // Fade old floating scores.
  engine.floats = engine.floats.filter((f) => Date.now() - f.at < 1800);
  return { tickSecond };
}

/** Back to the title screen. */
export function toTitle(engine) {
  engine.screen = SCREEN_TITLE;
  engine.round = null;
}

/** Open the level select screen. */
export function toLevels(engine) {
  engine.screen = SCREEN_LEVELS;
  engine.levelChoice = Math.min(engine.save.unlocked - 1, LEVELS.length - 1);
}
