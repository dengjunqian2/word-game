// v85: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v85 dict — the dict is UNCHANGED from v84, no new
// words) and write their token strings to devtools/v85-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[328..330] (Trebuchet, Tenet, Trumpet), in order, right
// before Grand Forge (index 331).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  trebuchet: 'trebuchet siege castle stone throw launch battle ancient weapon catapult moat tower wall arrow knight armor attack defend range force heavy',
  tenet: 'tenet belief faith truth rule creed code value moral ethics church hymn pure spirit lesson reason idea verse virtue honor wisdom',
  trumpet: 'trumpet brass music horn sound blast toot jazz band play note melody tune song player signal golden royal parade march herald',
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

// The 3 new levels are LEVELS[328..330] (Trebuchet, Tenet, Trumpet),
// in order, right before Grand Forge (index 331).
const newLevels = LEVELS.slice(328, 331);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'trebuchet,tenet,trumpet') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 331:', LEVELS[331].name, '| master:', LEVELS[331].master);
if (LEVELS.length !== 332 || LEVELS[331].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v85-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v85-themes.json');
