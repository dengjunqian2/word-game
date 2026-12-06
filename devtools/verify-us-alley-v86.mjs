// v86: verify the top US alley candidates with the REAL engine seq().
// The arith search (forge-arith-v86.mjs, validated 11/11 vs live seq)
// found a TIE at the top: #1 CALCULUS>SERIOUS>STUDIOUS and #2
// CALCULUS>STRATUS>STUDIOUS both 807/695/2616 = 4118, both all-LINK.
// Verify both + #3 + #19 with seq() and confirm the tie is real.
// Run: node devtools/verify-us-alley-v86.mjs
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
const cands = [
  ['CALCULUS', 'SERIOUS', 'STUDIOUS'],
  ['CALCULUS', 'STRATUS', 'STUDIOUS'],
  ['FACETIOUS', 'SERIOUS', 'STUDIOUS'],
  ['CALCULUS', 'STUDIOUS', 'SERIOUS'],
  ['CAESIOUS', 'SERIOUS', 'STUDIOUS'],
  ['AQUEOUS', 'SERIOUS', 'STUDIOUS'],
];
for (const c of cands) {
  const r = seq(c);
  console.log(c.join('>'), 'seq:', r.vals.join('/'), '=', r.total);
}
console.log('arith #1/#2: 807/695/2616 = 4118 (tie); #3: 682/695/2616 = 3993; #19: 807/2198/827 = 3832');
