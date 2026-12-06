// v84 candidate screen: remaining v78 round-2 suffixes, probed FRESH on the v83 dict.
// Done already: EST, AGE, IC, INE, OR, AR. Rejected v78: -NESS, -TION.
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
for (const suf of ['FUL','MENT','IGHT','ACK','IST','ANCE','ISH','ABLE','ADE','EEN','ICK','ASH']) {
  const isSuf = (w) => w.length > suf.length && w.endsWith(suf);
  const words = U.filter(isSuf);
  const bare = words.filter((w) => intrinsic(w).length === 1);
  const meets = new Set(); const overlap = {};
  for (const w of words) for (const t of intrinsic(w)) { meets.add(t); overlap[t] = (overlap[t] || 0) + 1; }
  const top = Object.entries(overlap).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const maxPct = words.length ? Math.round((top[0][1] / words.length) * 100) : 0;
  const byLen = {}; for (const w of words) byLen[w.length] = (byLen[w.length] || 0) + 1;
  const pass = words.length >= 20 && bare.length === 0 && maxPct < 100;
  console.log(`-${suf}: count ${words.length} bare ${bare.length} meets ${meets.size}/75 byLen ${JSON.stringify(byLen)} max-overlap ${top.map(([t, n]) => t + ':' + n).join(',')} (${maxPct}%) ${pass ? 'PASS' : 'fail'}`);
  if (pass) console.log(`  words:`, words.join(' '));
}
