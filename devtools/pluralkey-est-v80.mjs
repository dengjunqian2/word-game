// v80: pluralKey('EST') must be 'ests' and present in STAT_ZERO before the
// play-test (v56 lesson). Also forge TEMPEST once to confirm stats.ests=1
// and the est-smith badge fires.
import * as eng from '../game/src/engine.js';

const engine = eng.makeEngine(12345);
engine.screen = eng.SCREEN_PLAY;
eng.startRound(engine, 'campaign', 7);
engine.round.anchor = 'T';
engine.round.rack = 'TEMPEST'.split('').map((letter) => ({ letter, used: false }));
engine.round.word = [];
for (const ch of 'TEMPEST') {
  const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
  engine.round.rack[idx].used = true;
  engine.round.word.push(idx);
}
const res = eng.forgeWord(engine);
console.log('TEMPEST forge:', JSON.stringify(res));
console.log('stats.ests:', engine.stats.ests, '| est-smith badge:', engine.save.badges.includes('est-smith'));
console.log('TAGFNS:', eng.TAGFNS ? 'n/a' : 'n/a');
import * as det from '../game/src/detectors.js';
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
if (engine.stats.ests !== 1 || !engine.save.badges.includes('est-smith')) process.exit(1);
console.log('PLURALKEY EST: PASS');
