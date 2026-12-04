// The game engine: state, validation, scoring, furnace, chain, badges,
// level/round flow and persistence. No drawing here — render.js draws it.
import {
  BADGES, BLITZ_SECONDS, CHAIN_CAP, CHAIN_STEP, DAILY_GOAL, DAILY_MASTERS, DAILY_SECONDS, ANAGRAM_MULTIPLIER, DOUBLE_MULTIPLIER, ECHO_MULTIPLIER, HEAT_PER_WORD, HINTS_PER_ROUND, LADDER_MULTIPLIER, LENGTH_BONUS_PER_LETTER,
  LEVELS, LINK_MULTIPLIER, LOOP_MULTIPLIER, MASTER_BONUS, MAX_WORD, MIN_WORD, MIRROR_MULTIPLIER, MOLTEN_BONUS_SECONDS, MOLTEN_MAX_SECONDS,
  MOLTEN_MULTIPLIER, MOLTEN_SECONDS, NEST_MULTIPLIER, REDRAW_COST, REDRAW_TILES, HINT_COST, FUSE_MULTIPLIER, STAIR_MULTIPLIER, SLIDE_MULTIPLIER, PEAK_MULTIPLIER, VALLEY_MULTIPLIER, WAVE_MULTIPLIER,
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
    if (!raw) return { best: {}, unlocked: 1, badges: [], blitzBest: 0, zenBest: 0, daily: {} };
    const save = JSON.parse(raw);
    return {
      best: save.best || {},
      unlocked: save.unlocked || 1,
      badges: save.badges || [],
      blitzBest: save.blitzBest || 0,
      zenBest: save.zenBest || 0,
      daily: save.daily || {},
    };
  } catch {
    return { best: {}, unlocked: 1, badges: [], blitzBest: 0, zenBest: 0, daily: {} };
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
    stats: { forged: 0, bestWord: '', bestWordScore: 0, themeWords: 0, links: 0, loops: 0, doubles: 0, mirrors: 0, echoes: 0, anagrams: 0, ladders: 0, nests: 0, fuses: 0, stairs: 0, slides: 0, peaks: 0, valleys: 0, waves: 0, maxChainCombo: 0, moltenCount: 0, misses: 0, consecMisses: 0, moltenWords: 0, startTime: 0, lastForgeAt: 0, forgeTimes: [] },
  };

  for (let i = 0; i < 26; i += 1) {
    engine.embers.push({ x: rng.next() * 1280, y: rng.next() * 800, s: 0.5 + rng.next() * 1.5, r: 1 + rng.next() * 2.5 });
  }
  return engine;
}

