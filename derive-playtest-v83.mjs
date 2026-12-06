// Derive every v83 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v83.mjs
// Adapted from derive-playtest-v82.mjs: §8 indices extended to the new
// levels 323-325 (and the OR levels 320-322 + INE levels 317-319 + EST levels
// 314-316 re-derived as a sanity check — their masters are not AR words,
// so they must not move; the old AR masters JAGUAR (idx 16) and RADAR
// (idx 110) are re-derived too); §9-§11 now cover the AR masters, the AR
// alley and the AR smith; §15 covers the old AR words (CROSSBAR, DREAR,
// COSTAR); §17 covers the RADAR single + RADAR master + the TEAR/DROP/
// TEARDROP FUSE sequence (TEAR gains AR, TEARDROP does not).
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
  return { vals, total: e.score, ars: e.stats.ars, ors: e.stats.ors, ines: e.stats.ines, ests: e.stats.ests, ics: e.stats.ics, ages: e.stats.ages, badges: e.save.badges };
}

console.log('--- 1. FIRE then FIREFLY (campaign 7, anchor F) — expect unchanged ---');
{
  const e = fresh(7);
  e.round.anchor = 'F';
  console.log('FIRE:', JSON.stringify(forgeWord(e, 'FIRE', 'FIREXQZJK')));
  console.log('FIREFLY:', JSON.stringify(forgeWord(e, 'FIREFLY', 'FIREFLYXQ')));
}
console.log('--- 2. TRIO alley (campaign 7, anchor G) — expect unchanged ---');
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
for (const idx of [15, 16, 22, 30, 110, 113, 146, 147, 148, 162, 246, 254, 267, 307, 308, 309, 310, 311, 312, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- 9. AR masters as LINK/neutral singles ---');
for (const w of ['RACECAR', 'STREETCAR', 'GRAMMAR']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 10. AR alley (campaign 7, anchor S) ---');
console.log(JSON.stringify(alley(['STREETCAR', 'RADAR', 'RACECAR'], 'S', ['STREETCAR', 'RADAR', 'RACECAR'])));
console.log('--- 11. AR smith: RACECAR single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'R';
  console.log('RACECAR:', JSON.stringify(forgeWord(e, 'RACECAR')));
  console.log('stats.ars:', e.stats.ars, 'ar-smith badge:', e.save.badges.includes('ar-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 12. ENCOURAGE forge (campaign 7, anchor E) + GAP7 alley replay ---');
console.log('ENCOURAGE LINK/neutral:', JSON.stringify(linkNeutral('ENCOURAGE')));
console.log(JSON.stringify(alley(['EVAPORATE', 'ENCOURAGE', 'ELABORATE'], 'E', ['EVAPORATE', 'ENCOURAGE', 'ELABORATE'])));
console.log('--- 13. LANGUAGE switchback single (campaign 7, anchor L) ---');
console.log('LANGUAGE LINK/neutral:', JSON.stringify(linkNeutral('LANGUAGE')));
console.log('--- 14. HONEST forge (campaign 7, anchor H) + HARVEST master sanity ---');
console.log('HONEST LINK/neutral:', JSON.stringify(linkNeutral('HONEST')));
console.log('HARVEST LINK/neutral:', JSON.stringify(linkNeutral('HARVEST')));
console.log('--- 15. old AR words (CROSSBAR, DREAR, COSTAR) ---');
for (const w of ['CROSSBAR', 'DREAR', 'COSTAR']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 16. EST alley replay (campaign 7, anchor P) — expect unchanged ---');
console.log(JSON.stringify(alley(['PEST', 'TEST', 'TEMPEST'], 'P', ['PEST', 'TEST', 'TEMPEST'])));
console.log('--- 17. RADAR single (anchor A, rack RADARXQZJ) + RADAR master + TEAR/DROP/TEARDROP ---');
{
  const e = fresh(7);
  e.round.anchor = 'A';
  console.log('RADAR single:', JSON.stringify(forgeWord(e, 'RADAR', 'RADARXQZJ')));
  console.log('stats after RADAR single — mirrors:', e.stats.mirrors, 'ars:', e.stats.ars);
}
console.log('RADAR master (level 111):', JSON.stringify(single('RADAR', 110, undefined)));
{
  const e = fresh(7);
  e.round.anchor = 'T';
  console.log('TEAR:', JSON.stringify(forgeWord(e, 'TEAR', 'TEARXQZJK')));
  console.log('DROP:', JSON.stringify(forgeWord(e, 'DROP', 'DROPXQZJK')));
  console.log('TEARDROP:', JSON.stringify(forgeWord(e, 'TEARDROP', 'TEARDROPX')));
  console.log('TEAR/DROP/TEARDROP cumulative score:', e.score);
}
