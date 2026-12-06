// v81 forge: (1) tag-sentence LINK/neutral on v80 AND v81 code to determine
// each sentence's form and new value, (2) alleys re-forged on v81 (v80 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) INE alley (searched by the exact
// arithmetic script forge-arith-v81.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v80.mjs (v80/v81, EST -> INE).
import fs from 'node:fs';
import * as eng81 from '../game/src/engine.js';
import * as eng80 from '../../word-game-20261204-v80/game/src/engine.js';
import { LEVELS as LEVELS81 } from '../game/src/config.js';
import { LEVELS as LEVELS80 } from '../../word-game-20261204-v80/game/src/config.js';
import * as det81 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v81-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v80 LINK | v80 neutral | v81 LINK | v81 neutral | form ---');
for (const f of data.found) {
  const v80 = linkNeutral(eng80, f.word);
  const v81 = linkNeutral(eng81, f.word);
  let form = '?';
  if (v80.link.points === f.points) form = 'LINK';
  else if (v80.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 80L=${v80.link.points} 80N=${v80.neutral.points} | 81L=${v81.link.points} 81N=${v81.neutral.points} | ${form} | tags81=${v81.link.tags}`);
}

// --- 2. alleys (v80 sanity + v81 new) ---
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
  const s80 = seq(eng80);
  const s81 = seq(eng81);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v80 ${s80.vals.join('/')} = ${s80.total} | v81 ${s81.vals.join('/')} = ${s81.total}`);
}
if (data.alleys.length === 0) console.log('(no alleys touch an INE word)');

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx80 = LEVELS80.findIndex((l) => l.master === w);
    const idx81 = LEVELS81.findIndex((l) => l.master === w);
    const r80 = forge(eng80, w, idx80, undefined);
    const r81 = forge(eng81, w, idx81, undefined);
    const mark = r80.points === ml.vals[i] ? '' : '  <-- v80 MISMATCH vs README';
    const chg = r81.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx81 + 1} | README ${ml.vals[i]} | v80 ${r80.points} | v81 ${r81.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng81, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1782 in v80; expect unchanged — no INE word in the chain)');
  console.log(per.join(' '));
  console.log('staged ines:', chain.filter((w) => det81.isIneWord(w)).join(', ') || 'none');
  console.log('staged ests:', chain.filter((w) => det81.isEstWord(w)).join(', ') || 'none');
  console.log('staged ics:', chain.filter((w) => det81.isIcWord(w)).join(', ') || 'none');
  console.log('staged ages:', chain.filter((w) => det81.isAgeWord(w)).join(', ') || 'none');
  console.log('staged lys:', chain.filter((w) => det81.isLyWord(w)).join(', ') || 'none');
  console.log('staged eds:', chain.filter((w) => det81.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng81, w, 319, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2310 unchanged):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (316-318) ---');
for (const idx of [316, 317, 318]) {
  const level = LEVELS81[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng81, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['EXAMINE', 'MAGAZINE', 'MEDICINE']) {
  const ln = linkNeutral(eng81, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}
console.log('--- old INE masters re-forged (gain INE x1.5) ---');
for (const w of ['VALENTINE', 'MACHINE', 'SHINE', 'GRAPEVINE']) {
  const idx81 = LEVELS81.findIndex((l) => l.master === w);
  const idx80 = LEVELS80.findIndex((l) => l.master === w);
  console.log(w, 'level', idx81 + 1, '| v80:', JSON.stringify(forge(eng80, w, idx80, undefined)), '| v81:', JSON.stringify(forge(eng81, w, idx81, undefined)));
}

// --- 6. INE alley (exact arithmetic search, verified by seq()) ---
console.log('--- INE alley (forge-arith-v81.mjs, validated, seq-verified) ---');
console.log('BEST INE ALLEY: MINE>ENGINE>EXAMINE 79/630/4252 = 4961 (arith + seq-verified, verify-ine-alley-v81.mjs); #2 MINE>ERMINE>EXAMINE 79/480/4252 = 4811 (no tie); best all-LINK is the same triple (all three are LINKs)');