/** Daily Forge puzzle for today: the date, a seed from it, and the day's master word. */
export function dailyInfo() {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  const start = new Date(year, 0, 0);
  const doy = Math.floor((now - start) / 86400000);
  return {
    dateStr: `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
    seed: year * 10000 + month * 100 + day,
    master: DAILY_MASTERS[doy % DAILY_MASTERS.length],
  };
}

/** Start a round: campaign level, blitz, zen or daily. */
export function startRound(engine, mode, levelIndex) {
  const rng = engine.rng;
  engine.mode = mode;
  engine.levelIndex = levelIndex;
  engine.score = 0;
  engine.floats = [];
  engine.message = '';
  engine.newBadges = [];
  engine.stats = { forged: 0, bestWord: '', bestWordScore: 0, themeWords: 0, links: 0, loops: 0, doubles: 0, mirrors: 0, echoes: 0, anagrams: 0, ladders: 0, nests: 0, fuses: 0, stairs: 0, slides: 0, peaks: 0, valleys: 0, waves: 0, maxChainCombo: 0, moltenCount: 0, misses: 0, consecMisses: 0, moltenWords: 0, startTime: 0, lastForgeAt: 0, forgeTimes: [] };

  const level = mode === 'campaign' ? LEVELS[levelIndex] : null;
  const daily = mode === 'daily' ? dailyInfo() : null;
  const master = level ? level.master : daily ? daily.master : '';
  const themeKey = level ? level.theme : 'mixed';
  const themeSet = new Set((THEMES[themeKey] || '').split(' ').filter(Boolean).map((w) => w.toUpperCase()));
  const goal = mode === 'campaign' ? level.goal : mode === 'zen' ? ZEN_GOAL : mode === 'daily' ? DAILY_GOAL : Infinity;
  const seconds = mode === 'campaign' ? level.seconds : mode === 'blitz' ? BLITZ_SECONDS : mode === 'daily' ? DAILY_SECONDS : Infinity;

  // Daily rounds are seeded by the date, so every player gets the same
  // puzzle on the same day. The first rack holds the master word's
  // letters in campaign and daily; any rack in blitz/zen.
  const roundRng = daily ? makeRng(daily.seed) : rng;
  const rack = mode === 'campaign' || mode === 'daily' ? dealMasterRack(roundRng, master) : dealRack(roundRng, '');
  // The anchor starts as the master word's first letter in campaign and
  // daily, else random.
  const anchor = mode === 'campaign' || mode === 'daily' ? master[0] : rack[roundRng.int(rack.length)].letter;
  ensureAnchor(rack, anchor, roundRng);
  ensureForgeable(rack, anchor, roundRng);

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
    dateStr: daily ? daily.dateStr : '',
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

  // Score: letter values, length bonus, streak, theme, link, loop, double,
  // mirror, echo, anagram, ladder, nest, fuse, stair, slide, peak, valley, chain, molten.
  // A linked word starts with the anchor — the chain played deliberately.
  // A LOOP word starts AND ends with the anchor: double points, and the
  // anchor stays put for the next word. A DOUBLE word carries a doubled
  // letter (LETTER, COFFEE, APPLE): twin letters pay 25% extra. A MIRROR
  // word reads the same forwards and backwards (LEVEL, NOON, MADAM): a
  // palindrome pays 50% extra, on top of anything else it is — a LOOP that
  // is also a MIRROR is the richest single word in the game. An ECHO word
  // is the reverse of a word already forged this round (LIVE, then EVIL):
  // the mirror's twin, it pays 50% extra too, on top of anything else it
  // is — an ECHO that is also a LINK and a DOUBLE is a rich word, and the
  // reverse is usually a LINK as well, since it starts with the letter the
  // word it echoes ended on. An ANAGRAM word is a rearrangement of a word
  // already forged this round (LISTEN, then SILENT; DUSTY, then STUDY):
  // the same letters in a new order, it pays 50% extra too, on top of
  // anything else it is — an ANAGRAM that is also a LINK is a rich word.
  // A word that is the reverse of a forged word counts as an ECHO, not an
  // ANAGRAM, and a palindrome is never an ANAGRAM of itself. A LADDER word
  // differs from a word already forged this round by exactly one letter
  // (CAT, then COT, then CUT — a word ladder, Lewis Carroll's classic):
  // it pays 50% extra too, on top of anything else it is — a LADDER that
  // is also a LINK is a rich word. A LADDER can never be an ECHO (a reverse
  // differs in an even number of letters) or an ANAGRAM (changing one
  // letter changes the letter set), so the three never collide. A NEST word
  // contains a word already forged this round inside itself (EAT, then
  // BEAT, GREAT or TREAT — a word swallowed whole by a longer word): it
  // pays 50% extra too, on top of anything else it is — a NEST that is
  // also a LINK is a rich word. A NEST is always strictly longer than the
  // word it swallows, so it can never be a LADDER, an ANAGRAM or an ECHO —
  // it stacks with all of them, and with MIRROR too. A FUSE word is exactly
  // two words already forged this round joined together (SUN, then SHINE,
  // then SUNSHINE; HORSE, then SEA, then SEAHORSE — the forge fuses two
  // pieces into one): it pays 50% extra too, on top of anything else it is
  // — a FUSE always also counts as a NEST (it swallows both parts whole),
  // the way a LOOP always counts as a LINK. A FUSE can never be a LADDER,
  // an ANAGRAM or an ECHO (those are same-length relations; a FUSE is
  // strictly longer than each of its parts), so it never collides with
  // those — it stacks with all of them, and with MIRROR too. LINKs in a
  // row build a chain: each one in a row adds 10%, up to +50%; a non-LINK
  // forge breaks it.
  const isTheme = round.themeSet.has(word);
  const isLink = word[0] === round.anchor;
  const isLoop = isLink && word[word.length - 1] === round.anchor;
  const isDouble = /(.)\1/.test(word);
  const isMirror = word === word.split('').reverse().join('');
  const isEcho = !isMirror && round.chain.some((w) => w === word.split('').reverse().join(''));
  const sortedKey = (w) => w.split('').sort().join('');
  const isAnagram = !isMirror && !isEcho && round.chain.some((w) => sortedKey(w) === sortedKey(word));
  const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;
  const isLadder = round.chain.some((w) => differsByOne(w, word));
  const isNest = round.chain.some((w) => word.length > w.length && word.includes(w));
  let isFuse = false;
  for (let i = 0; i < round.chain.length && !isFuse; i += 1) {
    for (let j = 0; j < round.chain.length; j += 1) {
      if (i !== j && round.chain[i] + round.chain[j] === word) { isFuse = true; break; }
    }
  }
  // A STAIR word's letters climb in alphabetical order, each at least as
  // high as the one before it (BELL, BEST, FIRST, GHOST, ALMOST). A STAIR
  // can never be a LOOP or a MIRROR (a climbing word that starts and ends
  // on the same letter can only be one letter repeated), but it stacks
  // with everything else. Intrinsic, like MIRROR and DOUBLE: it needs no
  // earlier word, so it can fire on the very first forge of a round.
  // A SLIDE word's letters fall in alphabetical order, each at most as
  // high as the one before it (WON, POND, ROOF, WOLF). A SLIDE can never
  // be a LOOP or a MIRROR (a falling word that starts and ends on the same
  // letter can only be one letter repeated), and it can never be a STAIR
  // (a word cannot climb and fall at once), but it stacks with everything
  // else. Intrinsic, like MIRROR, DOUBLE and STAIR: it needs no earlier
  // word, so it can fire on the very first forge of a round.
  // A PEAK word's letters rise to a single high point, then fall (BOOK,
  // MOON, APPLE, COOKIE, BLOOM — a word that climbs the alphabet and
  // comes back down): non-decreasing up to the first max letter,
  // non-increasing after, with a strict rise before the peak and a strict
  // fall after it. A PEAK can never be a STAIR (a STAIR never falls) or a
  // SLIDE (a SLIDE never rises), but it stacks with everything else —
  // LINK, LOOP, DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER, NEST and FUSE
  // (DEED is a LOOP, a MIRROR, a DOUBLE and a PEAK at once). Intrinsic,
  // like MIRROR, DOUBLE, STAIR and SLIDE: it needs no earlier word, so it
  // can fire on the very first forge of a round.
  const isStair = word === [...word].sort().join('');
  const isSlide = word === [...word].sort().reverse().join('');
  const isPeak = (() => {
    if (word.length < 3) return false;
    const letters = [...word];
    const max = Math.max(...letters.map((c) => c.charCodeAt(0)));
    const p = letters.findIndex((c) => c.charCodeAt(0) === max);
    if (p === 0 || p === letters.length - 1) return false;
    for (let i = 1; i <= p; i += 1) if (letters[i] < letters[i - 1]) return false;
    for (let i = p + 1; i < letters.length; i += 1) if (letters[i] > letters[i - 1]) return false;
    const rose = letters.slice(1, p + 1).some((c, i) => c > letters[i]);
    const fell = letters.slice(p + 1).some((c, i) => c < letters[p + i]);
    return rose && fell;
  })();
  // A VALLEY word's letters fall to a single low point, then rise (CAT,
  // BAG, WET, SAW — a word that dips down the alphabet and comes back
  // up): non-increasing up to the first min letter, non-decreasing
  // after, with a strict fall before the valley and a strict rise after
  // it. A VALLEY can never be a STAIR (a STAIR never falls) or a SLIDE
  // (a SLIDE never rises), and it can never be a PEAK (a PEAK rises then
  // falls; a VALLEY falls then rises — the two can never meet in one
  // word), but it stacks with everything else — LINK, LOOP, DOUBLE,
  // MIRROR, ECHO, ANAGRAM, LADDER, NEST and FUSE (DAD is a LOOP, a
  // MIRROR and a VALLEY at once). Intrinsic, like MIRROR, DOUBLE, STAIR,
  // SLIDE and PEAK: it needs no earlier word, so it can fire on the very
  // first forge of a round.
  const isValley = (() => {
    if (word.length < 3) return false;
    const letters = [...word];
    const min = Math.min(...letters.map((c) => c.charCodeAt(0)));
    const p = letters.findIndex((c) => c.charCodeAt(0) === min);
    if (p === 0 || p === letters.length - 1) return false;
    for (let i = 1; i <= p; i += 1) if (letters[i] > letters[i - 1]) return false;
    for (let i = p + 1; i < letters.length; i += 1) if (letters[i] < letters[i - 1]) return false;
    const fell = letters.slice(1, p + 1).some((c, i) => c < letters[i]);
    const rose = letters.slice(p + 1).some((c, i) => c > letters[p + i]);
    return fell && rose;
  })();
  // A WAVE word's letters zigzag up and down the alphabet at every step
  // (WAVE, WIND, JUMP, SAND — a word that never takes two steps in the
  // same direction): strictly alternating up/down, so a flat step breaks
  // it and a WAVE is never a DOUBLE. For 3 letters a WAVE is a PEAK or a
  // VALLEY; for 4+ letters it is new territory — 2+ turns, so it can
  // never be a STAIR, a SLIDE, a PEAK or a VALLEY — but it stacks with
  // everything else — LINK, LOOP, MIRROR, ECHO, ANAGRAM, LADDER, NEST
  // and FUSE (MADAM is a LOOP, a MIRROR and a WAVE at once; LEVEL is a
  // LOOP, a MIRROR and a WAVE at once). Intrinsic, like MIRROR, DOUBLE,
  // STAIR, SLIDE, PEAK and VALLEY: it needs no earlier word, so it can
  // fire on the very first forge of a round.
  const isWave = (() => {
    if (word.length < 3) return false;
    const letters = [...word];
    let prevDir = 0;
    for (let i = 1; i < letters.length; i += 1) {
      const d = Math.sign(letters[i].charCodeAt(0) - letters[i - 1].charCodeAt(0));
      if (d === 0) return false;
      if (prevDir !== 0 && d === prevDir) return false;
      prevDir = d;
    }
    return true;
  })();
  const newCombo = isLink ? (round.chainCombo || 0) + 1 : 0;
  const comboMult = isLink ? Math.min(1 + CHAIN_STEP * (newCombo - 1), CHAIN_CAP) : 1;
  let points = baseScore(word);
  points *= 1 + LENGTH_BONUS_PER_LETTER * (word.length - MIN_WORD);
  const streakMult = 1 + Math.min(round.streak, 10) * STREAK_STEP;
  points *= Math.min(streakMult, STREAK_CAP);
  if (isTheme) points *= THEME_MULTIPLIER;
  if (isLink) points *= LINK_MULTIPLIER;
  if (isLoop) points *= LOOP_MULTIPLIER;
  if (isDouble) points *= DOUBLE_MULTIPLIER;
  if (isMirror) points *= MIRROR_MULTIPLIER;
  if (isEcho) points *= ECHO_MULTIPLIER;
  if (isAnagram) points *= ANAGRAM_MULTIPLIER;
  if (isLadder) points *= LADDER_MULTIPLIER;
  if (isNest) points *= NEST_MULTIPLIER;
  if (isFuse) points *= FUSE_MULTIPLIER;
  if (isStair) points *= STAIR_MULTIPLIER;
  if (isSlide) points *= SLIDE_MULTIPLIER;
  if (isPeak) points *= PEAK_MULTIPLIER;
  if (isValley) points *= VALLEY_MULTIPLIER;
  if (isWave) points *= WAVE_MULTIPLIER;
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
  if (isDouble) {
    stats.doubles += 1;
    if (stats.doubles === 1) grantBadge(engine, 'twin-smith');
    if (stats.doubles === 3) grantBadge(engine, 'double-trouble');
  }
  if (isMirror) {
    stats.mirrors += 1;
    if (stats.mirrors === 1) grantBadge(engine, 'mirror-smith');
    if (stats.mirrors === 3) grantBadge(engine, 'hall-of-mirrors');
  }
  if (isEcho) {
    stats.echoes += 1;
    if (stats.echoes === 1) grantBadge(engine, 'echo-smith');
    if (stats.echoes === 3) grantBadge(engine, 'echo-chamber');
  }
  if (isAnagram) {
    stats.anagrams += 1;
    if (stats.anagrams === 1) grantBadge(engine, 'anagram-smith');
    if (stats.anagrams === 3) grantBadge(engine, 'anagram-alley');
  }
  if (isLadder) {
    stats.ladders += 1;
    if (stats.ladders === 1) grantBadge(engine, 'ladder-smith');
    if (stats.ladders === 3) grantBadge(engine, 'ladder-alley');
  }
  if (isNest) {
    stats.nests += 1;
    if (stats.nests === 1) grantBadge(engine, 'nest-smith');
    if (stats.nests === 3) grantBadge(engine, 'nest-alley');
  }
  if (isFuse) {
    stats.fuses += 1;
    if (stats.fuses === 1) grantBadge(engine, 'fuse-smith');
    if (stats.fuses === 3) grantBadge(engine, 'fuse-alley');
  }
  if (isStair) {
    stats.stairs += 1;
    if (stats.stairs === 1) grantBadge(engine, 'stair-smith');
    if (stats.stairs === 3) grantBadge(engine, 'stair-alley');
  }
  if (isSlide) {
    stats.slides += 1;
    if (stats.slides === 1) grantBadge(engine, 'slide-smith');
    if (stats.slides === 3) grantBadge(engine, 'slide-alley');
  }
  if (isPeak) {
    stats.peaks += 1;
    if (stats.peaks === 1) grantBadge(engine, 'peak-smith');
    if (stats.peaks === 3) grantBadge(engine, 'peak-alley');
  }
  if (isValley) {
    stats.valleys += 1;
    if (stats.valleys === 1) grantBadge(engine, 'valley-smith');
    if (stats.valleys === 3) grantBadge(engine, 'valley-alley');
  }
  if (isWave) {
    stats.waves += 1;
    if (stats.waves === 1) grantBadge(engine, 'wave-smith');
    if (stats.waves === 3) grantBadge(engine, 'wave-alley');
  }
  round.chainCombo = newCombo;
  if (newCombo > stats.maxChainCombo) stats.maxChainCombo = newCombo;
  if (newCombo === 5) grantBadge(engine, 'chain-reaction');
  if (newCombo === 8) grantBadge(engine, 'chain-master');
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
  if (stats.themeWords === 5) grantBadge(engine, 'collector');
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
  if (isMirror) tags.push('MIRROR!');
  if (isDouble) tags.push('DOUBLE!');
  if (isEcho) tags.push('ECHO!');
  if (isAnagram) tags.push('ANAGRAM!');
  if (isLadder) tags.push('LADDER!');
  if (isNest) tags.push('NEST!');
  if (isFuse) tags.push('FUSE!');
  if (isStair) tags.push('STAIR!');
  if (isSlide) tags.push('SLIDE!');
  if (isPeak) tags.push('PEAK!');
  if (isValley) tags.push('VALLEY!');
  if (isWave) tags.push('WAVE!');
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
  } else if (engine.mode === 'daily') {
    const d = round.dateStr;
    if (d && engine.score > (engine.save.daily[d] || 0)) engine.save.daily[d] = engine.score;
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
