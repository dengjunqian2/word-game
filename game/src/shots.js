// The screenshot scenes behind ?shot=play|howto|molten|end. Each one builds
// a real game state through the engine (a real round, real rules), then
// freezes it: render only, no simulation. The same seed always gives the
// same frame.
import { SCREEN_HOWTO, SCREEN_LEVEL_DONE, SCREEN_PLAY, startRound } from './engine.js';

function setRack(round, letters) {
  round.rack = letters.split('').map((letter) => ({ letter, used: false }));
}

function buildWord(round, word) {
  round.word = [];
  for (const ch of word) {
    const idx = round.rack.findIndex((t, i) => !t.used && t.letter === ch && !round.word.includes(i));
    if (idx < 0) return false;
    round.rack[idx].used = true;
    round.word.push(idx);
  }
  return true;
}

/**
 * Set `engine` to the named scene and return the screen to draw.
 * play: mid-round, level 25 Bakery, chain of 5 with 4 LINKs and 1 MIRROR
 *   (TENET, a LOOP MIRROR — starts and ends with the anchor T), LINK CHAIN
 *   x4, furnace 80%, MADAM being built — a LOOP + MIRROR in progress
 *   (starts and ends with the anchor M, reads the same both ways).
 * howto: the how-to-play screen (now documents LINK, LOOP, LINK CHAIN,
 *   DOUBLE, MIRROR and Daily Forge).
 * molten: molten mode, golden tiles, chain of 10 — 7 LINKs, 1 LOOP (TENT),
 *   1 DOUBLE (BUTTER, TT in gold) and 1 MIRROR (NOON), LINK CHAIN x7,
 *   CIVIC being built (a MIRROR in progress).
 * end: level 28 Grand Forge complete, WORDSMITH forged as the Master Word,
 *   9 LINKs, 1 LOOP (NEON), 1 DOUBLE (LETTER), 1 MIRROR (MADAM), longest
 *   link chain x5.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 27);
    const round = engine.round;
    round.chain = ['WORD', 'DRAGON', 'NIGHT', 'TIGER', 'RAIN', 'NEON', 'LETTER', 'EMBER', 'MADAM', 'REDWOOD', 'DAWN', 'RAINBOW', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1240;
    engine.stats.forged = 13;
    engine.stats.links = 9;
    engine.stats.loops = 1;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 1;
    engine.stats.maxChainCombo = 5;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 603;
    engine.stats.themeWords = 1;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'twin-smith', 'mirror-smith'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TIDE', 'EARTH', 'HEAT', 'TENT', 'BUTTER', 'NOON'];
    round.anchor = 'R';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 8;
    round.chainCombo = 0;
    round.timeLeft = 72;
    engine.score = 212;
    engine.stats.forged = 10;
    engine.stats.links = 7;
    engine.stats.loops = 1;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 1;
    engine.stats.maxChainCombo = 7;
    engine.stats.themeWords = 1;
    setRack(round, 'CIVICXQZJ');
    buildWord(round, 'CIVIC');
    engine.message = 'NOON forged! — MIRROR ×1.5';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 24);
  const round = engine.round;
  round.chain = ['BREAD', 'DOUGH', 'HONEY', 'YEAST', 'TENET'];
  round.anchor = 'M';
  round.heat = 80;
  round.streak = 5;
  round.chainCombo = 4;
  round.timeLeft = 84;
  engine.score = 96;
  engine.stats.forged = 5;
  engine.stats.links = 4;
  engine.stats.loops = 1;
  engine.stats.doubles = 0;
  engine.stats.mirrors = 1;
  engine.stats.maxChainCombo = 4;
  engine.stats.themeWords = 4;
  setRack(round, 'MADAMXQZJ');
  buildWord(round, 'MADAM');
  engine.message = 'TENET forged! LOOP + MIRROR';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
