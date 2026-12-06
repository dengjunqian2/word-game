// v83: config.js changes for AR — MULT_NAMES + AR (x1.5), LEVELS_STR +3
// rows (Racecar, Streetcar, Grammar before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +ar-smith/ar-alley, Legend badge level 323 -> 326, MODES
// campaign desc 323 -> 326 levels.
// Run from the version dir: node devtools/apply-config-v83.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['RACECAR', 'STREETCAR', 'GRAMMAR'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + AR (gives MULTIPLIERS.AR = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST INE OR AR'")) {
  console.log('MULT_NAMES already has AR');
} else if (src.includes("ER ED LY AGE IC EST INE OR'")) {
  src = src.replace("ER ED LY AGE IC EST INE OR'", "ER ED LY AGE IC EST INE OR AR'");
  console.log('MULT_NAMES + AR');
} else { console.error('MULT_NAMES pattern changed — check'); process.exit(1); }

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Racecar|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +ar-smith/ar-alley after or-smith/or-alley.
// NOTE: bare includes('ar-smith') is a substring trap — check full lines.
if (src.includes('\nar-smith\n')) console.log('badges already present');
else {
  if (!src.includes('or-smith\nor-alley\n')) { console.error('OR BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('or-smith\nor-alley\n', () => 'or-smith\nor-alley\nar-smith\nar-alley\n');
  console.log('inserted ar-smith/ar-alley badges');
}

// 3. Legend badge level 323 -> 326 (idempotent).
if (src.includes('legend|Finish level 326, Grand Forge')) console.log('legend already 326');
else {
  if (src.includes('legend|Finish level 327, Grand Forge')) src = src.replace('legend|Finish level 327, Grand Forge', 'legend|Finish level 326, Grand Forge');
  else if (src.includes('legend|Finish level 324, Grand Forge')) src = src.replace('legend|Finish level 324, Grand Forge', 'legend|Finish level 326, Grand Forge');
  else if (!src.includes('legend|Finish level 323, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  else src = src.replace('legend|Finish level 323, Grand Forge', 'legend|Finish level 326, Grand Forge');
}

// 4. MODES campaign desc 323 -> 326 (idempotent).
if (src.includes("'326 themed levels")) console.log('modes desc already 326');
else {
  if (src.includes("'327 themed levels")) src = src.replace("'327 themed levels", "'326 themed levels");
  else if (src.includes("'324 themed levels")) src = src.replace("'324 themed levels", "'326 themed levels");
  else if (!src.includes("'323 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  else src = src.replace("'323 themed levels", "'326 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v83cfg');
console.log('MULTIPLIERS.AR:', fresh.MULTIPLIERS.AR);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[325].master);
console.log('new levels:', fresh.LEVELS.slice(322, 325).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| ar-smith:', fresh.BADGES.some((b) => b.id === 'ar-smith'), '| ar-alley:', fresh.BADGES.some((b) => b.id === 'ar-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.AR !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 326) process.exit(1);
if (fresh.LEVELS[325].name !== 'Grand Forge' || fresh.LEVELS[325].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(322, 325).map((l) => l.master).join(',') !== 'RACECAR,STREETCAR,GRAMMAR') process.exit(1);
if (fresh.BADGES.length !== 182) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v83: PASS');
