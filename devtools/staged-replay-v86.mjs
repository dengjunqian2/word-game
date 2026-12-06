// v86 staged replay: neutral singles in School (level 7, anchor = w[1])
// on the v85 and v86 engines, + Grand Forge cross-check.
// Adapted from staged-replay-v72.mjs (chain unchanged since v72).
import * as eng86 from '../game/src/engine.js';
import * as eng85 from '../../word-game-20261204-v85/game/src/engine.js';
import * as det86 from '../game/src/detectors.js';

function forge(eng, word, levelIdx, anchor) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', levelIdx);
  if (anchor) engine.round.anchor = anchor;
  engine.round.rack = word.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of word) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    if (idx < 0) return { error: 'cannot build ' + word };
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  return res.ok ? { points: res.points, tags: res.tags.join('+') } : { error: res.reason };
}

const chain = ['CAT', 'TIGER', 'RAIN', 'NIGHT', 'LETTER', 'REED', 'DOOR', 'ROOD', 'DREAM', 'MADAM', 'MEAD', 'DAME', 'EAT', 'EDUCATION', 'QUAINT', 'TRYST', 'COMMITTEE', 'TEN', 'ANT', 'TENANT', 'WORDSMITH'];
for (const [name, eng, gfIdx] of [['v85', eng85, 331], ['v86', eng86, 334]]) {
  let total = 0;
  const per = [];
  for (const w of chain) {
    const r = forge(eng, w, 7, w[1]);
    if (r.error) { console.log('forge failed', w, r.error); break; }
    total += r.points;
    per.push(`${w}=${r.points}`);
  }
  console.log(name, 'staged neutral total (School):', total);
  console.log(per.join(' '));
  console.log(name, 'staged uss:', chain.filter((w) => det86.isUsWord(w)).join(', ') || 'none');
  let totalGF = 0;
  for (const w of chain) {
    const r = forge(eng, w, gfIdx, w[1]);
    totalGF += r.points;
  }
  console.log(name, 'Grand Forge neutral total:', totalGF);
}
// WORDSMITH master in Grand Forge (bestWordScore): forge with anchor W.
for (const [name, eng, gfIdx] of [['v85', eng85, 331], ['v86', eng86, 334]]) {
  const r = forge(eng, 'WORDSMITH', gfIdx, undefined);
  console.log(name, 'WORDSMITH master in Grand Forge:', JSON.stringify(r));
}
