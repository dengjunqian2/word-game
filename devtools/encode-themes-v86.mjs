// v86: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v86 dict — the dict is UNCHANGED from v85, no new
// words) and write their token strings to devtools/v86-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[331..333] (Calculus, Caesious, Aqueous), in order, right
// before Grand Forge (index 334).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  calculus: 'calculus math number algebra formula equation add solve digit slope curve theorem proof square graph limit matrix ratio theory logic answer',
  caesious: 'caesious grey blue pale shade sky slate stone cloud mist smoke steel silver pearl frost winter moon dove ash color tone',
  aqueous: 'aqueous water liquid fluid wet rain ocean river lake stream clear pure drink swim drop wave tide pond pool dew mist',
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

// The 3 new levels are LEVELS[331..333] (Calculus, Caesious, Aqueous),
// in order, right before Grand Forge (index 334).
const newLevels = LEVELS.slice(331, 334);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'calculus,caesious,aqueous') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 334:', LEVELS[334].name, '| master:', LEVELS[334].master);
if (LEVELS.length !== 335 || LEVELS[334].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v86-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v86-themes.json');
