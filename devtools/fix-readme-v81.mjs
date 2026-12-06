// v81 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v81.mjs
// Adapted from fix-readme-v80.mjs. Sources of truth:
//   census-v81.log (totals — dict UNCHANGED, no census lines move),
//   meets-v81.log (meets/never — INE meets 35 of the other 72; SIX mechanics
//     gain +1 (KNOLL 43 -> 44, ZIGZAG 39 -> 40, SWITCHBACK 37 -> 38, AURORA
//     44 -> 45, ARIA 59 -> 60, ASCENT 41 -> 42); the other ten keep their
//     count and gain INE in their never-meets lists, alphabetical per the
//     established convention: INE goes between IC and ING where both are
//     present, after IC where ING is absent, before ING where IC is absent
//     (IC's own list). SWITCHBACK meets INE so its chronological list is
//     untouched. Denominator 71 -> 72 on all 16.),
//   forge-v81.log (masters, new masters, new-word LINKs, staged),
//   verify-ine-alley-v81.mjs (INE alley MINE 79 > ENGINE 630 > EXAMINE 4252
//     = 4961, seq-verified; #2 MINE > ERMINE > EXAMINE 4811, no tie;
//     best all-LINK is the same triple — all three are LINKs).
//   VALENTINE's SWITCHBACK sentence is fixed too: it was a LINK value
//   listed LINK-first already (260 points); v81's crosscheck now covers it
//   as an INE word — engine LINK value 390 with INE appended.
//   MACHINE's REACH sentence and SHINE's FORTNIGHT sentence were listed
//   with the mechanic first (76 / 35 points); v81's crosscheck now covers
//   them as INE words — engine LINK values 113 / 53 with LINK listed
//   first (HONEST precedent: reorder to engine order).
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

