// v79: draft theme lists for Tectonic / Clinic / Critic — check every
// candidate against the dict, report missing ones so lists can be fixed.
import { WORDS } from '../game/src/words.js';

const CANDIDATES = {
  tectonic: 'tectonic plate earth crust fault tremor seismic shift rock layer mantle magma volcano mountain ridge lava canyon boulder drift granite basalt',
  clinic: 'clinic doctor nurse patient health care medicine remedy exam ward bed fever wound bandage vaccine therapy dentist pill illness disease pain',
  critic: 'critic review judge praise blame author book film play art opinion score editor theater novel poem essay drama merit story verse',
};
for (const [theme, list] of Object.entries(CANDIDATES)) {
  const words = list.split(' ');
  console.log(`\n${theme}: ${words.length} words`);
  const missing = words.filter((w) => !WORDS.includes(w));
  console.log('missing:', missing.join(' ') || '(none)');
  console.log('dupes:', words.length - new Set(words).size);
  console.log('first word = theme:', words[0] === theme);
  console.log('all <=9 letters:', words.every((w) => w.length <= 9));
}
