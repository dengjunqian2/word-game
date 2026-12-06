// Derive every v85 playtest value that changes, by replaying the exact
// playtest setups through the real engine (never hand-multiplied).
// Run from the version dir: node devtools/derive-playtest-v85.mjs
// Adapted from derive-playtest-v84.mjs: §1 TENET replay (gains ET),
// §2 GAP alley (ROCKET gains ET), §3 CLUSTER alley (STREET gains ET),
// §4 TROUGH alley (BASKET gains ET), §5 ET singles, §6 masters in own
// levels (changed + sanity: AL 325-327, AR 322-324, OR 319-321, INE
// 316-318, EST 313-315, new 328-330, old ET masters COMET 42 / STREET 91
// / ROCKET 115 / PLANET 145 / BASKET 151 / CARPET 152 / JACKET 153),
// §7 ET masters LINK/neutral, §8 ET alley, §9 ET smith, §10 old ET words.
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
  return { vals, total: e.score, ets: e.stats.ets, als: e.stats.als, ars: e.stats.ars, ors: e.stats.ors, ines: e.stats.ines, ests: e.stats.ests, ics: e.stats.ics, ages: e.stats.ages, badges: e.save.badges };
}

console.log('--- 1. TEN then TENET (NEST+MIRROR, campaign 7, anchor T) — TENET gains ET ---');
{
  const e = fresh(7);
  e.round.anchor = 'T';
  console.log('TEN:', JSON.stringify(forgeWord(e, 'TEN', 'TENXQZJKP')));
  console.log('TENET:', JSON.stringify(forgeWord(e, 'TENET', 'TENETXQZJ')));
  console.log('TENET cumulative total:', e.score);
  console.log('stats ets:', e.stats.ets, '| mirrors:', e.stats.mirrors, '| nests:', e.stats.nests);
}
console.log('--- 2. GAP alley (campaign 7, anchor C) — ROCKET gains ET: 47 -> 70, total 129 -> 152 ---');
console.log(JSON.stringify(alley(['CABLE', 'CHARGE', 'ROCKET'], 'C', ['CABLEXQZJ', 'CHARGEXQZ', 'ROCKETXQZ'])));
for (const w of ['CABLE', 'CHARGE', 'ROCKET']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 3. CLUSTER alley (campaign 7, anchor S) — STREET gains ET ---');
console.log(JSON.stringify(alley(['STREET', 'TRYST', 'THREE'], 'S', ['STREETXQZ', 'TRYSTABDE', 'THREEXQZJ'])));
for (const w of ['STREET', 'TRYST', 'THREE']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 4. TROUGH alley (campaign 7, anchor B) — BASKET gains ET: 59 -> 88, total 315 -> 344 ---');
console.log(JSON.stringify(alley(['BASKET', 'TROPICAL', 'LAWYER'], 'B', ['BASKETXQZ', 'TROPICALX', 'LAWYERXQZ'])));
for (const w of ['BASKET', 'TROPICAL', 'LAWYER']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 5. ET singles LINK/neutral ---');
for (const w of ['STREET', 'SWEET', 'BASKET', 'ISLET', 'INSET', 'MARKET', 'FORGET', 'COMET']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 6. masters in own levels (changed + sanity) ---');
for (const idx of [42, 91, 115, 145, 151, 152, 153, 313, 314, 315, 316, 317, 318, 319, 320, 321, 322, 323, 324, 325, 326, 327, 328, 329, 330]) {
  const level = LEVELS[idx];
  console.log(level.name, 'level', idx + 1, 'master:', JSON.stringify(single(level.master, idx, undefined)));
}
console.log('--- 7. ET masters as LINK/neutral singles ---');
for (const w of ['TREBUCHET', 'TENET', 'TRUMPET']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
console.log('--- 8. ET alley (campaign 7, anchor T) ---');
console.log(JSON.stringify(alley(['TRUMPET', 'TENET', 'TREBUCHET'], 'T', ['TRUMPET', 'TENET', 'TREBUCHET'])));
console.log('--- 9. ET smith: TREBUCHET single, stats + badge ---');
{
  const e = fresh(7);
  e.round.anchor = 'T';
  console.log('TREBUCHET:', JSON.stringify(forgeWord(e, 'TREBUCHET')));
  console.log('stats.ets:', e.stats.ets, 'et-smith badge:', e.save.badges.includes('et-smith'), 'badges:', JSON.stringify(e.save.badges));
}
console.log('--- 10. old ET words LINK/neutral (no dedicated section) ---');
for (const w of ['PLANET', 'CARPET', 'JACKET', 'ROCKET', 'TENET']) console.log(w, 'LINK/neutral:', JSON.stringify(linkNeutral(w)));
