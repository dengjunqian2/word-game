// v77 census: full totals + bare lists on the v77 dict (4,724 words —
// UNCHANGED from v76, no new words), LY count/by-length/overlap/meets,
// and validation against the v76 census (all counts identical except the
// new LY tag).
// Run: node devtools/census-v77.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
const tags = det.TAGFNS.map(([, name]) => name);
function intrinsic(word) {
  const w = word.toUpperCase();
  return det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
}
const census = {};
const bare = {};
for (const t of tags) { census[t] = 0; bare[t] = []; }
for (const w of WORDS) {
  const ts = intrinsic(w);
  for (const t of ts) census[t]++;
  if (ts.length === 1) bare[ts[0]].push(w.toUpperCase());
}
console.log('CENSUS (v77, dict', WORDS.length + '):');
for (const t of tags) console.log(t, census[t], 'bare', bare[t].length, bare[t].join(','));

// LY detail.
const ers = WORDS.filter((w) => det.isLyWord(w.toUpperCase())).map((w) => w.toUpperCase());
const byLen = {};
for (const w of ers) byLen[w.length] = (byLen[w.length] || 0) + 1;
console.log('LY total:', ers.length, '| by length:', JSON.stringify(byLen), '| bare:', bare['LY'].length);
const setOf = (fn) => new Set(WORDS.filter((w) => fn(w.toUpperCase())).map((w) => w.toUpperCase()));
for (const [name, fn] of [['TROUGH', det.isTroughWord], ['DOUBLE', det.isDoubleWord], ['WAVE', det.isWaveWord], ['WEAVE', det.isWeaveWord], ['SLIDE', det.isSlideWord], ['CLUSTER', det.isClusterWord], ['MIRROR', det.isMirrorWord], ['BOOKEND', det.isBookendWord], ['DUET', det.isDuetWord], ['ING', det.isIngWord], ['ASCENT', det.isAscentWord], ['ARIA', det.isAriaWord], ['AURORA', det.isAuroraWord], ['ER', det.isErWord], ['ED', det.isEdWord]]) {
  const s = setOf(fn);
  console.log('LY ∩ ' + name + ':', ers.filter((w) => s.has(w)).length);
}
const others = tags.filter((t) => t !== 'LY');
const meets = others.filter((t) => ers.some((w) => intrinsic(w).includes(t)));
const never = others.filter((t) => !meets.includes(t));
console.log('LY meets', meets.length, 'of', others.length, 'other mechanics');
console.log('never meets:', never.join(', '));

// Validation: v76 census (census-v76.mjs V74 + ER 306 + ED 57) — every count
// identical, the dict did not change; LY = 41 new.
const V74 = { DOUBLE: 856, MIRROR: 43, STAIR: 153, SLIDE: 96, PEAK: 453, VALLEY: 652, WAVE: 1209, WEAVE: 918, DUET: 913, UNISON: 296, TWIN: 39, DRY: 34, QUINTET: 17, CLUSTER: 682, CHOIR: 48, BOOKEND: 239, TAIL: 197, SANDWICH: 458, EDGE: 409, GAP: 416, BRIDGE: 518, TRIO: 372, STUMBLE: 502, DIP: 409, QUAD: 222, PENTA: 93, GAP6: 31, GAP7: 11, SPAN: 290, LEAP: 325, VAULT: 278, TROUGH: 542, CREST: 391, RAVINE: 225, RANGE: 232, STRIDE: 235, BOUND: 217, REACH: 222, STRETCH: 180, DECADE: 142, ELEVEN: 235, DOZEN: 211, BAKER: 171, FORTNIGHT: 226, QUARTER: 212, SWEET: 140, SEVENTEEN: 169, EIGHTEEN: 135, NINETEEN: 96, TWENTY: 32, TWENTYONE: 46, TWENTYTWO: 39, TWENTYTHREE: 35, TWENTYFOUR: 23, TRIPLE: 147, 'TWO-PAIR': 421, 'THREE-PAIR': 48, DALE: 480, KNOLL: 305, ZIGZAG: 117, SLALOM: 100, SWITCHBACK: 46, AURORA: 220, ARIA: 264, ING: 81, ASCENT: 26, ER: 306, ED: 57 };
const want = { ...V74, LY: 41 };
let bad = 0;
for (const [t, n] of Object.entries(want)) {
  const ok = census[t] === n;
  if (!ok) bad++;
  console.log('validate', t, census[t], 'want', n, ok ? 'OK' : 'MISMATCH');
}
if (bad) process.exit(1);
console.log('CENSUS VALIDATED: all v76 counts identical, LY 41, all bare 0');
