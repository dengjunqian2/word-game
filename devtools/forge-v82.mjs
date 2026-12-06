// v82 forge: (1) tag-sentence LINK/neutral on v81 AND v82 code to determine
// each sentence's form and new value, (2) alleys re-forged on v82 (v81 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) OR alley (searched by the exact
// arithmetic script forge-arith-v82.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v81.mjs (v81/v82, INE -> OR).
import fs from 'node:fs';
import * as eng82 from '../game/src/engine.js';
import * as eng81 from '../../word-game-20261204-v81/game/src/engine.js';
import { LEVELS as LEVELS82 } from '../game/src/config.js';
import { LEVELS as LEVELS81 } from '../../word-game-20261204-v81/game/src/config.js';
import * as det82 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v82-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v81 LINK | v81 neutral | v82 LINK | v82 neutral | form ---');
for (const f of data.found) {
  const v81 = linkNeutral(eng81, f.word);
  const v82 = linkNeutral(eng82, f.word);
  let form = '?';
  if (v81.link.points === f.points) form = 'LINK';
  else if (v81.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 81L=${v81.link.points} 81N=${v81.neutral.points} | 82L=${v82.link.points} 82N=${v82.neutral.points} | ${form} | tags82=${v82.link.tags}`);
}

// --- 2. alleys (v81 sanity + v82 new) ---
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
  const s81 = seq(eng81);
  const s82 = seq(eng82);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v81 ${s81.vals.join('/')} = ${s81.total} | v82 ${s82.vals.join('/')} = ${s82.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an OR word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx81 = LEVELS81.findIndex((l) => l.master === w);
    const idx82 = LEVELS82.findIndex((l) => l.master === w);
    const r81 = forge(eng81, w, idx81, undefined);
    const r82 = forge(eng82, w, idx82, undefined);
    const mark = r81.points === ml.vals[i] ? '' : '  <-- v81 MISMATCH vs README';
    const chg = r82.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx82 + 1} | README ${ml.vals[i]} | v81 ${r81.points} | v82 ${r82.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng82, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v81; DOOR is an OR word so expect a CHANGE — DOOR neutral x1.5)');
  console.log(per.join(' '));
  console.log('staged ors:', chain.filter((w) => det82.isOrWord(w)).join(', ') || 'none');
  console.log('staged ines:', chain.filter((w) => det82.isIneWord(w)).join(', ') || 'none');
  console.log('staged ests:', chain.filter((w) => det82.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det82.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det82.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det82.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det82.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng82, w, 322, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, was 2310 in v81 — DOOR x1.5 changes it too):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (319-321) ---');
for (const idx of [319, 320, 321]) {
  const level = LEVELS82[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng82, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['ROTATOR', 'PHOSPHOR', 'ROTOR']) {
  const ln = linkNeutral(eng82, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old OR masters re-forged (gain OR x1.5) ---');
for (const w of ['ANCHOR', 'PROFESSOR', 'VENDOR', 'MENTOR', 'WARRIOR']) {
  const idx82 = LEVELS82.findIndex((l) => l.master === w);
  const idx81 = LEVELS81.findIndex((l) => l.master === w);
  console.log(w, 'level', idx82 + 1, '| v81:', JSON.stringify(forge(eng81, w, idx81, undefined)), '| v82:', JSON.stringify(forge(eng82, w, idx82, undefined)));
}

// --- 6. OR alley (exact arithmetic search, verified by seq()) ---
console.log('--- OR alley (forge-arith-v82.mjs, validated, seq-verified) ---');
console.log('BEST OR ALLEY: PHOSPHOR>ROTOR>ROTATOR 807/907/4185 = 5899 (arith + seq-verified, verify-or-alley-v82.mjs); #2 PHOSPHOR>RAZOR>ROTATOR 807/753/4185 = 5745 (no tie); best all-LINK is the same triple (all three are LINKs)');
