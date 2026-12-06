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
    startRound(engine, 'campaign', 334);  // Grand Forge, level 335
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1794; // Sum of the 21 chain words' neutral singles,
    // engine-computed, per-word rounded (LETTER 37, MADAM 333, COMMITTEE
    // 406, TENANT 66 — the four TWO-PAIR words; COMMITTEE is the one
    // THREE-PAIR word). v76: 1770 -> 1782 — REED (24 -> 36) is an ED word
    // now (engine-audited; forge-v76.mjs §4 prints the staged eds, expect
    // REED). v77: unchanged at 1782 — no LY word in the staged chain
    // (engine-audited; forge-v77.mjs §4 prints the staged lys, expect none).
    // v78: unchanged at 1782 — no AGE word in the staged chain
    // (engine-audited; forge-v78.mjs §4 prints the staged ages, expect none).
    // v79: unchanged at 1782 — no IC word in the staged chain
    // (engine-audited; forge-v79.mjs §4 prints the staged ics, expect none).
    // v80: unchanged at 1782 — no EST word in the staged chain
    // (engine-audited; forge-v80.mjs §4 prints the staged ests, expect none).
    // v81: unchanged at 1782 — no INE word in the staged chain
    // (engine-audited; forge-v81.mjs §4 prints the staged ines, expect none).
    // v82: 1782 -> 1794 — DOOR (24 -> 36) is an OR word now
    // (engine-audited; forge-v82.mjs §4 prints the staged ors, expect DOOR).
    // v83: unchanged at 1794 — no AR word in the staged chain
    // (engine-audited; forge-v83.mjs §4 prints the staged ars, expect none).
    // v84: unchanged at 1794 — no AL word in the staged chain
    // (engine-audited; forge-v84.mjs §4 prints the staged als, expect none).
    // v85: unchanged at 1794 — no ET word in the staged chain
    // (engine-audited; forge-v85.mjs §4 prints the staged ets, expect none).
    // Reproduce by forging the chain in School (level 7), neutral anchor =
    // w[1] for each word; the Grand Forge replay gives 2322 (LETTER THEME
    // x1.5 + WORDSMITH +500).
    // One literal, not one assignment per stat (the 47 assignments cost
    // ~1.4 KB of dossier text; the values are identical).
    Object.assign(engine.stats, {
      forged: 21, links: 13, loops: 3, doubles: 5, mirrors: 1, echoes: 1,
      anagrams: 1, ladders: 1, nests: 2, fuses: 1, stairs: 2, slides: 2,
      valleys: 7, waves: 6, weaves: 5, duets: 6, unisons: 4,
      twins: 1, drys: 1, quintets: 1, clusters: 3, choirs: 1, bookends: 3,
      tails: 1, sandwiches: 2, edges: 1, gaps: 2, bridges: 1, trios: 2,
      stumbles: 1, dips: 1, quads: 1, spans: 1, leaps: 1,
      troughs: 3, // MADAM, TRYST, TENANT are TROUGH words (engine-audited)
      strides: 3, // NIGHT, LETTER, TEN are STRIDE words (engine-audited)
      stretches: 3, // DREAM, MEAD, EDUCATION are STRETCH words (engine-audited)
      fortnights: 3, // REED, DOOR, ROOD are FORTNIGHT words (engine-audited)
      quarters: 2, // EAT, WORDSMITH are QUARTER words (engine-audited)
      seventeens: 1, // CAT is a SEVENTEEN word (engine-audited); the staged chain holds no other
      nineteens: 1, // ANT is a NINETEEN word (engine-audited); the staged chain holds no other
      'two-pairs': 4, // LETTER, MADAM, COMMITTEE, TENANT are TWO-PAIR words (engine-audited; ATHLETE, POPCORN, AFTERNOON, KETTLE are the new level masters, none is in the staged chain)
      'three-pairs': 1, // COMMITTEE is a THREE-PAIR word (engine-audited; OPINION, PREPARE, PRESSURE, BLUEBERRY are the new level masters, none is in the staged chain)
      dales: 2, // DREAM and QUAINT are DALE words (engine-audited; ABSTRACT, FIREFLY, EQUINOX, AVOCADO are the new level masters, none is in the staged chain)
      switchbacks: 2, // EDUCATION and WORDSMITH are SWITCHBACK words (engine-audited; VALENTINE, GARDENING, VEGETABLE are the new level masters, none is in the staged chain)
      arias: 2, // EAT and EDUCATION are ARIA words (engine-audited)
      ers: 2, // TIGER and LETTER are ER words (engine-audited)
      eds: 1, // REED is an ED word (engine-audited)
      lys: 0, // no LY word in the staged chain (engine-audited)
      ages: 0, // no AGE word in the staged chain (engine-audited)
      ics: 0, // no IC word in the staged chain (engine-audited)
      ests: 0, // no EST word in the staged chain (engine-audited)
      ines: 0, // no INE word in the staged chain (engine-audited)
      ors: 1, // DOOR is an OR word (engine-audited)
      ars: 0, // no AR word in the staged chain (engine-audited)
      als: 0, // no AL word in the staged chain (engine-audited)
      ets: 0, // no ET word in the staged chain (engine-audited)
      maxChainCombo: 8, bestWord: 'WORDSMITH', bestWordScore: 673, // v70: WORDSMITH's Grand Forge master rises 615 -> 673 (SWITCHBACK x1.5 on the 115 neutral single + 500; anchor W = master[0], LINK applies)
      themeWords: 1, misses: 1,
    });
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
    Object.assign(engine.stats, {
      forged: 14, links: 11, doubles: 2, echoes: 1,
      anagrams: 1, ladders: 1, stairs: 1, slides: 3, valleys: 9,
      waves: 5, weaves: 6, duets: 4, unisons: 1, clusters: 1,
      arias: 1, // EAT is an ARIA word (engine-audited)
      ers: 1, // TIGER is an ER word (engine-audited)
      maxChainCombo: 6,
    });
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
  Object.assign(engine.stats, {
    forged: 12, links: 9, loops: 1, doubles: 1,
    ladders: 1, nests: 1, stairs: 1, slides: 2,
    valleys: 6, waves: 5, weaves: 5, duets: 3, unisons: 1,
    drys: 1, quintets: 1, clusters: 2, bookends: 1,
    arias: 2, // EAT and EDUCATION are ARIA words (engine-audited)
    ers: 1, // TIGER is an ER word (engine-audited)
    maxChainCombo: 9,
  });
  setRack(round, 'TENANTXQZ');
  buildWord(round, 'TENANT');
  engine.message = 'ANT forged!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
