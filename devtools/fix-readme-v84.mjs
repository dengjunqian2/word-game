// v84 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v84.mjs
// Adapted from fix-readme-v83.mjs. Sources of truth:
//   census-v84.log (totals — dict UNCHANGED, no census lines move),
//   meets-v84.log (meets/never — AL meets 33 of the other 75; FOUR mechanics
//     gain +1 (THREE-PAIR 51 -> 52, DALE 46 -> 47, SLALOM 37 -> 38,
//     ARIA 61 -> 62); the other fifteen keep their count and gain AL in
//     their never-meets lists: AL goes after AGE where AGE is present
//     (AGE < AL < AR/ARIA/ASCENT), before AR where AGE is absent
//     (AL < AR < ASCENT), and SWITCHBACK's list is chronological (TAGFNS
//     order), so AL appends at the end (AL is the last mechanic).
//     Denominator 74 -> 75 on all 19 existing meets lines.),
//   forge-v84.log (masters, new masters, new-word LINKs, staged),
//   verify-al-alley-v84.mjs (AL alley REHEARSAL 1315 > LOCAL 251 >
//     LOYAL 768 = 2334, seq-verified; #2 REHEARSAL > LOYAL > LOCAL
//     2193, no tie; best all-LINK is the same triple — all three are LINKs).
//   Complete al-grep (devtools/al-grep-v84.txt, 16 hits, full lines in
//     devtools/al-grep-lines-v84.txt): tag sentences GLOBAL x2, INTERNAL,
//     HOSPITAL, BENGAL; alleys TRIO + TROUGH; masters lists x3 (the
//     GLOBAL/GROCERY/HOMEWORK/INTERNAL list is split across lines 340-341
//     and the v83 extractor MISSED it — its masters regex had a literal
//     space in "of the (three|four)"; fixed in extract-sentences-v84.mjs,
//     now 3 lists, 55 total). ANIMAL/CAPITAL/FESTIVAL/FORMAL/FRUGAL are
//     example words only, no values — no change. CRYSTAL 646 -> 719 and
//     INTERNAL 606 -> 659 / GLOBAL 566 -> 599 move, but CRYSTAL is not
//     named in the README, so no sentence changes for it.
//   GLOBAL L330 stays LINK form (LINK already the quoted value in v83:
//     66 was the LINK value, neutral was 44) — LINK joins the list and
//     the value moves 66 -> 99. BENGAL moves to engine tag order
//     (LINK first, v79 CLINIC precedent) so the crosscheck passes clean.
//   forge-trio-masters-v84.log (GLOBAL 566 -> 599, GROCERY 605 and
//     HOMEWORK 766 unchanged, INTERNAL 606 -> 659).
import fs from 'node:fs';

const path = './README.md';
let text = fs.readFileSync(path, 'utf8');
let applied = 0;

function repRe(re, newS, count = 1) {
  const found = (text.match(re) || []).length;
  if (found !== count) {
    console.error(`FAIL: expected ${count}x but found ${found}x: ${re}`);
    process.exit(1);
  }
  text = text.replace(re, newS);
  applied++;
}
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ws = (s) => new RegExp(esc(s).replace(/ /g, '\\s+'), 'g');

