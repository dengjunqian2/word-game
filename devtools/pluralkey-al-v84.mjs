// v84 pluralKey check (v56 lesson): pluralKey('AL') must exist in STAT_ZERO
// BEFORE the play-test. Adapted from pluralkey-ar-v83.mjs.
import * as eng from '../game/src/engine.js';
import * as det from '../game/src/detectors.js';

const stats = eng.makeEngine(12345).stats;
console.log('TAGFNS:', det.TAGFNS.length, '| last:', det.TAGFNS[det.TAGFNS.length - 1][1]);
console.log('isAlWord REHEARSAL:', det.isAlWord('REHEARSAL'), '| isAlWord AL:', det.isAlWord('AL'), '| isAlWord PAL:', det.isAlWord('PAL'));
const e = eng.makeEngine(12345);
e.screen = eng.SCREEN_PLAY;
eng.startRound(e, 'campaign', 7);
e.round.anchor = 'R';
e.round.rack = 'REHEARSAL'.split('').map((letter) => ({ letter, used: false }));
e.round.word = [];
for (const ch of 'REHEARSAL') {
  const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
  e.round.rack[idx].used = true;
  e.round.word.push(idx);
}
const res = eng.forgeWord(e);
console.log('REHEARSAL forge:', JSON.stringify(res), '| stats.als:', e.stats.als, '| al-smith badge fires:', e.save.badges.includes('al-smith'));
if (e.stats.als !== 1) { console.error('stats.als is not 1'); process.exit(1); }
if (!e.save.badges.includes('al-smith')) { console.error('al-smith badge missing'); process.exit(1); }
console.log('PLURALKEY AL: PASS');
