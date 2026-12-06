// Lever 12: condense the REMAINING family-group comments in game/src/detectors.js
// to one-line definitions (lever 11 already did the six suffix-family comments).
// Rule text is kept verbatim; example lists are dropped (examples live in the
// README and the play-test). Comment lines only, 0 non-comment lines changed.
// Also collapses runs of 2+ blank lines to one. Run from the version dir:
//   node devtools/apply-lever12-v85.mjs
import fs from 'node:fs';
const p = 'game/src/detectors.js';
let s = fs.readFileSync(p, 'utf8');
const before = s.length;
const reps = [
[`// The intrinsic (no-earlier-word) word-shape detectors, shared by engine.js
// and render.js so the two can never drift apart. Pure functions of the
// word (uppercase); no round state. (Dossier lever: engine.js duplicated
// them as inline IIFEs and render.js as top-level copies.)`,
`// Word-shape detectors, shared by engine.js and render.js (pure functions of the word, uppercase; no round state).`],
[`// PEAK/VALLEY share one scan: a single interior extremum (a max for
// PEAK, a min for VALLEY), approached and left monotonically, with a
// strict step on both sides. (Dossier lever: the two near-identical
// loops.)`,
`// PEAK/VALLEY share one scan: a single interior extremum, approached and left monotonically, strict step both sides.`],
[`// PEAK — the letters rise to a high point, then fall (BOOK, MOON, APPLE,
// COOKIE). VALLEY — the letters fall to a low point, then rise (CAT, BAG,
// WET, SAW).`,
`// PEAK — letters rise to a high point then fall; VALLEY — fall to a low point then rise.`],
[`// Count family — one letter appears exactly three times (EERIE, CABANA,
// TATTOO); a letter ×4+ is NOT a TRIPLE.`,
`// TRIPLE — one letter appears exactly three times; a letter ×4+ is NOT a TRIPLE.`],
[`// Count family — at least two DISTINCT letters each appear exactly twice
// (ATHLETE, AVERAGE, CHURCH, CLINIC); a letter ×4+ does NOT count.`,
`// TWO-PAIR — at least two DISTINCT letters each appear exactly twice; a letter ×4+ does NOT count.`],
[`// Count family — at least three DISTINCT letters each appear exactly twice
// (OPINION, PREPARE, PRESSURE, PROFESSOR); every THREE-PAIR is a TWO-PAIR.`,
`// THREE-PAIR — at least three DISTINCT letters each appear exactly twice; every THREE-PAIR is a TWO-PAIR.`],
[`// Repeat family — a letter repeats with exactly N letters between it,
// all N between letters differing from the repeated one: SANDWICH 1 /
// BRIDGE 2 / TRIO 3 / QUAD 4 / PENTA 5 / GAP6 6 / GAP7 7 — the seven ways
// a letter can repeat across a gap, all paying. (Dossier lever: six
// near-identical loops share one.)`,
`// Repeat family — a letter repeats with exactly N letters between it, all differing from it: SANDWICH 1 / BRIDGE 2 / TRIO 3 / QUAD 4 / PENTA 5 / GAP6 6 / GAP7 7.`],
[`// Positional family — first and last letters exactly N apart, no A/Z wrap:
// BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 /
// BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 /
// BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 /
// EIGHTEEN 18 / NINETEEN 19 / TWENTY 20 / TWENTYONE 21 / TWENTYTWO 22 /
// TWENTYTHREE 23 / TWENTYFOUR 24 — the twenty-five ways a word's ends can relate, all paying.
// (Dossier lever: twenty near-identical one-liners share one; member examples
// live in the README and the play-test, not here.)`,
`// Positional family — first and last letters exactly N apart, no A/Z wrap: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 / EIGHTEEN 18 / NINETEEN 19 / TWENTY 20 / TWENTYONE 21 / TWENTYTWO 22 / TWENTYTHREE 23 / TWENTYFOUR 24.`],
[`// STUMBLE/DIP share one scan: exactly one wrong step (a descent for
// STUMBLE, an ascent for DIP) with a strict step the other way on both
// sides of it. (Dossier lever: the two near-identical loops.)`,
`// STUMBLE/DIP share one scan: exactly one wrong step, with a strict step the other way on both sides.`],
[`// STUMBLE — letters climb, dip once, then climb again (BLACK, BLADE, BLOCK).
// DIP — letters fall, step up once, then fall again (CAVE, PLANE, WRITE).`,
`// STUMBLE — climb, dip once, climb again; DIP — fall, step up once, fall again.`],
[`// Shared slope scan for the multi-change slope detectors: [first
// direction, direction-change count], or null on a flat step.`,
`// Shared slope scan: [first direction, direction-change count], or null on a flat step.`],
[`// RAVINE — letters fall, rise, fall, rise, then fall again: exactly four
// direction changes, the first a descent, no flat step. The fall-first twin of RANGE.`,
`// RAVINE — exactly four direction changes, first a descent, no flat step; the fall-first twin of RANGE.`],
[`// RANGE — letters rise, fall, rise, fall, then rise again: exactly four
// direction changes, the first an ascent, no flat step. The rise-first twin of RAVINE.`,
`// RANGE — exactly four direction changes, first an ascent, no flat step; the rise-first twin of RAVINE.`],
[`// TROUGH/CREST — exactly three direction changes, no flat step: TROUGH
// falls first, CREST rises first. The three-change pair.`,
`// TROUGH/CREST — exactly three direction changes, no flat step: TROUGH falls first, CREST rises first.`],
[`// DALE — exactly two direction changes, first an ascent, no flat step
// (ABSENT, ACTOR, ADAPT, ADMIT); the two-change rise-first slope word.`,
`// DALE — exactly two direction changes, first an ascent, no flat step.`],
[`// KNOLL — exactly two direction changes, first a descent, no flat step
// (FALSE, FABLE, PESTO, CABLE); the fall-first twin of DALE.`,
`// KNOLL — exactly two direction changes, first a descent, no flat step; the fall-first twin of DALE.`],
[`// ZIGZAG — exactly five direction changes, first a rise, no flat step
// (ATHLETE, BICYCLE, CHAMPION); the five-change rise-first slope word.`,
`// ZIGZAG — exactly five direction changes, first a rise, no flat step.`],
[`// SLALOM — exactly five direction changes, first a fall, no flat step
// (BALANCE, CAPITAL, DAUGHTER, GENERAL); the fall-first twin of ZIGZAG.`,
`// SLALOM — exactly five direction changes, first a fall, no flat step; the fall-first twin of ZIGZAG.`],
[`// SWITCHBACK — exactly six direction changes, first a fall, no flat step
// (LANGUAGE, NEGATIVE, TELESCOPE, ULTIMATE); the six-change slope word.`,
`// SWITCHBACK — exactly six direction changes, first a fall, no flat step.`],
[`// AURORA — starts AND ends with a vowel (ABLE, ABOVE, AEROSPACE,
// AUSTRALIA, ATTITUDE); the vowel-ends mechanic.`,
`// AURORA — starts AND ends with a vowel.`],
[`// ARIA — more vowels than consonants (AERIE, AUREOLE, AEROSOL);
// the vowel-share mechanic (AURORA is vowel position).`,
`// ARIA — more vowels than consonants.`],
[`// ING — the word ends in -ING (GUIDING, GLIDING, GROWING); the first
// suffix-family member (×1.5).`,
`// ING — ends in -ING; the first suffix-family member (×1.5).`],
[`// The intrinsic (no-earlier-word) mechanic tags, in display order, shared by
// the preview line and the chain panel so the two can never drift apart.
// ASCENT — three alphabet-consecutive letters in a row (DEF in DEFEND,
// STU in STUDENT, RST in BURST); a local alphabet run.`,
`// Intrinsic mechanic tags, in display order, shared by the preview line and the chain panel. ASCENT — three alphabet-consecutive letters in a row.`],
[`// ER — ends in -ER (HER, PER are the only 3-letter ER words); the
// richest suffix candidate (top LINK REDIVIDER 4602).`,
`// ER — ends in -ER; the richest suffix candidate (top LINK REDIVIDER 4602).`],
[`// ED — ends in -ED (RED, BED are the only 3-letter ED words); 57 words,
// 0 bare; never meets ING or ER (a word cannot end in both).`,
`// ED — ends in -ED; 57 words, 0 bare; never meets ING or ER.`],
[`// LY — ends in -LY (FLY, JULY are the only 3-letter LY words); 41 words,
// 0 bare; never meets ING, ER or ED; no all-LINK LY alley exists.`,
`// LY — ends in -LY; 41 words, 0 bare; never meets ING, ER or ED; no all-LINK LY alley exists.`],
];
let n = 0;
for (const [oldT, newT] of reps) {
  const idx = s.indexOf(oldT);
  if (idx === -1) { console.log('NOT FOUND:', JSON.stringify(oldT.slice(0, 60))); process.exit(1); }
  if (s.indexOf(oldT, idx + 1) !== -1) { console.log('AMBIGUOUS:', JSON.stringify(oldT.slice(0, 60))); process.exit(1); }
  s = s.slice(0, idx) + newT + s.slice(idx + oldT.length);
  n++;
}
// Collapse runs of 2+ blank lines to one.
const s2 = s.replace(/\n{3,}/g, '\n\n');
fs.writeFileSync(p, s2);
console.log(`lever12: ${n}/${reps.length} replacements, detectors.js ${before} -> ${s2.length} bytes (saved ${before - s2.length} B)`);
