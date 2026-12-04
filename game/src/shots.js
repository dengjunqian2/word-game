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
 * play: mid-round, level 40 Canyon, chain of 8 with 6 LINKs, 1 ANAGRAM
 *   (LATE, a rearrangement of TEAL), 1 LADDER (EAT, one letter off
 *   CAT — tagged LINK LADDER in the chain panel) and 1 NEST (BEAT,
 *   which swallows EAT whole), LINK CHAIN x6, furnace 80%, TREAT being
 *   built — a LOOP and a NEST (it swallows EAT) in progress, worth ~79 pts.
 * howto: the how-to-play screen (now documents LINK, LOOP, LINK CHAIN,
 *   DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER, NEST and Daily Forge).
 * molten: molten mode, golden tiles, chain of 12 — 11 LINKs, 1 DOUBLE
 *   (TELL), 1 ECHO (POT, the reverse of TOP), 2 ANAGRAMs (LATE, a
 *   rearrangement of TEAL; PLEA, a rearrangement of LEAP) and 2 LADDERs
 *   (EAT, one letter off CAT; TELL, one letter off TEAL),
 *   LINK CHAIN x11, ANNA being built (a LOOP + DOUBLE + MIRROR in
 *   progress, worth ~155 pts).
 * end: level 44 Grand Forge complete, WORDSMITH forged as the Master Word,
 *   12 LINKs, 1 LOOP (MADAM), 1 DOUBLE (LETTER), 1 MIRROR (MADAM),
 *   1 ECHO (ROOD, the reverse of DOOR), 1 ANAGRAM (DAME, a rearrangement
 *   of MEAD), 1 LADDER (EAT, one letter off CAT), 1 NEST (BEAT, which
 *   swallows EAT), longest link chain x8.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 43);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'BEAT', 'TEAM', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1145;
    engine.stats.forged = 16;
    engine.stats.links = 12;
    engine.stats.loops = 1;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 1;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 1;
    engine.stats.ladders = 1;
    engine.stats.nests = 1;
    engine.stats.maxChainCombo = 8;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 568;
    engine.stats.themeWords = 2;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'twin-smith', 'mirror-smith', 'echo-smith', 'anagram-smith', 'ladder-smith', 'nest-smith'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TEAL', 'LATE', 'EAT', 'TOP', 'POT', 'TELL', 'LEAP', 'PLEA'];
    round.anchor = 'A';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 12;
    round.chainCombo = 11;
    round.timeLeft = 72;
    engine.score = 742;
    engine.stats.forged = 12;
    engine.stats.links = 11;
    engine.stats.loops = 0;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 0;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 2;
    engine.stats.ladders = 2;
    engine.stats.maxChainCombo = 11;
    engine.stats.themeWords = 0;
    setRack(round, 'ANNAXQZJK');
    buildWord(round, 'ANNA');
    engine.message = 'PLEA forged! — ANAGRAM ×1.5';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 39);
  const round = engine.round;
  round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TEAL', 'LATE', 'EAT', 'BEAT'];
  round.anchor = 'T';
  round.heat = 80;
  round.streak = 8;
  round.chainCombo = 6;
  round.timeLeft = 84;
  engine.score = 100;
  engine.stats.forged = 8;
  engine.stats.links = 6;
  engine.stats.loops = 0;
  engine.stats.doubles = 0;
  engine.stats.mirrors = 0;
  engine.stats.echoes = 0;
  engine.stats.anagrams = 1;
  engine.stats.ladders = 1;
  engine.stats.nests = 1;
  engine.stats.maxChainCombo = 6;
  engine.stats.themeWords = 0;
  setRack(round, 'TREATXQZJ');
  buildWord(round, 'TREAT');
  engine.message = 'BEAT forged! NEST!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
