// v81: pluralKey('INE') must be 'ines' and present in STAT_ZERO before the
// play-test (v56 lesson). Also forge EXAMINE once to confirm stats.ines=1
// and the ine-smith badge fires.
import * as eng from '../game/src/engine.js';

const engine = eng.makeEngine(12345);
engine.screen = eng.SCREEN_PLAY;
eng.startRound(engine, 'campaign', 7);
engine.round.anchor = 'E';
engine.round.rack = 'EXAMINE'.split('').map((letter) => ({ letter, used: false }));
engine.round.word = [];
for (const ch of 'EXAMINE') {
  const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
  engine.round.rack[idx].used = true;
  engine.round.word.push(idx);
}
const res = eng.forgeWord(engine);
console.log('EXAMINE forge:', JSON.stringify(res));
console.log('stats.ines:', engine.stats.ines, '| ine-smith badge:', engine.save.badges.includes('ine-smith'));
import * as det from '../game/src/detectors.js';
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
if (engine.stats.ines !== 1 || !engine.save.badges.includes('ine-smith')) process.exit(1);
console.log('PLURALKEY INE: PASS');
