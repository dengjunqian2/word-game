// Scenes (?shot=play|howto|molten|end): frozen game state.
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


export function stageShot(name, engine) {
  if (name === 'howto') {
    return { screen: SCREEN_HOWTO };
  }
  if (name === 'end') {
    startRound(engine, 'campaign', 167);  // Grand Forge, level 168
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1145;
    engine.stats.forged = 21;
    engine.stats.links = 13;
    engine.stats.loops = 3;
    engine.stats.doubles = 5;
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
    engine.stats.duets = 6;
    engine.stats.unisons = 4;
    engine.stats.twins = 1;
    engine.stats.drys = 1;
    engine.stats.quintets = 1;
    engine.stats.clusters = 3;
    engine.stats.choirs = 1;
    engine.stats.bookends = 3;
    engine.stats.tails = 1;
    engine.stats.sandwiches = 2;
    engine.stats.edges = 1;
    engine.stats.gaps = 2;
    engine.stats.bridges = 1;
    engine.stats.trios = 2;
    engine.stats.stumbles = 1;
    engine.stats.dips = 1;
    engine.stats.quads = 1;
    engine.stats.spans = 1;
    engine.stats.leaps = 1;
    engine.stats.vaults = 0;  // the staged chain holds no VAULT word (engine-audited)
    engine.stats.troughs = 3;  // MADAM, TRYST, TENANT are TROUGH words (engine-audited)
    engine.stats.crests = 0;  // the staged chain holds no CREST word (engine-audited)
    engine.stats.ravines = 0;  // the staged chain holds no RAVINE word (engine-audited)
    engine.stats.ranges = 0;  // the staged chain holds no RANGE word (engine-audited)
    engine.stats.maxChainCombo = 8;
    engine.stats.bestWord = 'WORDSMITH';
    engine.stats.bestWordScore = 603;
    engine.stats.themeWords = 1;
    engine.stats.misses = 1;
    engine.newBadges = ['grand-smith', 'legend', 'link-smith', 'loop-smith', 'double-smith', 'twin-smith', 'mirror-smith', 'echo-smith', 'anagram-smith', 'ladder-smith', 'nest-smith', 'fuse-smith', 'stair-smith', 'slide-smith', 'valley-smith', 'valley-alley', 'wave-smith', 'wave-alley', 'weave-smith', 'weave-alley', 'duet-smith', 'duet-alley', 'unison-smith', 'unison-alley', 'dry-smith', 'quintet-smith', 'cluster-smith', 'cluster-alley', 'choir-smith', 'bookend-smith', 'bookend-alley', 'tail-smith', 'sandwich-smith', 'edge-smith', 'gap-smith', 'bridge-smith', 'trio-smith', 'stumble-smith', 'dip-smith', 'quad-smith', 'span-smith', 'leap-smith', 'trough-smith', 'trough-alley'];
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
    engine.stats.choirs = 0;
    engine.stats.bookends = 0;
    engine.stats.maxChainCombo = 6;
    engine.stats.themeWords = 0;
    setRack(round, 'ALMOSTXQZ');
    buildWord(round, 'ALMOST');
    engine.message = 'SOFA forged! — SLIDE ×1.5';
    engine.messageKind = 'good';
    return { screen: SCREEN_PLAY };
  }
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
  engine.stats.choirs = 0;
  engine.stats.bookends = 1;
  engine.stats.maxChainCombo = 9;
  engine.stats.themeWords = 0;
  setRack(round, 'TENANTXQZ');
  buildWord(round, 'TENANT');
  engine.message = 'ANT forged!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
