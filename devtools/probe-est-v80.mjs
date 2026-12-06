// v80 mechanic decision: probe -EST FIRST on the v79 dict (4,724 words,
// 71 mechanics incl. IC). Bar: >=20 words, TRUE-bare 0, no 100% subset.
// Definition under test: w.length > 3 && w.endsWith('EST').
// Run from the version dir: node devtools/probe-est-v80.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
import { LEVELS } from '../game/src/config.js';
import * as eng from '../game/src/engine.js';

const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
const masters = new Set(LEVELS.map((l) => l.master));

const countOf = (name) => U.filter((w) => intrinsic(w).includes(name)).length;
const known = { QUAD: 222, TRIO: 372, ER: 306, ED: 57, LY: 41, DALE: 480, AGE: 30, IC: 32 };
let ok = true;
for (const [name, want] of Object.entries(known)) {
  const got = countOf(name);
  if (got !== want) ok = false;
  console.log(`validate ${name}: got ${got} want ${want} ${got === want ? 'OK' : 'MISMATCH'}`);
}
console.log('dict size:', U.length, 'TAGFNS:', det.TAGFNS.length, 'counter validation:', ok ? 'PASS' : 'FAIL');

const linkOf = (w) => {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  engine.round.anchor = w[0];
  engine.round.rack = w.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of w) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? res.points : 'ERR:' + res.reason;
};

const isEst = (w) => w.length > 3 && w.endsWith('EST');
const words = U.filter(isEst);
const trueBare = words.filter((w) => intrinsic(w).length === 0);
const oneOld = words.filter((w) => intrinsic(w).length === 1);
const meets = new Set();
const overlap = {};
for (const w of words) for (const t of intrinsic(w)) { meets.add(t); overlap[t] = (overlap[t] || 0) + 1; }
const top = Object.entries(overlap).sort((a, b) => b[1] - a[1]).slice(0, 3);
const maxPct = words.length ? Math.round((top[0][1] / words.length) * 100) : 0;
const byLen = {};
for (const w of words) byLen[w.length] = (byLen[w.length] || 0) + 1;
const pass = words.length >= 20 && trueBare.length === 0 && maxPct < 100;
console.log(`\n=== -EST: count ${words.length} TRUE-bare ${trueBare.length} [${trueBare.join(' ')}] exactly-1-old ${oneOld.length} [${oneOld.join(' ')}] meets ${meets.size}/71 byLen ${JSON.stringify(byLen)} max-overlap ${top.map(([t, n]) => t + ':' + n).join(',')} (${maxPct}%) ${pass ? 'PASS' : 'fail'}`);
console.log('-EST words:', words.join(' '));
console.log('-EST already masters:', words.filter((w) => masters.has(w)).join(' ') || '(none)');
console.log('-EST never meets:', det.TAGFNS.map(([, n]) => n).filter((n) => !meets.has(n)).join(' '));
const cands = words.filter((w) => !masters.has(w)).map((w) => [w, linkOf(w)]);
cands.sort((a, b) => b[1] - a[1]);
console.log('-EST master candidates by LINK (top 10, pre-EST engine):', cands.slice(0, 10).map(([w, v]) => w + ':' + v).join(' '));
