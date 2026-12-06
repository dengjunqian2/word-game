// Verify Daily Forge masters for v86: uniqueness, HEX at 338, HOAX at 339,
// new masters in the dictionary and <= 9 letters.
// Adapted from verify-daily-v74.mjs.
import { LEVELS, DAILY_MASTERS } from '../game/src/config.js';
import { WORDS } from '../game/src/words.js';

console.log('DAILY count:', DAILY_MASTERS.length, '| LEVELS:', LEVELS.length);
const uniq = new Set(DAILY_MASTERS);
console.log('daily unique:', uniq.size === DAILY_MASTERS.length, `(${uniq.size}/${DAILY_MASTERS.length})`);
console.log('daily dupes:', DAILY_MASTERS.length - uniq.size);
console.log('DAILY[337] (#338):', DAILY_MASTERS[337], '| DAILY[338] (#339):', DAILY_MASTERS[338]);
console.log('HEX 0-based index:', DAILY_MASTERS.indexOf('HEX'), '| HOAX 0-based index:', DAILY_MASTERS.indexOf('HOAX'));
const newDaily = DAILY_MASTERS.slice(-3);
console.log('new daily masters:', newDaily.join(', '));
// WORDS is lowercase — compare case-insensitively (v74's raw check is a
// case bug: it flags every uppercase master as "not in dict").
const upper = new Set(WORDS.map((w) => w.toUpperCase()));
console.log('new daily masters in dict (case-insensitive):', newDaily.map((m) => upper.has(m)));
console.log('new daily masters <=9 letters:', newDaily.map((m) => m.length <= 9));
console.log('last 4 levels:', LEVELS.slice(-4).map((l) => l.name + '=' + l.master).join(', '));
console.log('levels masters unique:', new Set(LEVELS.map((l) => l.master)).size === LEVELS.length);
