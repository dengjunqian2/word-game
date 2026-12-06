// Derive every v78 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v78.mjs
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
  return { vals, total: e.score, ages: e.stats.ages, badges: e.save.badges };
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
for (const idx of [15, 30, 113, 162, 254, 267, 307, 308, 309, 310]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- 9. AGE masters as LINK/neutral singles ---');
for (const w of ['AVERAGE', 'LANGUAGE', 'ENGAGE']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 10. AGE alley (campaign 7, anchor C) ---');
console.log(JSON.stringify(alley(['COURAGE', 'ENGAGE', 'ENCOURAGE'], 'C', ['COURAGE', 'ENGAGE', 'ENCOURAGE'])));
console.log('--- 11. AGE smith: AVERAGE single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'A';
  console.log('AVERAGE:', JSON.stringify(forgeWord(e, 'AVERAGE')));
  console.log('stats.ages:', e.stats.ages, 'age-smith badge:', e.save.badges.includes('age-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 12. ENCOURAGE forge (campaign 7, anchor E) + GAP7 alley replay ---');
console.log('ENCOURAGE LINK/neutral:', JSON.stringify(linkNeutral('ENCOURAGE')));
console.log(JSON.stringify(alley(['EVAPORATE', 'ENCOURAGE', 'ELABORATE'], 'E', ['EVAPORATE', 'ENCOURAGE', 'ELABORATE'])));
console.log('--- 13. LANGUAGE switchback single (campaign 7, anchor L) ---');
console.log('LANGUAGE LINK/neutral:', JSON.stringify(linkNeutral('LANGUAGE')));
