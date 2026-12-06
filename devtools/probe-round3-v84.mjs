// v84 round-3 suffix screen: NEVER-PROBED suffixes, probed FRESH on the v83 dict.
// Round-2 list is exhausted (v83 probe-next-v84: all 12 fail). Bar: >=20 words,
// TRUE-bare 0, max overlap <100%. Definition under test: w.length > 3 && w.endsWith(suf)
// (same length rule as ING/ER/ED/LY/AGE/IC/EST/INE/OR/AR).
// Run from the version dir: node devtools/probe-round3-v84.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';

const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
const countOf = (name) => U.filter((w) => intrinsic(w).includes(name)).length;
const known = { QUAD: 222, TRIO: 372, ER: 306, ED: 57, LY: 41, DALE: 480, AGE: 30, IC: 32, EST: 25, INE: 31, OR: 65, AR: 55 };
let ok = true;
for (const [name, want] of Object.entries(known)) {
  const got = countOf(name);
  if (got !== want) ok = false;
  console.log(`validate ${name}: got ${got} want ${want} ${got === want ? 'OK' : 'MISMATCH'}`);
}
console.log('dict size:', U.length, 'TAGFNS:', det.TAGFNS.length, 'counter validation:', ok ? 'PASS' : 'FAIL');

for (const suf of ['ATE','IVE','URE','AL','EL','IL','UM','US','ET','IT','OT','UT','AND','END','IND','OND','UND','OW','EW','AY','EY','OY']) {
  const isSuf = (w) => w.length > 3 && w.endsWith(suf);
  const words = U.filter(isSuf);
  const trueBare = words.filter((w) => intrinsic(w).length === 0);
  const oneOld = words.filter((w) => intrinsic(w).length === 1);
  const meets = new Set(); const overlap = {};
  for (const w of words) for (const t of intrinsic(w)) { meets.add(t); overlap[t] = (overlap[t] || 0) + 1; }
  const top = Object.entries(overlap).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const maxPct = words.length && top.length ? Math.round((top[0][1] / words.length) * 100) : 0;
  const byLen = {}; for (const w of words) byLen[w.length] = (byLen[w.length] || 0) + 1;
  const pass = words.length >= 20 && trueBare.length === 0 && maxPct < 100;
  console.log(`-${suf}: count ${words.length} TRUE-bare ${trueBare.length} [${trueBare.join(' ')}] exactly-1-old ${oneOld.length} meets ${meets.size}/75 byLen ${JSON.stringify(byLen)} max-overlap ${top.map(([t, n]) => t + ':' + n).join(',')} (${maxPct}%) ${pass ? 'PASS' : 'fail'}`);
  if (pass) console.log(`  words:`, words.join(' '));
}
