// Verify the AGE alley (COURAGE > ENGAGE > ENCOURAGE) with the real engine
// seq() in School (level 7), the same method as forge-v78.mjs section 2
// and verify-ly-alley-v77.mjs.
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
const got = seq(['COURAGE', 'ENGAGE', 'ENCOURAGE']);
console.log('AGE alley COURAGE>ENGAGE>ENCOURAGE seq:', got.vals.join('/'), '=', got.total, '(arith said 182/719/2524 = 3425)');
if (got.vals.join('/') !== '182/719/2524' || got.total !== 3425) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['AVERAGE', 'ENGAGE', 'ENCOURAGE']);
console.log('#2 AVERAGE>ENGAGE>ENCOURAGE seq:', second.vals.join('/'), '=', second.total, '(arith said 1015/719/1683 = 3417)');
if (second.vals.join('/') !== '1015/719/1683' || second.total !== 3417) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('AGE ALLEY VERIFIED');
