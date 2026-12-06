// v78 mechanic decision, round 2: -NESS (17, 100% DOUBLE+TAIL) and -TION
// (20, 100% DUET) both failed the bar. Probe other suffix candidates on the
// v77 dict (4,724 words, 69 mechanics). Phase 1: count/bare/max-overlap for
// all candidates. Phase 2: master candidates by LINK only for passers.
// Skipped without probing (provable by construction): -OUS/-ION (every word
// contains OU/IO -> 100% DUET), -AIR/-EAR (AI/EA -> 100% DUET),
// -LESS/-ALL/-ILL/-ELL/-ESS/-OSS/-UFF (double final letter -> 100% DOUBLE).
// Run from the version dir: node devtools/probe-suffixes-v78.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
import { LEVELS } from '../game/src/config.js';
import * as eng from '../game/src/engine.js';

const U = WORDS.map((w) => w.toUpperCase());
const intrinsic = (w) => det.TAGFNS.filter(([fn]) => fn(w)).map(([, name]) => name);
const masters = new Set(LEVELS.map((l) => l.master));

const countOf = (name) => U.filter((w) => intrinsic(w).includes(name)).length;
const known = { QUAD: 222, TRIO: 372, ER: 306, ED: 57, LY: 41, DALE: 480 };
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

const SUFFIXES = ['EST', 'FUL', 'MENT', 'AGE', 'IC', 'IGHT', 'ACK', 'IST', 'ANCE', 'ISH', 'ABLE', 'OR', 'AR', 'INE', 'ADE', 'EEN', 'ICK', 'ASH'];
const passers = [];
for (const suf of SUFFIXES) {
  const isSuf = (w) => w.length > suf.length && w.endsWith(suf);
  const words = U.filter(isSuf);
  const bare = words.filter((w) => intrinsic(w).length === 1);
  const meets = new Set();
  const overlap = {};
  for (const w of words) for (const t of intrinsic(w)) { meets.add(t); overlap[t] = (overlap[t] || 0) + 1; }
  const top = Object.entries(overlap).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const maxPct = words.length ? Math.round((top[0][1] / words.length) * 100) : 0;
  const byLen = {};
  for (const w of words) byLen[w.length] = (byLen[w.length] || 0) + 1;
  const pass = words.length >= 20 && bare.length === 0 && maxPct < 100;
  if (pass) passers.push(suf);
  console.log(`\n=== -${suf}: count ${words.length} bare ${bare.length} meets ${meets.size}/69 byLen ${JSON.stringify(byLen)} max-overlap ${top.map(([t, n]) => t + ':' + n).join(',')} (${maxPct}%) ${pass ? 'PASS' : 'fail'}`);
  console.log(`-${suf} words:`, words.join(' '));
  console.log(`-${suf} already masters:`, words.filter((w) => masters.has(w)).join(' ') || '(none)');
}
console.log('\npassers:', passers.join(' ') || '(none)');
for (const suf of passers) {
  const isSuf = (w) => w.length > suf.length && w.endsWith(suf);
  const words = U.filter(isSuf).filter((w) => !masters.has(w));
  const cands = words.map((w) => [w, linkOf(w)]);
  cands.sort((a, b) => b[1] - a[1]);
  console.log(`-${suf} master candidates by LINK (top 10, pre-${suf} engine):`, cands.slice(0, 10).map(([w, v]) => w + ':' + v).join(' '));
  const meets = new Set();
  for (const w of U.filter(isSuf)) for (const t of intrinsic(w)) meets.add(t);
  console.log(`-${suf} never meets:`, det.TAGFNS.map(([, n]) => n).filter((n) => !meets.has(n)).join(' '));
}
