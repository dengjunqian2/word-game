// v84 forge: (1) tag-sentence LINK/neutral on v83 AND v84 code to determine
// each sentence's form and new value, (2) alleys re-forged on v84 (v83 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) AL alley (searched by the exact
// arithmetic script forge-arith-v84.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v83.mjs (v83/v84, AR -> AL).
import fs from 'node:fs';
import * as eng84 from '../game/src/engine.js';
import * as eng83 from '../../word-game-20261204-v83/game/src/engine.js';
import { LEVELS as LEVELS84 } from '../game/src/config.js';
import { LEVELS as LEVELS83 } from '../../word-game-20261204-v83/game/src/config.js';
import * as det84 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v84-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v83 LINK | v83 neutral | v84 LINK | v84 neutral | form ---');
for (const f of data.found) {
  const v83 = linkNeutral(eng83, f.word);
  const v84 = linkNeutral(eng84, f.word);
  let form = '?';
  if (v83.link.points === f.points) form = 'LINK';
  else if (v83.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 83L=${v83.link.points} 83N=${v83.neutral.points} | 84L=${v84.link.points} 84N=${v84.neutral.points} | ${form} | tags84=${v84.link.tags}`);
}

// --- 2. alleys (v83 sanity + v84 new) ---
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
  const s83 = seq(eng83);
  const s84 = seq(eng84);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v83 ${s83.vals.join('/')} = ${s83.total} | v84 ${s84.vals.join('/')} = ${s84.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an AL word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx83 = LEVELS83.findIndex((l) => l.master === w);
    const idx84 = LEVELS84.findIndex((l) => l.master === w);
    const r83 = forge(eng83, w, idx83, undefined);
    const r84 = forge(eng84, w, idx84, undefined);
    const mark = r83.points === ml.vals[i] ? '' : '  <-- v83 MISMATCH vs README';
    const chg = r84.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx84 + 1} | README ${ml.vals[i]} | v83 ${r83.points} | v84 ${r84.points}${mark}${chg}`);
  }
}
if (data.masts.length === 0) console.log('(no masters lists touch an AL word)');

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng84, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1794 in v83; no AL word in the staged chain so expect NO CHANGE)');
  console.log(per.join(' '));
  console.log('staged als:', chain.filter((w) => det84.isAlWord(w)).join(', ') || 'none');
  console.log('staged ars:', chain.filter((w) => det84.isArWord(w)).join(', ') || 'none');
  console.log('staged ors:', chain.filter((w) => det84.isOrWord(w)).join(', ') || 'none');
  console.log('staged ines:', chain.filter((w) => det84.isIneWord(w)).join(', ') || 'none');
  console.log('staged ests:', chain.filter((w) => det84.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det84.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det84.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det84.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det84.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng84, w, 328, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, was 2322 in v83 — no AL word, expect unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (326-328) ---');
for (const idx of [325, 326, 327]) {
  const level = LEVELS84[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng84, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['REHEARSAL', 'CELESTIAL', 'SEASONAL']) {
  const ln = linkNeutral(eng84, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old AL masters re-forged (gain AL x1.5) ---');
for (const w of ['CRYSTAL', 'GLOBAL', 'HOSPITAL', 'INTERNAL', 'BENGAL']) {
  const idx84 = LEVELS84.findIndex((l) => l.master === w);
  const idx83 = LEVELS83.findIndex((l) => l.master === w);
  console.log(w, 'level', idx84 + 1, '| v83:', JSON.stringify(forge(eng83, w, idx83, undefined)), '| v84:', JSON.stringify(forge(eng84, w, idx84, undefined)));
}

// --- 6. AL alley (exact arithmetic search, verified by seq()) ---
console.log('--- AL alley (forge-arith-v84.mjs, validated, seq-verified) ---');
console.log('BEST AL ALLEY: REHEARSAL>LOCAL>LOYAL 1315/251/768 = 2334 (arith + seq-verified, verify-al-alley-v84.mjs); #2 REHEARSAL>LOYAL>LOCAL 1315/430/448 = 2193 (no tie); best all-LINK is the same triple (all three are LINKs)');
