// v86 theme candidate check: every candidate must be in WORDS and <=9 letters.
// Run: node devtools/check-themes-v86.mjs
import { WORDS } from '../game/src/words.js';
const S = new Set(WORDS);
const lists = {
  calculus: 'calculus math number algebra formula equation add solve digit slope curve theorem proof square graph limit matrix ratio theory logic answer'.split(' '),
  caesious: 'caesious grey blue pale shade sky slate stone cloud mist smoke steel silver pearl frost winter moon dove ash color tone'.split(' '),
  aqueous: 'aqueous water liquid fluid wet rain ocean river lake stream clear pure drink swim drop wave tide pond pool dew mist'.split(' '),
};
for (const [name, words] of Object.entries(lists)) {
  const bad = words.filter((w) => !S.has(w) || w.length > 9);
  const dups = words.filter((w, i) => words.indexOf(w) !== i);
  console.log(name, 'count', words.length, 'first', words[0], 'bad:', bad.join(',') || 'none', 'dups:', dups.join(',') || 'none');
}
