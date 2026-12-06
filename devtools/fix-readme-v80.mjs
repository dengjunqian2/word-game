// v80 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v80.mjs
// Adapted from fix-readme-v79.mjs. Sources of truth:
//   census-v80.log (totals — dict UNCHANGED, no census lines move),
//   meets-v80.log (meets/never — EST meets 27 of the other 71; DALE is
//     the only +1 (43 -> 44, 9 EST words are DALEs); the other fourteen
//     keep their count and gain EST in their never-meets lists,
//     alphabetical per the established convention: EST goes in its
//     alphabetical slot — before IC where IC is present, between ER and
//     GAP6/FORTNIGHT where it is not; SWITCHBACK's list is chronological,
//     so EST goes after IC there, per the v79 precedent. Denominator
//     70 -> 71 on all 15.),
//   forge-v80.log (masters, new masters, new-word LINKs, staged),
//   verify-est-alley-v80.mjs (EST alley PEST 35 > TEST 127 > TEMPEST 1299
//     = 1461, seq-verified; #2 GREATEST > PEST > TEMPEST 1378, no tie;
//     best all-LINK is the same triple — all three are LINKs).
//   HONEST's DOZEN sentence is fixed too: it was a LINK value listed
//   DOZEN-first (44 points); v80's crosscheck now covers it as an EST
//   word — engine LINK value 66 with LINK listed first (PLASTIC/TRAGIC
//   precedent). BEST's STAIR sentence gains EST as a judgment call: it
//   enumerates BEST's tags with no points, so no script covers it, but
//   the v79 CLINIC lesson says a tag list that names a word the new
//   mechanic touches must not go stale — BEST is an EST word.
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

