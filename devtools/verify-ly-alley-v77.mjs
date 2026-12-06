// Verify the LY alley (ACTUALLY > FIREFLY > WOOLLY) with the real engine
// seq() in School (level 7), the same method as forge-v77.mjs section 2.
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
const got = seq(['ACTUALLY', 'FIREFLY', 'WOOLLY']);
console.log('LY alley ACTUALLY>FIREFLY>WOOLLY seq:', got.vals.join('/'), '=', got.total, '(arith said 729/321/446 = 1496)');
if (got.vals.join('/') !== '729/321/446' || got.total !== 1496) { console.error('ALLEY MISMATCH'); process.exit(1); }
// Also verify the #2 candidate for the record.
const second = seq(['ACTUALLY', 'WOOLLY', 'FIREFLY']);
console.log('#2 ACTUALLY>WOOLLY>FIREFLY seq:', second.vals.join('/'), '=', second.total, '(arith said 729/409/350 = 1488)');
console.log('LY ALLEY VERIFIED');
