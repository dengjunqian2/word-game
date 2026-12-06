// v82: append the 3 new theme token strings to the THEMES_ARR template
// literal in words.js, BEFORE the closing backtick (the 3 new levels sit at
// indices 319-321; Grand Forge moves from 319 to 322 and is still the
// pushed MIXED_TOKENS). Replacer function only ($ trap: the token strings contain $ sequences).
import fs from 'node:fs';

const { tokens, themes } = JSON.parse(fs.readFileSync('./devtools/v82-themes.json', 'utf8'));
const path = './game/src/words.js';

let src = fs.readFileSync(path, 'utf8');
const m = src.match(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/);
if (!m) { console.error('THEMES_ARR TEMPLATE NOT FOUND'); process.exit(1); }
const lines = m[1].split('\n').filter((l) => l.length > 0);
console.log('template lines before:', lines.length);
if (lines.length === 321) {
  console.log('already in the correct final state — validating only');
} else if (lines.length === 318) {
  const add = ['rotator', 'phosphor', 'rotor'].map((t) => tokens[t]).join('\n');
  const newBody = m[1] + '\n' + add;
  src = src.replace(/const THEMES_ARR = `([\s\S]*?)`\.split\('\\n'\);/, () => 'const THEMES_ARR = `' + newBody + '`.split(\'\\n\');');
  fs.writeFileSync(path, src);
  console.log('appended 3 token lines; template lines now 321');
} else {
  console.error('UNEXPECTED TEMPLATE LINE COUNT:', lines.length); process.exit(1);
}

// Validate by importing fresh.
const fresh = await import('../game/src/words.js?v82themes');
console.log('THEMES_ARR entries:', fresh.THEMES_ARR.length);
if (fresh.THEMES_ARR.length !== 323) process.exit(1);
// The 319 old entries that stay at the same final index (0-318) decode
// byte-identical to the v81 snapshot: rebuild the v81 snapshot from the
// v81 work dir (its THEMES_ARR at the same indices).
const snap = await import('../../word-game-20261204-v81/game/src/words.js?v81snap');
let bad = 0;
for (let i = 0; i < 319; i++) {
  if (fresh.decodeTheme(fresh.THEMES_ARR[i]) !== snap.decodeTheme(snap.THEMES_ARR[i])) { console.error('OLD THEME MISMATCH', i); bad++; }
}
// The 3 new entries (319-321) decode to their lists.
for (const [j, theme] of ['rotator', 'phosphor', 'rotor'].entries()) {
  const got = fresh.decodeTheme(fresh.THEMES_ARR[319 + j]);
  if (got !== themes[theme]) { console.error('NEW THEME MISMATCH', theme, got); bad++; }
}
// Master Forge (11) and Grand Forge (322) are still MIXED_TOKENS, and
// Grand Forge still decodes to the v81 mixed list (snapshot index 319).
if (fresh.THEMES_ARR[11] !== fresh.MIXED_TOKENS) { console.error('MASTER FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.THEMES_ARR[322] !== fresh.MIXED_TOKENS) { console.error('GRAND FORGE IS NOT MIXED_TOKENS'); bad++; }
if (fresh.decodeTheme(fresh.THEMES_ARR[322]) !== snap.decodeTheme(snap.THEMES_ARR[319])) { console.error('GRAND FORGE MIXED LIST CHANGED'); bad++; }
console.log('old 319 decode-identical + new 3 decode-verify + both MIXED:', bad === 0 ? 'ALL BYTE-IDENTICAL' : bad + ' BAD');
if (bad) process.exit(1);
