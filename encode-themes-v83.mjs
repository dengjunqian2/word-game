// v83: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v83 dict — the dict is UNCHANGED from v82, no new
// words) and write their token strings to devtools/v83-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[322..324] (Racecar, Streetcar, Grammar), in order, right
// before Grand Forge (index 325).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  racecar: 'racecar speed track race driver lap fast wheel engine pit stop flag win crash turn curve straight start finish champion victory',
  streetcar: 'streetcar rail track city street ride cable bell stop passenger route line turn wheel station travel journey brake motor ticket signal',
  grammar: 'grammar noun verb sentence word rule tense letter language write speak read book school lesson test correct plural phrase spelling clause',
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

// The 3 new levels are LEVELS[322..324] (Racecar, Streetcar, Grammar),
// in order, right before Grand Forge (index 325).
const newLevels = LEVELS.slice(322, 325);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'racecar,streetcar,grammar') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 325:', LEVELS[325].name, '| master:', LEVELS[325].master);
if (LEVELS.length !== 326 || LEVELS[325].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v83-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v83-themes.json');
