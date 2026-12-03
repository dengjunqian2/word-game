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
 * play: mid-round, level 4 Space, chain of 5, furnace 80%, SPACE being built.
 * howto: the how-to-play screen.
 * molten: molten mode, golden tiles, chain of 8, GALAXY being built.
 * end: level 4 complete, TELESCOPE forged as the Master Word.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TIDE', 'EARTH', 'TELESCOPE'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 980;
    engine.stats.forged = 7;
    engine.stats.bestWord = 'TELESCOPE';
    engine.stats.bestWordScore = 540;
    engine.stats.themeWords = 3;
    engine.stats.misses = 1;
    engine.newBadges = ['master-smith', 'theme-hunter'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TIDE', 'EARTH', 'HEAT', 'TEA'];
    round.anchor = 'A';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 8;
    round.timeLeft = 72;
    engine.score = 212;
    engine.stats.forged = 8;
    engine.stats.themeWords = 3;
    setRack(round, 'GALAXYBRD');
    buildWord(round, 'GALAXY');
    engine.message = 'TEA forged! +10';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 3);
  const round = engine.round;
  round.chain = ['QUIZ', 'ZOO', 'OCTOPUS', 'SOLAR', 'RAIN'];
  round.anchor = 'N';
  round.heat = 80;
  round.streak = 5;
  round.timeLeft = 84;
  engine.score = 96;
  engine.stats.forged = 5;
  engine.stats.themeWords = 1;
  setRack(round, 'NEBULAXTR');
  buildWord(round, 'NEBULA');
  engine.message = 'RAIN forged! +7';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
