// v76: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v76 dict — the dict is UNCHANGED from v75, no new
// words) and write their token strings to devtools/v76-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[301..303] (Deified, Developed, Addressed), in order, right
// before Grand Forge (index 304).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  deified: 'deified god king gold light star power royal magic praise glory angel bless temple altar faith spirit myth legend hero crown',
  developed: 'developed grow build design create make form shape plan fresh advance turn expand ready improve modern system work craft change clear',
  addressed: 'addressed letter mail send speak talk write note call name place home street post stamp box card word voice crowd paper',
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

// The 3 new levels are LEVELS[301..303] (Deified, Developed, Addressed),
// in order, right before Grand Forge (index 304).
const newLevels = LEVELS.slice(301, 304);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'deified,developed,addressed') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 304:', LEVELS[304].name, '| master:', LEVELS[304].master);
if (LEVELS.length !== 305 || LEVELS[304].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v76-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v76-themes.json');
