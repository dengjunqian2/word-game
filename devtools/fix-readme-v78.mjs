// v78 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v78.mjs
// Adapted from fix-readme-v77.mjs. Sources of truth:
//   census-v78.log (totals — dict UNCHANGED, no census lines move),
//   meets-v78.log (meets/never — all 13 meets lines checked against it),
//   forge-v78.log (masters, new masters, new-word LINKs, staged),
//   forge-arith-v78.log (AGE alley, seq-verified by verify-age-alley-v78.mjs).
//   FOUR mechanics gain +1 in meets count (ZIGZAG 38 -> 39, SWITCHBACK
//   36 -> 37, AURORA 43 -> 44, ARIA 58 -> 59 — AGE words meet them via
//   AVERAGE/LANGUAGE/ENGAGE); the other nine keep their count and gain
//   AGE in their never-meets lists (alphabetical; SWITCHBACK's list is
//   unchanged because it meets AGE). Denominator 68 -> 69 on all 13.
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

// --- 1. census totals: NONE change (v78 dict 4,724, identical to v77).
// --- 2. meets counts (other 68 -> other 69; +1 where the mechanic meets AGE;
//     AGE joins the never list where it does not meet it, alphabetical) ---
repRe(ws('it meets 49 of the other 68 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 69 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets AGE
repRe(ws('it meets 43 of the other 68 mechanics: it never meets CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 43 of the other 69 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE never meets AGE
repRe(ws('it meets 42 of the other 68 mechanics: it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 42 of the other 69 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets AGE
repRe(ws('it meets 38 of the other 68 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 39 of the other 69 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG meets AGE (AVERAGE is a ZIGZAG) — never list unchanged
repRe(ws('it meets 35 of the other 68 mechanics: it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 69 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets AGE
repRe(ws('it meets 36 of the other 68 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY'), 'it meets 37 of the other 69 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY'); // SWITCHBACK meets AGE (LANGUAGE is a SWITCHBACK) — never list unchanged
repRe(ws('it meets 43 of the other 68 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 44 of the other 69 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA meets AGE (AVERAGE/ENGAGE/ENCOURAGE start+end with vowels) — never list unchanged
repRe(ws('it meets 58 of the other 68 mechanics: it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 59 of the other 69 mechanics: it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets AGE — never list unchanged (meets-v78: 10 items, no TWENTYONE)
repRe(ws('it meets 35 of the other 68 mechanics: it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 69 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets AGE
repRe(ws('it meets 41 of the other 68 mechanics: it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 41 of the other 69 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets AGE
repRe(ws('it meets 44 of the other 68 mechanics: it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 69 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets AGE
repRe(ws('it meets 43 of the other 68 mechanics: it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 69 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets AGE
repRe(ws('it meets 31 of the other 68 mechanics: it never meets ARIA, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 69 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets AGE

// --- 3. tag sentences touching AGE words (forge-v78 §1) ---
repRe(ws('ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA and an ARIA at once (779 points as a LINK value)'), 'ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE at once (1169 points as a LINK value)');
repRe(ws('AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA and an ARIA at once (677 points as a LINK value)'), 'AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once (1015 points as a LINK value)');

// --- 4. alleys touching AGE words (forge-v78 §2) ---
repRe(ws('The alley runs EVAPORATE (2045) into ENCOURAGE (943) into ELABORATE (2314), 5302 points for three GAP7s in one round'), 'The alley runs EVAPORATE (2045) into ENCOURAGE (1414) into ELABORATE (2314), 5773 points for three GAP7s in one round');
repRe(ws('The alley runs ACCESS (206) into SENSE (60) into ENGAGE (571), 837 points for three TWO-PAIRs in one round'), 'The alley runs ACCESS (206) into SENSE (60) into ENGAGE (856), 1122 points for three TWO-PAIRs in one round');

// --- 5. masters lists touching AGE words (forge-v78 §3): ENCOURAGE 1669 -> 2253, VINTAGE 589 -> 634 ---
repRe(ws('SOMETIMES, ANDROMEDA, EVAPORATE and ENCOURAGE are the masters of the four new levels (2399, 2399, 3568 and 1669 points)'), 'SOMETIMES, ANDROMEDA, EVAPORATE and ENCOURAGE are the masters of the four new levels (2399, 2399, 3568 and 2253 points)');
repRe(ws('TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels (573, 646, 642 and 589 points)'), 'TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels (573, 646, 642 and 634 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 308 themed levels'), 'Campaign** — 311 themed levels');
repRe(ws('Actually, Woolly, Loudly, Grand Forge)'), 'Actually, Woolly, Loudly, Average, Language, Engage, Grand Forge)');
repRe(ws('rotating through 502 forge words'), 'rotating through 505 forge words');
repRe(ws('170 badges to earn'), '172 badges to earn');

// --- 7. Scoring list: AGE pays x1.5, after LY ---
repRe(ws('an ED pays ×1.5; an LY pays ×1.5; LINKs in a row'), 'an ED pays ×1.5; an LY pays ×1.5; an AGE pays ×1.5; LINKs in a row');

// --- 8. the new AGE paragraph, after the LY paragraph ---
// Alley verified by engine seq(): COURAGE (182) > ENGAGE (719) >
// ENCOURAGE (2524) = 3425 (search #1, seq-confirmed 2026-12-06; best
// all-LINK is the same triple — all three are LINKs).
// AVERAGE/LANGUAGE/ENGAGE tag lists from the engine (LINK form;
// ENGAGE shows LOOP in engine tags, README lists LINK per convention).
const AGE_PARA = 'A word that **ends in -AGE** — AVERAGE, LANGUAGE, ENGAGE — is an **AGE** (×1.5). The three letters at the end are the suffix that turns a word into its thing: the thing itself — average, language, engage — the word that names what it is, the way a noun names the thing it stands for. An AGE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once (1015 points as a LINK value); LANGUAGE is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a BOUND, a TWO-PAIR, a SWITCHBACK and an AGE at once (673 points as a LINK value); ENGAGE is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR, an AURORA and an AGE at once (595 points as a LINK value). The alley runs COURAGE (182) into ENGAGE (719) into ENCOURAGE (2524), 3425 points for three AGEs in one round. 30 words in the dictionary end in -AGE — 0 of them is AGE-and-nothing-else — and the value lives in its ending: it pays for the -age suffix — PAGE, STAGE, CAGE — the -AGE that turns a word into its thing, the way -LY turns a word into its manner. An AGE can never be a SLIDE (its letters A-G-E rise from A to G — A comes before G — so the word can never fall all the way down), a DRY (the -AGE ending carries an A and an E, so an AGE word always holds vowels), an ING (a word that ends in -AGE can never end in -ING), an ER (a word that ends in -AGE can never end in -ER) or an ED (a word that ends in -AGE can never end in -ED), and in this dictionary it meets 30 of the other 69 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT (a word ending in -AGE is none of those shapes) — but it stacks with everything else: AVERAGE, LANGUAGE and ENGAGE are the masters of the three new levels (2022, 1509 and 1392 points).';
const anchor = 'ACTUALLY, WOOLLY and LOUDLY are the masters of the three new levels (1593, 1336 and 1057 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: LY paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + AGE_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v78: ${applied} replacements applied OK`);
