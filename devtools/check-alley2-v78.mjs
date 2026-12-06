// Why does ENCOURAGE pay 2524 in alley #1 but 1683 in alley #2? Print tags.
import * as eng from '../game/src/engine.js';
function alley(words, anchor) {
  const e = eng.makeEngine(12345);
  e.screen = eng.SCREEN_PLAY;
  eng.startRound(e, 'campaign', 7);
  e.round.anchor = anchor;
  for (const w of words) {
    e.round.rack = w.split('').map((letter) => ({ letter, used: false }));
    e.round.word = [];
    for (const ch of w) {
      const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
      e.round.rack[idx].used = true;
      e.round.word.push(idx);
    }
    const r = eng.forgeWord(e);
    console.log(w, r.ok ? r.points : r.reason, r.ok ? r.tags.join('+') : '', 'cum', e.score);
  }
}
console.log('--- alley #1 COURAGE>ENGAGE>ENCOURAGE ---');
alley(['COURAGE', 'ENGAGE', 'ENCOURAGE'], 'C');
console.log('--- alley #2 AVERAGE>ENGAGE>ENCOURAGE ---');
alley(['AVERAGE', 'ENGAGE', 'ENCOURAGE'], 'A');
