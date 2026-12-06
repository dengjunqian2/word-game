// v79: config.js changes for IC — MULT_NAMES + IC (x1.5), LEVELS_STR +3
// rows (Tectonic, Clinic, Critic before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +ic-smith/ic-alley, Legend badge level 311 -> 314, MODES
// campaign desc 311 -> 314 levels.
// Run from the version dir: node devtools/apply-config-v79.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['TECTONIC', 'CLINIC', 'CRITIC'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + IC (gives MULTIPLIERS.IC = 1.5 automatically).
if (src.includes("ER ED LY AGE'")) {
  src = src.replace("ER ED LY AGE'", "ER ED LY AGE IC'");
  console.log('MULT_NAMES + IC');
} else console.log('MULT_NAMES already has IC (or pattern changed — check)');

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Tectonic|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +ic-smith/ic-alley after age-alley.
if (src.includes('ic-smith')) console.log('badges already present');
else {
  if (!src.includes('age-smith\nage-alley\n')) { console.error('AGE BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('age-smith\nage-alley\n', () => 'age-smith\nage-alley\nic-smith\nic-alley\n');
  console.log('inserted ic-smith/ic-alley badges');
}

// 3. Legend badge level 311 -> 314 (idempotent).
if (src.includes('legend|Finish level 314, Grand Forge')) console.log('legend already 314');
else {
  if (!src.includes('legend|Finish level 311, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 311, Grand Forge', 'legend|Finish level 314, Grand Forge');
}

// 4. MODES campaign desc 311 -> 314 (idempotent).
if (src.includes("'314 themed levels")) console.log('modes desc already 314');
else {
  if (!src.includes("'311 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'311 themed levels", "'314 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v79cfg');
console.log('MULTIPLIERS.IC:', fresh.MULTIPLIERS.IC);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[313].master);
console.log('new levels:', fresh.LEVELS.slice(310, 313).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| ic-smith:', fresh.BADGES.some((b) => b.id === 'ic-smith'), '| ic-alley:', fresh.BADGES.some((b) => b.id === 'ic-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.IC !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 314) process.exit(1);
if (fresh.LEVELS[313].name !== 'Grand Forge' || fresh.LEVELS[313].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(310, 313).map((l) => l.master).join(',') !== 'TECTONIC,CLINIC,CRITIC') process.exit(1);
if (fresh.BADGES.length !== 174) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v79: PASS');
