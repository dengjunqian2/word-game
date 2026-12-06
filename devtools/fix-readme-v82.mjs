// v82 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v82.mjs
// Adapted from fix-readme-v81.mjs. Sources of truth:
//   census-v82.log (totals — dict UNCHANGED, no census lines move),
//   meets-v82.log (meets/never — OR meets 40 of the other 73; FOUR mechanics
//     gain +1 (THREE-PAIR 49 -> 50, DALE 44 -> 45, SLALOM 35 -> 36,
//     ARIA 60 -> 61); the other thirteen keep their count and gain OR in
//     their never-meets lists, alphabetical per the established convention:
//     OR goes between MIRROR and PEAK, between NINETEEN and PEAK/QUARTER/
//     QUINTET, or between LY and RANGE/QUINTET where those are present.
//     SWITCHBACK's list is chronological (TAGFNS order), so OR appends at
//     the end (OR is the last mechanic). Denominator 72 -> 73 on all 17.),
//   forge-v82.log (masters, new masters, new-word LINKs, staged),
//   verify-or-alley-v82.mjs (OR alley PHOSPHOR 807 > ROTOR 907 >
//     ROTATOR 4185 = 5899, seq-verified; #2 PHOSPHOR > RAZOR > ROTATOR
//     5745, no tie; best all-LINK is the same triple — all three are LINKs).
//   verify-slalom-alley-v82.mjs (SLALOM alley ROTATOR 1938 -> 2906,
//     total 15236 -> 16204 — the README extractor missed this alley
//     because its regex only matches ALL-CAPS mechanic names like
//     "RANGEs", not title-case "Slaloms"; the complete or-grep caught it).
//   ADVISOR's sentence quoted the LINK value (59) in v81 while listing no
//   LINK — forge-v82 classifies it LINK form, so v82 lists LINK first and
//   quotes the LINK value 89 (which also matches the RANGE alley's 89).
//   EQUATOR stays NEUTRAL form (130 -> 194, tags +OR).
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

