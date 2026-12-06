// Derive every v84 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v84.mjs
// Adapted from derive-playtest-v83.mjs: §8 indices extended to the new
// levels 326-328 (and the AR levels 323-325 + OR levels 320-322 + INE
// levels 317-319 + EST levels 314-316 re-derived as a sanity check — their
// masters are not AL words, so they must not move; the old AL masters
// CRYSTAL (idx 48), GLOBAL (idx 123), INTERNAL (idx 126), HOSPITAL
// (idx 144) and BENGAL (idx 185) are re-derived too); §9-§11 now cover
// the AL masters, the AL alley and the AL smith; §15 covers the old AL
// words (GLOBAL, BENGAL, CRYSTAL, HOSPITAL, INTERNAL); §17 covers the
// TRIO alley (GLOBAL gains AL) and the TROUGH alley (TROPICAL gains AL).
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
function alley(words, anchor, racks) {
  const e = fresh(7);
  e.round.anchor = anchor;
  const vals = [];
  for (let i = 0; i < words.length; i++) {
    const r = forgeWord(e, words[i], racks[i]);
    vals.push(r.error ? r.error : `${r.points} (cum ${r.total})`);
  }
  return { vals, total: e.score, als: e.stats.als, ars: e.stats.ars, ors: e.stats.ors, ines: e.stats.ines, ests: e.stats.ests, ics: e.stats.ics, ages: e.stats.ages, badges: e.save.badges };
}

console.log('--- 1. FIRE then FIREFLY (campaign 7, anchor F) — expect unchanged ---');
{
  const e = fresh(7);
  e.round.anchor = 'F';
  console.log('FIRE:', JSON.stringify(forgeWord(e, 'FIRE', 'FIREXQZJK')));
  console.log('FIREFLY:', JSON.stringify(forgeWord(e, 'FIREFLY', 'FIREFLYXQ')));
}
console.log('--- 2. TRIO alley (campaign 7, anchor G) — GLOBAL gains AL: 66 -> 99, total 398 -> 431 ---');
console.log(JSON.stringify(alley(['GLOBAL', 'LIKELY', 'LIVELY'], 'G', ['GLOBALXQZ', 'LIKELYXQZ', 'LIVELYXQZ'])));
for (const w of ['GLOBAL', 'LIKELY', 'LIVELY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 3. TWENTYONE alley (campaign 7, anchor D) — expect unchanged ---');
console.log(JSON.stringify(alley(['DONKEY', 'YIELD', 'DAILY'], 'D', ['DONKEYXQZ', 'YIELDXQZJ', 'DAILYXQZJ'])));
console.log('DAILY LINK/neutral:', JSON.stringify(linkNeutral('DAILY')));
console.log('--- 4. new-word LINK singles (campaign 7, anchor A) — expect unchanged ---');
for (const w of ['APTLY', 'ANGRILY', 'ANOMALY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 5. LY masters as LINK/neutral singles — expect unchanged ---');
for (const w of ['ACTUALLY', 'WOOLLY', 'LOUDLY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 6. LY alley (campaign 7, anchor A) — expect unchanged ---');
console.log(JSON.stringify(alley(['ACTUALLY', 'FIREFLY', 'WOOLLY'], 'A', ['ACTUALLY', 'FIREFLY', 'WOOLLY'])));
console.log('--- 7. LY smith: ACTUALLY single, stats + badge — expect unchanged ---');
{
  const e = fresh(7);
  e.round.anchor = 'A';
  console.log('ACTUALLY:', JSON.stringify(forgeWord(e, 'ACTUALLY')));
  console.log('stats.lys:', e.stats.lys, 'ly-smith badge:', e.save.badges.includes('ly-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 8. masters in own levels (changed + sanity) ---');
for (const idx of [15, 16, 22, 30, 48, 110, 113, 123, 126, 144, 146, 147, 148, 162, 185, 246, 254, 267, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- 9. AL masters as LINK/neutral singles ---');
for (const w of ['REHEARSAL', 'CELESTIAL', 'SEASONAL']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 10. AL alley (campaign 7, anchor R) ---');
console.log(JSON.stringify(alley(['REHEARSAL', 'LOCAL', 'LOYAL'], 'R', ['REHEARSAL', 'LOCAL', 'LOYAL'])));
console.log('--- 11. AL smith: REHEARSAL single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'R';
  console.log('REHEARSAL:', JSON.stringify(forgeWord(e, 'REHEARSAL')));
  console.log('stats.als:', e.stats.als, 'al-smith badge:', e.save.badges.includes('al-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 12. ENCOURAGE forge (campaign 7, anchor E) + GAP7 alley replay ---');
console.log('ENCOURAGE LINK/neutral:', JSON.stringify(linkNeutral('ENCOURAGE')));
console.log(JSON.stringify(alley(['EVAPORATE', 'ENCOURAGE', 'ELABORATE'], 'E', ['EVAPORATE', 'ENCOURAGE', 'ELABORATE'])));
console.log('--- 13. LANGUAGE switchback single (campaign 7, anchor L) ---');
console.log('LANGUAGE LINK/neutral:', JSON.stringify(linkNeutral('LANGUAGE')));
console.log('--- 14. HONEST forge (campaign 7, anchor H) + HARVEST master sanity ---');
console.log('HONEST LINK/neutral:', JSON.stringify(linkNeutral('HONEST')));
console.log('HARVEST LINK/neutral:', JSON.stringify(linkNeutral('HARVEST')));
console.log('--- 15. old AL words (GLOBAL, BENGAL, CRYSTAL, HOSPITAL, INTERNAL) ---');
for (const w of ['GLOBAL', 'BENGAL', 'CRYSTAL', 'HOSPITAL', 'INTERNAL']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 16. EST alley replay (campaign 7, anchor P) — expect unchanged ---');
console.log(JSON.stringify(alley(['PEST', 'TEST', 'TEMPEST'], 'P', ['PEST', 'TEST', 'TEMPEST'])));
console.log('--- 17. TROUGH alley (campaign 7, anchor B) — TROPICAL gains AL: 86 -> 129, total 272 -> 315 ---');
console.log(JSON.stringify(alley(['BASKET', 'TROPICAL', 'LAWYER'], 'B', ['BASKETXQZJ', 'TROPICALX', 'LAWYERXQZ'])));
for (const w of ['BASKET', 'TROPICAL', 'LAWYER']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 18. TEAR/DROP/TEARDROP (molten FUSE alley) — expect unchanged (no AL word) ---');
{
  const e = fresh(7);
  e.round.anchor = 'T';
  console.log('TEAR:', JSON.stringify(forgeWord(e, 'TEAR', 'TEARXQZJK')));
  console.log('DROP:', JSON.stringify(forgeWord(e, 'DROP', 'DROPXQZJK')));
  console.log('TEARDROP:', JSON.stringify(forgeWord(e, 'TEARDROP', 'TEARDROPX')));
  console.log('TEAR/DROP/TEARDROP cumulative score:', e.score);
}
