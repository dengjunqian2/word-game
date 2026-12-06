// v85 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v85.mjs
// Adapted from fix-readme-v84.mjs. Sources of truth:
//   census-v85.log (totals — dict UNCHANGED, no census lines move),
//   meets-v85.log (meets/never — ET meets 41 of the other 76; THREE
//     mechanics gain +1 among the 19 with meets lines (DALE 47 -> 48,
//     SLALOM 38 -> 39, ARIA 62 -> 63); the other sixteen keep their count
//     and gain ET in their never-meets lists: ET goes after EST where
//     EST is present (EST < ET < GAP6/GAP7/FORTNIGHT/GAP/IC), after ER
//     where EST is absent (EST paragraph), and SWITCHBACK's list is
//     chronological (TAGFNS order), so ET appends at the end (ET is the
//     last mechanic). Denominator 75 -> 76 on all 19 existing meets lines.),
//   forge-v85.log (masters, new masters, new-word LINKs, staged),
//   verify-et-alley-v85.mjs (ET alley TRUMPET 401 > TENET 907 >
//     TREBUCHET 1496 = 2804, seq-verified; #2 PAMPHLET > TENET >
//     TREBUCHET 2742, no tie; best all-LINK is the same triple — all
//     three are LINKs).
//   Complete et-grep (devtools/et-grep-v85.txt, 36 hits): tag sentences
//     STREET x3 (124, 124, 83), ROCKET (master), SWEET (66), TREBUCHET
//     (693), ISLET (22), INSET (33), BASKET (59), JACKET (master);
//     alleys GAP + TROUGH; masters lists x2 (LEAP + TROUGH). MARKET is
//     an example word only, no value — no change. COMET 589 -> 633 and
//     STREET 624 -> 686 move, but COMET is not named in the README, so
//     no sentence changes for it (STREET's master check lives in the
//     play-test). The L339 STREET sentence quotes the neutral value (83)
//     with LINK first and TWO-PAIR dropped — a v84 inconsistency the ET
//     x1.5 exposes: fixed to the LINK form (186, full tag list).
//   BASKET's single sentence (59) is the NEUTRAL form: neutral is 59 in
//     v85, so the value stays 59 and only ET joins the tag list.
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

