// Focused cross-check (v85): every README sentence naming an ET word must match
// the engine (LINK or neutral form) in both value and tag list. Master/alley/
// molten sentences are context-dependent and are checked by forge-v85.mjs.
// Adapted from crosscheck-al-sentences-v84.mjs (same structure, isEtWord).
// Notes: (1) test isEtWord on the sentence word itself — masters like
// EDUCATION are not dictionary words; (2) a loop word forged as LINK shows
// LOOP in engine tags while the README lists LINK for some — accept
// LINK~LOOP on the first tag, the value already includes both multipliers;
// (3) also cover the "— N mechanics on one word, N points" dash form and
// its mechanics count.
import fs from 'node:fs';
import * as eng from '../game/src/engine.js';
import * as det from '../game/src/detectors.js';

const raw = fs.readFileSync('README.md', 'utf8');
const text = raw.replace(/\s+/g, ' ');

function forge(word, anchor) {
  const engine = eng.makeEngine(12345);
  engine.screen = eng.SCREEN_PLAY;
  eng.startRound(engine, 'campaign', 7);
  if (anchor) engine.round.anchor = anchor;
  engine.round.rack = word.split('').map((letter) => ({ letter, used: false }));
  engine.round.word = [];
  for (const ch of word) {
    const idx = engine.round.rack.findIndex((t, i) => !t.used && t.letter === ch && !engine.round.word.includes(i));
    if (idx < 0) return null;
    engine.round.rack[idx].used = true;
    engine.round.word.push(idx);
  }
  const res = eng.forgeWord(engine);
  if (!res.ok) return null;
  return { points: res.points, tags: res.tags.map((t) => t.replace(/!$/, '')) };
}
const parseTags = (s) => s.split(/, | and /).map((t) => t.replace(/^(a|an) /, '').trim()).filter(Boolean);
const sameList = (a, b) => a.length === b.length && a.every((t, i) => t === b[i]);
const NUMW = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10 };

let checked = 0, skipped = 0, bad = 0;
const seen = new Set();
function checkOne(word, tagsText, points, qual, desc) {
  if (!det.isEtWord(word)) return;
  if (/master|alley|molten|theme word/.test(qual + ' ' + tagsText)) { skipped++; return; }
  const key = word + '|' + points + '|' + qual + '|' + desc;
  if (seen.has(key)) return;
  seen.add(key);
  checked++;
  const link = forge(word, word[0]);
  const neutral = forge(word, word[1]);
  const listed = parseTags(tagsText);
  const norm = (tags) => (listed[0] === 'LINK' && tags[0] === 'LOOP' ? ['LINK', ...tags.slice(1)] : tags);
  // LINK is a chain mechanic, never in engine tags: a sentence may list LINK
  // instead of the leading LOOP (EVAPORATE style) or in front of it
  // (TREBUCHET/REDIVIDER style, both listed). Accept either form.
  const linkOk = link && link.points === points && (sameList(listed, ['LINK', ...link.tags]) || sameList(listed, norm(link.tags)));
  const neutralOk = neutral && neutral.points === points && sameList(listed, neutral.tags);
  let mechOk = true;
  const mm = desc.match(/(\w+) mechanics on one word/);
  if (mm && NUMW[mm[1]] !== undefined) mechOk = NUMW[mm[1]] === listed.length;
  if ((!linkOk && !neutralOk) || !mechOk) {
    bad++;
    console.log(`MISMATCH ${word} (${points}${qual ? ' ' + qual : ''}): listed=[${listed.join(', ')}]${mm ? ' desc=' + mm[0] : ''} LINK=${link ? link.points + ' [' + link.tags.join(', ') + ']' : 'n/a'} NEUT=${neutral ? neutral.points + ' [' + neutral.tags.join(', ') + ']' : 'n/a'}`);
  }
}
// Paren form: "... at once (N points...)"
// (?<!no ) guards the "In this dictionary no QUINTET is a WEAVE, a UNISON,
// a TWIN or a DRY — but it stacks with everything else: EDUCATION is a
// LINK ... at once (260 points)" negative construction, whose tags run
// through the em-dash into the next sentence (false positive in the first
// v85 run — the only ET word in a "no X is a" construction).
const re1 = /(?<![A-Z])(?<!no )([A-Z][A-Z-]{2,8}) is ((?:a |an )[^.;()]*?) at once \((\d+) points([^)]*)\)/g;
let m;
while ((m = re1.exec(text)) !== null) checkOne(m[1], m[2], Number(m[3]), m[4], '');
// Dash form: "... at once — ... N points"
const re2 = /(?<![A-Z])(?<!no )([A-Z][A-Z-]{2,8}) is ((?:a |an )[^.;()]*?) at once — ([^.;]*?)(\d+) points/g;
while ((m = re2.exec(text)) !== null) checkOne(m[1], m[2], Number(m[4]), '', m[3]);
console.log(`et sentences checked=${checked} skipped(master/alley/molten/theme)=${skipped} mismatches=${bad}`);
process.exit(bad ? 1 : 0);
