// v76 forge: (1) tag-sentence LINK/neutral on v75 AND v76 code to determine
// each sentence's form and new value, (2) alleys re-forged on v76 (v75 sanity
// first), (3) masters re-forged in own levels, (4) staged neutral replay,
// (5) new masters + new words, (6) ED alley (searched by the exact
// arithmetic script forge-arith-v76.mjs — validated vs engine, verified by seq()).
// Adapted from forge-v75.mjs (v74/v75 -> v75/v76, ER -> ED).
import fs from 'node:fs';
import * as eng76 from '../game/src/engine.js';
import * as eng75 from '../../word-game-20261204-v75/game/src/engine.js';
import { LEVELS as LEVELS76 } from '../game/src/config.js';
import { LEVELS as LEVELS75 } from '../../word-game-20261204-v75/game/src/config.js';
import * as det76 from '../game/src/detectors.js';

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

const data = JSON.parse(fs.readFileSync('./devtools/v76-sentence-forges.json', 'utf8'));

// --- 1. tag sentences ---
console.log('--- tag sentences: word | README | v75 LINK | v75 neutral | v76 LINK | v76 neutral | form ---');
for (const f of data.found) {
  const v75 = linkNeutral(eng75, f.word);
  const v76 = linkNeutral(eng76, f.word);
  let form = '?';
  if (v75.link.points === f.points) form = 'LINK';
  else if (v75.neutral.points === f.points) form = 'NEUTRAL';
  else if (f.qual.includes('level master')) form = 'MASTER?';
  else if (f.qual.includes('alley')) form = 'ALLEY?';
  console.log(`${f.word} | ${f.points}${f.qual} | 75L=${v75.link.points} 75N=${v75.neutral.points} | 76L=${v76.link.points} 76N=${v76.neutral.points} | ${form} | tags76=${v76.link.tags}`);
}

// --- 2. alleys (v75 sanity + v76 new) ---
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
  const s75 = seq(eng75);
  const s76 = seq(eng76);
  console.log(`${a.mech} ${a.words.join('>')} | README ${a.vals.join('/')} = ${a.total} | v75 ${s75.vals.join('/')} = ${s75.total} | v76 ${s76.vals.join('/')} = ${s76.total}`);
}

// --- 3. masters in own levels ---
console.log('--- masters in own levels ---');
for (const ml of data.masts) {
  for (let i = 0; i < ml.words.length; i++) {
    const w = ml.words[i];
    const idx75 = LEVELS75.findIndex((l) => l.master === w);
    const idx76 = LEVELS76.findIndex((l) => l.master === w);
    const r75 = forge(eng75, w, idx75, undefined);
    const r76 = forge(eng76, w, idx76, undefined);
    const mark = r75.points === ml.vals[i] ? '' : '  <-- v75 MISMATCH vs README';
    const chg = r76.points !== ml.vals[i] ? '  <-- CHANGES' : '';
    console.log(`${w} level ${idx76 + 1} | README ${ml.vals[i]} | v75 ${r75.points} | v76 ${r76.points}${mark}${chg}`);
  }
}

// --- 4. staged neutral replay (School, anchor = w[1]) ---
console.log('--- staged neutral singles (School, anchor = w[1]) ---');
{
  const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng76, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log('staged neutral total:', total, '(shots.js literal is 1770 in v75)');
  console.log(per.join(' '));
  console.log('staged eds:', chain.filter((w) => det76.isEdWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng76, w, 304, w[1]);
    totalGF += r.points;
  }
  console.log('Grand Forge neutral total (cross-check, expect 2298 + ED gains):', totalGF);
}

// --- 5. new masters + new words ---
console.log('--- new masters in own levels (301-303) ---');
for (const idx of [301, 302, 303]) {
  const level = LEVELS76[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(forge(eng76, level.master, idx, undefined)));
}
console.log('--- new masters LINK/neutral ---');
for (const w of ['DEIFIED', 'DEVELOPED', 'ADDRESSED']) {
  const ln = linkNeutral(eng76, w);
  console.log(w, 'LINK:', JSON.stringify(ln.link), '| neutral:', JSON.stringify(ln.neutral));
}

// --- 6. ED alley (exact arithmetic search, verified by seq()) ---
console.log('--- ED alley (forge-arith-v76.mjs, validated, seq-verified) ---');
console.log('BEST ED ALLEY: ADDRESSED>DEVELOPED>DEIFIED 1096/2828/7174 = 11098 (arith + seq-verified, verify-ed-alley-v76.mjs); #2 QUEUED>DEVELOPED>DEIFIED 892/2828/7174 = 10894');
