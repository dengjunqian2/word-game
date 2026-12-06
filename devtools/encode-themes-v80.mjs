// v80: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v80 dict — the dict is UNCHANGED from v79, no new
// words) and write their token strings to devtools/v80-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[313..315] (Tempest, Greatest, Conquest), in order, right
// before Grand Forge (index 316).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  tempest: 'tempest storm wind rain thunder lightning gale hurricane cyclone typhoon flood wave cloud sky weather season monsoon drizzle hail snow blizzard',
  greatest: 'greatest best top first prime chief main major superb perfect ideal classic famous great mighty brave bold proud ultimate stellar golden',
  conquest: 'conquest victory triumph battle war fight crown glory empire kingdom army soldier sword shield flag honor power reign quest hero force',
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

// The 3 new levels are LEVELS[313..315] (Tempest, Greatest, Conquest),
// in order, right before Grand Forge (index 316).
const newLevels = LEVELS.slice(313, 316);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'tempest,greatest,conquest') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 316:', LEVELS[316].name, '| master:', LEVELS[316].master);
if (LEVELS.length !== 317 || LEVELS[316].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v80-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v80-themes.json');
