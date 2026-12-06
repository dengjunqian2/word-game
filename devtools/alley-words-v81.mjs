// One-off: standalone LINK/neutral values for the INE alley words.
import * as eng from '../game/src/engine.js';
function mk() {
  const e = eng.makeEngine(12345);
  e.screen = eng.SCREEN_PLAY;
  eng.startRound(e, 'campaign', 7);
  return e;
}
function fw(e, w, anchor) {
  e.round.anchor = anchor;
  e.round.rack = w.split('').map((letter) => ({ letter, used: false }));
  e.round.word = [];
  for (const ch of w) {
    const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
    e.round.rack[idx].used = true;
    e.round.word.push(idx);
  }
  const r = eng.forgeWord(e);
  return r.ok ? { points: r.points, tags: r.tags.join('+') } : r.reason;
}
for (const w of ['MINE', 'ENGINE', 'ERMINE']) {
  console.log(w, 'LINK:', JSON.stringify(fw(mk(), w, w[0])), '| neutral:', JSON.stringify(fw(mk(), w, w[1])));
}