// --- 1. census totals: NONE change (v81 dict 4,724, identical to v80).
// --- 2. meets counts (other 71 -> other 72; +1 where the mechanic meets INE;
//     INE joins the never list where it does not meet it, alphabetical) ---
repRe(ws('it meets 49 of the other 71 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 72 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets INE
repRe(ws('it meets 44 of the other 71 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 72 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE never meets INE
repRe(ws('it meets 43 of the other 71 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 72 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL meets INE (+1) — never list unchanged
repRe(ws('it meets 39 of the other 71 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 40 of the other 72 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG meets INE (+1) — never list unchanged
repRe(ws('it meets 35 of the other 71 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 72 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets INE
repRe(ws('it meets 37 of the other 71 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY'), 'it meets 38 of the other 72 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY'); // SWITCHBACK meets INE (+1) — chronological list untouched
repRe(ws('it meets 44 of the other 71 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 45 of the other 72 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA meets INE (+1) — never list unchanged
repRe(ws('it meets 59 of the other 71 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 60 of the other 72 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets INE (+1) — never list unchanged
repRe(ws('it meets 35 of the other 71 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 72 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets INE
repRe(ws('it meets 41 of the other 71 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 42 of the other 72 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT meets INE (+1) — never list unchanged
repRe(ws('it meets 44 of the other 71 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 72 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets INE
repRe(ws('it meets 43 of the other 71 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 72 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets INE
repRe(ws('it meets 31 of the other 71 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 72 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets INE
// AGE paragraph meets sentence (denominator + INE in its never list).
repRe(ws('it meets 30 of the other 71 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 72 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets INE
// IC paragraph meets sentence (denominator + INE in its never list).
repRe(ws('it meets 30 of the other 71 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 72 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets INE (INE before ING, alphabetical)
// EST paragraph meets sentence (denominator + INE in its never list).
repRe(ws('it meets 27 of the other 71 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'), 'it meets 27 of the other 72 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'); // EST never meets INE

// --- 3. tag sentences touching INE words (forge-v81 §1) ---
// VALENTINE LINK value 260 -> 390; INE appended (LINK already first).
repRe(ws('VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR and a SWITCHBACK at once (260 points as a LINK value)'), 'VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR, a SWITCHBACK and an INE at once (390 points as a LINK value)');
// MACHINE LINK value 76 -> 113; tag list reordered to engine order (LINK
// first — the v80 sentence listed REACH first, which the crosscheck
// rejects now that it covers MACHINE as an INE word).
repRe(ws('MACHINE is a REACH, a LINK and a KNOLL at once (76 points)'), 'MACHINE is a LINK, a REACH, a KNOLL and an INE at once (113 points)');
// SHINE LINK value 35 -> 53; tag list reordered to engine order (LINK
// first — the v80 sentence listed FORTNIGHT first).
repRe(ws('SHINE is a FORTNIGHT, a LINK and a KNOLL at once (35 points)'), 'SHINE is a LINK, a FORTNIGHT, a KNOLL and an INE at once (53 points)');

// --- 4. alleys touching INE words: the REACH alley (forge-v81 §2) ---
// MACHINE 76 -> 113, total 331 -> 368; ELM and MEGAPHONE unchanged.
repRe(ws('The alley runs MACHINE (76) into ELM (20) into MEGAPHONE (235), 331 points for three REACHs in one round'), 'The alley runs MACHINE (113) into ELM (20) into MEGAPHONE (235), 368 points for three REACHs in one round');

// --- 5. masters lists touching INE words (forge-v81 §3) ---
repRe(ws('VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels (890, 1669 and 987 points)'), 'VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels (1084, 1669 and 987 points)');
repRe(ws('MACHINE, UNIFORM, COMEBACK and MEGAPHONE are the masters of the four new levels (613, 597, 766 and 745 points)'), 'MACHINE, UNIFORM, COMEBACK and MEGAPHONE are the masters of the four new levels (670, 597, 766 and 745 points)');
repRe(ws('FORECAST, SHORE, SLOPE and SHINE are the masters of the four new levels (615, 553, 546 and 553 points)'), 'FORECAST, SHORE, SLOPE and SHINE are the masters of the four new levels (615, 553, 546 and 579 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 317 themed levels'), 'Campaign** — 320 themed levels');
repRe(ws('Actually, Woolly, Loudly, Average, Language, Engage, Tectonic, Clinic, Critic, Tempest, Greatest, Conquest, Grand Forge)'), 'Actually, Woolly, Loudly, Average, Language, Engage, Tectonic, Clinic, Critic, Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Grand Forge)');
repRe(ws('rotating through 511 forge words'), 'rotating through 514 forge words');
repRe(ws('176 badges to earn'), '178 badges to earn');

// --- 7. Scoring list: INE pays x1.5, after EST ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; LINKs in a row');

// --- 8. the new INE paragraph, after the EST paragraph ---
// Alley verified by engine seq(): MINE (79) > ENGINE (630) >
// EXAMINE (4252) = 4961 (search #1, seq-confirmed 2026-12-06; best
// all-LINK is the same triple — all three are LINKs; #2 MINE >
// ERMINE > EXAMINE 4811, no tie). EXAMINE/MAGAZINE/MEDICINE tag lists
// from the engine (LINK form; EXAMINE shows LOOP in engine tags,
// README lists LOOP first per the EERIE precedent).
const INE_PARA = 'A word that **ends in -INE** — EXAMINE, MAGAZINE, MEDICINE — is an **INE** (×1.5). The three letters at the end are the -ine suffix: the -ine of medicine and magazine, of examine and imagine — the ending that names a substance, a quality, a thing to look at closely, the way -EST names the most. An INE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: EXAMINE is a LOOP, a WAVE, a WEAVE, a BOOKEND, a PENTA, a ZIGZAG, an AURORA, an ARIA and an INE at once (1968 points as a LINK value); MAGAZINE is a LINK, a WAVE, a WEAVE, a SANDWICH, a REACH, a SWITCHBACK and an INE at once (598 points as a LINK value); MEDICINE is a LINK, a WEAVE, a SANDWICH, a PENTA, a RAVINE, a REACH, a TWO-PAIR and an INE at once (583 points as a LINK value). The alley runs MINE (79) into ENGINE (630) into EXAMINE (4252), 4961 points for three INEs in one round. 31 words in the dictionary end in -INE — 0 of them is INE-and-nothing-else — and the value lives in its ending: it pays for the -ine suffix — MINE, FINE, SHINE — the -INE that turns a plain word into a thing with a quality, the way -IC turns a word into its kind. An INE can never be a DRY (the -INE ending carries an I and an E, so an INE word always holds a vowel), an ING (a word that ends in -INE can never end in -ING), an ER (a word that ends in -INE can never end in -ER), an ED (a word that ends in -INE can never end in -ED), an LY (a word that ends in -INE can never end in -LY), an AGE (a word that ends in -INE can never end in -AGE), an IC (a word that ends in -INE can never end in -IC) or an EST (a word that ends in -INE can never end in -EST), and in this dictionary it meets 35 of the other 72 mechanics: it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT (a word ending in -INE is none of those shapes) — but it stacks with everything else: EXAMINE, MAGAZINE and MEDICINE are the masters of the three new levels (3452, 1397 and 1375 points).';
const anchor = 'TEMPEST, GREATEST and CONQUEST are the masters of the three new levels (1402, 904 and 879 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: EST paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + INE_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v81: ${applied} replacements applied OK`);
