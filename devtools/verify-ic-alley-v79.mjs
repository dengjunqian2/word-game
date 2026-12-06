// Verify the IC alley (TECTONIC > CLINIC > CIVIC) with the real engine
// seq() in School (level 7), the same method as forge-v79.mjs section 2
// and verify-age-alley-v78.mjs. #2 (TECTONIC > CRITIC > CIVIC) ties the
// arith total at 2865 — verify it too; both are all-LINK.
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
const got = seq(['TECTONIC', 'CLINIC', 'CIVIC']);
console.log('IC alley TECTONIC>CLINIC>CIVIC seq:', got.vals.join('/'), '=', got.total, '(arith said 538/600/1727 = 2865)');
if (got.vals.join('/') !== '538/600/1727' || got.total !== 2865) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['TECTONIC', 'CRITIC', 'CIVIC']);
console.log('#2 TECTONIC>CRITIC>CIVIC seq:', second.vals.join('/'), '=', second.total, '(arith said 538/600/1727 = 2865)');
if (second.vals.join('/') !== '538/600/1727' || second.total !== 2865) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('IC ALLEY VERIFIED');
