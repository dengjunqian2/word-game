// v86: config.js changes for US — MULT_NAMES + US (x1.5), LEVELS_STR +3
// rows (Calculus, Caesious, Aqueous before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +us-smith/us-alley, Legend badge level 332 -> 335, MODES
// campaign desc 332 -> 335 levels.
// Run from the version dir: node devtools/apply-config-v86.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['CALCULUS', 'CAESIOUS', 'AQUEOUS'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + US (gives MULTIPLIERS.US = 1.5 automatically).
if (src.includes("ER ED LY AGE IC EST INE OR AR AL ET US'")) {
  console.log('MULT_NAMES already has US');
} else if (src.includes("ER ED LY AGE IC EST INE OR AR AL ET'")) {
  src = src.replace("ER ED LY AGE IC EST INE OR AR AL ET'", "ER ED LY AGE IC EST INE OR AR AL ET US'");
  console.log('MULT_NAMES + US');
} else { console.error('MULT_NAMES pattern changed — check'); process.exit(1); }

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Calculus|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +us-smith/us-alley after et-smith/et-alley.
// NOTE: bare includes('us-smith') is a substring trap — check full lines.
if (src.includes('\nus-smith\n')) console.log('badges already present');
else {
  if (!src.includes('et-smith\net-alley\n')) { console.error('ET BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('et-smith\net-alley\n', () => 'et-smith\net-alley\nus-smith\nus-alley\n');
  console.log('inserted us-smith/us-alley badges');
}

// 3. Legend badge level 332 -> 335 (idempotent).
if (src.includes('legend|Finish level 335, Grand Forge')) console.log('legend already 335');
else {
  if (!src.includes('legend|Finish level 332, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 332, Grand Forge', 'legend|Finish level 335, Grand Forge');
  console.log('legend 332 -> 335');
}

// 4. MODES campaign desc 332 -> 335 (idempotent).
if (src.includes("'335 themed levels")) console.log('modes desc already 335');
else {
  if (!src.includes("'332 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'332 themed levels", "'335 themed levels");
  console.log('modes desc 332 -> 335');
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v86cfg');
console.log('MULTIPLIERS.US:', fresh.MULTIPLIERS.US);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[334].master);
console.log('new levels:', fresh.LEVELS.slice(331, 334).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| us-smith:', fresh.BADGES.some((b) => b.id === 'us-smith'), '| us-alley:', fresh.BADGES.some((b) => b.id === 'us-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.US !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 335) process.exit(1);
if (fresh.LEVELS[334].name !== 'Grand Forge' || fresh.LEVELS[334].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(331, 334).map((l) => l.master).join(',') !== 'CALCULUS,CAESIOUS,AQUEOUS') process.exit(1);
if (fresh.BADGES.length !== 188) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v86: PASS');
