// v77 forge: (1) tag-sentence LINK/neutral on v76 AND v77 code to determine
// each sentence's form and new value, (2) alleys re-forged on v77 (v76 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) LY alley (searched by the exact
// arithmetic script forge-arith-v77.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v76.mjs (v76/v77, ED -> LY).
import fs from 'node:fs';
import * as eng77 from '../game/src/engine.js';
import * as eng76 from '../../word-game-20261204-v76/game/src/engine.js';
import { LEVELS as LEVELS77 } from '../game/src/config.js';
import { LEVELS as LEVELS76 } from '../../word-game-20261204-v76/game/src/config.js';
import * as det77 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v77-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v76 LINK | v76 neutral | v77 LINK | v77 neutral | form ---');
for (const f of data.found) {
  const v76 = linkNeutral(eng76, f.word);
  const v77 = linkNeutral(eng77, f.word);
  let form = '?';
  if (v76.link.points === f.points) form = 'LINK';
  else if (v76.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 76L=${v76.link.points} 76N=${v76.neutral.points} | 77L=${v77.link.points} 77N=${v77.neutral.points} | ${form} | tags77=${v77.link.tags}`);
}

// --- 2. alleys (v76 sanity + v77 new) ---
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
  const s76 = seq(eng76);
  const s77 = seq(eng77);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v76 ${s76.vals.join('/')} = ${s76.total} | v77 ${s77.vals.join('/')} = ${s77.total}`);
}

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx76 = LEVELS76.findIndex((l) => l.master === w);
    const idx77 = LEVELS77.findIndex((l) => l.master === w);
    const r76 = forge(eng76, w, idx76, undefined);
    const r77 = forge(eng77, w, idx77, undefined);
    const mark = r76.points === ml.vals[i] ? '' : '  <-- v76 MISMATCH vs README';
    const chg = r77.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx77 + 1} | README ${ml.vals[i]} | v76 ${r76.points} | v77 ${r77.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng77, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v76; expect unchanged — no LY word in the chain)');
  console.log(per.join(' '));
  console.log('staged lys:', chain.filter((w) => det77.isLyWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng77, w, 307, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2310 unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (304-306) ---');
for (const idx of [304, 305, 306]) {
  const level = LEVELS77[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng77, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['ACTUALLY', 'WOOLLY', 'LOUDLY']) {
  const ln = linkNeutral(eng77, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}

// --- 6. LY alley (exact arithmetic search, verified by seq()) ---
console.log('--- LY alley (forge-arith-v77.mjs, validated, seq-verified) ---');
console.log('BEST LY ALLEY: ACTUALLY>FIREFLY>WOOLLY 729/321/446 = 1496 (arith + seq-verified, verify-ly-alley-v77.mjs); #2 ACTUALLY>WOOLLY>FIREFLY 729/409/350 = 1488; no all-LINK LY alley exists (no LY word starts with Y)');
