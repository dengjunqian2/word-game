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
 * play: mid-round, level 32 Meadow, chain of 6 with 5 LINKs, 1 ECHO
 *   (ROOD, the reverse of DOOR — tagged LINK ECHO in the chain panel)
 *   and 1 ANAGRAM (TEAM, a rearrangement of MEAT — tagged LINK ANAGRAM),
 *   LINK CHAIN x5, furnace 80%, MADAM being built — a LOOP + MIRROR in
 *   progress (starts and ends with the anchor M, reads the same both ways).
 * howto: the how-to-play screen (now documents LINK, LOOP, LINK CHAIN,
 *   DOUBLE, MIRROR, ECHO, ANAGRAM and Daily Forge).
 * molten: molten mode, golden tiles, chain of 12 — 11 LINKs, 3 DOUBLEs
 *   (ATTACK, KEEP, PEEK), 2 ECHOs (EVIL, the reverse of LIVE; PEEK, the
 *   reverse of KEEP) and 1 ANAGRAM (PLEA, a rearrangement of LEAP),
 *   LINK CHAIN x11, KAYAK being built (a LOOP + MIRROR in progress,
 *   worth ~562 pts).
 * end: level 36 Grand Forge complete, WORDSMITH forged as the Master Word,
 *   13 LINKs, 2 LOOPs (NEON, MADAM), 1 DOUBLE (LETTER), 1 MIRROR (MADAM),
 *   1 ECHO (ROOD, the reverse of DOOR), 1 ANAGRAM (DAME, a rearrangement
 *   of MEAD), longest link chain x7.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 35);
    const round = engine.round;
    round.chain = ['WORD', 'DRAGON', 'NIGHT', 'TIGER', 'RAIN', 'NEON', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1134;
    engine.stats.forged = 15;
    engine.stats.links = 13;
    engine.stats.loops = 2;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 1;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 1;
    engine.stats.maxChainCombo = 7;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 568;
    engine.stats.themeWords = 2;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'twin-smith', 'mirror-smith', 'echo-smith', 'anagram-smith'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TEAL', 'LIVE', 'EVIL', 'LEAP', 'PLEA', 'ATTACK', 'KEEP', 'PEEK'];
    round.anchor = 'K';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 12;
    round.chainCombo = 11;
    round.timeLeft = 72;
    engine.score = 742;
    engine.stats.forged = 12;
    engine.stats.links = 11;
    engine.stats.loops = 0;
    engine.stats.doubles = 3;
    engine.stats.mirrors = 0;
    engine.stats.echoes = 2;
    engine.stats.anagrams = 1;
    engine.stats.maxChainCombo = 11;
    engine.stats.themeWords = 0;
    setRack(round, 'KAYAKXQZJ');
    buildWord(round, 'KAYAK');
    engine.message = 'PEEK forged! — ECHO ×1.5';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 31);
  const round = engine.round;
  round.chain = ['READ', 'DOOR', 'ROOD', 'DREAM', 'MEAT', 'TEAM'];
  round.anchor = 'M';
  round.heat = 80;
  round.streak = 6;
  round.chainCombo = 5;
  round.timeLeft = 84;
  engine.score = 89;
  engine.stats.forged = 6;
  engine.stats.links = 5;
  engine.stats.loops = 0;
  engine.stats.doubles = 0;
  engine.stats.mirrors = 0;
  engine.stats.echoes = 1;
  engine.stats.anagrams = 1;
  engine.stats.maxChainCombo = 5;
  engine.stats.themeWords = 0;
  setRack(round, 'MADAMXQZJ');
  buildWord(round, 'MADAM');
  engine.message = 'TEAM forged! LINK! ANAGRAM!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
