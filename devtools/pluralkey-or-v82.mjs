// v82: pluralKey('OR') must be 'ors' and present in STAT_ZERO before the
// play-test (v56 lesson). Also forge ROTATOR once to confirm stats.ors=1
// and the or-smith badge fires.
import * as eng from '../game/src/engine.js';

const engine = eng.makeEngine(12345);
engine.screen = eng.SCREEN_PLAY;
eng.startRound(engine, 'campaign', 7);
engine.round.anchor = 'R';
engine.round.rack = 'ROTATOR'.split('').map((letter) => ({ letter, used: false }));
engine.round.word = [];
for (const ch of 'ROTATOR') {
  const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
  engine.round.rack[idx].used = true;
  engine.round.word.push(idx);
}
const res = eng.forgeWord(engine);
console.log('ROTATOR forge:', JSON.stringify(res));
console.log('stats.ors:', engine.stats.ors, '| or-smith badge:', engine.save.badges.includes('or-smith'));
import * as det from '../game/src/detectors.js';
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
if (engine.stats.ors !== 1 || !engine.save.badges.includes('or-smith')) process.exit(1);
console.log('PLURALKEY OR: PASS');
