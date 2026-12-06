// v85 forge: (1) tag-sentence LINK/neutral on v84 AND v85 code to determine
// each sentence's form and new value, (2) alleys re-forged on v85 (v84 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) ET alley (searched by the exact
// arithmetic script forge-arith-v85.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v84.mjs (v84/v85, AL -> ET).
import fs from 'node:fs';
import * as eng85 from '../game/src/engine.js';
import * as eng84 from '../../word-game-20261204-v84/game/src/engine.js';
import { LEVELS as LEVELS85 } from '../game/src/config.js';
import { LEVELS as LEVELS84 } from '../../word-game-20261204-v84/game/src/config.js';
import * as det85 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v85-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v84 LINK | v84 neutral | v85 LINK | v85 neutral | form ---');
for (const f of data.found) {
  const v84 = linkNeutral(eng84, f.word);
  const v85 = linkNeutral(eng85, f.word);
  let form = '?';
  if (v84.link.points === f.points) form = 'LINK';
  else if (v84.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 84L=${v84.link.points} 84N=${v84.neutral.points} | 85L=${v85.link.points} 85N=${v85.neutral.points} | ${form} | tags85=${v85.link.tags}`);
}

// --- 2. alleys (v84 sanity + v85 new) ---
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
  const s84 = seq(eng84);
  const s85 = seq(eng85);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v84 ${s84.vals.join('/')} = ${s84.total} | v85 ${s85.vals.join('/')} = ${s85.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an ET word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx84 = LEVELS84.findIndex((l) => l.master === w);
    const idx85 = LEVELS85.findIndex((l) => l.master === w);
    const r84 = forge(eng84, w, idx84, undefined);
    const r85 = forge(eng85, w, idx85, undefined);
    const mark = r84.points === ml.vals[i] ? '' : '  <-- v84 MISMATCH vs README';
    const chg = r85.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx85 + 1} | README ${ml.vals[i]} | v84 ${r84.points} | v85 ${r85.points}${mark}${chg}`);
  }
}
if (data.masts.length === 0) console.log('(no masters lists touch an ET word)');

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng85, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1794 in v84; no ET word in the staged chain so expect NO CHANGE)');
  console.log(per.join(' '));
  console.log('staged ets:', chain.filter((w) => det85.isEtWord(w)).join(', ') || 'none');
  console.log('staged als:', chain.filter((w) => det85.isAlWord(w)).join(', ') || 'none');
  console.log('staged ars:', chain.filter((w) => det85.isArWord(w)).join(', ') || 'none');
  console.log('staged ors:', chain.filter((w) => det85.isOrWord(w)).join(', ') || 'none');
  console.log('staged ines:', chain.filter((w) => det85.isIneWord(w)).join(', ') || 'none');
  console.log('staged ests:', chain.filter((w) => det85.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det85.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det85.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det85.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det85.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng85, w, 331, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, was 2322 in v84 — no ET word, expect unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (329-331) ---');
for (const idx of [328, 329, 330]) {
  const level = LEVELS85[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng85, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['TREBUCHET', 'TENET', 'TRUMPET']) {
  const ln = linkNeutral(eng85, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old ET masters re-forged (gain ET x1.5) ---');
for (const w of ['BASKET', 'CARPET', 'COMET', 'JACKET', 'PLANET', 'ROCKET', 'STREET']) {
  const idx85 = LEVELS85.findIndex((l) => l.master === w);
  const idx84 = LEVELS84.findIndex((l) => l.master === w);
  console.log(w, 'level', idx85 + 1, '| v84:', JSON.stringify(forge(eng84, w, idx84, undefined)), '| v85:', JSON.stringify(forge(eng85, w, idx85, undefined)));
}

// --- 6. ET alley (exact arithmetic search, verified by seq()) ---
console.log('--- ET alley (forge-arith-v85.mjs, validated, seq-verified) ---');
console.log('BEST ET ALLEY: TRUMPET>TENET>TREBUCHET 401/907/1496 = 2804 (arith + seq-verified, verify-et-alley-v85.mjs); #2 PAMPHLET>TENET>TREBUCHET 339/907/1496 = 2742 (no tie); best all-LINK is the same triple (all three are LINKs)');
