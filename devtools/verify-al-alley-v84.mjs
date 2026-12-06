// Verify the AL alley (REHEARSAL > LOCAL > LOYAL) with the real engine
// seq() in School (level 7), the same method as forge-v84.mjs section 2
// and verify-ar-alley-v83.mjs. #2 (REHEARSAL > LOYAL > LOCAL) is 2193,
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
const got = seq(['REHEARSAL', 'LOCAL', 'LOYAL']);
console.log('AL alley REHEARSAL>LOCAL>LOYAL seq:', got.vals.join('/'), '=', got.total, '(arith said 1315/251/768 = 2334)');
if (got.vals.join('/') !== '1315/251/768' || got.total !== 2334) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['REHEARSAL', 'LOYAL', 'LOCAL']);
console.log('#2 REHEARSAL>LOYAL>LOCAL seq:', second.vals.join('/'), '=', second.total, '(arith said 1315/430/448 = 2193)');
if (second.vals.join('/') !== '1315/430/448' || second.total !== 2193) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('AL ALLEY VERIFIED');
