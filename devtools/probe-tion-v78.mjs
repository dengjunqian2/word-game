// v78 mechanic decision: probe -TION on the v77 dict (4,724 words, 69 mechanics).
// Validate known counts first, then -TION stats + overlaps + master candidates.
// Run from the version dir: node devtools/probe-tion-v78.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
import { LEVELS } from '../game/src/config.js';
import * as eng from '../game/src/engine.js';

const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
const masters = new Set(LEVELS.map((l) => l.master));

// --- validate the repeat/slope counters against known counts (v77 dict) ---
const countOf = (name) => U.filter((w) => intrinsic(w).includes(name)).length;
const known = {
  QUAD: 222, TRIO: 372, PENTA: 93, GAP6: 31, GAP7: 11, TRIPLE: 147,
  'TWO-PAIR': 421, 'THREE-PAIR': 48, DALE: 480, KNOLL: 305, ZIGZAG: 117,
  SLALOM: 100, SWITCHBACK: 46, AURORA: 220, ER: 306, ED: 57, LY: 41,
};
let ok = true;
for (const [name, want] of Object.entries(known)) {
  const got = countOf(name);
  const mark = got === want ? 'OK' : 'MISMATCH';
  if (got !== want) ok = false;
  console.log(`validate ${name}: got ${got} want ${want} ${mark}`);
}
console.log('dict size:', U.length, 'TAGFNS:', det.TAGFNS.length, 'counter validation:', ok ? 'PASS' : 'FAIL');

const linkOf = (w) => {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  engine.round.anchor = w[0];
  engine.round.rack = w.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of w) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? res.points : 'ERR:' + res.reason;
};

const isTion = (w) => w.length > 4 && w.endsWith('TION');
const words = U.filter(isTion);
const bareWords = words.filter((w) => intrinsic(w).length === 1);
const byLen = {};
for (const w of words) byLen[w.length] = (byLen[w.length] || 0) + 1;
const meets = new Set();
for (const w of words) for (const t of intrinsic(w)) meets.add(t);
const overlap = {};
for (const w of words) for (const t of intrinsic(w)) overlap[t] = (overlap[t] || 0) + 1;
const top = Object.entries(overlap).sort((a, b) => b[1] - a[1]).slice(0, 5);
const nonMasters = words.filter((w) => !masters.has(w));
console.log(`\n=== TION: count ${words.length} bare ${bareWords.length} meets ${meets.size} of ${det.TAGFNS.length} byLen ${JSON.stringify(byLen)} nonMasters ${nonMasters.length}`);
console.log('max-single-overlap', top.map(([t, n]) => t + ':' + n).join(','), `(${Math.round((top[0][1] / words.length) * 100)}%)`);
console.log('TION ∩ SLIDE:', words.filter((w) => intrinsic(w).includes('SLIDE')).join(' ') || '(none)');
console.log('TION ∩ CLUSTER:', words.filter((w) => intrinsic(w).includes('CLUSTER')).length);
console.log('TION ∩ TROUGH:', words.filter((w) => intrinsic(w).includes('TROUGH')).length);
console.log('TION ∩ ING:', words.filter((w) => intrinsic(w).includes('ING')).length);
console.log('TION ∩ ER:', words.filter((w) => intrinsic(w).includes('ER')).length);
console.log('TION ∩ ED:', words.filter((w) => intrinsic(w).includes('ED')).length);
console.log('TION ∩ LY:', words.filter((w) => intrinsic(w).includes('LY')).length);
console.log('already masters:', words.filter((w) => masters.has(w)).join(' ') || '(none)');
console.log('never meets:', det.TAGFNS.map(([, n]) => n).filter((n) => !meets.has(n)).join(' '));
const cands = nonMasters.map((w) => [w, linkOf(w)]);
cands.sort((a, b) => b[1] - a[1]);
console.log('master candidates by LINK (top 10, pre-TION engine):', cands.slice(0, 10).map(([w, v]) => w + ':' + v).join(' '));
console.log('words:', words.join(' '));
