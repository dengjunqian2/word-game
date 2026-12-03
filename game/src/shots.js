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
 * play: mid-round, level 16 Desert, chain of 5 with 4 LINKs and 1 LOOP
 *   (ELSE starts and ends with the anchor E), LINK CHAIN x4, furnace 80%,
 *   EYE being built — a LOOP in progress (starts and ends with E).
 * howto: the how-to-play screen (now documents LINK, LOOP and LINK CHAIN).
 * molten: molten mode, golden tiles, chain of 8 — 7 LINKs and 1 LOOP (TENT),
 *   LINK CHAIN x7, TEST being built (LINK + LOOP).
 * end: level 20 Grand Forge complete, WORDSMITH forged as the Master Word,
 *   9 LINKs, 1 LOOP (NEON), longest link chain x5.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 19);
    const round = engine.round;
    round.chain = ['WORD', 'DRAGON', 'NIGHT', 'TIGER', 'RAIN', 'NEON', 'TREE', 'EMBER', 'REDWOOD', 'DAWN', 'RAINBOW', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1240;
    engine.stats.forged = 12;
    engine.stats.links = 9;
    engine.stats.loops = 1;
    engine.stats.maxChainCombo = 5;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 603;
    engine.stats.themeWords = 1;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TIDE', 'EARTH', 'HEAT', 'TENT'];
    round.anchor = 'T';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 8;
    round.chainCombo = 7;
    round.timeLeft = 72;
    engine.score = 212;
    engine.stats.forged = 8;
    engine.stats.links = 7;
    engine.stats.loops = 1;
    engine.stats.maxChainCombo = 7;
    engine.stats.themeWords = 1;
    setRack(round, 'TESTABCDX');
    buildWord(round, 'TEST');
    engine.message = 'TENT forged! +10';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 15);
  const round = engine.round;
  round.chain = ['SAND', 'DUNE', 'ELM', 'MAPLE', 'ELSE'];
  round.anchor = 'E';
  round.heat = 80;
  round.streak = 5;
  round.chainCombo = 4;
  round.timeLeft = 84;
  engine.score = 96;
  engine.stats.forged = 5;
  engine.stats.links = 4;
  engine.stats.loops = 1;
  engine.stats.maxChainCombo = 4;
  engine.stats.themeWords = 2;
  setRack(round, 'EYEWODENX');
  buildWord(round, 'EYE');
  engine.message = 'ELSE forged! +12';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
