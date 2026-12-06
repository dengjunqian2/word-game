// v82: verify the SLALOM alley (ROTATOR > REPAPER > REVIVER) with the real
// engine seq() on v81 AND v82 code. The README extractor missed this alley
// (its regex only matches ALL-CAPS mechanic names like RANGEs, not
// title-case "Slaloms") — the complete or-grep-v82.log caught it.
import * as eng82 from '../game/src/engine.js';
import * as eng81 from '../../word-game-20261204-v81/game/src/engine.js';
function seq(eng, words) {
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
const s81 = seq(eng81, ['ROTATOR', 'REPAPER', 'REVIVER']);
console.log('v81 SLALOM alley ROTATOR>REPAPER>REVIVER:', s81.vals.join('/'), '=', s81.total, '(README 1938/5526/7772 = 15236)');
const s82 = seq(eng82, ['ROTATOR', 'REPAPER', 'REVIVER']);
console.log('v82 SLALOM alley ROTATOR>REPAPER>REVIVER:', s82.vals.join('/'), '=', s82.total);
if (s81.vals.join('/') !== '1938/5526/7772' || s81.total !== 15236) { console.error('v81 MISMATCH vs README'); process.exit(1); }
if (s82.vals.join('/') !== '2906/5526/7772' || s82.total !== 16204) { console.error('v82 UNEXPECTED'); process.exit(1); }
console.log('SLALOM ALLEY v82: 2906/5526/7772 = 16204 VERIFIED');
