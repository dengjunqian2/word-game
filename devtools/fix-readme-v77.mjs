// v77 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v77.mjs
// Adapted from fix-readme-v76.mjs. Sources of truth:
//   census-v77.log (totals — dict UNCHANGED, no census lines move),
//   meets-v77.log (meets/never — all 12 meets lines checked against it),
//   forge-v77.log (masters, new masters, new-word LINKs, staged),
//   forge-arith-v77.log (LY alley, seq-verified by verify-ly-alley-v77.mjs).
//   CORRECTION: the README's TRIO alley said GLOBAL (44) — the v76 engine
//   already forged GLOBAL for 66 (44 is the NEUTRAL value; the alley's
//   first word is always a LINK). The v76 audit did not catch it; v77
//   writes the engine value 66. LIKELY 115 -> 173, LIVELY 106 -> 159.
//   Only DALE gains +1 in meets count among the 12 documented mechanics
//   (42 -> 43); the other 11 keep their count, denominator 67 -> 68.
//   The KINDLY prose mention elsewhere ("KINDLY is a LINK...") is the tag
//   sentence itself and IS updated (count=1); the DAILY tag sentence is
//   the alley marginal (85 -> 128), not the LINK value (89).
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

// --- 1. census totals: NONE change (v77 dict 4,724, identical to v76).
// --- 2. meets counts (other 67 -> other 68; +1 where the mechanic meets LY;
//     LY joins the never list where it does not meet it, alphabetical,
//     except SWITCHBACK whose list is in TAGFNS order — LY goes last) ---
repRe(ws('it meets 49 of the other 67 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 68 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR never meets LY
repRe(ws('it meets 42 of the other 67 mechanics: it never meets CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 43 of the other 68 mechanics: it never meets CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE meets LY (meets-v77: 43)
repRe(ws('it meets 42 of the other 67 mechanics: it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 42 of the other 68 mechanics: it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL never meets LY
repRe(ws('it meets 38 of the other 67 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 38 of the other 68 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets LY
repRe(ws('it meets 35 of the other 67 mechanics: it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 68 mechanics: it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets LY
repRe(ws('it meets 36 of the other 67 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED'), 'it meets 36 of the other 68 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY'); // SWITCHBACK never meets LY (TAGFNS order, LY last)
repRe(ws('it meets 43 of the other 67 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 43 of the other 68 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets LY
repRe(ws('it meets 58 of the other 67 mechanics: it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 58 of the other 68 mechanics: it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA never meets LY
repRe(ws('it meets 35 of the other 67 mechanics: it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 68 mechanics: it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets LY
repRe(ws('it meets 41 of the other 67 mechanics: it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 41 of the other 68 mechanics: it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT never meets LY
repRe(ws('it meets 44 of the other 67 mechanics: it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 68 mechanics: it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets LY
repRe(ws('it meets 43 of the other 67 mechanics: it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'), 'it meets 43 of the other 68 mechanics: it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'); // ED never meets LY

// --- 3. tag sentences touching LY words (forge-v77 §1) ---
repRe(ws('KINDLY is a LINK, a TROUGH, a CLUSTER and a FORTNIGHT at once (103 points as a LINK value)'), 'KINDLY is a LINK, a TROUGH, a CLUSTER, a FORTNIGHT and an LY at once (154 points as a LINK value)');
repRe(ws('DAILY is a LINK, a VALLEY, a DUET and a TWENTYONE at once (85 points in the alley)'), 'DAILY is a LINK, a VALLEY, a DUET, a TWENTYONE and an LY at once (128 points in the alley)');

// --- 4. alleys touching LY words (forge-v77 §2) ---
repRe(ws('The alley runs GLOBAL (44) into LIKELY (115) into LIVELY (106), 265 points for three TRIOs in one round'), 'The alley runs GLOBAL (66) into LIKELY (173) into LIVELY (159), 398 points for three TRIOs in one round');
repRe(ws('The alley runs DONKEY (69) into YIELD (108) into DAILY (85), 262 points for three TWENTYONEs in one round'), 'The alley runs DONKEY (69) into YIELD (108) into DAILY (128), 305 points for three TWENTYONEs in one round');

// --- 5. masters lists touching LY words (forge-v77 §3): FIREFLY 937 -> 1156 ---
repRe(ws('ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels (1038, 937, 1129 and 1300 points)'), 'ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels (1038, 1156, 1129 and 1300 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 305 themed levels'), 'Campaign** — 308 themed levels');
repRe(ws('Aerie, Aureole, Aerosol, Guiding, Gliding, Growing, Studious, Defender, Defend, Redivider, Reviver, Repaper, Deified, Developed, Addressed, Grand Forge)'), 'Aerie, Aureole, Aerosol, Guiding, Gliding, Growing, Studious, Defender, Defend, Redivider, Reviver, Repaper, Deified, Developed, Addressed, Actually, Woolly, Loudly, Grand Forge)');
repRe(ws('rotating through 499 forge words'), 'rotating through 502 forge words');
repRe(ws('168 badges to earn'), '170 badges to earn');

// --- 7. Scoring list: LY pays x1.5, after ED ---
repRe(ws('an ASCENT pays ×1.5; an ER pays ×1.5; an ED pays ×1.5; LINKs in a row'), 'an ASCENT pays ×1.5; an ER pays ×1.5; an ED pays ×1.5; an LY pays ×1.5; LINKs in a row');

// --- 8. the new LY paragraph, after the ED paragraph ---
// Alley verified by engine seq(): ACTUALLY (729) > FIREFLY (321) >
// WOOLLY (446) = 1496 (search #1, seq-confirmed 2026-12-06; no all-LINK
// LY alley exists — no LY word starts with Y).
// ACTUALLY/WOOLLY/LOUDLY tag lists from the engine (LINK form).
const LY_PARA = 'A word that **ends in -LY** — ACTUALLY, WOOLLY, LOUDLY — is an **LY** (×1.5). The two letters at the end are the suffix that turns a word into its manner: the way something is done — actually, woolly, loudly — the word that says how, the way an adverb says how the action happens. An LY needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ACTUALLY is a LINK, a DOUBLE, a DUET, a CLUSTER, a TRIO, a STUMBLE, a TWENTYFOUR, a TWO-PAIR and an LY at once (729 points as a LINK value); WOOLLY is a LINK, a DOUBLE, a VALLEY, a UNISON, a TWIN, a CLUSTER, a GAP, a TWO-PAIR and an LY at once (557 points as a LINK value); LOUDLY is a LINK, a DUET, a CLUSTER, a TRIO, a STUMBLE, a BAKER, a DALE and an LY at once (372 points as a LINK value). The alley runs ACTUALLY (729) into FIREFLY (321) into WOOLLY (446), 1496 points for three LYs in one round. 41 words in the dictionary end in -LY — 0 of them is LY-and-nothing-else — and the value lives in its ending: it pays for the -ly suffix — FLY, DAILY, ONLY — the -LY that turns a word into its manner, the way -ED turns a verb into its done form. An LY can never be a SLIDE (its last two letters, L and Y, rise — L comes before Y — so the word can never fall all the way down), an ING (a word that ends in -LY can never end in -ING), an ER (a word that ends in -LY can never end in -ER) or an ED (a word that ends in -LY can never end in -ED), and in this dictionary it meets 31 of the other 68 mechanics: it never meets ARIA, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG (a word ending in -LY is none of those shapes) — but it stacks with everything else: ACTUALLY, WOOLLY and LOUDLY are the masters of the three new levels (1593, 1336 and 1057 points).';
const anchor = 'DEIFIED, DEVELOPED and ADDRESSED are the masters of the three new levels (7973, 4006 and 2143 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: ED paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + LY_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v77: ${applied} replacements applied OK`);
