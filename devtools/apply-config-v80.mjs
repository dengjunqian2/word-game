// v80: config.js changes for EST — MULT_NAMES + EST (x1.5), LEVELS_STR +3
// rows (Tempest, Greatest, Conquest before Grand Forge; master tokens
// encoder-computed from live WORDS indices, never hand-computed),
// BADGES_RAW +est-smith/est-alley, Legend badge level 314 -> 317, MODES
// campaign desc 314 -> 317 levels.
// Run from the version dir: node devtools/apply-config-v80.mjs
import fs from 'node:fs';
import { WORDS, B85 } from '../game/src/words.js';

const NEW = ['TEMPEST', 'GREATEST', 'CONQUEST'];
const tokens = {};
for (const w of NEW) {
  const i = WORDS.indexOf(w.toLowerCase());
  if (i < 0) throw new Error('not in dict: ' + w);
  tokens[w] = '@' + B85[Math.floor(i / 85)] + B85[i % 85];
  console.log(w, 'WORDS idx', i, 'token', tokens[w]);
}

const path = './game/src/config.js';
let src = fs.readFileSync(path, 'utf8');

// 0. MULT_NAMES + EST (gives MULTIPLIERS.EST = 1.5 automatically).
if (src.includes("ER ED LY AGE IC'")) {
  src = src.replace("ER ED LY AGE IC'", "ER ED LY AGE IC EST'");
  console.log('MULT_NAMES + EST');
} else console.log('MULT_NAMES already has EST (or pattern changed — check)');

// 1. LEVELS_STR rows before Grand Forge (theme defaults to lowercase name).
const gf = 'Grand Forge|mixed|@q1|12|210`;';
if (!src.includes(gf)) { console.error('GRAND FORGE ROW NOT FOUND'); process.exit(1); }
if (src.includes('Tempest|@')) { console.log('LEVELS rows already present — validating only'); }
else {
  const rows = NEW.map((w) => `${w[0] + w.slice(1).toLowerCase()}|${tokens[w]}`).join('\n') + '\n';
  src = src.replace(gf, () => rows + gf);
  console.log('inserted LEVELS rows:', rows.trim().split('\n').join(' ; '));
}

// 2. BADGES_RAW +est-smith/est-alley after ic-smith/ic-alley.
// NOTE: bare includes('est-smith') is a substring trap — 'nest-smith'
// contains it. Anchor on full lines.
if (src.includes('\nest-smith\n')) console.log('badges already present');
else {
  if (!src.includes('ic-smith\nic-alley\n')) { console.error('IC BADGE ROWS NOT FOUND'); process.exit(1); }
  src = src.replace('ic-smith\nic-alley\n', () => 'ic-smith\nic-alley\nest-smith\nest-alley\n');
  console.log('inserted est-smith/est-alley badges');
}

// 3. Legend badge level 314 -> 317 (idempotent).
if (src.includes('legend|Finish level 317, Grand Forge')) console.log('legend already 317');
else {
  if (!src.includes('legend|Finish level 314, Grand Forge')) { console.error('LEGEND ROW NOT FOUND'); process.exit(1); }
  src = src.replace('legend|Finish level 314, Grand Forge', 'legend|Finish level 317, Grand Forge');
}

// 4. MODES campaign desc 314 -> 317 (idempotent).
if (src.includes("'317 themed levels")) console.log('modes desc already 317');
else {
  if (!src.includes("'314 themed levels")) { console.error('MODES DESC NOT FOUND'); process.exit(1); }
  src = src.replace("'314 themed levels", "'317 themed levels");
}

fs.writeFileSync(path, src);

// Validate by importing fresh.
const fresh = await import('../game/src/config.js?v80cfg');
console.log('MULTIPLIERS.EST:', fresh.MULTIPLIERS.EST);
console.log('LEVELS total:', fresh.LEVELS.length, '| Grand Forge idx:', fresh.LEVELS.findIndex((l) => l.name === 'Grand Forge'), '| master:', fresh.LEVELS[316].master);
console.log('new levels:', fresh.LEVELS.slice(313, 316).map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
console.log('BADGES total:', fresh.BADGES.length, '| est-smith:', fresh.BADGES.some((b) => b.id === 'est-smith'), '| est-alley:', fresh.BADGES.some((b) => b.id === 'est-alley'));
console.log('legend desc:', fresh.BADGES.find((b) => b.id === 'legend').desc);
console.log('campaign desc:', fresh.MODES.campaign.desc);
if (fresh.MULTIPLIERS.EST !== 1.5) process.exit(1);
if (fresh.LEVELS.length !== 317) process.exit(1);
if (fresh.LEVELS[316].name !== 'Grand Forge' || fresh.LEVELS[316].master !== 'WORDSMITH') process.exit(1);
if (fresh.LEVELS.slice(313, 316).map((l) => l.master).join(',') !== 'TEMPEST,GREATEST,CONQUEST') process.exit(1);
if (fresh.BADGES.length !== 176) { console.error('BADGES COUNT WRONG:', fresh.BADGES.length); process.exit(1); }
console.log('CONFIG v80: PASS');
