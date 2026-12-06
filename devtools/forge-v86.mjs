// v86 forge: (1) tag-sentence LINK/neutral on v85 AND v86 code to determine
// each sentence's form and new value, (2) alleys re-forged on v86 (v85 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) US alley (searched by the exact
// arithmetic script forge-arith-v86.mjs — validated 11/11 vs live seq,
// seq-verified by verify-us-alley-v86.mjs; TIE at the top: CALCULUS>SERIOUS>
// STUDIOUS and CALCULUS>STRATUS>STUDIOUS both 807/695/2616 = 4118).
// Adapted from forge-v85.mjs (v85/v86, ET -> US).
import fs from 'node:fs';
import * as eng86 from '../game/src/engine.js';
import * as eng85 from '../../word-game-20261204-v85/game/src/engine.js';
import { LEVELS as LEVELS86 } from '../game/src/config.js';
import { LEVELS as LEVELS85 } from '../../word-game-20261204-v85/game/src/config.js';
import * as det86 from '../game/src/detectors.js';

function forge(eng, word, levelIdx, anchor) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', levelIdx);
  if (anchor) engine.round.anchor = anchor;
  engine.round.rack = word.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of word) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    if (idx < 0) return { error: 'cannot build ' + word };
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? { points: res.points, tags: res.tags.join('+') } : { error: res.reason };
}
function linkNeutral(eng, word) {
  return {
    link: forge(eng, word, 7, word[0]),
    neutral: forge(eng, word, 7, word[1]),
  };
}

const data = JSON.parse(fs.readFileSync('./devtools/v86-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v85 LINK | v85 neutral | v86 LINK | v86 neutral | form ---');
for (const f of data.found) {
  const v85 = linkNeutral(eng85, f.word);
  const v86 = linkNeutral(eng86, f.word);
  let form = '?';
  if (v85.link.points === f.points) form = 'LINK';
  else if (v85.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 85L=${v85.link.points} 85N=${v85.neutral.points} | 86L=${v86.link.points} 86N=${v86.neutral.points} | ${form} | tags86=${v86.link.tags}`);
}

// --- 2. alleys (v85 sanity + v86 new) ---
console.log('--- alleys ---');
for (const a of data.alleys) {
  const seq = (eng) => {
    const engine = eng.makeEngine(12345);
    engine.screen = eng.SCREEN_PLAY;
    eng.startRound(engine, 'campaign', 7);
    engine.round.anchor = a.words[0][0];
    const vals = [];
    for (const w of a.words) {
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
    return { vals, total: engine.score };
  };
  const s85 = seq(eng85);
  const s86 = seq(eng86);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v85 ${s85.vals.join('/')} = ${s85.total} | v86 ${s86.vals.join('/')} = ${s86.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch a US word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx85 = LEVELS85.findIndex((l) => l.master === w);
    const idx86 = LEVELS86.findIndex((l) => l.master === w);
    const r85 = forge(eng85, w, idx85, undefined);
    const r86 = forge(eng86, w, idx86, undefined);
    const mark = r85.points === ml.vals[i] ? '' : '  <-- v85 MISMATCH vs README';
    const chg = r86.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx86 + 1} | README ${ml.vals[i]} | v85 ${r85.points} | v86 ${r86.points}${mark}${chg}`);
  }
}
if (data.masts.length === 0) console.log('(no masters lists touch a US word)');

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng86, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1794 in v85; no US word in the staged chain so expect NO CHANGE)');
  console.log(per.join(' '));
  console.log('staged uss:', chain.filter((w) => det86.isUsWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng86, w, 334, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, was 2322 in v85 — no US word, expect unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (332-334) ---');
for (const idx of [331, 332, 333]) {
  const level = LEVELS86[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng86, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['CALCULUS', 'CAESIOUS', 'AQUEOUS']) {
  const ln = linkNeutral(eng86, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old US masters re-forged (gain US x1.5) ---');
const oldUs = LEVELS85.filter((l) => det86.isUsWord(l.master)).map((l) => l.master);
console.log('old masters ending in -US:', oldUs.join(', ') || 'none');
for (const w of oldUs) {
  const idx85 = LEVELS85.findIndex((l) => l.master === w);
  const idx86 = LEVELS86.findIndex((l) => l.master === w);
  console.log(w, 'level', idx86 + 1, '| v85:', JSON.stringify(forge(eng85, w, idx85, undefined)), '| v86:', JSON.stringify(forge(eng86, w, idx86, undefined)));
}

// --- 6. US alley (exact arithmetic search, verified by seq()) ---
console.log('--- US alley (forge-arith-v86.mjs, validated 11/11, seq-verified) ---');
console.log('BEST US ALLEY (tie): CALCULUS>SERIOUS>STUDIOUS 807/695/2616 = 4118 AND CALCULUS>STRATUS>STUDIOUS 807/695/2616 = 4118 (arith + seq-verified, verify-us-alley-v86.mjs); #3 FACETIOUS>SERIOUS>STUDIOUS 682/695/2616 = 3993; best all-LINK is the same #1 triple (all three are LINKs)');
