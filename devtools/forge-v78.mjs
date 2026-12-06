// v78 forge: (1) tag-sentence LINK/neutral on v77 AND v78 code to determine
// each sentence's form and new value, (2) alleys re-forged on v78 (v77 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) AGE alley (searched by the exact
// arithmetic script forge-arith-v78.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v77.mjs (v77/v78, LY -> AGE).
import fs from 'node:fs';
import * as eng78 from '../game/src/engine.js';
import * as eng77 from '../../word-game-20261204-v77/game/src/engine.js';
import { LEVELS as LEVELS78 } from '../game/src/config.js';
import { LEVELS as LEVELS77 } from '../../word-game-20261204-v77/game/src/config.js';
import * as det78 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v78-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v77 LINK | v77 neutral | v78 LINK | v78 neutral | form ---');
for (const f of data.found) {
  const v77 = linkNeutral(eng77, f.word);
  const v78 = linkNeutral(eng78, f.word);
  let form = '?';
  if (v77.link.points === f.points) form = 'LINK';
  else if (v77.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 77L=${v77.link.points} 77N=${v77.neutral.points} | 78L=${v78.link.points} 78N=${v78.neutral.points} | ${form} | tags78=${v78.link.tags}`);
}

// --- 2. alleys (v77 sanity + v78 new) ---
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
  const s77 = seq(eng77);
  const s78 = seq(eng78);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v77 ${s77.vals.join('/')} = ${s77.total} | v78 ${s78.vals.join('/')} = ${s78.total}`);
}

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx77 = LEVELS77.findIndex((l) => l.master === w);
    const idx78 = LEVELS78.findIndex((l) => l.master === w);
    const r77 = forge(eng77, w, idx77, undefined);
    const r78 = forge(eng78, w, idx78, undefined);
    const mark = r77.points === ml.vals[i] ? '' : '  <-- v77 MISMATCH vs README';
    const chg = r78.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx78 + 1} | README ${ml.vals[i]} | v77 ${r77.points} | v78 ${r78.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng78, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v77; expect unchanged — no AGE word in the chain)');
  console.log(per.join(' '));
  console.log('staged ages:', chain.filter((w) => det78.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det78.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det78.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng78, w, 310, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2310 unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (307-309) ---');
for (const idx of [307, 308, 309]) {
  const level = LEVELS78[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng78, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['AVERAGE', 'LANGUAGE', 'ENGAGE']) {
  const ln = linkNeutral(eng78, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old AGE masters re-forged (gain AGE x1.5) ---');
for (const w of ['DAMAGE', 'MIRAGE', 'ENCOURAGE', 'COTTAGE', 'VINTAGE']) {
  const idx78 = LEVELS78.findIndex((l) => l.master === w);
  const idx77 = LEVELS77.findIndex((l) => l.master === w);
  console.log(w, 'level', idx78 + 1, '| v77:', JSON.stringify(forge(eng77, w, idx77, undefined)), '| v78:', JSON.stringify(forge(eng78, w, idx78, undefined)));
}

// --- 6. AGE alley (exact arithmetic search, verified by seq()) ---
console.log('--- AGE alley (forge-arith-v78.mjs, validated, seq-verified) ---');
console.log('BEST AGE ALLEY: COURAGE>ENGAGE>ENCOURAGE 182/719/2524 = 3425 (arith + seq-verified, verify-age-alley-v78.mjs); #2 AVERAGE>ENGAGE>ENCOURAGE 1015/719/1683 = 3417; best all-LINK is the same triple (all three are LINKs)');
