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
    startRound(engine, 'campaign', 292);  // Grand Forge, level 293
    const round = engine.round;
    round.chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
    round.timeLeft = 41;
    round.over = true;
    round.won = true;
    engine.score = 1739; // v72: EAT (15 -> 23) and EDUCATION (115 -> 173) are ARIA words
    // now (each x1.5), so the staged total moves 1673 -> 1739 (+66); v70:
    // EDUCATION and WORDSMITH are SWITCHBACKs now (+38 each: 77 -> 115),
    // so the staged total moves 1597 -> 1673; v69: unchanged at 1597 — no
    // staged-chain word was a SLALOM (engine-audited), so the sum of the 21
    // chain words' neutral singles, engine-computed, per-word rounded
    // (LETTER 37, MADAM 333, COMMITTEE 406, TENANT 66 — the four TWO-PAIR
    // words; COMMITTEE is the one THREE-PAIR word and its neutral single
    // rises 271 -> 406, the v64 LINK value).
    // The v65 literal 1530 no longer reproduces: DREAM (23 -> 35) and
    // QUAINT (110 -> 165) each gained DALE in v66 (+12 +55 = +67).
    // The neutral replay runs in School (level 7) — forging the chain in
    // the Grand Forge level gives LETTER a THEME x1.5 (THEMES_ARR[292]
    // is the shared 'mixed' list and contains LETTER) and WORDSMITH its
    // +500 master bonus, totalling 2257; the School replay is the
    // reproducible method and gives 1739 exactly (neutral anchor = w[1]
    // for each word).
    // One literal, not one assignment per stat (dossier lever: the 47
    // assignments cost ~1.4 KB of dossier text; the values are identical).
    Object.assign(engine.stats, {
      forged: 21, links: 13, loops: 3, doubles: 5, mirrors: 1, echoes: 1,
      anagrams: 1, ladders: 1, nests: 2, fuses: 1, stairs: 2, slides: 2,
      peaks: 0, valleys: 7, waves: 6, weaves: 5, duets: 6, unisons: 4,
      twins: 1, drys: 1, quintets: 1, clusters: 3, choirs: 1, bookends: 3,
      tails: 1, sandwiches: 2, edges: 1, gaps: 2, bridges: 1, trios: 2,
      stumbles: 1, dips: 1, quads: 1, spans: 1, leaps: 1,
      vaults: 0, // the staged chain holds no VAULT word (engine-audited)
      troughs: 3, // MADAM, TRYST, TENANT are TROUGH words (engine-audited)
      crests: 0, // the staged chain holds no CREST word (engine-audited)
      ravines: 0, // the staged chain holds no RAVINE word (engine-audited)
      ranges: 0, // the staged chain holds no RANGE word (engine-audited)
      strides: 3, // NIGHT, LETTER, TEN are STRIDE words (engine-audited)
      bounds: 0, // the staged chain holds no BOUND word (engine-audited)
      reaches: 0, // the staged chain holds no REACH word (engine-audited)
      stretches: 3, // DREAM, MEAD, EDUCATION are STRETCH words (engine-audited)
      decades: 0, // the staged chain holds no DECADE word (engine-audited)
      elevens: 0, // the staged chain holds no ELEVEN word (engine-audited)
      dozens: 0, // the staged chain holds no DOZEN word (engine-audited)
      bakers: 0, // the staged chain holds no BAKER word (engine-audited)
      fortnights: 3, // REED, DOOR, ROOD are FORTNIGHT words (engine-audited)
      quarters: 2, // EAT, WORDSMITH are QUARTER words (engine-audited)
      sweets: 0, // the staged chain holds no SWEET word (engine-audited)
      seventeens: 1, // CAT is a SEVENTEEN word (engine-audited); the staged chain holds no other
      eighteens: 0, // the staged chain holds no EIGHTEEN word (engine-audited)
      nineteens: 1, // ANT is a NINETEEN word (engine-audited); the staged chain holds no other
      twenties: 0, // the staged chain holds no TWENTY word (engine-audited)
      twentyones: 0, // the staged chain holds no TWENTYONE word (engine-audited; DONKEY, COMPLEX, VANILLA are the new level masters, none is in the staged chain)
      twentytwos: 0, // the staged chain holds no TWENTYTWO word (engine-audited; COMEDY, CHEMISTRY, COMMUNITY, CHIMNEY are the new level masters, none is in the staged chain)
      twentythrees: 0, // the staged chain holds no TWENTYTHREE word (engine-audited; BIRTHDAY, BALCONY, BOTANY, BATTERY are the new level masters, none is in the staged chain)
      twentyfours: 0, // the staged chain holds no TWENTYFOUR word (engine-audited; ALLEY, ANATOMY, APOLOGY, ASTRONOMY are the new level masters, none is in the staged chain)
      gap7s: 0, // the staged chain holds no GAP7 word (engine-audited; only EDUCATION is 9 letters and it is not a GAP7; SOMETIMES, ANDROMEDA, EVAPORATE, ENCOURAGE are the new level masters, none is in the staged chain)
      triples: 0, // the staged chain holds no TRIPLE word (engine-audited; CRANBERRY, RASPBERRY, SOCIOLOGY, DETERGENT are the new level masters, none is in the staged chain)
      'two-pairs': 4, // LETTER, MADAM, COMMITTEE, TENANT are TWO-PAIR words (engine-audited; ATHLETE, POPCORN, AFTERNOON, KETTLE are the new level masters, none is in the staged chain)
      'three-pairs': 1, // COMMITTEE is a THREE-PAIR word (engine-audited; OPINION, PREPARE, PRESSURE, BLUEBERRY are the new level masters, none is in the staged chain)
      dales: 2, // DREAM and QUAINT are DALE words (engine-audited; ABSTRACT, FIREFLY, EQUINOX, AVOCADO are the new level masters, none is in the staged chain)
      knolls: 0, // the staged chain holds no KNOLL word (engine-audited; UPHOLD, UPEND, UPTURN, VISTA are the new level masters, none is in the staged chain)
      zigzags: 0, // the staged chain holds no ZIGZAG word (engine-audited; ABANDON, OVERCOME, BECOMING, OVERDUE are the new level masters, none is in the staged chain)
      slaloms: 0, // the staged chain holds no SLALOM word (engine-audited; SEAWATER, SEAFARER, WHENEVER, WHATEVER are the new level masters, none is in the staged chain)
      switchbacks: 2, // EDUCATION and WORDSMITH are SWITCHBACK words (engine-audited; VALENTINE, GARDENING, VEGETABLE are the new level masters, none is in the staged chain)
      auroras: 0, // the staged chain holds no AURORA word (engine-audited; AEROSPACE, AUSTRALIA, ATTITUDE are the new level masters, none is in the staged chain)
      arias: 2, // EAT and EDUCATION are ARIA words (engine-audited)
      pentas: 0, // the staged chain holds no PENTA word (engine-audited)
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
      forged: 14, links: 11, loops: 0, doubles: 2, mirrors: 0, echoes: 1,
      anagrams: 1, ladders: 1, stairs: 1, slides: 3, peaks: 0, valleys: 9,
      waves: 5, weaves: 6, duets: 4, unisons: 1, clusters: 1, choirs: 0,
      bookends: 0, arias: 1, // EAT is an ARIA word (engine-audited)
      maxChainCombo: 6, themeWords: 0,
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
    forged: 12, links: 9, loops: 1, doubles: 1, mirrors: 0, echoes: 0,
    anagrams: 0, ladders: 1, nests: 1, fuses: 0, stairs: 1, slides: 2,
    peaks: 0, valleys: 6, waves: 5, weaves: 5, duets: 3, unisons: 1,
    drys: 1, quintets: 1, clusters: 2, choirs: 0, bookends: 1,
    arias: 2, // EAT and EDUCATION are ARIA words (engine-audited)
    maxChainCombo: 9, themeWords: 0,
  });
  setRack(round, 'TENANTXQZ');
  buildWord(round, 'TENANT');
  engine.message = 'ANT forged!';
  engine.messageKind = 'good';
  return { screen: SCREEN_PLAY };
}
