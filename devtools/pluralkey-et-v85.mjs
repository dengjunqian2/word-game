// v85 pluralKey check (v56 lesson): pluralKey('ET') must exist in STAT_ZERO
// BEFORE the play-test. Adapted from pluralkey-al-v84.mjs.
import * as eng from '../game/src/engine.js';
import * as det from '../game/src/detectors.js';

const stats = eng.makeEngine(12345).stats;
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
console.log('isEtWord TREBUCHET:', det.isEtWord('TREBUCHET'), '| isEtWord ET:', det.isEtWord('ET'), '| isEtWord NET:', det.isEtWord('NET'));
const e = eng.makeEngine(12345);
e.screen = eng.SCREEN_PLAY;
eng.startRound(e, 'campaign', 7);
e.round.anchor = 'T';
e.round.rack = 'TREBUCHET'.split('').map((letter) => ({ letter, used: false }));
e.round.word = [];
for (const ch of 'TREBUCHET') {
  const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
  e.round.rack[idx].used = true;
  e.round.word.push(idx);
}
const res = eng.forgeWord(e);
console.log('TREBUCHET forge:', JSON.stringify(res), '| stats.ets:', e.stats.ets, '| et-smith badge fires:', e.save.badges.includes('et-smith'));
if (e.stats.ets !== 1) { console.error('stats.ets is not 1'); process.exit(1); }
if (!e.save.badges.includes('et-smith')) { console.error('et-smith badge missing'); process.exit(1); }
console.log('PLURALKEY ET: PASS');
