// v78: append the 3 new theme token strings to the THEMES_ARR template
// literal in words.js, BEFORE the closing backtick (the 3 new levels sit at
// indices 307-309; Grand Forge moves from 307 to 310 and is still the
// pushed MIXED_TOKENS). Replacer function only ($ trap: the token strings contain $ sequences).
import fs from 'node:fs';

const { tokens, themes } = JSON.parse(fs.readFileSync('./devtools/v78-themes.json', 'utf8'));
const path = './game/src/words.js';

let src = fs.readFileSync(path, 'utf8');
const m = src.match(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/);
if (!m) { console.error('THEMES_ARR TEMPLATE NOT FOUND'); process.exit(1); }
const lines = m[1].split('\n').filter((l) => l.length > 0);
console.log('template lines before:', lines.length);
if (lines.length === 309) {
  console.log('already in the correct final state — validating only');
} else if (lines.length === 306) {
  const add = ['average', 'language', 'engage'].map((t) => tokens[t]).join('\n');
  const newBody = m[1] + '\n' + add;
  src = src.replace(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/, () => 'const THEMES_ARR = `' + newBody + '`.split(\'\\n\');');
  fs.writeFileSync(path, src);
  console.log('appended 3 token lines; template lines now 309');
} else {
  console.error('UNEXPECTED TEMPLATE LINE COUNT:', lines.length); process.exit(1);
}

// Validate by importing fresh.
const fresh = await import('../game/src/words.js?v78themes');
console.log('THEMES_ARR entries:', fresh.THEMES_ARR.length);
if (fresh.THEMES_ARR.length !== 311) process.exit(1);
// The 307 old entries that stay at the same final index (0-306) decode
// byte-identical to the v77 snapshot: rebuild the v77 snapshot from the
// v77 work dir (its THEMES_ARR at the same indices).
const snap = await import('../../word-game-20261204-v77/game/src/words.js?v77snap');
let bad = 0;
for (let i = 0; i < 307; i++) {
  if (fresh.decodeTheme(fresh.THEMES_ARR[i]) !== snap.decodeTheme(snap.THEMES_ARR[i])) { console.error('OLD THEME MISMATCH', i); bad++; }
}
// The 3 new entries (307-309) decode to their lists.
for (const [j, theme] of ['average', 'language', 'engage'].entries()) {
  const got = fresh.decodeTheme(fresh.THEMES_ARR[307 + j]);
  if (got !== themes[theme]) { console.error('NEW THEME MISMATCH', theme, got); bad++; }
}
// Master Forge (11) and Grand Forge (310) are still MIXED_TOKENS, and
// Grand Forge still decodes to the v77 mixed list (snapshot index 307).
if (fresh.THEMES_ARR[11] !== fresh.MIXED_TOKENS) { console.error('MASTER FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.THEMES_ARR[310] !== fresh.MIXED_TOKENS) { console.error('GRAND FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.decodeTheme(fresh.THEMES_ARR[310]) !== snap.decodeTheme(snap.THEMES_ARR[307])) { console.error('GRAND FORGE MIXED LIST CHANGED'); bad++; }
console.log('old 307 decode-identical + new 3 decode-verify + both MIXED:', bad === 0 ? 'ALL BYTE-IDENTICAL' : bad + ' BAD');
if (bad) process.exit(1);
