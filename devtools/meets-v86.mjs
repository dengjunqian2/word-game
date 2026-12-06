// v86 meets: engine meets/never for ALL mechanics on the v86 dict (US added).
// Run: node devtools/meets-v86.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
const tags = det.TAGFNS.map(([, name]) => name);
function intrinsic(word) {
  const w = word.toUpperCase();
  return det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
}
const sets = {};
for (const t of tags) sets[t] = new Set();
for (const w of WORDS) {
  for (const t of intrinsic(w)) sets[t].add(w.toUpperCase());
}
for (const t of tags) {
  const others = tags.filter((x) => x !== t);
  const meets = others.filter((x) => [...sets[t]].some((w) => sets[x].has(w)));
  const never = others.filter((x) => !meets.includes(x));
  console.log(t, 'meets', meets.length, 'of', others.length, '| never:', never.join(', '));
}
console.log('total mechanics:', tags.length);
