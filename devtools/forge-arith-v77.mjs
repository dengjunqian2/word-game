// Fast LY alley search: replicate forgeWord's float arithmetic EXACTLY
// (same operation order, same constants) and enumerate all ordered triples
// of distinct LY words. Validates against the 11 known v72 alleys first
// (must match exactly), then searches, then the top candidates are verified
// with the real engine seq().
// Engine order per forge (engine.js forgeWord):
//   points = baseScore(word)
//   points *= 1 + 0.15*(len-3)
//   points *= min(1 + 0.1*min(streak,10), 2.0)   [streak = forges so far]
//   for [THEME, LINK, LOOP, MIRROR, DOUBLE, ECHO, ANAGRAM, LADDER, NEST,
//        FUSE, ...TAGFNS.slice(2)] in order: if hit, points *= MULTIPLIERS[k]
//   points *= comboMult   [LINK ? min(1+0.1*(newCombo-1),1.5) : 1]
//   points = Math.round(points)   [master +500, molten x2, theme: STUDENT
//   and STUDY are School theme words — THEME x1.5 is modelled in
//   getPartial (first, engine order). No LY word is the School master
//   (LIBRARY), heat 20/forge never reaches molten in 3 forges, goal 8]
import { WORDS, THEMES_ARR, decodeTheme } from '../game/src/words.js';
import { baseScore } from '../game/src/letters.js';
import * as det from '../game/src/detectors.js';
import { MULTIPLIERS } from '../game/src/config.js';

const asc = WORDS.map((w) => w.toUpperCase()).filter((w) => det.isLyWord(w));
console.log('LY words:', asc.length);
const SCHOOL_THEME = new Set(decodeTheme(THEMES_ARR[7]).split(' ').map((w) => w.toUpperCase()));
console.log('LY words in School theme:', asc.filter((w) => SCHOOL_THEME.has(w)).join(',') || 'none');

// Per-word data (anchor-independent): TAGFNS.slice(2) hits in engine order.
// Lazily computed + cached (validation alleys contain non-LY words).
const postCache = new Map(), mirrorCache = new Map(), dblCache = new Map();
function postMults(w) {
  if (!postCache.has(w)) {
    const arr = [];
    for (const [fn, name] of det.TAGFNS.slice(2)) if (fn(w)) arr.push(MULTIPLIERS[name]);
    postCache.set(w, arr);
    mirrorCache.set(w, det.isMirrorWord(w));
    dblCache.set(w, det.isDoubleWord(w));
  }
  return postCache.get(w);
}
const sortedKey = (w) => w.split('').sort().join('');
const differsByOne = (a, b) => a.length === b.length && [...a].filter((c, i) => c !== b[i]).length === 1;

// Precompute partials lazily: base * lenF * streakMult * preMults (THEME,
// LINK, LOOP, MIRROR, DOUBLE — in engine order). Keyed by
// word|anchor|pos. Validation alleys contain non-LY words, so any word
// may be requested.
const partialCache = new Map();
function getPartial(w, a, pos) {
  const key = `${w}|${a}|${pos}`;
  if (!partialCache.has(key)) {
    postMults(w); // populate mirror/dbl caches
    const isLink = w[0] === a;
    const isLoop = isLink && w[w.length - 1] === a;
    const pre = [];
    if (SCHOOL_THEME.has(w)) pre.push(MULTIPLIERS.THEME);
    if (isLink) pre.push(MULTIPLIERS.LINK);
    if (isLoop) pre.push(MULTIPLIERS.LOOP);
    if (mirrorCache.get(w)) pre.push(MULTIPLIERS.MIRROR);
    if (dblCache.get(w)) pre.push(MULTIPLIERS.DOUBLE);
    const streakMult = Math.min(1 + 0.1 * (pos - 1), 2.0);
    let p = baseScore(w);
    p *= 1 + 0.15 * (w.length - 3);
    p *= streakMult;
    for (const m of pre) p *= m;
    partialCache.set(key, p);
  }
  return partialCache.get(key);
}

function chainMults(word, chain) {
  // ECHO, ANAGRAM, LADDER, NEST, FUSE in engine MECH order.
  const out = [];
  const isEcho = chain.some((c) => c === word.split('').reverse().join(''));
  const isAnagram = !isEcho && chain.some((c) => sortedKey(c) === sortedKey(word));
  const isLadder = chain.some((c) => differsByOne(c, word));
  const isNest = chain.some((c) => word.length > c.length && word.includes(c));
  let isFuse = false;
  for (let i = 0; i < chain.length && !isFuse; i++) for (let j = 0; j < chain.length; j++) {
    if (i !== j && chain[i] + chain[j] === word) { isFuse = true; break; }
  }
  if (isEcho) out.push(MULTIPLIERS.ECHO);
  if (isAnagram) out.push(MULTIPLIERS.ANAGRAM);
  if (isLadder) out.push(MULTIPLIERS.LADDER);
  if (isNest) out.push(MULTIPLIERS.NEST);
  if (isFuse) out.push(MULTIPLIERS.FUSE);
  return out;
}

