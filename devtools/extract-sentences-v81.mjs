// v81 extraction: newline-tolerant. Finds ALL tag sentences, alleys and
// masters lists touching an INE word (v80 dict — the README still
// carries v80 values; forge-v81.mjs re-forges them on v80 AND v81).
// Adapted from extract-sentences-v80.mjs (EST -> INE).
import fs from 'node:fs';
import * as det from '../game/src/detectors.js';
import { WORDS } from '../game/src/words.js';

const readme = fs.readFileSync('./README.md', 'utf8');
const ageSet = new Set(WORDS.filter((w) => det.isIneWord(w.toUpperCase())).map((w) => w.toUpperCase()));

// Tag sentences: allow newlines inside the tag list and between "at" and "once".
const re = /([A-Z][A-Z]{2,}) is (?:a|an) ([\s\S]*?) at\s+once \((\d+) points([^)]*)\)/g;
const found = [];
let m;
while ((m = re.exec(readme)) !== null) {
  const word = m[1];
  if (!ageSet.has(word)) continue;
  found.push({ word, tags: m[2].replace(/\s+/g, ' ').trim(), points: +m[3], qual: m[4], full: m[0].replace(/\s+/g, ' ') });
}
console.log('INE words in tag sentences:', found.length);
for (const f of found) console.log(JSON.stringify(f));

// Alleys (whitespace-tolerant: an alley can span a line break in the raw
// README — the QUINTET alley does, and the v71 first pass missed it).
const alleyRe = /The alley runs\s+([A-Z]+)\s+\((\d+)\)\s+into\s+([A-Z]+)\s+\((\d+)\)\s+into\s+([A-Z]+)\s+\((\d+)\),\s+(\d+)\s+points\s+for\s+three\s+([A-Z0-9-]+)s/g;
const alleys = [];
while ((m = alleyRe.exec(readme)) !== null) {
  const words = [m[1], m[3], m[5]];
  if (!words.some((w) => ageSet.has(w))) continue;
  alleys.push({ words, vals: [+m[2], +m[4], +m[6]], total: +m[7], mech: m[8] });
}
console.log('alleys touching an INE word:', alleys.length);
for (const a of alleys) console.log(JSON.stringify(a));

// Masters lists (3- or 4-word). NO [\s\S]*? between "masters of the" and
// "(three|four) new levels" — that wildcard spans paragraphs and merges
// adjacent lists (v70 bug: the OREGANO list was swallowed into the PLANE
// list's match). Whitespace-tolerant throughout: a list can span lines.
// The values may sit on the next line, so allow \s* only.
const mastRe = /([A-Z]+),\s+([A-Z]+)(?:,\s+([A-Z]+))?\s+and\s+([A-Z]+)\s+are the masters of the (three|four) new levels\s*\((\d+)(?:,\s+(\d+))?(?:,\s+(\d+))?\s+and\s+(\d+) points\)/g;
const masts = [];
while ((m = mastRe.exec(readme)) !== null) {
  const words = [m[1], m[2], m[3], m[4]].filter(Boolean);
  if (!words.some((w) => ageSet.has(w))) continue;
  masts.push({ words, vals: [m[6], m[7], m[8], m[9]].filter((v) => v !== undefined).map(Number), n: m[5] });
}
console.log('masters lists touching an INE word:', masts.length);
for (const a of masts) console.log(JSON.stringify(a));

// Also: every masters list in the README (for the audit: count them).
const allMast = [...readme.matchAll(/are the masters of the (three|four) new levels/g)];
console.log('total masters lists in README:', allMast.length);
fs.writeFileSync('./devtools/v81-sentence-forges.json', JSON.stringify({ found, alleys, masts }, null, 2));
