// v84: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v84 dict — the dict is UNCHANGED from v83, no new
// words) and write their token strings to devtools/v84-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[325..327] (Rehearsal, Celestial, Seasonal), in order, right
// before Grand Forge (index 328).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  rehearsal: 'rehearsal stage drama actor music choir dance play scene script singer band show song voice piano guitar violin concert theater curtain',
  celestial: 'celestial planet star comet moon galaxy nebula cosmic lunar solar orbit cosmos meteor venus mars saturn jupiter rocket space sky shine',
  seasonal: 'seasonal winter summer spring autumn fall snow rain bloom harvest holiday festive weather frost solstice equinox blossom season cycle change nature',
};
for (const [theme, list] of Object.entries(NEW_THEMES)) {
  const words = list.split(' ');
  if (words.length !== 21) { console.error(theme, 'not 21 words:', words.length); process.exit(1); }
  if (words[0] !== theme) { console.error(theme, 'first word is not the theme word'); process.exit(1); }
  if (new Set(words).size !== 21) { console.error(theme, 'duplicate words'); process.exit(1); }
  const missing = words.filter((w) => !WORDS.includes(w));
  if (missing.length) { console.error(theme, 'MISSING FROM DICT:', missing.join(',')); process.exit(1); }
  console.log(theme, ': 21 words, all in dict');
}

const encode = (listStr) => listStr.split(' ').map((w) => {
  const i = WORDS.indexOf(w);
  if (i < 0) throw new Error('not in dict: ' + w);
  return B85[Math.floor(i / 85)] + B85[i % 85];
}).join('');

const tokens = {};
for (const [theme, list] of Object.entries(NEW_THEMES)) tokens[theme] = encode(list);
console.log('tokens:', JSON.stringify(tokens));

// The 3 new levels are LEVELS[325..327] (Rehearsal, Celestial, Seasonal),
// in order, right before Grand Forge (index 328).
const newLevels = LEVELS.slice(325, 328);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'rehearsal,celestial,seasonal') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 328:', LEVELS[328].name, '| master:', LEVELS[328].master);
if (LEVELS.length !== 329 || LEVELS[328].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v84-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v84-themes.json');
