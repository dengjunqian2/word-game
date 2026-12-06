// Derive every v86 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v86.mjs
// Adapted from derive-playtest-v85.mjs: §1 QUINTET (FACETIOUS single +
// master + alley), §2 CHOIR (GORGEOUS single + CURIOUS/PRECIOUS/GORGEOUS
// masters + alley + ANXIOUS LINK/neutral), §3 SWEET (CAMPUS single +
// alley in the Campus round + CAMPUS master), §4 ASCENT (STUDIOUS single
// + master + alley), §5 US singles + US alley + US smith + new masters
// (332-334) + old US masters, §6 SERIOUS single (alley decomposition).
import * as eng from '../game/src/engine.js';
import { LEVELS } from '../game/src/config.js';

function fresh(levelIdx) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', levelIdx);
  return engine;
}
function forgeWord(engine, word, rackLetters) {
  engine.round.rack = (rackLetters || word).split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of word) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    if (idx < 0) return { error: 'cannot build ' + word };
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? { points: res.points, tags: res.tags.join('+'), total: engine.score } : { error: res.reason };
}
function single(word, levelIdx, anchor) {
  const e = fresh(levelIdx);
  if (anchor) e.round.anchor = anchor;
  return forgeWord(e, word);
}
function linkNeutral(word) {
  return {
    link: single(word, 7, word[0]),
    neutral: single(word, 7, word[1]),
  };
}
function alley(words, anchor, racks, levelIdx) {
  const e = fresh(levelIdx === undefined ? 7 : levelIdx);
  e.round.anchor = anchor;
  const vals = [];
  for (let i = 0; i < words.length; i++) {
    const r = forgeWord(e, words[i], racks[i]);
    vals.push(r.error ? r.error : `${r.points} (cum ${r.total})`);
  }
  return { vals, total: e.score, uss: e.stats.uss, badges: e.save.badges };
}

console.log('--- 1. QUINTET: FACETIOUS single (L7, anchor F, rack FACETIOUS) ---');
console.log('FACETIOUS:', JSON.stringify(single('FACETIOUS', 7, 'F')));
console.log('--- FACETIOUS master (level 89, idx 88, natural rack) ---');
console.log('FACETIOUS master:', JSON.stringify(single('FACETIOUS', 88, undefined)));
console.log('--- quintet alley (L7, anchor E, racks EDUCATION/EUNOIAXQZ/FACETIOUS) ---');
console.log(JSON.stringify(alley(['EDUCATION', 'EUNOIA', 'FACETIOUS'], 'E', ['EDUCATION', 'EUNOIAXQZ', 'FACETIOUS'])));

console.log('--- 2. CHOIR: GORGEOUS single (L7, anchor G, rack GORGEOUS) ---');
console.log('GORGEOUS:', JSON.stringify(single('GORGEOUS', 7, 'G')));
console.log('--- CHOIR masters (own levels, natural rack) ---');
for (const [w, idx] of [['CURIOUS', 96], ['PRECIOUS', 97], ['GORGEOUS', 98]]) {
  console.log(w, 'master level', idx + 1, ':', JSON.stringify(single(w, idx, undefined)));
}
console.log('--- choir alley (L7, anchor B, racks BEAUTIFUL/LIAISONXQ/ANXIOUSXQ) ---');
console.log(JSON.stringify(alley(['BEAUTIFUL', 'LIAISON', 'ANXIOUS'], 'B', ['BEAUTIFUL', 'LIAISONXQ', 'ANXIOUSXQ'])));
console.log('--- ANXIOUS LINK/neutral ---');
console.log('ANXIOUS:', JSON.stringify(linkNeutral('ANXIOUS')));

console.log('--- 3. SWEET: CAMPUS single (L7, anchor C, rack CAMPUSXQZ) ---');
console.log('CAMPUS:', JSON.stringify(single('CAMPUS', 7, 'C')));
console.log('--- sweet alley (Campus round L210, racks CURIOUSXQ/SEISMICXQ/CHAOSXQZJ) ---');
console.log(JSON.stringify(alley(['CURIOUS', 'SEISMIC', 'CHAOS'], 'C', ['CURIOUSXQ', 'SEISMICXQ', 'CHAOSXQZJ'], 210)));
console.log('--- SWEET masters sanity (own levels) ---');
for (const [w, idx] of [['BOTHER', 207], ['DIRECT', 208], ['DRIFT', 209], ['CAMPUS', 210]]) {
  console.log(w, 'master level', idx + 1, ':', JSON.stringify(single(w, idx, undefined)));
}

console.log('--- 4. ASCENT: STUDIOUS single (L7, anchor S, rack STUDIOUS) ---');
console.log('STUDIOUS:', JSON.stringify(single('STUDIOUS', 7, 'S')));
console.log('STUDIOUS LINK/neutral:', JSON.stringify(linkNeutral('STUDIOUS')));
console.log('--- STUDIOUS master (level 296, idx 295, natural rack) ---');
console.log('STUDIOUS master:', JSON.stringify(single('STUDIOUS', 295, undefined)));
console.log('--- ascent alley (L7, anchor S, racks STUDIOUS/STUFFED/DEFENDER) ---');
console.log(JSON.stringify(alley(['STUDIOUS', 'STUFFED', 'DEFENDER'], 'S', ['STUDIOUS', 'STUFFED', 'DEFENDER'])));
console.log('--- DEFENDER/DEFEND sanity ---');
console.log('DEFENDER:', JSON.stringify(single('DEFENDER', 7, 'D')));
console.log('DEFEND:', JSON.stringify(single('DEFEND', 7, 'D')));

console.log('--- 5. US singles LINK/neutral ---');
for (const w of ['CALCULUS', 'CAESIOUS', 'AQUEOUS']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- US alley (L7, anchor C, racks CALCULUS/SERIOUS/STUDIOUS) ---');
console.log(JSON.stringify(alley(['CALCULUS', 'SERIOUS', 'STUDIOUS'], 'C', ['CALCULUS', 'SERIOUS', 'STUDIOUS'])));
console.log('--- US smith: CALCULUS single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'C';
  console.log('CALCULUS:', JSON.stringify(forgeWord(e, 'CALCULUS')));
  console.log('stats.uss:', e.stats.uss, 'us-smith badge:', e.save.badges.includes('us-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- new masters in own levels (332-334) ---');
for (const idx of [331, 332, 333]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- old US masters in own levels ---');
for (const [w, idx] of [['WALRUS', 53], ['OCTOPUS', 54], ['FACETIOUS', 88], ['CURIOUS', 96], ['PRECIOUS', 97], ['GORGEOUS', 98], ['CAMPUS', 210], ['STUDIOUS', 295]]) {
  console.log(w, 'master level', idx + 1, ':', JSON.stringify(single(w, idx, undefined)));
}
console.log('--- 6. SERIOUS single LINK (alley decomposition) ---');
console.log('SERIOUS LINK/neutral:', JSON.stringify(linkNeutral('SERIOUS')));
console.log('STRATUS LINK/neutral:', JSON.stringify(linkNeutral('STRATUS')));
