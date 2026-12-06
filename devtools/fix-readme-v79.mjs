// v79 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v79.mjs
// Adapted from fix-readme-v78.mjs. Sources of truth:
//   census-v79.log (totals — dict UNCHANGED, no census lines move),
//   meets-v79.log (meets/never — all 13 meets lines checked against it,
//     plus the AGE + LY paragraph sentences),
//   forge-v79.log (masters, new masters, new-word LINKs, staged),
//   forge-arith-v79.log (IC alley, seq-verified by verify-ic-alley-v79.mjs).
//   ONE mechanic gains +1 in meets count (KNOLL 42 -> 43 — 12 IC words
//   are KNOLLs); the other twelve keep their count and gain IC in their
//   never-meets lists (alphabetical). Denominator 69 -> 70 on all 15.
//   CLINIC's TWO-PAIR sentence is fixed too: it was a v64 error (165 =
//   the LINK value without the LOOP x2; the v64 engine already said 330)
//   and v79's crosscheck now covers it as an IC word — engine LINK value
//   495 with LOOP listed first (EERIE precedent).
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

// --- 1. census totals: NONE change (v79 dict 4,724, identical to v78).
// --- 2. meets counts (other 69 -> other 70; +1 where the mechanic meets IC;
//     IC joins the never list where it does not meet it, alphabetical) ---
repRe(ws('it meets 49 of the other 69 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 70 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets IC
repRe(ws('it meets 43 of the other 69 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 43 of the other 70 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE never meets IC
repRe(ws('it meets 42 of the other 69 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 43 of the other 70 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL meets IC (12 words) — never list unchanged
repRe(ws('it meets 39 of the other 69 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 39 of the other 70 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets IC
repRe(ws('it meets 35 of the other 69 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 70 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets IC
repRe(ws('it meets 37 of the other 69 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY'), 'it meets 37 of the other 70 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC or LY'); // SWITCHBACK never meets IC
repRe(ws('it meets 44 of the other 69 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 44 of the other 70 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets IC
repRe(ws('it meets 59 of the other 69 mechanics: it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 59 of the other 70 mechanics: it never meets ASCENT, DRY, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA never meets IC
repRe(ws('it meets 35 of the other 69 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 70 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets IC
repRe(ws('it meets 41 of the other 69 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 41 of the other 70 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets IC
repRe(ws('it meets 44 of the other 69 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 70 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets IC
repRe(ws('it meets 43 of the other 69 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 70 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets IC
repRe(ws('it meets 31 of the other 69 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 70 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets IC
// AGE paragraph meets sentence (denominator + IC in its never list).
repRe(ws('it meets 30 of the other 69 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 70 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets IC

// --- 3. tag sentences touching IC words (forge-v79 §1) ---
// CIVIC master 1699 -> 2299 (tags gain IC; LOOP first per engine order).
repRe(ws('CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TWO-PAIR at once (1699 points as a level master)'), 'CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TWO-PAIR and an IC at once (2299 points as a level master)');
// CLINIC LINK value 165 -> 495: the 165 was a v64 error (LINK without the
// LOOP x2 — the v64 engine already said 330); engine LINK value is 495
// with LOOP listed first (EERIE precedent).
repRe(ws('CLINIC is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST and a TWO-PAIR at once (165 points as a LINK value)'), 'CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once (495 points as a LINK value)');
// GARLIC master 599 -> 649.
repRe(ws('GARLIC is a LINK, a DIP, a LEAP and a KNOLL at once (599 points as a level master)'), 'GARLIC is a LINK, a DIP, a LEAP, a KNOLL and an IC at once (649 points as a level master)');
// LOGIC neutral 53 -> 79.
repRe(ws('LOGIC is a WAVE, a WEAVE, a CREST and a STRETCH at once (53 points)'), 'LOGIC is a WAVE, a WEAVE, a CREST, a STRETCH and an IC at once (79 points)');
// PLASTIC LINK 59 -> 89; tag list reordered to engine order (LINK first —
// the v64 sentence listed BAKER first, which the crosscheck rejects).
repRe(ws('PLASTIC is a BAKER, a LINK and a KNOLL at once (59 points)'), 'PLASTIC is a LINK, a BAKER, a KNOLL and an IC at once (89 points)');
// SEISMIC in the alley 243 -> 364.
repRe(ws('SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR and a KNOLL at once (243 points in the alley)'), 'SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR, a KNOLL and an IC at once (364 points in the alley)');
// STATIC LINK 59 -> 88.
repRe(ws('STATIC is a LINK, a SANDWICH, a CREST and a SWEET at once (59 points as a LINK value)'), 'STATIC is a LINK, a SANDWICH, a CREST, a SWEET and an IC at once (88 points as a LINK value)');
// TRAGIC LINK 44 -> 66; tag list reordered to engine order (LINK first —
// the v64 sentence listed SEVENTEEN first, which the crosscheck rejects).
repRe(ws('TRAGIC is a SEVENTEEN, a LINK and a KNOLL at once (44 points)'), 'TRAGIC is a LINK, a SEVENTEEN, a KNOLL and an IC at once (66 points)');
// VOLCANIC LINK 199 -> 299.
repRe(ws('VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN and a KNOLL at once (199 points as a LINK value)'), 'VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN, a KNOLL and an IC at once (299 points as a LINK value)');

// --- 4. alleys touching IC words (forge-v79 §2) ---
repRe(ws('The alley runs CLASSIC (223) into CLINIC (400) into CRITIC (476), 1099 points for three BOOKENDs in one round'), 'The alley runs CLASSIC (334) into CLINIC (600) into CRITIC (714), 1648 points for three BOOKENDs in one round');
repRe(ws('The alley runs CURIOUS (246) into SEISMIC (243) into CHAOS (142), 631 points for three SWEETs in one round'), 'The alley runs CURIOUS (246) into SEISMIC (364) into CHAOS (142), 752 points for three SWEETs in one round');

// --- 5. masters lists touching IC words (forge-v79 §3): GARLIC 599 -> 649, PLASTIC 589 -> 634, TRAGIC 566 -> 599 ---
repRe(ws('PLANE, GARLIC, SHAPE and WRITE are the masters of the four new levels (569, 599, 599 and 579 points)'), 'PLANE, GARLIC, SHAPE and WRITE are the masters of the four new levels (569, 649, 599 and 579 points)');
repRe(ws('PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels (589, 546, 597 and 533 points)'), 'PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels (634, 546, 597 and 533 points)');
repRe(ws('ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels (559, 566, 566 and 573 points)'), 'ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels (559, 566, 599 and 573 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 311 themed levels'), 'Campaign** — 314 themed levels');
repRe(ws('Actually, Woolly, Loudly, Average, Language, Engage, Grand Forge)'), 'Actually, Woolly, Loudly, Average, Language, Engage, Tectonic, Clinic, Critic, Grand Forge)');
repRe(ws('rotating through 505 forge words'), 'rotating through 508 forge words');
repRe(ws('172 badges to earn'), '174 badges to earn');

// --- 7. Scoring list: IC pays x1.5, after AGE ---
repRe(ws('an ED pays ×1.5; an LY pays ×1.5; an AGE pays ×1.5; LINKs in a row'), 'an ED pays ×1.5; an LY pays ×1.5; an AGE pays ×1.5; an IC pays ×1.5; LINKs in a row');

// --- 8. the new IC paragraph, after the AGE paragraph ---
// Alley verified by engine seq(): TECTONIC (538) > CLINIC (600) >
// CIVIC (1727) = 2865 (search #1, seq-confirmed 2026-12-06; best
// all-LINK is the same triple — all three are LINKs; #2 TECTONIC >
// CRITIC > CIVIC ties at 2865, CLINIC and CRITIC both pay 600 second).
// TECTONIC/CLINIC/CRITIC tag lists from the engine (LINK form;
// CLINIC/CRITIC show LOOP in engine tags, README lists LOOP first per
// the EERIE precedent).
const IC_PARA = 'A word that **ends in -IC** — TECTONIC, CLINIC, CRITIC — is an **IC** (×1.5). The two letters at the end are the suffix that turns a word into its kind: the kind itself — tectonic, clinic, critic — the word that names what a thing is, the way -IC names a thing\'s nature. An IC needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: TECTONIC is a LINK, a BRIDGE, a DIP, a QUAD, a SEVENTEEN, a TWO-PAIR, a KNOLL and an IC at once (538 points as a LINK value); CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once (495 points as a LINK value); CRITIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once (495 points as a LINK value). The alley runs TECTONIC (538) into CLINIC (600) into CIVIC (1727), 2865 points for three ICs in one round. 32 words in the dictionary end in -IC — 0 of them is IC-and-nothing-else — and the value lives in its ending: it pays for the -ic suffix — MAGIC, MUSIC, LOGIC — the -IC that turns a word into its kind, the way -AGE turns a word into its thing. An IC can never be a STAIR (its letters I-C fall from I to C — I comes after C — so the word can never climb all the way up), a DRY (the -IC ending carries an I, so an IC word always holds a vowel), an ING (a word that ends in -IC can never end in -ING), an ER (a word that ends in -IC can never end in -ER), an ED (a word that ends in -IC can never end in -ED), an LY (a word that ends in -IC can never end in -LY) or an AGE (a word that ends in -IC can never end in -AGE), and in this dictionary it meets 30 of the other 70 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG (a word ending in -IC is none of those shapes) — but it stacks with everything else: TECTONIC, CLINIC and CRITIC are the masters of the three new levels (1307, 1243 and 1243 points).';
const anchor = 'AVERAGE, LANGUAGE and ENGAGE are the masters of the three new levels (2022, 1509 and 1392 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: AGE paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + IC_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v79: ${applied} replacements applied OK`);
