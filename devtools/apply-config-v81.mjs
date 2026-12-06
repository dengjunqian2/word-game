// v81: config.js changes for INE — MULT_NAMES + INE (x1.5), LEVELS_STR +3
// rows (Examine, Magazine, Medicine before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +ine-smith/ine-alley, Legend badge level 317 -> 320, MODES
// campaign desc 317 -> 320 levels.
// Run from the version dir: node devtools/apply-config-v81.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['EXAMINE', 'MAGAZINE', 'MEDICINE'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + INE (gives MULTIPLIERS.INE = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST'")) {
  src = src.replace("ER ED LY AGE IC EST'", "ER ED LY AGE IC EST INE'");
  console.log('MULT_NAMES + INE');
} else console.log('MULT_NAMES already has INE (or pattern changed — check)');

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Examine|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +ine-smith/ine-alley after est-smith/est-alley.
// NOTE: bare includes('ine-smith') is a substring trap — 'medicine-smith'
// would contain it if it existed; anchor on full lines anyway.
if (src.includes('\nine-smith\n')) console.log('badges already present');
else {
  if (!src.includes('est-smith\nest-alley\n')) { console.error('EST BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('est-smith\nest-alley\n', () => 'est-smith\nest-alley\nine-smith\nine-alley\n');
  console.log('inserted ine-smith/ine-alley badges');
}

// 3. Legend badge level 317 -> 320 (idempotent).
if (src.includes('legend|Finish level 320, Grand Forge')) console.log('legend already 320');
else {
  if (!src.includes('legend|Finish level 317, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 317, Grand Forge', 'legend|Finish level 320, Grand Forge');
}

// 4. MODES campaign desc 317 -> 320 (idempotent).
if (src.includes("'320 themed levels")) console.log('modes desc already 320');
else {
  if (!src.includes("'317 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'317 themed levels", "'320 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v81cfg');
console.log('MULTIPLIERS.INE:', fresh.MULTIPLIERS.INE);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[319].master);
console.log('new levels:', fresh.LEVELS.slice(316, 319).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| ine-smith:', fresh.BADGES.some((b) => b.id === 'ine-smith'), '| ine-alley:', fresh.BADGES.some((b) => b.id === 'ine-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.INE !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 320) process.exit(1);
if (fresh.LEVELS[319].name !== 'Grand Forge' || fresh.LEVELS[319].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(316, 319).map((l) => l.master).join(',') !== 'EXAMINE,MAGAZINE,MEDICINE') process.exit(1);
if (fresh.BADGES.length !== 178) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v81: PASS');
