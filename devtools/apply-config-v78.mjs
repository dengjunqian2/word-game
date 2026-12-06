// v78: config.js changes for AGE — LEVELS_STR +3 rows (Average, Language,
// Engage before Grand Forge; master tokens encoder-computed from live WORDS
// indices, never hand-computed), BADGES_RAW +age-smith/age-alley, Legend
// badge level 308 -> 311, MODES campaign desc 308 -> 311 levels.
// Run from the version dir: node devtools/apply-config-v78.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['AVERAGE', 'LANGUAGE', 'ENGAGE'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Average|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +age-smith/age-alley after ly-alley.
if (src.includes('age-smith')) console.log('badges already present');
else {
  if (!src.includes('ly-smith\nly-alley\n')) { console.error('LY BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('ly-smith\nly-alley\n', () => 'ly-smith\nly-alley\nage-smith\nage-alley\n');
  console.log('inserted age-smith/age-alley badges');
}

// 3. Legend badge level 308 -> 311 (idempotent).
if (src.includes('legend|Finish level 311, Grand Forge')) console.log('legend already 311');
else {
  if (!src.includes('legend|Finish level 308, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 308, Grand Forge', 'legend|Finish level 311, Grand Forge');
}

// 4. MODES campaign desc 308 -> 311 (idempotent).
if (src.includes("'311 themed levels")) console.log('modes desc already 311');
else {
  if (!src.includes("'308 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'308 themed levels", "'311 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v78cfg');
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[310].master);
console.log('new levels:', fresh.LEVELS.slice(307, 310).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| age-smith:', fresh.BADGES.some((b) => b.id === 'age-smith'), '| age-alley:', fresh.BADGES.some((b) => b.id === 'age-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.LEVELS.length !== 311) process.exit(1);
if (fresh.LEVELS[310].name !== 'Grand Forge' || fresh.LEVELS[310].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(307, 310).map((l) => l.master).join(',') !== 'AVERAGE,LANGUAGE,ENGAGE') process.exit(1);
if (fresh.BADGES.length !== 172) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v78: PASS');
