// v83 forge: (1) tag-sentence LINK/neutral on v82 AND v83 code to determine
// each sentence's form and new value, (2) alleys re-forged on v83 (v82 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) AR alley (searched by the exact
// arithmetic script forge-arith-v83.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v82.mjs (v82/v83, OR -> AR).
import fs from 'node:fs';
import * as eng83 from '../game/src/engine.js';
import * as eng82 from '../../word-game-20261204-v82/game/src/engine.js';
import { LEVELS as LEVELS83 } from '../game/src/config.js';
import { LEVELS as LEVELS82 } from '../../word-game-20261204-v82/game/src/config.js';
import * as det83 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v83-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v82 LINK | v82 neutral | v83 LINK | v83 neutral | form ---');
for (const f of data.found) {
  const v82 = linkNeutral(eng82, f.word);
  const v83 = linkNeutral(eng83, f.word);
  let form = '?';
  if (v82.link.points === f.points) form = 'LINK';
  else if (v82.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 82L=${v82.link.points} 82N=${v82.neutral.points} | 83L=${v83.link.points} 83N=${v83.neutral.points} | ${form} | tags83=${v83.link.tags}`);
}

// --- 2. alleys (v82 sanity + v83 new) ---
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
  const s82 = seq(eng82);
  const s83 = seq(eng83);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v82 ${s82.vals.join('/')} = ${s82.total} | v83 ${s83.vals.join('/')} = ${s83.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an AR word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx82 = LEVELS82.findIndex((l) => l.master === w);
    const idx83 = LEVELS83.findIndex((l) => l.master === w);
    const r82 = forge(eng82, w, idx82, undefined);
    const r83 = forge(eng83, w, idx83, undefined);
    const mark = r82.points === ml.vals[i] ? '' : '  <-- v82 MISMATCH vs README';
    const chg = r83.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx83 + 1} | README ${ml.vals[i]} | v82 ${r82.points} | v83 ${r83.points}${mark}${chg}`);
  }
}
if (data.masts.length === 0) console.log('(no masters lists touch an AR word — JAGUAR/RADAR are not named in the README)');

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng83, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1794 in v82; no AR word in the staged chain so expect NO CHANGE)');
  console.log(per.join(' '));
  console.log('staged ars:', chain.filter((w) => det83.isArWord(w)).join(', ') || 'none');
  console.log('staged ors:', chain.filter((w) => det83.isOrWord(w)).join(', ') || 'none');
  console.log('staged ines:', chain.filter((w) => det83.isIneWord(w)).join(', ') || 'none');
  console.log('staged ests:', chain.filter((w) => det83.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det83.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det83.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det83.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det83.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng83, w, 325, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, was 2322 in v82 — no AR word, expect unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (323-325) ---');
for (const idx of [322, 323, 324]) {
  const level = LEVELS83[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng83, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['RACECAR', 'STREETCAR', 'GRAMMAR']) {
  const ln = linkNeutral(eng83, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old AR masters re-forged (gain AR x1.5) ---');
for (const w of ['JAGUAR', 'RADAR']) {
  const idx83 = LEVELS83.findIndex((l) => l.master === w);
  const idx82 = LEVELS82.findIndex((l) => l.master === w);
  console.log(w, 'level', idx83 + 1, '| v82:', JSON.stringify(forge(eng82, w, idx82, undefined)), '| v83:', JSON.stringify(forge(eng83, w, idx83, undefined)));
}

// --- 6. AR alley (exact arithmetic search, verified by seq()) ---
console.log('--- AR alley (forge-arith-v83.mjs, validated, seq-verified) ---');
console.log('BEST AR ALLEY: STREETCAR>RADAR>RACECAR 1004/1088/4384 = 6476 (arith + seq-verified, verify-ar-alley-v83.mjs); #2 STREETCAR>RACECAR>RADAR 1004/3684/1295 = 5983 (no tie); best all-LINK is the same triple (all three are LINKs)');
