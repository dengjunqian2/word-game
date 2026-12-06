// v80 forge: (1) tag-sentence LINK/neutral on v79 AND v80 code to determine
// each sentence's form and new value, (2) alleys re-forged on v80 (v79 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) EST alley (searched by the exact
// arithmetic script forge-arith-v80.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v79.mjs (v79/v80, IC -> EST).
import fs from 'node:fs';
import * as eng80 from '../game/src/engine.js';
import * as eng79 from '../../word-game-20261204-v79/game/src/engine.js';
import { LEVELS as LEVELS80 } from '../game/src/config.js';
import { LEVELS as LEVELS79 } from '../../word-game-20261204-v79/game/src/config.js';
import * as det80 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v80-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v79 LINK | v79 neutral | v80 LINK | v80 neutral | form ---');
for (const f of data.found) {
  const v79 = linkNeutral(eng79, f.word);
  const v80 = linkNeutral(eng80, f.word);
  let form = '?';
  if (v79.link.points === f.points) form = 'LINK';
  else if (v79.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 79L=${v79.link.points} 79N=${v79.neutral.points} | 80L=${v80.link.points} 80N=${v80.neutral.points} | ${form} | tags80=${v80.link.tags}`);
}

// --- 2. alleys (v79 sanity + v80 new) ---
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
  const s79 = seq(eng79);
  const s80 = seq(eng80);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v79 ${s79.vals.join('/')} = ${s79.total} | v80 ${s80.vals.join('/')} = ${s80.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an EST word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx79 = LEVELS79.findIndex((l) => l.master === w);
    const idx80 = LEVELS80.findIndex((l) => l.master === w);
    const r79 = forge(eng79, w, idx79, undefined);
    const r80 = forge(eng80, w, idx80, undefined);
    const mark = r79.points === ml.vals[i] ? '' : '  <-- v79 MISMATCH vs README';
    const chg = r80.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx80 + 1} | README ${ml.vals[i]} | v79 ${r79.points} | v80 ${r80.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng80, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v79; expect unchanged — no EST word in the chain)');
  console.log(per.join(' '));
  console.log('staged ests:', chain.filter((w) => det80.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det80.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det80.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det80.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det80.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng80, w, 316, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2310 unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (313-315) ---');
for (const idx of [313, 314, 315]) {
  const level = LEVELS80[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng80, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['TEMPEST', 'GREATEST', 'CONQUEST']) {
  const ln = linkNeutral(eng80, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old EST masters re-forged (gain EST x1.5) ---');
for (const w of ['HARVEST', 'HONEST']) {
  const idx80 = LEVELS80.findIndex((l) => l.master === w);
  const idx79 = LEVELS79.findIndex((l) => l.master === w);
  console.log(w, 'level', idx80 + 1, '| v79:', JSON.stringify(forge(eng79, w, idx79, undefined)), '| v80:', JSON.stringify(forge(eng80, w, idx80, undefined)));
}

// --- 6. EST alley (exact arithmetic search, verified by seq()) ---
console.log('--- EST alley (forge-arith-v80.mjs, validated, seq-verified) ---');
console.log('BEST EST ALLEY: PEST>TEST>TEMPEST 35/127/1299 = 1461 (arith + seq-verified, verify-est-alley-v80.mjs); #2 GREATEST>PEST>TEMPEST 269/26/1083 = 1378 (no tie); best all-LINK is the same triple (all three are LINKs)');
