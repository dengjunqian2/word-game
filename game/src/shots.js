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
 * play: mid-round, level 44 Beach, chain of 11 with 7 LINKs, 1 ANAGRAM
 *   (LATE, a rearrangement of TEAL), 1 LADDER (EAT, one letter off
 *   CAT — tagged LINK LADDER in the chain panel), 2 STAIRs (BEST, its
 *   letters climb the alphabet; ANT — tagged STAIR), 1 SLIDE (TONE, its
 *   letters fall in the alphabet — tagged LINK SLIDE), 7 VALLEYs (CAT,
 *   TIGER, RAIN, NIGHT, TEAL, EAT, TEN — their letters fall to a low
 *   point, then rise), 4 WAVEs (CAT, LATE, EAT, TEN — their letters
 *   zigzag up and down), LINK CHAIN x7,
 *   furnace 80%, TENANT being built — a LOOP, a NEST (it swallows TEN
 *   and ANT) and a FUSE (TEN + ANT) in progress, worth ~112 pts.
 * howto: the how-to-play screen (now documents LINK, LOOP, LINK CHAIN,
 *   DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER, NEST, FUSE, STAIR, SLIDE, PEAK,
 *   VALLEY, WAVE and Daily Forge).
 * molten: molten mode, golden tiles, chain of 14 — 11 LINKs, 1 DOUBLE
 *   (TELL), 1 ECHO (POT, the reverse of TOP), 2 ANAGRAMs (LATE, a
 *   rearrangement of TEAL; PLEA, a rearrangement of LEAP), 2 LADDERs
 *   (EAT, one letter off CAT; TELL, one letter off TEAL), 1 STAIR
 *   (BEST, its letters climb the alphabet) and 2 SLIDEs (PLEA, its
 *   letters fall in the alphabet; SOFA, its letters fall in the
 *   alphabet), 10 VALLEYs (CAT, TIGER, RAIN, NIGHT, TEAL, EAT, TOP, POT,
 *   TELL, LEAP), 5 WAVEs (CAT, LATE, EAT, TOP, POT — their letters
 *   zigzag up and down), LINK CHAIN x11, ALMOST being built (a LINK and a STAIR in
 *   progress, worth ~157 pts).
 * end: level 68 Grand Forge complete, WORDSMITH forged as the Master Word,
 *   13 LINKs, 2 LOOPs (MADAM, TENANT), 4 DOUBLEs (LETTER, REED, DOOR,
 *   ROOD), 1 MIRROR (MADAM), 1 ECHO (ROOD, the reverse of DOOR), 1 ANAGRAM
 *   (DAME, a rearrangement of MEAD), 2 LADDERs (EAT, one letter off CAT;
 *   BEST, one letter off BEAT),
 *   2 NESTs (BEAT, which swallows EAT; TENANT, which swallows TEN and
 *   ANT), 1 FUSE (TENANT, TEN + ANT), 3 STAIRs (DOOR, BEST, ANT), 3 SLIDEs
 *   (REED, ROOD, TONE — their letters fall in the alphabet), 7 VALLEYs
 *   (CAT, TIGER, RAIN, NIGHT, MEAD, EAT, TEN), 6 WAVEs (CAT, MADAM, DAME,
 *   EAT, BEAT, TEN — their letters zigzag up and down), 1 theme word (LETTER),
 *   longest link chain x8.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 67);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'BEAT', 'BEST', 'TONE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1145;
    engine.stats.forged = 20;
    engine.stats.links = 13;
    engine.stats.loops = 2;
    engine.stats.doubles = 4;
    engine.stats.mirrors = 1;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 1;
    engine.stats.ladders = 2;
    engine.stats.nests = 2;
    engine.stats.fuses = 1;
    engine.stats.stairs = 3;
    engine.stats.slides = 3;
    engine.stats.peaks = 0;
    engine.stats.valleys = 7;
    engine.stats.waves = 6;
    engine.stats.maxChainCombo = 8;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 568;
    engine.stats.themeWords = 1;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'twin-smith', 'mirror-smith', 'echo-smith', 'anagram-smith', 'ladder-smith', 'nest-smith', 'fuse-smith', 'stair-smith', 'slide-smith', 'valley-smith', 'valley-alley', 'wave-smith', 'wave-alley'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TEAL', 'LATE', 'EAT', 'BEST', 'TOP', 'POT', 'TELL', 'LEAP', 'PLEA', 'SOFA'];
    round.anchor = 'A';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 12;
    round.chainCombo = 11;
    round.timeLeft = 72;
    engine.score = 742;
    engine.stats.forged = 14;
    engine.stats.links = 11;
    engine.stats.loops = 0;
    engine.stats.doubles = 1;
    engine.stats.mirrors = 0;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 2;
    engine.stats.ladders = 2;
    engine.stats.stairs = 1;
    engine.stats.slides = 2;
    engine.stats.peaks = 0;
    engine.stats.valleys = 10;
    engine.stats.waves = 5;
    engine.stats.maxChainCombo = 11;
    engine.stats.themeWords = 0;
    setRack(round, 'ALMOSTXQZ');
    buildWord(round, 'ALMOST');
    engine.message = 'SOFA forged! — SLIDE ×1.5';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
  // Default: play.
  startRound(engine, 'campaign', 43);
  const round = engine.round;
  round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TEAL', 'LATE', 'EAT', 'BEST', 'TONE', 'TEN', 'ANT'];
  round.anchor = 'T';
  round.heat = 80;
  round.streak = 9;
  round.chainCombo = 0;
  round.timeLeft = 84;
  engine.score = 100;
  engine.stats.forged = 11;
  engine.stats.links = 7;
  engine.stats.loops = 0;
  engine.stats.doubles = 0;
  engine.stats.mirrors = 0;
  engine.stats.echoes = 0;
  engine.stats.anagrams = 1;
  engine.stats.ladders = 1;
  engine.stats.nests = 0;
  engine.stats.fuses = 0;
  engine.stats.stairs = 2;
  engine.stats.slides = 1;
  engine.stats.peaks = 0;
  engine.stats.valleys = 7;
  engine.stats.waves = 4;
  engine.stats.maxChainCombo = 7;
  engine.stats.themeWords = 0;
  setRack(round, 'TENANTXQZ');
  buildWord(round, 'TENANT');
  engine.message = 'ANT forged!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
