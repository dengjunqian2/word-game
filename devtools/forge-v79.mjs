// v79 forge: (1) tag-sentence LINK/neutral on v78 AND v79 code to determine
// each sentence's form and new value, (2) alleys re-forged on v79 (v78 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) IC alley (searched by the exact
// arithmetic script forge-arith-v79.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v78.mjs (v78/v79, AGE -> IC).
import fs from 'node:fs';
import * as eng79 from '../game/src/engine.js';
import * as eng78 from '../../word-game-20261204-v78/game/src/engine.js';
import { LEVELS as LEVELS79 } from '../game/src/config.js';
import { LEVELS as LEVELS78 } from '../../word-game-20261204-v78/game/src/config.js';
import * as det79 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v79-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v78 LINK | v78 neutral | v79 LINK | v79 neutral | form ---');
for (const f of data.found) {
  const v78 = linkNeutral(eng78, f.word);
  const v79 = linkNeutral(eng79, f.word);
  let form = '?';
  if (v78.link.points === f.points) form = 'LINK';
  else if (v78.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 78L=${v78.link.points} 78N=${v78.neutral.points} | 79L=${v79.link.points} 79N=${v79.neutral.points} | ${form} | tags79=${v79.link.tags}`);
}

// --- 2. alleys (v78 sanity + v79 new) ---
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
  const s78 = seq(eng78);
  const s79 = seq(eng79);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v78 ${s78.vals.join('/')} = ${s78.total} | v79 ${s79.vals.join('/')} = ${s79.total}`);
}

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx78 = LEVELS78.findIndex((l) => l.master === w);
    const idx79 = LEVELS79.findIndex((l) => l.master === w);
    const r78 = forge(eng78, w, idx78, undefined);
    const r79 = forge(eng79, w, idx79, undefined);
    const mark = r78.points === ml.vals[i] ? '' : '  <-- v78 MISMATCH vs README';
    const chg = r79.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx79 + 1} | README ${ml.vals[i]} | v78 ${r78.points} | v79 ${r79.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng79, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v78; expect unchanged — no IC word in the chain)');
  console.log(per.join(' '));
  console.log('staged ics:', chain.filter((w) => det79.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det79.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det79.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det79.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng79, w, 313, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2310 unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (310-312) ---');
for (const idx of [310, 311, 312]) {
  const level = LEVELS79[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng79, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['TECTONIC', 'CLINIC', 'CRITIC']) {
  const ln = linkNeutral(eng79, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old IC masters re-forged (gain IC x1.5) ---');
for (const w of ['PLASTIC', 'GARLIC', 'TRAGIC', 'CIVIC', 'CLASSIC']) {
  const idx79 = LEVELS79.findIndex((l) => l.master === w);
  const idx78 = LEVELS78.findIndex((l) => l.master === w);
  console.log(w, 'level', idx79 + 1, '| v78:', JSON.stringify(forge(eng78, w, idx78, undefined)), '| v79:', JSON.stringify(forge(eng79, w, idx79, undefined)));
}

// --- 6. IC alley (exact arithmetic search, verified by seq()) ---
console.log('--- IC alley (forge-arith-v79.mjs, validated, seq-verified) ---');
console.log('BEST IC ALLEY: TECTONIC>CLINIC>CIVIC 538/600/1727 = 2865 (arith + seq-verified, verify-ic-alley-v79.mjs); #2 TECTONIC>CRITIC>CIVIC 538/600/1727 = 2865 (tie — CLINIC and CRITIC both pay 600 second); best all-LINK is the same triple (all three are LINKs)');
