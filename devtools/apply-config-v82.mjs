// v82: config.js changes for OR — MULT_NAMES + OR (x1.5, already applied
// by hand before the tags check; this script validates it), LEVELS_STR +3
// rows (Rotator, Phosphor, Rotor before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +or-smith/or-alley, Legend badge level 320 -> 324, MODES
// campaign desc 320 -> 324 levels.
// Run from the version dir: node devtools/apply-config-v82.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['ROTATOR', 'PHOSPHOR', 'ROTOR'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + OR (gives MULTIPLIERS.OR = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST INE OR'")) {
  console.log('MULT_NAMES already has OR (applied before tags check)');
} else if (src.includes("ER ED LY AGE IC EST INE'")) {
  src = src.replace("ER ED LY AGE IC EST INE'", "ER ED LY AGE IC EST INE OR'");
  console.log('MULT_NAMES + OR');
} else { console.error('MULT_NAMES pattern changed — check'); process.exit(1); }

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Rotator|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +or-smith/or-alley after ine-smith/ine-alley.
// NOTE: bare includes('or-smith') is a substring trap — check full lines.
if (src.includes('\nor-smith\n')) console.log('badges already present');
else {
  if (!src.includes('ine-smith\nine-alley\n')) { console.error('INE BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('ine-smith\nine-alley\n', () => 'ine-smith\nine-alley\nor-smith\nor-alley\n');
  console.log('inserted or-smith/or-alley badges');
}

// 3. Legend badge level 320 -> 323 (idempotent).
if (src.includes('legend|Finish level 323, Grand Forge')) console.log('legend already 323');
else {
  if (src.includes('legend|Finish level 324, Grand Forge')) src = src.replace('legend|Finish level 324, Grand Forge', 'legend|Finish level 323, Grand Forge');
  else if (!src.includes('legend|Finish level 320, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  else src = src.replace('legend|Finish level 320, Grand Forge', 'legend|Finish level 323, Grand Forge');
}

// 4. MODES campaign desc 320 -> 323 (idempotent).
if (src.includes("'323 themed levels")) console.log('modes desc already 323');
else {
  if (src.includes("'324 themed levels")) src = src.replace("'324 themed levels", "'323 themed levels");
  else if (!src.includes("'320 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  else src = src.replace("'320 themed levels", "'323 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v82cfg');
console.log('MULTIPLIERS.OR:', fresh.MULTIPLIERS.OR);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[322].master);
console.log('new levels:', fresh.LEVELS.slice(319, 322).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| or-smith:', fresh.BADGES.some((b) => b.id === 'or-smith'), '| or-alley:', fresh.BADGES.some((b) => b.id === 'or-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.OR !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 323) process.exit(1);
if (fresh.LEVELS[322].name !== 'Grand Forge' || fresh.LEVELS[322].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(319, 322).map((l) => l.master).join(',') !== 'ROTATOR,PHOSPHOR,ROTOR') process.exit(1);
if (fresh.BADGES.length !== 180) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v82: PASS');
