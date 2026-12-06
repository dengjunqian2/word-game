// Verify the AR alley (STREETCAR > RADAR > RACECAR) with the real engine
// seq() in School (level 7), the same method as forge-v83.mjs section 2
// and verify-or-alley-v82.mjs. #2 (STREETCAR > RACECAR > RADAR) is 5983,
// no tie — verify the best only, plus #2 as a sanity check.
import * as eng from '../game/src/engine.js';
function seq(words) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  engine.round.anchor = words[0][0];
  const vals = [];
  for (const w of words) {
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
}
const got = seq(['STREETCAR', 'RADAR', 'RACECAR']);
console.log('AR alley STREETCAR>RADAR>RACECAR seq:', got.vals.join('/'), '=', got.total, '(arith said 1004/1088/4384 = 6476)');
if (got.vals.join('/') !== '1004/1088/4384' || got.total !== 6476) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['STREETCAR', 'RACECAR', 'RADAR']);
console.log('#2 STREETCAR>RACECAR>RADAR seq:', second.vals.join('/'), '=', second.total, '(arith said 1004/3684/1295 = 5983)');
if (second.vals.join('/') !== '1004/3684/1295' || second.total !== 5983) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('AR ALLEY VERIFIED');