function forgeArith(chain) {
  const vals = [];
  let combo = 0;
  for (let pos = 0; pos < 3; pos++) {
    const w = chain[pos];
    const anchor = pos === 0 ? w[0] : chain[pos - 1].slice(-1);
    const isLink = w[0] === anchor;
    combo = isLink ? combo + 1 : 0;
    const comboMult = isLink ? Math.min(1 + 0.1 * (combo - 1), 1.5) : 1;
    let p = getPartial(w, anchor, pos + 1);
    for (const m of chainMults(w, chain.slice(0, pos))) p *= m;
    for (const m of postMults(w)) p *= m;
    p *= comboMult;
    vals.push(Math.round(p));
  }
  return vals;
}

// ---- Validation against the 11 known v71 alleys (seq() values) ----
const known = [
  ['ADVENTURE', 'REPLACE', 'VEHICLE', 188, 65, 97],
  ['STARFISH', 'HEADACHE', 'ECLIPSE', 124, 923, 385],
  ['PENTHOUSE', 'ESTIMATE', 'EXCHANGE', 303, 724, 1206],
  ['EVAPORATE', 'ENCOURAGE', 'ELABORATE', 2045, 943, 2314],
  ['CABANA', 'AVALANCHE', 'EERIE', 248, 668, 900],
  ['ACCESS', 'SENSE', 'ENGAGE', 206, 60, 571],
  ['PESTO', 'OLIVE', 'EAGLE', 31, 215, 384],
  ['ATHLETE', 'EXERCISE', 'ESTIMATE', 615, 1230, 861],
  ['ADVICE', 'EULOGIA', 'ACTIVE', 88, 397, 116],
  ['EDUCATION', 'EUNOIA', 'FACETIOUS', 260, 164, 364],
  ['PARAGRAPH', 'HEMATITE', 'EDUCATION', 828, 705, 374],
];
let ok = 0;
for (const [w1, w2, w3, v1, v2, v3] of known) {
  const got = forgeArith([w1, w2, w3]);
  const want = [v1, v2, v3];
  const match = got.every((g, i) => g === want[i]);
  if (match) ok++;
  else console.log(`MISMATCH ${w1}>${w2}>${w3}: arith ${got.join('/')} vs seq ${want.join('/')}`);
}
console.log(`validation: ${ok}/${known.length} alleys match exactly`);
if (ok !== known.length) process.exit(1);

// ---- Full search: ordered triples of distinct LY words ----
const n = asc.length;
const top = []; // {chain, vals, total}
function consider(chain, vals) {
  const total = vals[0] + vals[1] + vals[2];
  top.push({ chain: [...chain], vals, total });
  if (top.length > 200) { top.sort((a, b) => b.total - a.total); top.length = 200; }
}
let tried = 0, valid = 0;
for (let i = 0; i < n; i++) {
  const w1 = asc[i];
  const a2 = w1.slice(-1);
  for (let j = 0; j < n; j++) {
    if (j === i) continue;
    const w2 = asc[j];
    if (!w2.includes(a2)) continue; // forge would fail: needs the anchor
    const a3 = w2.slice(-1);
    for (let k = 0; k < n; k++) {
      if (k === i || k === j) continue;
      const w3 = asc[k];
      if (!w3.includes(a3)) continue;
      tried++;
      const vals = forgeArith([w1, w2, w3]);
      valid++;
      consider([w1, w2, w3], vals);
    }
  }
}
top.sort((a, b) => b.total - a.total);
console.log(`searched ${tried} valid triples of ${n * (n - 1) * (n - 2)} ordered triples`);
for (let r = 0; r < 20; r++) {
  const t = top[r];
  console.log(`#${r + 1} ${t.chain.join('>')} : ${t.vals.join('/')} = ${t.total}`);
}
// Best all-LINK alley (every word starts with the previous word's last letter).
// For LY there is none: every LY word ends in Y and no LY word starts with Y,
// so words 2-3 can never be LINKs. The best overall triple is the alley.
const allLink = top.filter((t) => t.chain[1][0] === t.chain[0].slice(-1) && t.chain[2][0] === t.chain[1].slice(-1));
if (allLink.length === 0) console.log('best all-LINK: none (no LY word starts with Y)');
else console.log(`best all-LINK: ${allLink[0].chain.join('>')} : ${allLink[0].vals.join('/')} = ${allLink[0].total}`);