// --- 1. census totals: NONE change (v85 dict 4,724, identical to v84).
// --- 2. meets counts (other 75 -> other 76; +1 where the mechanic meets ET;
//     ET joins the never list where it does not meet it, after EST where
//     EST is present, after ER where it is not, except SWITCHBACK
//     whose list is chronological) ---
// POST-HOC CATCH (2026-12-06, after the first run): the AL paragraph ALSO
// has a meets line ("it meets 33 of the other 75 mechanics") — the brief's
// "19 mechanics" count was wrong, there are 20 (AL is the 20th). AL does
// NOT meet ET (a word ending in -AL can never end in -ET), so its
// numerator stays 33 and ET joins its never list after EST. Applied
// separately (devtools/fix-readme-v85-al.log) because the main script had
// already run; the replacement below is recorded here for the record and
// matches the applied change exactly.
repRe(ws('it meets 33 of the other 75 mechanics: it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG'), 'it meets 33 of the other 76 mechanics: it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG'); // AL never meets ET — after EST; numerator stays 33
repRe(ws('it meets 52 of the other 75 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 52 of the other 76 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, ET, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets ET — after EST
repRe(ws('it meets 47 of the other 75 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 48 of the other 76 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets ET (+1) — never list unchanged
repRe(ws('it meets 44 of the other 75 mechanics: it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 76 mechanics: it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, ET, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets ET — after EST
repRe(ws('it meets 40 of the other 75 mechanics: it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 40 of the other 76 mechanics: it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, ET, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets ET — after EST
repRe(ws('it meets 38 of the other 75 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 39 of the other 76 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM meets ET (+1) — never list unchanged
repRe(ws('it meets 38 of the other 75 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR or AL'), 'it meets 38 of the other 76 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR, AL or ET'); // SWITCHBACK never meets ET — chronological list, ET last
repRe(ws('it meets 45 of the other 75 mechanics: it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 45 of the other 76 mechanics: it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, ET, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets ET — after EST
repRe(ws('it meets 62 of the other 75 mechanics: it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 63 of the other 76 mechanics: it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets ET (+1) — never list unchanged
repRe(ws('it meets 35 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 76 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets ET — after EST
repRe(ws('it meets 42 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 42 of the other 76 mechanics: it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, ET, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets ET — after EST
repRe(ws('it meets 44 of the other 75 mechanics: it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 76 mechanics: it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, ET, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets ET — after EST
repRe(ws('it meets 43 of the other 75 mechanics: it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 76 mechanics: it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, ET, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets ET — after EST
repRe(ws('it meets 31 of the other 75 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 76 mechanics: it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets ET — after EST
// AGE paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 30 of the other 75 mechanics: it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 76 mechanics: it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, ET, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets ET — after EST
// IC paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 30 of the other 75 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 76 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets ET — after EST
// EST paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 27 of the other 75 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'), 'it meets 27 of the other 76 mechanics: it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'); // EST never meets ET — after ER
// INE paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 35 of the other 75 mechanics: it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'), 'it meets 35 of the other 76 mechanics: it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, ET, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'); // INE never meets ET — after EST
// OR paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 40 of the other 75 mechanics: it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 40 of the other 76 mechanics: it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // OR never meets ET — after EST
// AR paragraph meets sentence (denominator + ET in its never list).
repRe(ws('it meets 35 of the other 75 mechanics: it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 35 of the other 76 mechanics: it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // AR never meets ET — after EST

// --- 3. tag sentences touching ET words (forge-v85 §1; crosscheck pre-fix catches STREET + BASKET) ---
// STREET (CLUSTER + EDGE paragraphs, LINK form, x2): 124 -> 186; ET appended.
repRe(ws('STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO and a TWO-PAIR at once (124 points)'), 'STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a TWO-PAIR and an ET at once (186 points)', 2);
// STREET (TRIO paragraph, LINK form with TWO-PAIR dropped and the neutral value quoted — a v84 inconsistency): fixed to the full LINK form, 186.
repRe(ws('STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE and a TRIO at once (83 points)'), 'STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a TWO-PAIR and an ET at once (186 points)');
// SWEET (STUMBLE paragraph, LINK form): 66 -> 99; ET appended.
repRe(ws('SWEET is a LINK, a DOUBLE, a UNISON, an EDGE and a STUMBLE at once (66 points)'), 'SWEET is a LINK, a DOUBLE, a UNISON, an EDGE, a STUMBLE and an ET at once (99 points)');
// TREBUCHET (GAP7 paragraph, LINK value): 693 -> 1039; ET appended.
repRe(ws('TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR and a SLALOM at once (693 points as a LINK value)'), 'TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once (1039 points as a LINK value)');
// ISLET (DALE paragraph, LINK value): 22 -> 33; ET appended.
repRe(ws('ISLET is a LINK, an ELEVEN and a DALE at once (22 points as a LINK value)'), 'ISLET is a LINK, an ELEVEN, a DALE and an ET at once (33 points as a LINK value)');
// INSET (DALE paragraph, LINK value): 33 -> 49; ET appended.
repRe(ws('INSET is a LINK, a STUMBLE, an ELEVEN and a DALE at once (33 points as a LINK value)'), 'INSET is a LINK, a STUMBLE, an ELEVEN, a DALE and an ET at once (49 points as a LINK value)');
// BASKET (TROUGH paragraph, NEUTRAL form — neutral is 59 in v85, value stays): ET appended.
repRe(ws('BASKET is a TROUGH and an EIGHTEEN at once (59 points)'), 'BASKET is a TROUGH, an EIGHTEEN and an ET at once (59 points)');
// ROCKET (GAP paragraph, level master): 588 -> 632; ET appended.
repRe(ws('ROCKET is a LINK, a theme word and a GAP at once (588 points as a level master)'), 'ROCKET is a LINK, a theme word, a GAP and an ET at once (632 points as a level master)');
// JACKET (TROUGH paragraph, level master): 639 -> 709; ET appended.
repRe(ws('JACKET is a LINK, a theme word and a TROUGH at once (639 points as a level master)'), 'JACKET is a LINK, a theme word, a TROUGH and an ET at once (709 points as a level master)');

// --- 4. alleys touching ET words (forge-v85 §2) ---
// GAP alley: ROCKET 47 -> 70, total 129 -> 152.
repRe(ws('The alley runs CABLE (39) into CHARGE (43) into ROCKET (47), 129 points for three GAPs'), 'The alley runs CABLE (39) into CHARGE (43) into ROCKET (70), 152 points for three GAPs');
// TROUGH alley: BASKET 59 -> 88, total 315 -> 344.
repRe(ws('The alley runs BASKET (59) into TROPICAL (129) into LAWYER (127), 315 points for three TROUGHs'), 'The alley runs BASKET (88) into TROPICAL (129) into LAWYER (127), 344 points for three TROUGHs');

// --- 5. masters lists touching ET words (forge-v85 §3) ---
// LEAP masters: PLANET 559 -> 588.
repRe(ws('ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 673, 559 and 610 points)'), 'ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 673, 588 and 610 points)');
// TROUGH masters: BASKET 588 -> 632, CARPET 573 -> 610, JACKET 639 -> 709.
repRe(ws('BASKET, CARPET, JACKET and MELODY are the masters of the four new levels (588, 573, 639 and 588 points)'), 'BASKET, CARPET, JACKET and MELODY are the masters of the four new levels (632, 610, 709 and 588 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 329 themed levels'), 'Campaign** — 332 themed levels');
repRe(ws('Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Rehearsal, Celestial, Seasonal, Grand Forge)'), 'Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Rehearsal, Celestial, Seasonal, Trebuchet, Tenet, Trumpet, Grand Forge)');
repRe(ws('rotating through 523 forge words'), 'rotating through 526 forge words');
repRe(ws('184 badges to earn'), '186 badges to earn');

// --- 7. Scoring list: ET pays x1.5, after AL ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; an AR pays ×1.5; an AL pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; an AR pays ×1.5; an AL pays ×1.5; an ET pays ×1.5; LINKs in a row');

// --- 8. the new ET paragraph, after the AL paragraph ---
// Alley verified by engine seq(): TRUMPET (401) > TENET (907) >
// TREBUCHET (1496) = 2804 (search #1 over 274,560 ordered triples,
// seq-confirmed; best all-LINK is the same triple — all three are LINKs;
// #2 PAMPHLET > TENET > TREBUCHET 2742, no tie). TREBUCHET/TENET/
// TRUMPET tag lists from the engine (LINK form; LOOP first in all three).
const ET_PARA = 'A word that **ends in -ET** — TREBUCHET, TENET, TRUMPET — is an **ET** (×1.5). The two letters at the end are the -et suffix: the -et of basket and carpet, of rocket and planet — the ending that names a thing that holds or carries, the way -AL names a quality or a place. An ET needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once (1039 points as a LINK value); TENET is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an ET at once (750 points as a LINK value); TRUMPET is a LINK, a LOOP, a WAVE, a BOOKEND, a PENTA, a SLALOM and an ET at once (401 points as a LINK value). The alley runs TRUMPET (401) into TENET (907) into TREBUCHET (1496), 2804 points for three ETs in one round. 66 words in the dictionary end in -ET — 0 of them is ET-and-nothing-else — and the value lives in its ending: it pays for the -et suffix — BASKET, CARPET, ROCKET — the -ET that names a thing that holds or carries, the way -AL names a quality or a place. An ET can never be a SLIDE (its last two letters, E and T, rise — E comes before T — so the word can never fall all the way down), a DRY (the -ET ending carries an E, so an ET word always holds a vowel), an ING (a word that ends in -ET can never end in -ING), an ER (a word that ends in -ET can never end in -ER), an ED (a word that ends in -ET can never end in -ED), an LY (a word that ends in -ET can never end in -LY), an AGE (a word that ends in -ET can never end in -AGE), an IC (a word that ends in -ET can never end in -IC), an EST (a word that ends in -ET can never end in -EST), an INE (a word that ends in -ET can never end in -INE), an OR (a word that ends in -ET can never end in -OR) or an AL (a word that ends in -ET can never end in -AL), and in this dictionary it meets 41 of the other 76 mechanics: it never meets AGE, AL, AR, ASCENT, AURORA, CREST, DIP, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, OR, PEAK, QUINTET, RAVINE, REACH, SLIDE, STRETCH, SWITCHBACK, TAIL, THREE-PAIR, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VAULT or ZIGZAG (a word ending in -ET is none of those shapes) — but it stacks with everything else: TREBUCHET, TENET and TRUMPET are the masters of the three new levels (2058, 1624 and 1101 points).';
const anchor = 'REHEARSAL, CELESTIAL and SEASONAL are the masters of the three new levels (2472, 1303 and 1038 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: AL paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + ET_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v85: ${applied} replacements applied OK`);
