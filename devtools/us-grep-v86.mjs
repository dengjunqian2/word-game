// v86: COMPLETE grep over ALL 54 US words in the README and the play-test
// file — grep-to-file, never truncated output. Finds every forging of a US
// word outside the new US section (the v80 STAIR / v81 FUSE+REACH / v82
// SLALOM / v84 TROUGH+BENGAL+CAPITAL lesson). Lowercase dict words are
// uppercased AFTER filtering (v84 lowercase bug: endsWith('AL') on
// lowercase matched nothing).
// Run: node devtools/us-grep-v86.mjs
import fs from 'node:fs';
import * as det from '../game/src/detectors.js';
import { WORDS } from '../game/src/words.js';
const us = WORDS.map((w) => w.toUpperCase()).filter((w) => det.isUsWord(w));
console.log('US words:', us.length);
const readme = fs.readFileSync('./README.md', 'utf8');
const playtest = fs.readFileSync('./devtools/playtest.cjs', 'utf8');
const out = [];
for (const w of us) {
  const inReadme = [...readme.matchAll(new RegExp(`\\b${w}\\b`, 'g'))].length;
  const inPlay = [...playtest.matchAll(new RegExp(`\\b${w}\\b`, 'g'))].length;
  if (inReadme || inPlay) out.push(`${w}: README ${inReadme} | playtest ${inPlay}`);
}
console.log('US words appearing in README or playtest:', out.length);
console.log(out.join('\n'));
fs.writeFileSync('./devtools/us-grep-v86.txt', out.join('\n') + '\n');
console.log('wrote devtools/us-grep-v86.txt');
