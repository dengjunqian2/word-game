// Verify the ED alley (ADDRESSED > DEVELOPED > DEIFIED) with the real engine
// seq() in School (level 7), the same method as forge-v76.mjs section 2.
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
const got = seq(['ADDRESSED', 'DEVELOPED', 'DEIFIED']);
console.log('ED alley ADDRESSED>DEVELOPED>DEIFIED seq:', got.vals.join('/'), '=', got.total, '(arith said 1096/2828/7174 = 11098)');
if (got.vals.join('/') !== '1096/2828/7174' || got.total !== 11098) { console.error('ALLEY MISMATCH'); process.exit(1); }
// Also verify the #2 candidate for the record.
const second = seq(['QUEUED', 'DEVELOPED', 'DEIFIED']);
console.log('#2 QUEUED>DEVELOPED>DEIFIED seq:', second.vals.join('/'), '=', second.total, '(arith said 892/2828/7174 = 10894)');
console.log('ED ALLEY VERIFIED');
