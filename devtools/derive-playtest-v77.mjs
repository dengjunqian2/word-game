// Derive every v77 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v77.mjs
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
  return { vals, total: e.score, lys: e.stats.lys, badges: e.save.badges };
}

console.log('--- 1. FIRE then FIREFLY (campaign 7, anchor F) ---');
{
  const e = fresh(7);
  e.round.anchor = 'F';
  console.log('FIRE:', JSON.stringify(forgeWord(e, 'FIRE', 'FIREXQZJK')));
  console.log('FIREFLY:', JSON.stringify(forgeWord(e, 'FIREFLY', 'FIREFLYXQ')));
}
console.log('--- 2. TRIO alley (campaign 7, anchor G) ---');
console.log(JSON.stringify(alley(['GLOBAL', 'LIKELY', 'LIVELY'], 'G', ['GLOBALXQZ', 'LIKELYXQZ', 'LIVELYXQZ'])));
for (const w of ['GLOBAL', 'LIKELY', 'LIVELY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 3. TWENTYONE alley (campaign 7, anchor D) ---');
console.log(JSON.stringify(alley(['DONKEY', 'YIELD', 'DAILY'], 'D', ['DONKEYXQZ', 'YIELDXQZJ', 'DAILYXQZJ'])));
console.log('DAILY LINK/neutral:', JSON.stringify(linkNeutral('DAILY')));
console.log('--- 4. new-word LINK singles (campaign 7, anchor A) ---');
for (const w of ['APTLY', 'ANGRILY', 'ANOMALY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 5. LY masters as LINK/neutral singles ---');
for (const w of ['ACTUALLY', 'WOOLLY', 'LOUDLY']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 6. LY alley (campaign 7, anchor A) ---');
console.log(JSON.stringify(alley(['ACTUALLY', 'FIREFLY', 'WOOLLY'], 'A', ['ACTUALLY', 'FIREFLY', 'WOOLLY'])));
console.log('--- 7. LY smith: ACTUALLY single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'A';
  console.log('ACTUALLY:', JSON.stringify(forgeWord(e, 'ACTUALLY')));
  console.log('stats.lys:', e.stats.lys, 'ly-smith badge:', e.save.badges.includes('ly-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 8. masters in own levels ---');
for (const idx of [267, 304, 305, 306]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- 9. WOOLLY/LOUDLY singles for smith counts ---');
for (const w of ['WOOLLY', 'LOUDLY']) {
  const e = fresh(7);
  e.round.anchor = w[0];
  console.log(w, JSON.stringify(forgeWord(e, w)), 'lys:', e.stats.lys);
}
