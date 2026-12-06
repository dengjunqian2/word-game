// Verify the ET alley (TRUMPET > TENET > TREBUCHET) with the real engine
// seq() in School (level 7), the same method as forge-v85.mjs section 2
// and verify-al-alley-v84.mjs. #2 (PAMPHLET > TENET > TREBUCHET) is 2742,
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
const got = seq(['TRUMPET', 'TENET', 'TREBUCHET']);
console.log('ET alley TRUMPET>TENET>TREBUCHET seq:', got.vals.join('/'), '=', got.total, '(arith said 401/907/1496 = 2804)');
if (got.vals.join('/') !== '401/907/1496' || got.total !== 2804) { console.error('ALLEY MISMATCH'); process.exit(1); }
const second = seq(['PAMPHLET', 'TENET', 'TREBUCHET']);
console.log('#2 PAMPHLET>TENET>TREBUCHET seq:', second.vals.join('/'), '=', second.total, '(arith said 339/907/1496 = 2742)');
if (second.vals.join('/') !== '339/907/1496' || second.total !== 2742) { console.error('ALLEY #2 MISMATCH'); process.exit(1); }
console.log('ET ALLEY VERIFIED');
