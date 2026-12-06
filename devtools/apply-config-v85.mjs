// v85: config.js changes for ET — MULT_NAMES + ET (x1.5), LEVELS_STR +3
// rows (Trebuchet, Tenet, Trumpet before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +et-smith/et-alley, Legend badge level 329 -> 332, MODES
// campaign desc 329 -> 332 levels.
// Run from the version dir: node devtools/apply-config-v85.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['TREBUCHET', 'TENET', 'TRUMPET'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + ET (gives MULTIPLIERS.ET = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST INE OR AR AL ET'")) {
  console.log('MULT_NAMES already has ET');
} else if (src.includes("ER ED LY AGE IC EST INE OR AR AL'")) {
  src = src.replace("ER ED LY AGE IC EST INE OR AR AL'", "ER ED LY AGE IC EST INE OR AR AL ET'");
  console.log('MULT_NAMES + ET');
} else { console.error('MULT_NAMES pattern changed — check'); process.exit(1); }

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Trebuchet|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +et-smith/et-alley after al-smith/al-alley.
// NOTE: bare includes('et-smith') is a substring trap — check full lines.
if (src.includes('\net-smith\n')) console.log('badges already present');
else {
  if (!src.includes('al-smith\nal-alley\n')) { console.error('AL BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('al-smith\nal-alley\n', () => 'al-smith\nal-alley\net-smith\net-alley\n');
  console.log('inserted et-smith/et-alley badges');
}

// 3. Legend badge level 329 -> 332 (idempotent).
if (src.includes('legend|Finish level 332, Grand Forge')) console.log('legend already 332');
else {
  if (!src.includes('legend|Finish level 329, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 329, Grand Forge', 'legend|Finish level 332, Grand Forge');
  console.log('legend 329 -> 332');
}

// 4. MODES campaign desc 329 -> 332 (idempotent).
if (src.includes("'332 themed levels")) console.log('modes desc already 332');
else {
  if (!src.includes("'329 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'329 themed levels", "'332 themed levels");
  console.log('modes desc 329 -> 332');
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v85cfg');
console.log('MULTIPLIERS.ET:', fresh.MULTIPLIERS.ET);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[331].master);
console.log('new levels:', fresh.LEVELS.slice(328, 331).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| et-smith:', fresh.BADGES.some((b) => b.id === 'et-smith'), '| et-alley:', fresh.BADGES.some((b) => b.id === 'et-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.ET !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 332) process.exit(1);
if (fresh.LEVELS[331].name !== 'Grand Forge' || fresh.LEVELS[331].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(328, 331).map((l) => l.master).join(',') !== 'TREBUCHET,TENET,TRUMPET') process.exit(1);
if (fresh.BADGES.length !== 186) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v85: PASS');
