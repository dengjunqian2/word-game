// Fast AGE alley search: replicate forgeWord's float arithmetic EXACTLY
// (same operation order, same constants) and enumerate all ordered triples
// of distinct AGE words. Validates arith against the LIVE engine seq() on
// the 11 known v71 alleys first (v78: ENGAGE/ENCOURAGE values moved with
// the AGE x1.5, so hardcoded v71 values would be stale — live seq is the
// authority). Top candidates are then verified with the real engine seq().
// Engine order per forge (engine.js forgeWord):
//   points = baseScore(word)
//   points *= 1 + 0.15*(len-3)
//   points *= min(1 + 0.1*min(streak,10), 2.0)   [streak = forges so far]
//   for [THEME, LINK, LOOP, MIRROR, DOUBLE, ECHO, ANAGRAM, LADDER, NEST,
//        FUSE, ...TAGFNS.slice(2)] in order: if hit, points *= MULTIPLIERS[k]
//   points *= comboMult   [LINK ? min(1+0.1*(newCombo-1),1.5) : 1]
//   points = Math.round(points)   [master +500, molten x2, theme: STUDENT
//   and STUDY are School theme words — THEME x1.5 is modelled in
//   getPartial (first, engine order). No AGE word is the School master
//   (LIBRARY), heat 20/forge never reaches molten in 3 forges, goal 8]
import { WORDS, THEMES_ARR, decodeTheme } from '../game/src/words.js';
import { baseScore } from '../game/src/letters.js';
import * as det from '../game/src/detectors.js';
import { MULTIPLIERS } from '../game/src/config.js';
import * as eng from '../game/src/engine.js';

const asc = WORDS.map((w) => w.toUpperCase()).filter((w) => det.isAgeWord(w));
console.log('AGE words:', asc.length);
const SCHOOL_THEME = new Set(decodeTheme(THEMES_ARR[7]).split(' ').map((w) => w.toUpperCase()));
console.log('AGE words in School theme:', asc.filter((w) => SCHOOL_THEME.has(w)).join(',') || 'none');

// Live engine seq() (same as verify-ly-alley-v77.mjs).
function seq(words) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  engine.round.anchor = words[0][0];
  const vals = [];
  for (const w of words) {
    engine.round.rack = w.split('').map((letter) => ({ letter, used: false }));
    engine.round.word = [];
    for (const ch of w) {
      const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
      engine.round.rack[idx].used = true;
      engine.round.word.push(idx);
    }
    const res = eng.forgeWord(engine);
    vals.push(res.ok ? res.points : 'ERR:' + res.reason);
  }
  return vals;
}

// Per-word data (anchor-independent): TAGFNS.slice(2) hits in engine order.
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

const partialCache = new Map();
function getPartial(w, a, pos) {
  const key = `${w}|${a}|${pos}`;
  if (!partialCache.has(key)) {
    postMults(w);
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

// ---- Validation against the 11 known v71 alleys (live engine seq values) ----
const known = [
  ['ADVENTURE', 'REPLACE', 'VEHICLE'],
  ['STARFISH', 'HEADACHE', 'ECLIPSE'],
  ['PENTHOUSE', 'ESTIMATE', 'EXCHANGE'],
  ['EVAPORATE', 'ENCOURAGE', 'ELABORATE'],
  ['CABANA', 'AVALANCHE', 'EERIE'],
  ['ACCESS', 'SENSE', 'ENGAGE'],
  ['PESTO', 'OLIVE', 'EAGLE'],
  ['ATHLETE', 'EXERCISE', 'ESTIMATE'],
  ['ADVICE', 'EULOGIA', 'ACTIVE'],
  ['EDUCATION', 'EUNOIA', 'FACETIOUS'],
  ['PARAGRAPH', 'HEMATITE', 'EDUCATION'],
];
let ok = 0;
for (const chain of known) {
  const want = seq(chain);
  const got = forgeArith(chain);
  const match = got.every((g, i) => g === want[i]);
  if (match) ok++;
  else console.log(`MISMATCH ${chain.join('>')}: arith ${got.join('/')} vs seq ${want.join('/')}`);
}
console.log(`validation: ${ok}/${known.length} alleys match exactly (live seq)`);
if (ok !== known.length) process.exit(1);

// ---- Full search: ordered triples of distinct AGE words ----
const n = asc.length;
const top = [];
function consider(chain, vals) {
  const total = vals[0] + vals[1] + vals[2];
  top.push({ chain: [...chain], vals, total });
  if (top.length > 200) { top.sort((a, b) => b.total - a.total); top.length = 200; }
}
let tried = 0;
for (let i = 0; i < n; i++) {
  const w1 = asc[i];
  const a2 = w1.slice(-1);
  for (let j = 0; j < n; j++) {
    if (j === i) continue;
    const w2 = asc[j];
    if (!w2.includes(a2)) continue;
    const a3 = w2.slice(-1);
    for (let k = 0; k < n; k++) {
      if (k === i || k === j) continue;
      const w3 = asc[k];
      if (!w3.includes(a3)) continue;
      tried++;
      const vals = forgeArith([w1, w2, w3]);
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
const allLink = top.filter((t) => t.chain[1][0] === t.chain[0].slice(-1) && t.chain[2][0] === t.chain[1].slice(-1));
if (allLink.length === 0) console.log('best all-LINK: none');
else console.log(`best all-LINK: ${allLink[0].chain.join('>')} : ${allLink[0].vals.join('/')} = ${allLink[0].total}`);