// --- 1. census totals: NONE change (v84 dict 4,724, identical to v83).
// --- 2. meets counts (other 74 -> other 75; +1 where the mechanic meets AL;
//     AL joins the never list where it does not meet it, after AGE where
//     AGE is present, before AR where it is not, except SWITCHBACK
//     whose list is chronological) ---
repRe(ws('it meets 51 of the other 74 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 52 of the other 75 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR meets AL (+1) — never list unchanged
repRe(ws('it meets 46 of the other 74 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 47 of the other 75 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets AL (+1) — never list unchanged
repRe(ws('it meets 44 of the other 74 mechanics: it never meets AGE, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 75 mechanics: it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets AL — after AGE
repRe(ws('it meets 40 of the other 74 mechanics: it never meets AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 40 of the other 75 mechanics: it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets AL — before AR
repRe(ws('it meets 37 of the other 74 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 38 of the other 75 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM meets AL (+1) — never list unchanged
repRe(ws('it meets 38 of the other 74 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR or AR'), 'it meets 38 of the other 75 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR or AL'); // SWITCHBACK never meets AL — chronological list, AL last
repRe(ws('it meets 45 of the other 74 mechanics: it never meets AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 45 of the other 75 mechanics: it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets AL — before AR
repRe(ws('it meets 61 of the other 74 mechanics: it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 62 of the other 75 mechanics: it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets AL (+1) — never list unchanged
repRe(ws('it meets 35 of the other 74 mechanics: it never meets ARIA, AGE, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets AL — after AGE
repRe(ws('it meets 42 of the other 74 mechanics: it never meets ARIA, AGE, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 42 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets AL — after AGE
repRe(ws('it meets 44 of the other 74 mechanics: it never meets AGE, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 75 mechanics: it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets AL — after AGE
repRe(ws('it meets 43 of the other 74 mechanics: it never meets AGE, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 75 mechanics: it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets AL — after AGE
repRe(ws('it meets 31 of the other 74 mechanics: it never meets ARIA, AGE, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets AL — after AGE
// AGE paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 30 of the other 74 mechanics: it never meets AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 75 mechanics: it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets AL — before AR
// IC paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 30 of the other 74 mechanics: it never meets AGE, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 75 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets AL — after AGE
// EST paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 27 of the other 74 mechanics: it never meets AGE, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'), 'it meets 27 of the other 75 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'); // EST never meets AL — after AGE
// INE paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 35 of the other 74 mechanics: it never meets AGE, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'), 'it meets 35 of the other 75 mechanics: it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'); // INE never meets AL — after AGE
// OR paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 40 of the other 74 mechanics: it never meets AGE, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 40 of the other 75 mechanics: it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // OR never meets AL — after AGE
// AR paragraph meets sentence (denominator + AL in its never list).
repRe(ws('it meets 35 of the other 74 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 35 of the other 75 mechanics: it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // AR never meets AL — after AGE

// --- 3. tag sentences touching AL words (forge-v84 §1; crosscheck pre-fix caught GLOBAL + BENGAL) ---
// GLOBAL (TRIO paragraph, no LINK in the list): LINK form, 66 -> 99; LINK joins the list (v83: 66 was the LINK value, neutral was 44).
repRe(ws('GLOBAL is a TRIO, a VAULT and a DALE at once (66 points)'), 'GLOBAL is a LINK, a TRIO, a VAULT, a DALE and an AL at once (99 points)');
// GLOBAL (VAULT paragraph, LINK already first): LINK form, 66 -> 99; AL appended.
repRe(ws('GLOBAL is a LINK, a TRIO, a VAULT and a DALE at once (66 points)'), 'GLOBAL is a LINK, a TRIO, a VAULT, a DALE and an AL at once (99 points)');
// BENGAL: LINK form, 44 -> 66; engine tag order (LINK first, v79 CLINIC precedent).
repRe(ws('BENGAL is a DECADE, a LINK and a DALE at once (44 points)'), 'BENGAL is a LINK, a DECADE, a DALE and an AL at once (66 points)');
// INTERNAL (RANGE paragraph, level master): 606 -> 659; AL appended.
repRe(ws('INTERNAL is a LINK, a TRIO, a SPAN and a RANGE at once (606 points as a level master)'), 'INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and an AL at once (659 points as a level master)');
// HOSPITAL (RANGE paragraph, level master): 615 -> 673; AL appended (theme word stays 2nd, as in v83).
repRe(ws('HOSPITAL is a LINK, a theme word, a LEAP and a RANGE at once (615 points as a level master)'), 'HOSPITAL is a LINK, a theme word, a LEAP, a RANGE and an AL at once (673 points as a level master)');

// --- 4. alleys touching AL words (forge-v84 §2) ---
// TRIO alley: GLOBAL 66 -> 99, total 398 -> 431.
repRe(ws('The alley runs GLOBAL (66) into LIKELY (173) into LIVELY (159), 398 points for three TRIOs'), 'The alley runs GLOBAL (99) into LIKELY (173) into LIVELY (159), 431 points for three TRIOs');
// TROUGH alley: TROPICAL 86 -> 129, total 272 -> 315.
repRe(ws('The alley runs BASKET (59) into TROPICAL (86) into LAWYER (127), 272 points for three TROUGHs'), 'The alley runs BASKET (59) into TROPICAL (129) into LAWYER (127), 315 points for three TROUGHs');

// --- 5. masters lists touching AL words (forge-v84 §3 + forge-trio-masters-v84.log) ---
// TRIO masters (split across lines 340-341): GLOBAL 566 -> 599, INTERNAL 606 -> 659; GROCERY 605, HOMEWORK 766 unchanged.
repRe(ws('GLOBAL, GROCERY, HOMEWORK and INTERNAL are the masters of the four new levels (566, 605, 766 and 606 points)'), 'GLOBAL, GROCERY, HOMEWORK and INTERNAL are the masters of the four new levels (599, 605, 766 and 659 points)');
// LEAP masters: HOSPITAL 615 -> 673.
repRe(ws('ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 615, 559 and 610 points)'), 'ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 673, 559 and 610 points)');
// DECADE masters: BENGAL 566 -> 599.
repRe(ws('DESIGN, RADISH, BENGAL and DANDELION are the masters of the four new levels (559, 573, 566 and 1036 points)'), 'DESIGN, RADISH, BENGAL and DANDELION are the masters of the four new levels (559, 573, 599 and 1036 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 326 themed levels'), 'Campaign** — 329 themed levels');
repRe(ws('Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Grand Forge)'), 'Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Rehearsal, Celestial, Seasonal, Grand Forge)');
repRe(ws('rotating through 520 forge words'), 'rotating through 523 forge words');
repRe(ws('182 badges to earn'), '184 badges to earn');

// --- 7. Scoring list: AL pays x1.5, after AR ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; an AR pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; an AR pays ×1.5; an AL pays ×1.5; LINKs in a row');

// --- 8. the new AL paragraph, after the AR paragraph ---
// Alley verified by engine seq(): REHEARSAL (1315) > LOCAL (251) >
// LOYAL (768) = 2334 (search #1 over 830,490 ordered triples,
// seq-confirmed; best all-LINK is the same triple — all three are LINKs;
// #2 REHEARSAL > LOYAL > LOCAL 2193, no tie). REHEARSAL/CELESTIAL/
// SEASONAL tag lists from the engine (LINK form; no LOOP in any).
const AL_PARA = 'A word that **ends in -AL** — REHEARSAL, CELESTIAL, SEASONAL — is an **AL** (×1.5). The two letters at the end are the -al suffix: the -al of local and loyal, of global and crystal — the ending that names a quality or a place, the way -AR names a thing that shines or moves. An AL needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: REHEARSAL is a LINK, a DUET, a SANDWICH, a BRIDGE, a QUAD, a STRIDE, a TWO-PAIR, a THREE-PAIR, a SLALOM and an AL at once (1315 points as a LINK value); CELESTIAL is a LINK, a DUET, a SANDWICH, a PENTA, a RANGE, a STRETCH, a TWO-PAIR and an AL at once (536 points as a LINK value); SEASONAL is a LINK, a DUET, a BRIDGE, a TRIO, a TROUGH, a BOUND, a TWO-PAIR and an AL at once (359 points as a LINK value). The alley runs REHEARSAL (1315) into LOCAL (251) into LOYAL (768), 2334 points for three ALs in one round. 95 words in the dictionary end in -AL — 0 of them is AL-and-nothing-else — and the value lives in its ending: it pays for the -al suffix — LOCAL, LOYAL, GLOBAL — the -AL that names a quality or a place, the way -AR names a thing that shines or moves. An AL can never be a SLIDE (its last two letters, A and L, rise — A comes before L — so the word can never fall all the way down), a DRY (the -AL ending carries an A, so an AL word always holds a vowel), an ING (a word that ends in -AL can never end in -ING), an ER (a word that ends in -AL can never end in -ER), an ED (a word that ends in -AL can never end in -ED), an LY (a word that ends in -AL can never end in -LY), an AGE (a word that ends in -AL can never end in -AGE), an IC (a word that ends in -AL can never end in -IC), an EST (a word that ends in -AL can never end in -EST), an INE (a word that ends in -AL can never end in -INE), an OR (a word that ends in -AL can never end in -OR) or an AR (a word that ends in -AL can never end in -AR), and in this dictionary it meets 33 of the other 75 mechanics: it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG (a word ending in -AL is none of those shapes) — but it stacks with everything else: REHEARSAL, CELESTIAL and SEASONAL are the masters of the three new levels (2472, 1303 and 1038 points).';
const anchor = 'RACECAR, STREETCAR and GRAMMAR are the masters of the three new levels (5067, 2006 and 1115 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: AR paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + AL_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v84: ${applied} replacements applied OK`);
