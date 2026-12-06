// v76: append DAILY_IDX suffix tokens for the new level masters — ONLY
// the ones NOT already in the pool. DEIFIED (idx 146) and DEVELOPED (idx
// 424) were already Daily words, so appending them would duplicate; only
// ADDRESSED is new. DAILY_IDX lives in config.js; computes the 2-char
// base-85 tokens from the live WORDS indices — never hand-computed.
// Replacer function only ($ trap: the token string contains $ and %
// sequences). No DAILY comment append this version — the suffix ledger
// lives in devtools/apply-daily-vNN.mjs + logs and in VERIFICATION.md.
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';
import { DAILY_MASTERS } from '../game/src/config.js';

const NEW = ['DEIFIED', 'DEVELOPED', 'ADDRESSED'];
const before = DAILY_MASTERS.length;
console.log('DAILY before:', before, '| HEX:', DAILY_MASTERS[338], '| HOAX:', DAILY_MASTERS[339]);
const toAdd = NEW.filter((w) => !DAILY_MASTERS.includes(w));
console.log('already in pool (skipped):', NEW.filter((w) => DAILY_MASTERS.includes(w)).join(',') || 'none');
console.log('appending:', toAdd.join(',') || 'none');
const suffix = toAdd.map((w) => {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  return B85[Math.floor(i / 85)] + B85[i % 85];
}).join('');
console.log('suffix tokens:', suffix, '| indices:', toAdd.map((w) => WORDS.indexOf(w.toLowerCase())).join(','));

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');
const m = src.match(/const DAILY_IDX = '([^']+)'/);
if (!m) { console.error('DAILY_IDX NOT FOUND'); process.exit(1); }
console.log('old DAILY_IDX chars:', m[1].length, '(want 996 = 498 x 2)');
if (m[1].length === 998 && m[1].endsWith(suffix)) {
  console.log('already applied — validating only');
} else if (m[1].length !== 996) {
  console.error('OLD DAILY_IDX LENGTH WRONG'); process.exit(1);
} else {
  src = src.replace(/const DAILY_IDX = '[^']+'/, () => `const DAILY_IDX = '${m[1]}${suffix}'`);
  fs.writeFileSync(path, src);
}

// Validate by importing the module fresh (cache-bust via query string).
const fresh = await import('../game/src/config.js?v76daily');
console.log('DAILY after:', fresh.DAILY_MASTERS.length, '| last 3:', fresh.DAILY_MASTERS.slice(-3).join(','));
console.log('HEX preserved:', fresh.DAILY_MASTERS[338] === 'HEX', '| HOAX preserved:', fresh.DAILY_MASTERS[339] === 'HOAX');
const dupes = fresh.DAILY_MASTERS.filter((w, i) => fresh.DAILY_MASTERS.indexOf(w) !== i);
console.log('dupes:', dupes.length === 0 ? 'none' : dupes.join(','));
if (fresh.DAILY_MASTERS.length !== 499 || dupes.length) process.exit(1);
console.log('DAILY 499 unique, HEX 338, HOAX 339: PASS');
