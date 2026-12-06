// v82: tags + post-OR LINK values for the top -OR master candidates.
// Run from the version dir: node devtools/tags-or-v82.mjs
import * as det from '../game/src/detectors.js';
import * as eng from '../game/src/engine.js';

const linkOf = (w) => {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  engine.round.anchor = w[0];
  engine.round.rack = w.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of w) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? res.points : 'ERR:' + res.reason;
};

const cands = ['ROTATOR', 'PHOSPHOR', 'ROTOR', 'RAZOR', 'SUCCESSOR', 'RUMOR', 'EMPEROR', 'EQUATOR', 'NEIGHBOR', 'CORRIDOR', 'DIRECTOR', 'SENATOR', 'EDITOR', 'MENTOR', 'AUTHOR', 'DOCTOR', 'ACTOR', 'SENSOR', 'VICTOR', 'TRACTOR'];
for (const w of cands) {
  const tags = det.intrinsicTags(w);
  console.log(`${w}: LINK ${linkOf(w)} tags [${tags.join(', ')}]${w === w.split('').reverse().join('') ? ' PALINDROME' : ''}`);
}
