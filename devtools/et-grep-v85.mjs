// v85 complete ET grep: every ET word's every occurrence in README.md and
// in devtools/playtest.cjs (the v84 play-test, before regeneration).
// Writes devtools/et-grep-v85.txt and devtools/et-grep-playtest-v85.txt —
// read the FILES and confirm the tail (never trust a truncated grep).
// Filter lowercase dict words, uppercase after (v84 lowercase bug).
import fs from 'node:fs';
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';

const ets = WORDS.filter((w) => det.isEtWord(w.toUpperCase())).map((w) => w.toUpperCase());
console.log('ET words:', ets.length);

const readme = fs.readFileSync('./README.md', 'utf8').split('\n');
const out = [];
for (const w of ets) {
  const re = new RegExp(`\\b${w}\\b`);
  readme.forEach((line, i) => {
    if (re.test(line)) out.push(`L${i + 1} ${w}: ${line.slice(0, 220)}`);
  });
}
fs.writeFileSync('./devtools/et-grep-v85.txt', out.join('\n') + '\n');
console.log('README hits:', out.length, '-> devtools/et-grep-v85.txt');

const pt = fs.readFileSync('./devtools/playtest.cjs', 'utf8').split('\n');
const out2 = [];
for (const w of ets) {
  const re = new RegExp(`\\b${w}\\b`);
  pt.forEach((line, i) => {
    if (re.test(line)) out2.push(`${w} :: L${i + 1} :: ${line.slice(0, 200)}`);
  });
}
fs.writeFileSync('./devtools/et-grep-playtest-v85.txt', out2.join('\n') + '\n');
console.log('playtest hits:', out2.length, '-> devtools/et-grep-playtest-v85.txt');
