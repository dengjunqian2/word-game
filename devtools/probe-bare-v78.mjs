// v78: TRUE bare check for the six round-2 passers. Census bare = a word
// whose ONLY tag after adding the new mechanic is the new mechanic, i.e.
// it meets ZERO of the current 69 mechanics. The round-2 probe counted
// words meeting exactly 1 old mechanic (a different number) — verify here.
// Run: node devtools/probe-bare-v78.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';

const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);

for (const suf of ['EST', 'AGE', 'IC', 'OR', 'AR', 'INE']) {
  const words = U.filter((w) => w.length > suf.length && w.endsWith(suf));
  const zeroOld = words.filter((w) => intrinsic(w).length === 0);
  const oneOld = words.filter((w) => intrinsic(w).length === 1);
  console.log(`-${suf}: count ${words.length} | TRUE-bare (0 old tags): ${zeroOld.length} [${zeroOld.join(' ')}] | exactly-1-old: ${oneOld.length} [${oneOld.join(' ')}]`);
}
// Sanity: LY and ED true-bare on the current dict (must be 0, per v77 census).
for (const [name, fn] of [['LY', (w) => w.length > 2 && w.endsWith('LY')], ['ED', (w) => w.length > 2 && w.endsWith('ED')]]) {
  const words = U.filter(fn);
  const zeroOld = words.filter((w) => intrinsic(w).filter((t) => t !== name).length === 0);
  console.log(`${name}: count ${words.length} | TRUE-bare (0 other tags): ${zeroOld.length} [${zeroOld.join(' ')}]`);
}
