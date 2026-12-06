// v81: encode the 3 new level themes (21 words each, first word = theme
// word, all in the v81 dict — the dict is UNCHANGED from v80, no new
// words) and write their token strings to devtools/v81-themes.json.
// Validates: (A) every theme word is in the dict; (B) the 3 new levels
// are LEVELS[316..318] (Examine, Magazine, Medicine), in order, right
// before Grand Forge (index 319).
import { WORDS, B85 } from '../game/src/words.js';
import { LEVELS } from '../game/src/config.js';
import fs from 'node:fs';

const NEW_THEMES = {
  examine: 'examine test check inspect study review look scan search question answer detail evidence result report survey trial sample proof reason theory',
  magazine: 'magazine press print issue cover story essay editor page photo weekly daily paper news report feature column writer reader author journal',
  medicine: 'medicine doctor nurse patient health care pill cure dose remedy clinic hospital herb surgery therapy vaccine illness disease pain fever cough',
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

// The 3 new levels are LEVELS[316..318] (Examine, Magazine, Medicine),
// in order, right before Grand Forge (index 319).
const newLevels = LEVELS.slice(316, 319);
console.log('new levels:', newLevels.map((l) => `${l.name}|${l.theme}|${l.master}`).join(' ; '));
if (newLevels.map((l) => l.theme).join(',') !== 'examine,magazine,medicine') {
  console.error('NEW LEVEL THEMES WRONG ORDER'); process.exit(1);
}
console.log('LEVELS total:', LEVELS.length, '| Grand Forge index 319:', LEVELS[319].name, '| master:', LEVELS[319].master);
if (LEVELS.length !== 320 || LEVELS[319].name !== 'Grand Forge') { console.error('LEVEL COUNT / GRAND FORGE WRONG'); process.exit(1); }

fs.writeFileSync('./devtools/v81-themes.json', JSON.stringify({ tokens, themes: NEW_THEMES }, null, 2));
console.log('wrote devtools/v81-themes.json');
