// v83 pluralKey check (v56 lesson): pluralKey('AR') must exist in STAT_ZERO
// BEFORE the play-test. Adapted from pluralkey-or-v82.mjs.
import * as eng from '../game/src/engine.js';
import * as det from '../game/src/detectors.js';

const stats = eng.makeEngine(12345).stats;
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
console.log('isArWord RACECAR:', det.isArWord('RACECAR'), '| isArWord AR:', det.isArWord('AR'), '| isArWord CAR:', det.isArWord('CAR'));
const e = eng.makeEngine(12345);
e.screen = eng.SCREEN_PLAY;
eng.startRound(e, 'campaign', 7);
e.round.anchor = 'R';
e.round.rack = 'RACECAR'.split('').map((letter) => ({ letter, used: false }));
e.round.word = [];
for (const ch of 'RACECAR') {
  const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
  e.round.rack[idx].used = true;
  e.round.word.push(idx);
}
const res = eng.forgeWord(e);
console.log('RACECAR forge:', JSON.stringify(res), '| stats.ars:', e.stats.ars, '| ar-smith badge fires:', e.save.badges.includes('ar-smith'));
if (e.stats.ars !== 1) { console.error('stats.ars is not 1'); process.exit(1); }
if (!e.save.badges.includes('ar-smith')) { console.error('ar-smith badge missing'); process.exit(1); }
console.log('PLURALKEY AR: PASS');
