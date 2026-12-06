// v83: append the 3 new theme token strings to the THEMES_ARR template
// literal in words.js, BEFORE the closing backtick (the 3 new levels sit at
// indices 322-324; Grand Forge moves from 322 to 325 and is still the
// pushed MIXED_TOKENS). Replacer function only ($ trap: the token strings contain $ sequences).
import fs from 'node:fs';

const { tokens, themes } = JSON.parse(fs.readFileSync('./devtools/v83-themes.json', 'utf8'));
const path = './game/src/words.js';

let src = fs.readFileSync(path, 'utf8');
const m = src.match(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/);
if (!m) { console.error('THEMES_ARR TEMPLATE NOT FOUND'); process.exit(1); }
const lines = m[1].split('\n').filter((l) => l.length > 0);
console.log('template lines before:', lines.length);
if (lines.length === 324) {
  console.log('already in the correct final state — validating only');
} else if (lines.length === 321) {
  const add = ['racecar', 'streetcar', 'grammar'].map((t) => tokens[t]).join('\n');
  const newBody = m[1] + '\n' + add;
  src = src.replace(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/, () => 'const THEMES_ARR = `' + newBody + '`.split(\'\\n\');');
  fs.writeFileSync(path, src);
  console.log('appended 3 token lines; template lines now 324');
} else {
  console.error('UNEXPECTED TEMPLATE LINE COUNT:', lines.length); process.exit(1);
}

// Validate by importing fresh.
const fresh = await import('../game/src/words.js?v83themes');
console.log('THEMES_ARR entries:', fresh.THEMES_ARR.length);
if (fresh.THEMES_ARR.length !== 326) process.exit(1);
// The 322 old entries that stay at the same final index (0-321) decode
// byte-identical to the v82 snapshot: rebuild the v82 snapshot from the
// v82 work dir (its THEMES_ARR at the same indices).
const snap = await import('../../word-game-20261204-v82/game/src/words.js?v82snap');
let bad = 0;
for (let i = 0; i < 322; i++) {
  if (fresh.decodeTheme(fresh.THEMES_ARR[i]) !== snap.decodeTheme(snap.THEMES_ARR[i])) { console.error('OLD THEME MISMATCH', i); bad++; }
}
// The 3 new entries (322-324) decode to their lists.
for (const [j, theme] of ['racecar', 'streetcar', 'grammar'].entries()) {
  const got = fresh.decodeTheme(fresh.THEMES_ARR[322 + j]);
  if (got !== themes[theme]) { console.error('NEW THEME MISMATCH', theme, got); bad++; }
}
// Master Forge (11) and Grand Forge (325) are still MIXED_TOKENS, and
// Grand Forge still decodes to the v82 mixed list (snapshot index 322).
if (fresh.THEMES_ARR[11] !== fresh.MIXED_TOKENS) { console.error('MASTER FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.THEMES_ARR[325] !== fresh.MIXED_TOKENS) { console.error('GRAND FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.decodeTheme(fresh.THEMES_ARR[325]) !== snap.decodeTheme(snap.THEMES_ARR[322])) { console.error('GRAND FORGE MIXED LIST CHANGED'); bad++; }
console.log('old 322 decode-identical + new 3 decode-verify + both MIXED:', bad === 0 ? 'ALL BYTE-IDENTICAL' : bad + ' BAD');
if (bad) process.exit(1);