// --- 1. census totals: NONE change (v82 dict 4,724, identical to v81).
// --- 2. meets counts (other 72 -> other 73; +1 where the mechanic meets OR;
//     OR joins the never list where it does not meet it, alphabetical,
//     except SWITCHBACK whose list is chronological) ---
repRe(ws('it meets 49 of the other 72 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 50 of the other 73 mechanics: it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR meets OR (+1) — never list unchanged
repRe(ws('it meets 44 of the other 72 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 45 of the other 73 mechanics: it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets OR (+1) — never list unchanged
repRe(ws('it meets 44 of the other 72 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 44 of the other 73 mechanics: it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets OR
repRe(ws('it meets 40 of the other 72 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 40 of the other 73 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets OR
repRe(ws('it meets 35 of the other 72 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 36 of the other 73 mechanics: it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM meets OR (+1) — never list unchanged
repRe(ws('it meets 38 of the other 72 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY'), 'it meets 38 of the other 73 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY or OR'); // SWITCHBACK never meets OR — chronological list, OR last
repRe(ws('it meets 45 of the other 72 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 45 of the other 73 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets OR
repRe(ws('it meets 60 of the other 72 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 61 of the other 73 mechanics: it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets OR (+1) — never list unchanged
repRe(ws('it meets 35 of the other 72 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 73 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets OR
repRe(ws('it meets 42 of the other 72 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 42 of the other 73 mechanics: it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets OR
repRe(ws('it meets 44 of the other 72 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 73 mechanics: it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets OR
repRe(ws('it meets 43 of the other 72 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 73 mechanics: it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets OR
repRe(ws('it meets 31 of the other 72 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'), 'it meets 31 of the other 73 mechanics: it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'); // LY never meets OR
// AGE paragraph meets sentence (denominator + OR in its never list).
repRe(ws('it meets 30 of the other 72 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'), 'it meets 30 of the other 73 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'); // AGE never meets OR
// IC paragraph meets sentence (denominator + OR in its never list).
repRe(ws('it meets 30 of the other 72 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'), 'it meets 30 of the other 73 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'); // IC never meets OR
// EST paragraph meets sentence (denominator + OR in its never list).
repRe(ws('it meets 27 of the other 72 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'), 'it meets 27 of the other 73 mechanics: it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'); // EST never meets OR
// INE paragraph meets sentence (denominator + OR in its never list).
repRe(ws('it meets 35 of the other 72 mechanics: it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'), 'it meets 35 of the other 73 mechanics: it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT'); // INE never meets OR

// --- 3. tag sentences touching OR words (forge-v82 §1) ---
// PROFESSOR LINK value 379 -> 568; OR appended (LINK already first).
repRe(ws('PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR and a THREE-PAIR at once (379 points as a LINK value)'), 'PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR, a THREE-PAIR and an OR at once (568 points as a LINK value)');
// ADVISOR LINK value 59 -> 89; LINK listed first now (v81 quoted the LINK
// value while listing no LINK — forge-v82 classifies it LINK form — and
// the RANGE alley below also quotes 89, so the paragraph stays consistent).
repRe(ws('ADVISOR is a RANGE and a SEVENTEEN at once (59 points)'), 'ADVISOR is a LINK, a RANGE, a SEVENTEEN and an OR at once (89 points as a LINK value)');
// EQUATOR stays NEUTRAL form: 130 -> 194, tags +OR (LINK not listed).
repRe(ws('EQUATOR is a DUET, a RANGE, a BAKER and an ARIA at once (130 points)'), 'EQUATOR is a DUET, a RANGE, a BAKER, an ARIA and an OR at once (194 points)');
// AVIATOR LINK value 182 -> 273; OR appended (LINK already first).
repRe(ws('AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN and an ARIA at once (182 points as a LINK value)'), 'AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN, an ARIA and an OR at once (273 points as a LINK value)');

// --- 4. alleys touching OR words ---
// RANGE alley: ADVISOR 59 -> 89, total 205 -> 235; DISCOVERY and BLUSTERY unchanged.
repRe(ws('The alley runs ADVISOR (59) into DISCOVERY (85) into BLUSTERY (61), 205 points for three RANGEs in one round'), 'The alley runs ADVISOR (89) into DISCOVERY (85) into BLUSTERY (61), 235 points for three RANGEs in one round');
// SLALOM alley: ROTATOR 1938 -> 2906, total 15236 -> 16204; REPAPER and REVIVER unchanged.
repRe(ws('The alley runs ROTATOR (1938) into REPAPER (5526) into REVIVER (7772), 15236 points for three Slaloms in one round'), 'The alley runs ROTATOR (2906) into REPAPER (5526) into REVIVER (7772), 16204 points for three Slaloms in one round');

// --- 5. masters lists touching OR words (forge-v82 §3) ---
repRe(ws('STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels (781, 1547, 731 and 1068 points)'), 'STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels (781, 1547, 731 and 1352 points)');
repRe(ws('ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 615, 559 and 573 points)'), 'ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (621, 615, 559 and 610 points)');
repRe(ws('WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels (728, 559, 544 and 676 points)'), 'WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels (842, 588, 544 and 676 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 320 themed levels'), 'Campaign** — 323 themed levels');
repRe(ws('Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Grand Forge)'), 'Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Grand Forge)');
repRe(ws('rotating through 514 forge words'), 'rotating through 517 forge words');
repRe(ws('178 badges to earn'), '180 badges to earn');

// --- 7. Scoring list: OR pays x1.5, after INE ---
repRe(ws('an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; LINKs in a row'), 'an AGE pays ×1.5; an IC pays ×1.5; an EST pays ×1.5; an INE pays ×1.5; an OR pays ×1.5; LINKs in a row');

// --- 8. the new OR paragraph, after the INE paragraph ---
// Alley verified by engine seq(): PHOSPHOR (807) > ROTOR (907) >
// ROTATOR (4185) = 5899 (search #1, seq-confirmed 2026-12-06; best
// all-LINK is the same triple — all three are LINKs; #2 PHOSPHOR >
// RAZOR > ROTATOR 5745, no tie). ROTATOR/ROTOR tag lists from the
// engine (LINK form; both show LOOP in engine tags, README lists LOOP
// first per the EERIE precedent).
const OR_PARA = 'A word that **ends in -OR** — ROTATOR, PHOSPHOR, ROTOR — is an **OR** (×1.5). The two letters at the end are the -or suffix: the -or of actor and doctor, of mentor and warrior — the ending that names the doer, the one who does the work, the way -ER names the doer too. An OR needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ROTATOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and an OR at once (2906 points as a LINK value); PHOSPHOR is a LINK, a CLUSTER, a GAP, a TRIO, a TROUGH, a TWO-PAIR, a THREE-PAIR and an OR at once (807 points as a LINK value); ROTOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an OR at once (750 points as a LINK value). The alley runs PHOSPHOR (807) into ROTOR (907) into ROTATOR (4185), 5899 points for three ORs in one round. 65 words in the dictionary end in -OR — 0 of them is OR-and-nothing-else — and the value lives in its ending: it pays for the -or suffix — ACTOR, DOCTOR, MENTOR — the -OR that turns a word into its doer, the way -ER turns a verb into its doer. An OR can never be a SLIDE (its last two letters, O and R, rise — O comes before R — so the word can never fall all the way down), a DRY (the -OR ending carries an O, so an OR word always holds a vowel), an ING (a word that ends in -OR can never end in -ING), an ER (a word that ends in -OR can never end in -ER), an ED (a word that ends in -OR can never end in -ED), an LY (a word that ends in -OR can never end in -LY), an AGE (a word that ends in -OR can never end in -AGE), an IC (a word that ends in -OR can never end in -IC), an EST (a word that ends in -OR can never end in -EST) or an INE (a word that ends in -OR can never end in -INE), and in this dictionary it meets 40 of the other 73 mechanics: it never meets AGE, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG (a word ending in -OR is none of those shapes) — but it stacks with everything else: ROTATOR, PHOSPHOR and ROTOR are the masters of the three new levels (4859, 1711 and 1624 points).';
const anchor = 'EXAMINE, MAGAZINE and MEDICINE are the masters of the three new levels (3452, 1397 and 1375 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: INE paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + OR_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v82: ${applied} replacements applied OK`);
