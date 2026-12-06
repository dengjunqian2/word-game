// Verify the OR alley (PHOSPHOR > ROTOR > ROTATOR) with the real engine
// seq() in School (level 7), the same method as forge-v82.mjs section 2
// and verify-ine-alley-v81.mjs. #2 (PHOSPHOR > RAZOR > ROTATOR) is 5745,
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
const got = seq(['PHOSPHOR', 'ROTOR', 'ROTATOR']);
console.log('OR alley PHOSPHOR>ROTOR>ROTATOR seq:', got.vals.join('/'), '=', got.total, '(arith said 807/907/4185 = 5899)');
if (got.vals.join('/') !== '807/907/4185' || got.total !== 5899) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['PHOSPHOR', 'RAZOR', 'ROTATOR']);
console.log('#2 PHOSPHOR>RAZOR>ROTATOR seq:', second.vals.join('/'), '=', second.total, '(arith said 807/753/4185 = 5745)');
if (second.vals.join('/') !== '807/753/4185' || second.total !== 5745) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('OR ALLEY VERIFIED');
