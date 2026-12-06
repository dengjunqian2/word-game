// v84 round-3 master screen: for each PASSING round-3 suffix, top master candidates
// by LINK (pre-new-mechanic engine) + already-masters in the set.
// Run from the version dir: node devtools/probe-round3-masters-v84.mjs
import { WORDS } from '../game/src/words.js';
import * as det from '../game/src/detectors.js';
import { LEVELS } from '../game/src/config.js';
import * as eng from '../game/src/engine.js';

const U = WORDS.map((w) => w.toUpperCase());
const masters = new Set(LEVELS.map((l) => l.master));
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

for (const suf of ['ATE','URE','AL','EL','IL','US','ET','IT','OT','UT','OW','AY','EY']) {
  const words = U.filter((w) => w.length > 3 && w.endsWith(suf));
  const already = words.filter((w) => masters.has(w));
  const cands = words.filter((w) => !masters.has(w)).map((w) => [w, linkOf(w)]);
  cands.sort((a, b) => b[1] - a[1]);
  console.log(`-${suf}: count ${words.length} already-masters [${already.join(' ') || '(none)'}] top-LINK: ${cands.slice(0, 6).map(([w, v]) => w + ':' + v).join(' ')}`);
}
