// Verify the INE alley (MINE > ENGINE > EXAMINE) with the real engine
// seq() in School (level 7), the same method as forge-v81.mjs section 2
// and verify-est-alley-v80.mjs. #2 (MINE > ERMINE > EXAMINE) is 4811,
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
const got = seq(['MINE', 'ENGINE', 'EXAMINE']);
console.log('INE alley MINE>ENGINE>EXAMINE seq:', got.vals.join('/'), '=', got.total, '(arith said 79/630/4252 = 4961)');
if (got.vals.join('/') !== '79/630/4252' || got.total !== 4961) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['MINE', 'ERMINE', 'EXAMINE']);
console.log('#2 MINE>ERMINE>EXAMINE seq:', second.vals.join('/'), '=', second.total, '(arith said 79/480/4252 = 4811)');
if (second.vals.join('/') !== '79/480/4252' || second.total !== 4811) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('INE ALLEY VERIFIED');