// --- 1. census totals: NONE change (v80 dict 4,724, identical to v79).
// --- 2. meets counts (other 70 -> other 71; +1 where the mechanic meets EST;
//     EST joins the never list where it does not meet it, alphabetical) ---
repRe(ws('it meets 49 of the other 70 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 71 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets EST
repRe(ws('it meets 43 of the other 70 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 71 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets EST (9 words) — never list unchanged
repRe(ws('it meets 43 of the other 70 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 43 of the other 71 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets EST
repRe(ws('it meets 39 of the other 70 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 39 of the other 71 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets EST
repRe(ws('it meets 35 of the other 70 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 71 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets EST
repRe(ws('it meets 37 of the other 70 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC or LY'), 'it meets 37 of the other 71 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY'); // SWITCHBACK never meets EST (chronological tail)
repRe(ws('it meets 44 of the other 70 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 44 of the other 71 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets EST
repRe(ws('it meets 59 of the other 70 mechanics: it never meets ASCENT, DRY, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 59 of the other 71 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA never meets EST
repRe(ws('it meets 35 of the other 70 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 71 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets EST
repRe(ws('it meets 41 of the other 70 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 41 of the other 71 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets EST
repRe(ws('it meets 44 of the other 70 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 71 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets EST
repRe(ws('it meets 43 of the other 70 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 71 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets EST
repRe(ws('it meets 31 of the other 70 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 71 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets EST
// AGE paragraph meets sentence (denominator + EST in its never list).
repRe(ws('it meets 30 of the other 70 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 71 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets EST
// IC paragraph meets sentence (denominator + EST in its never list).
repRe(ws('it meets 30 of the other 70 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 71 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets EST

// --- 3. tag sentences touching EST words (forge-v80 §1) ---
// HONEST LINK value 44 -> 66; tag list reordered to engine order (LINK
// first — the v79 sentence listed DOZEN first, which the crosscheck
// rejects now that it covers HONEST as an EST word).
repRe(ws('HONEST is a DOZEN, a LINK and a DALE at once (44 points)'), 'HONEST is a LINK, a DOZEN, a DALE and an EST at once (66 points)');
// BEST is a no-points tag sentence in the STAIR paragraph: it enumerates
// BEST's tags, and BEST is an EST word — the list would go stale without
// EST (v79 CLINIC lesson). No points to verify; engine order is LADDER,
// STAIR, EIGHTEEN, EST.
repRe(ws('BEST is a LADDER, a STAIR and an EIGHTEEN.'), 'BEST is a LADDER, a STAIR, an EIGHTEEN and an EST.');

// --- 4. alleys touching EST words: NONE (extract-est-sentences found 0;
// the DOZEN alley FINGER/ROOF/FOSTER holds no EST word).
// --- 5. masters lists touching EST words (forge-v80 §3): HONEST 566 -> 599 ---
repRe(ws('BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels (588, 610, 566 and 610 points)'), 'BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels (588, 610, 599 and 610 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 314 themed levels'), 'Campaign** — 317 themed levels');
repRe(ws('Actually, Woolly, Loudly, Average, Language, Engage, Tectonic, Clinic, Critic, Grand Forge)'), 'Actually, Woolly, Loudly, Average, Language, Engage, Tectonic, Clinic, Critic, Tempest, Greatest, Conquest, Grand Forge)');
repRe(ws('rotating through 508 forge words'), 'rotating through 511 forge words');
repRe(ws('174 badges to earn'), '176 badges to earn');

// --- 7. Scoring list: EST pays x1.5, after IC ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; LINKs in a row');

// --- 8. the new EST paragraph, after the IC paragraph ---
// Alley verified by engine seq(): PEST (35) > TEST (127) >
// TEMPEST (1299) = 1461 (search #1, seq-confirmed 2026-12-06; best
// all-LINK is the same triple — all three are LINKs; #2 GREATEST >
// PEST > TEMPEST 1378, no tie). TEMPEST/GREATEST/CONQUEST tag lists
// from the engine (LINK form; TEMPEST shows LOOP in engine tags,
// README lists LOOP first per the EERIE precedent).
const EST_PARA = 'A word that **ends in -EST** — TEMPEST, GREATEST, CONQUEST — is an **EST** (×1.5). The three letters at the end are the superlative suffix: the -est that turns great into greatest, the most of a thing — tempest, greatest, conquest — the word that names the extreme of its kind, the way -EST names the most. An EST needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: TEMPEST is a LOOP, a BOOKEND, a BRIDGE, a PENTA, a TROUGH, a TWO-PAIR and an EST at once (601 points as a LINK value); GREATEST is a LINK, a DUET, a BRIDGE, a RANGE, a BAKER, a TWO-PAIR and an EST at once (269 points as a LINK value); CONQUEST is a LINK, a DUET, a RANGE, a SEVENTEEN and an EST at once (252 points as a LINK value). The alley runs PEST (35) into TEST (127) into TEMPEST (1299), 1461 points for three ESTs in one round. 25 words in the dictionary end in -EST — 0 of them is EST-and-nothing-else — and the value lives in its ending: it pays for the -est suffix — BEST, WEST, HONEST — the -EST that turns a word into its superlative, the way -IC turns a word into its kind. An EST can never be a DRY (the -EST ending carries an E, so an EST word always holds a vowel), an ING (a word that ends in -EST can never end in -ING), an ER (a word that ends in -EST can never end in -ER), an ED (a word that ends in -EST can never end in -ED), an LY (a word that ends in -EST can never end in -LY), an AGE (a word that ends in -EST can never end in -AGE) or an IC (a word that ends in -EST can never end in -IC), and in this dictionary it meets 27 of the other 71 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG (a word ending in -EST is none of those shapes) — but it stacks with everything else: TEMPEST, GREATEST and CONQUEST are the masters of the three new levels (1402, 904 and 879 points).';
const anchor = 'TECTONIC, CLINIC and CRITIC are the masters of the three new levels (1307, 1243 and 1243 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: IC paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + EST_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v80: ${applied} replacements applied OK`);
