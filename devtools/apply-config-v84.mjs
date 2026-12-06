// v84: config.js changes for AL — MULT_NAMES + AL (x1.5), LEVELS_STR +3
// rows (Rehearsal, Celestial, Seasonal before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +al-smith/al-alley, Legend badge level 326 -> 329, MODES
// campaign desc 326 -> 329 levels.
// Run from the version dir: node devtools/apply-config-v84.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['REHEARSAL', 'CELESTIAL', 'SEASONAL'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + AL (gives MULTIPLIERS.AL = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST INE OR AR AL'")) {
  console.log('MULT_NAMES already has AL');
} else if (src.includes("ER ED LY AGE IC EST INE OR AR'")) {
  src = src.replace("ER ED LY AGE IC EST INE OR AR'", "ER ED LY AGE IC EST INE OR AR AL'");
  console.log('MULT_NAMES + AL');
} else { console.error('MULT_NAMES pattern changed — check'); process.exit(1); }

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Rehearsal|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +al-smith/al-alley after ar-smith/ar-alley.
// NOTE: bare includes('al-smith') is a substring trap — check full lines.
if (src.includes('\nal-smith\n')) console.log('badges already present');
else {
  if (!src.includes('ar-smith\nar-alley\n')) { console.error('AR BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('ar-smith\nar-alley\n', () => 'ar-smith\nar-alley\nal-smith\nal-alley\n');
  console.log('inserted al-smith/al-alley badges');
}

// 3. Legend badge level 326 -> 329 (idempotent).
if (src.includes('legend|Finish level 329, Grand Forge')) console.log('legend already 329');
else {
  if (src.includes('legend|Finish level 327, Grand Forge')) src = src.replace('legend|Finish level 327, Grand Forge', 'legend|Finish level 329, Grand Forge');
  else if (src.includes('legend|Finish level 328, Grand Forge')) src = src.replace('legend|Finish level 328, Grand Forge', 'legend|Finish level 329, Grand Forge');
  else if (!src.includes('legend|Finish level 326, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  else src = src.replace('legend|Finish level 326, Grand Forge', 'legend|Finish level 329, Grand Forge');
}

// 4. MODES campaign desc 326 -> 329 (idempotent).
if (src.includes("'329 themed levels")) console.log('modes desc already 329');
else {
  if (src.includes("'327 themed levels")) src = src.replace("'327 themed levels", "'329 themed levels");
  else if (src.includes("'328 themed levels")) src = src.replace("'328 themed levels", "'329 themed levels");
  else if (!src.includes("'326 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  else src = src.replace("'326 themed levels", "'329 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v84cfg');
console.log('MULTIPLIERS.AL:', fresh.MULTIPLIERS.AL);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[328].master);
console.log('new levels:', fresh.LEVELS.slice(325, 328).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| al-smith:', fresh.BADGES.some((b) => b.id === 'al-smith'), '| al-alley:', fresh.BADGES.some((b) => b.id === 'al-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.AL !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 329) process.exit(1);
if (fresh.LEVELS[328].name !== 'Grand Forge' || fresh.LEVELS[328].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(325, 328).map((l) => l.master).join(',') !== 'REHEARSAL,CELESTIAL,SEASONAL') process.exit(1);
if (fresh.BADGES.length !== 184) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v84: PASS');
