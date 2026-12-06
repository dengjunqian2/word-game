// v83 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v83.mjs
// Adapted from fix-readme-v82.mjs. Sources of truth:
//   census-v83.log (totals — dict UNCHANGED, no census lines move),
//   meets-v83.log (meets/never — AR meets 35 of the other 74; THREE mechanics
//     gain +1 (THREE-PAIR 50 -> 51, DALE 45 -> 46, SLALOM 36 -> 37);
//     ARIA stays 61 (it does NOT meet AR); the other fifteen keep their
//     count and gain AR in their never-meets lists: AR goes after AGE where
//     AGE is present (AGE < AR < ARIA/ASCENT), before ASCENT where AGE is
//     absent (AR < ASCENT), and SWITCHBACK's list is chronological (TAGFNS
//     order), so AR appends at the end (AR is the last mechanic).
//     Denominator 73 -> 74 on all 18 existing meets lines.),
//   forge-v83.log (masters, new masters, new-word LINKs, staged),
//   verify-ar-alley-v83.mjs (AR alley STREETCAR 1004 > RADAR 1088 >
//     RACECAR 4384 = 6476, seq-verified; #2 STREETCAR > RACECAR > RADAR
//     5983, no tie; best all-LINK is the same triple — all three are LINKs).
//   Complete ar-grep (devtools/ar-grep-v83.txt): only 3 lines / 4 sentences
//     touch an AR word (CROSSBAR x2, DREAR, COSTAR) — no alleys, no masters
//     lists, no other forgings; the extractor and the grep agree, nothing
//     missed (v82's SLALOM-alley lesson applied).
//   CROSSBAR/DREAR/COSTAR stay LINK form (LINK already first); COSTAR
//     59 -> 88 (not 89 — the engine rounds once on the full product).
//   JAGUAR 731 -> 847 and RADAR 1400 -> 1849 move, but neither is named
//     in the README, so no sentence changes for them.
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

