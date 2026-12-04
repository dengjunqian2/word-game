// Screenshot scenes (?shot=play|howto|molten|end): a real game state, frozen (render only).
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
 * play: level 44 Beach, 12-word chain — 9 LINKs, 1 LOOP, 1 DOUBLE, 1 LADDER, 1 NEST, 1 STAIR, 2 SLIDEs, 6 VALLEYs, 5 WAVEs, 5 WEAVEs, 3 DUETs, 1 UNISON, 1 DRY, 1 QUINTET, 2 CLUSTERs, LINK CHAIN x9, furnace 80%, TENANT being built (LOOP + NEST + FUSE).
 * howto: the how-to-play screen (all 22 mechanics + Daily Forge).
 * molten: 14-word chain — 11 LINKs, 2 DOUBLEs, 1 ECHO, 1 ANAGRAM, 1 LADDER, 1 STAIR, 3 SLIDEs, 9 VALLEYs, 5 WAVEs, 6 WEAVEs, 4 DUETs, 1 UNISON, 1 CLUSTER, LINK CHAIN x6, ALMOST being built (LINK + STAIR).
 * end: level 96 Grand Forge complete, WORDSMITH as Master Word — 13 LINKs, 3 LOOPs, 6 DOUBLEs, 1 MIRROR, 1 ECHO, 1 ANAGRAM, 1 LADDER, 2 NESTs, 1 FUSE, 2 STAIRs, 2 SLIDEs, 7 VALLEYs, 6 WAVEs, 5 WEAVEs, 5 DUETs, 4 UNISONs, 1 TWIN, 1 DRY, 1 QUINTET, 3 CLUSTERs, 1 theme word, longest link chain x8.
 */
export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 95);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'EXCELLENT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1145;
    engine.stats.forged = 21;
    engine.stats.links = 13;
    engine.stats.loops = 3;
    engine.stats.doubles = 6;
    engine.stats.mirrors = 1;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 1;
    engine.stats.ladders = 1;
    engine.stats.nests = 2;
    engine.stats.fuses = 1;
    engine.stats.stairs = 2;
    engine.stats.slides = 2;
    engine.stats.peaks = 0;
    engine.stats.valleys = 7;
    engine.stats.waves = 6;
    engine.stats.weaves = 5;
    engine.stats.duets = 5;
    engine.stats.unisons = 4;
    engine.stats.twins = 1;
    engine.stats.drys = 1;
    engine.stats.quintets = 1;
    engine.stats.clusters = 3;
    engine.stats.maxChainCombo = 8;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 603;
    engine.stats.themeWords = 1;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'twin-smith', 'mirror-smith', 'echo-smith', 'anagram-smith', 'ladder-smith', 'nest-smith', 'fuse-smith', 'stair-smith', 'slide-smith', 'valley-smith', 'valley-alley', 'wave-smith', 'wave-alley', 'weave-smith', 'weave-alley', 'duet-smith', 'unison-smith', 'unison-alley', 'dry-smith', 'quintet-smith', 'cluster-smith', 'cluster-alley'];
    return { screen: SCREEN_LEVEL_DONE };
  }
  if (name === 'molten') {
    startRound(engine, 'campaign', 3);
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TOOL', 'LATE', 'EAT', 'BEST', 'TOP', 'POT', 'TELL', 'LEAP', 'PLEA', 'SOFA'];
    round.anchor = 'A';
    round.heat = 0;
    round.moltenLeft = 18;
    round.streak = 12;
    round.chainCombo = 6;
    round.timeLeft = 72;
    engine.score = 742;
    engine.stats.forged = 14;
    engine.stats.links = 11;
    engine.stats.loops = 0;
    engine.stats.doubles = 2;
    engine.stats.mirrors = 0;
    engine.stats.echoes = 1;
    engine.stats.anagrams = 1;
    engine.stats.ladders = 1;
    engine.stats.stairs = 1;
    engine.stats.slides = 3;
    engine.stats.peaks = 0;
    engine.stats.valleys = 9;
    engine.stats.waves = 5;
    engine.stats.weaves = 6;
    engine.stats.duets = 4;
    engine.stats.unisons = 1;
    engine.stats.clusters = 1;
    engine.stats.maxChainCombo = 6;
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
  round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'TOOL', 'LATE', 'EAT', 'TRYST', 'TONE', 'EDUCATION', 'TEN', 'ANT'];
  round.anchor = 'T';
  round.heat = 80;
  round.streak = 9;
  round.chainCombo = 0;
  round.timeLeft = 84;
  engine.score = 100;
  engine.stats.forged = 12;
  engine.stats.links = 9;
  engine.stats.loops = 1;
  engine.stats.doubles = 1;
  engine.stats.mirrors = 0;
  engine.stats.echoes = 0;
  engine.stats.anagrams = 0;
  engine.stats.ladders = 1;
  engine.stats.nests = 1;
  engine.stats.fuses = 0;
  engine.stats.stairs = 1;
  engine.stats.slides = 2;
  engine.stats.peaks = 0;
  engine.stats.valleys = 6;
  engine.stats.waves = 5;
  engine.stats.weaves = 5;
  engine.stats.duets = 3;
  engine.stats.unisons = 1;
  engine.stats.drys = 1;
  engine.stats.quintets = 1;
  engine.stats.clusters = 2;
  engine.stats.maxChainCombo = 9;
  engine.stats.themeWords = 0;
  setRack(round, 'TENANTXQZ');
  buildWord(round, 'TENANT');
  engine.message = 'ANT forged!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
