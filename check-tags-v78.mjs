// Direct engine check for the README tag sentences (v78).
import * as eng from '../game/src/engine.js';
function forge(word, anchor) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  if (anchor) engine.round.anchor = anchor;
  engine.round.rack = word.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of word) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? { points: res.points, tags: res.tags } : { error: res.reason };
}
for (const w of ['ENCOURAGE', 'AVERAGE', 'LANGUAGE', 'ENGAGE']) {
  console.log(w, 'LINK(anchor w[0]):', JSON.stringify(forge(w, w[0])), '| NEUTRAL(anchor w[1]):', JSON.stringify(forge(w, w[1])));
}