// --- 1. census totals: NONE change (v83 dict 4,724, identical to v82).
// --- 2. meets counts (other 73 -> other 74; +1 where the mechanic meets AR;
//     AR joins the never list where it does not meet it, after AGE where
//     AGE is present, before ASCENT where it is not, except SWITCHBACK
//     whose list is chronological) ---
repRe(ws('it meets 50 of the other 73 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 51 of the other 74 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR meets AR (+1) — never list unchanged
repRe(ws('it meets 45 of the other 73 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 46 of the other 74 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets AR (+1) — never list unchanged
repRe(ws('it meets 44 of the other 73 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 74 mechanics: it never meets AGE, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets AR — after AGE
repRe(ws('it meets 40 of the other 73 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 40 of the other 74 mechanics: it never meets AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets AR — before ASCENT
repRe(ws('it meets 36 of the other 73 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 37 of the other 74 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM meets AR (+1) — never list unchanged
repRe(ws('it meets 38 of the other 73 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY or OR'), 'it meets 38 of the other 74 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR or AR'); // SWITCHBACK never meets AR — chronological list, AR last
repRe(ws('it meets 45 of the other 73 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 45 of the other 74 mechanics: it never meets AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets AR — before ASCENT
repRe(ws('it meets 61 of the other 73 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 61 of the other 74 mechanics: it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA never meets AR — before ASCENT (AR < ASCENT alphabetically; the list has no AGE)
repRe(ws('it meets 35 of the other 73 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 74 mechanics: it never meets ARIA, AGE, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets AR — after AGE
repRe(ws('it meets 42 of the other 73 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 42 of the other 74 mechanics: it never meets ARIA, AGE, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets AR — after AGE
repRe(ws('it meets 44 of the other 73 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 74 mechanics: it never meets AGE, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets AR — after AGE
repRe(ws('it meets 43 of the other 73 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 74 mechanics: it never meets AGE, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets AR — after AGE
repRe(ws('it meets 31 of the other 73 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 74 mechanics: it never meets ARIA, AGE, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets AR — after AGE
// AGE paragraph meets sentence (denominator + AR in its never list).
repRe(ws('it meets 30 of the other 73 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 74 mechanics: it never meets AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets AR — before ASCENT
// IC paragraph meets sentence (denominator + AR in its never list).
repRe(ws('it meets 30 of the other 73 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 74 mechanics: it never meets AGE, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets AR — after AGE
// EST paragraph meets sentence (denominator + AR in its never list).
repRe(ws('it meets 27 of the other 73 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'), 'it meets 27 of the other 74 mechanics: it never meets AGE, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'); // EST never meets AR — after AGE
// INE paragraph meets sentence (denominator + AR in its never list).
repRe(ws('it meets 35 of the other 73 mechanics: it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'), 'it meets 35 of the other 74 mechanics: it never meets AGE, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'); // INE never meets AR — after AGE
// OR paragraph meets sentence (denominator + AR in its never list).
repRe(ws('it meets 40 of the other 73 mechanics: it never meets AGE, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 40 of the other 74 mechanics: it never meets AGE, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // OR never meets AR — after AGE

// --- 3. tag sentences touching AR words (forge-v83 §1) ---
// CROSSBAR LINK value 199 -> 299; AR appended (LINK already first). Twice in the README.
repRe(ws('CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER and a TWO-PAIR at once (199 points as a LINK value)'), 'CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER, a TWO-PAIR and an AR at once (299 points as a LINK value)', 2);
// DREAR LINK value 59 -> 89; AR appended (LINK already first).
repRe(ws('DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT and a DALE at once (59 points as a LINK value)'), 'DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT, a DALE and an AR at once (89 points as a LINK value)');
// COSTAR LINK value 59 -> 88 (engine rounds once on the full product —
// 59 x 1.5 = 88.5 rounds to 88); AR appended (LINK already first).
repRe(ws('COSTAR is a LINK, a STUMBLE, a QUARTER and a DALE at once (59 points as a LINK value)'), 'COSTAR is a LINK, a STUMBLE, a QUARTER, a DALE and an AR at once (88 points as a LINK value)');

// --- 4. alleys touching AR words: NONE (extract + complete ar-grep agree).
// --- 5. masters lists touching AR words: NONE (JAGUAR/RADAR not named in the README).

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 323 themed levels'), 'Campaign** — 326 themed levels');
repRe(ws('Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Grand Forge)'), 'Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Grand Forge)');
repRe(ws('rotating through 517 forge words'), 'rotating through 520 forge words');
repRe(ws('180 badges to earn'), '182 badges to earn');

// --- 7. Scoring list: AR pays x1.5, after OR ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; an AR pays ×1.5; LINKs in a row');

// --- 8. the new AR paragraph, after the OR paragraph ---
// Alley verified by engine seq(): STREETCAR (1004) > RADAR (1088) >
// RACECAR (4384) = 6476 (search #1 over 157,410 ordered triples,
// seq-confirmed; best all-LINK is the same triple — all three are LINKs;
// #2 STREETCAR > RACECAR > RADAR 5983, no tie). RACECAR/STREETCAR/
// GRAMMAR tag lists from the engine (LINK form; RACECAR shows LOOP in
// engine tags, README lists LOOP first per the EERIE precedent).
const AR_PARA = 'A word that **ends in -AR** — RACECAR, STREETCAR, GRAMMAR — is an **AR** (×1.5). The two letters at the end are the -ar suffix: the -ar of star and car, of guitar and radar — the ending that names a thing that shines or moves, the way -OR names the doer. An AR needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: RACECAR is a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TROUGH, a TWO-PAIR, a THREE-PAIR and an AR at once (3045 points as a LINK value); STREETCAR is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR and an AR at once (1004 points as a LINK value); GRAMMAR is a LINK, a DOUBLE, a BRIDGE, a QUAD, an ELEVEN, a TWO-PAIR, a THREE-PAIR and an AR at once (410 points as a LINK value). The alley runs STREETCAR (1004) into RADAR (1088) into RACECAR (4384), 6476 points for three ARs in one round. 55 words in the dictionary end in -AR — 0 of them is AR-and-nothing-else — and the value lives in its ending: it pays for the -ar suffix — STAR, CAR, GUITAR — the -AR that names a thing that shines, sounds or moves, the way -OR names the doer. An AR can never be a SLIDE (its last two letters, A and R, rise — A comes before R — so the word can never fall all the way down), a DRY (the -AR ending carries an A, so an AR word always holds a vowel), an ING (a word that ends in -AR can never end in -ING), an ER (a word that ends in -AR can never end in -ER), an ED (a word that ends in -AR can never end in -ED), an LY (a word that ends in -AR can never end in -LY), an AGE (a word that ends in -AR can never end in -AGE), an IC (a word that ends in -AR can never end in -IC), an EST (a word that ends in -AR can never end in -EST), an INE (a word that ends in -AR can never end in -INE) or an OR (a word that ends in -AR can never end in -OR), and in this dictionary it meets 35 of the other 74 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG (a word ending in -AR is none of those shapes) — but it stacks with everything else: RACECAR, STREETCAR and GRAMMAR are the masters of the three new levels (5067, 2006 and 1115 points).';
const anchor = 'ROTATOR, PHOSPHOR and ROTOR are the masters of the three new levels (4859, 1711 and 1624 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: OR paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + AR_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v83: ${applied} replacements applied OK`);
