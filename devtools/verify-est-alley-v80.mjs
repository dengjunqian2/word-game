// Verify the EST alley (PEST > TEST > TEMPEST) with the real engine
// seq() in School (level 7), the same method as forge-v80.mjs section 2
// and verify-ic-alley-v79.mjs. #2 (GREATEST > PEST > TEMPEST) is 1378,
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
const got = seq(['PEST', 'TEST', 'TEMPEST']);
console.log('EST alley PEST>TEST>TEMPEST seq:', got.vals.join('/'), '=', got.total, '(arith said 35/127/1299 = 1461)');
if (got.vals.join('/') !== '35/127/1299' || got.total !== 1461) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['GREATEST', 'PEST', 'TEMPEST']);
console.log('#2 GREATEST>PEST>TEMPEST seq:', second.vals.join('/'), '=', second.total, '(arith said 269/26/1083 = 1378)');
if (second.vals.join('/') !== '269/26/1083' || second.total !== 1378) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('EST ALLEY VERIFIED');
