// v86 pluralKey check: forge CALCULUS and confirm stats.uss + us-smith.
// STAT_ZERO is not exported — the v84 pattern (forge a real word) is used.
// Run from the version dir: node devtools/pluralkey-us-v86.mjs
import * as eng from '../game/src/engine.js';
const e = eng.makeEngine(12345);
e.screen = eng.SCREEN_PLAY;
eng.startRound(e, 'campaign', 7);
e.round.anchor = 'C';
e.round.rack = 'CALCULUS'.split('').map((letter) => ({ letter, used: false }));
e.round.word = [];
for (const ch of 'CALCULUS') {
  const idx = e.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !e.round.word.includes(i));
  e.round.rack[idx].used = true;
  e.round.word.push(idx);
}
const res = eng.forgeWord(e);
console.log('CALCULUS forge:', JSON.stringify(res));
console.log('stats.uss:', e.stats.uss, '| us-smith badge:', e.save.badges.includes('us-smith'), '| badges:', JSON.stringify(e.save.badges));
console.log('isUsWord CALCULUS:', (await import('../game/src/detectors.js')).isUsWord('CALCULUS'), '| US:', (await import('../game/src/detectors.js')).isUsWord('US'), '| PLUS:', (await import('../game/src/detectors.js')).isUsWord('PLUS'));
if (!res.ok || e.stats.uss !== 1 || !e.save.badges.includes('us-smith')) process.exit(1);
console.log('PLURALKEY us -> uss: PASS');
