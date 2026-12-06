// v76 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v76.mjs
// Adapted from fix-readme-v75.mjs. Sources of truth:
//   census-v76.log (totals — dict UNCHANGED, no census lines move),
//   meets-v76.log (meets/never — all 11 meets lines checked against it),
//   forge-v76.log (masters, new masters, new-word LINKs, staged),
//   forge-arith-v76.log (ED alley, seq-verified by verify-ed-alley-v76.mjs).
//   CORRECTION: the v75 brief said ED "meets 43/66" — the probe log says
//   "meets 43 of 67" (67 = the v75 mechanics; never 24, TAGFNS order).
//   The v76 README therefore says "other 67", and the ED paragraph says
//   "meets 43 of the other 67 mechanics".
//   The DEED prose mention in the PEAK paragraph ("DEED is a LOOP, a
//   MIRROR, a DOUBLE and a PEAK at once" — no points) is NOT a tag
//   sentence and is left alone; the two (295 points) tag sentences are
//   updated (count=2).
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

// --- 1. census totals: NONE change (v76 dict 4,724, identical to v75).
// --- 2. meets counts (other 66 -> other 67; +1 where the mechanic meets ED;
//     ED joins the never list where it does not meet it, alphabetical,
//     except SWITCHBACK whose list is in TAGFNS order — ED goes last) ---
repRe(ws('it meets 48 of the other 66 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'), 'it meets 49 of the other 67 mechanics: it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'); // THREE-PAIR meets ED (meets-v76: 49)
repRe(ws('it meets 42 of the other 66 mechanics: it never meets CREST, DIP, DOUBLE, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 42 of the other 67 mechanics: it never meets CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // DALE never meets ED
repRe(ws('it meets 41 of the other 66 mechanics: it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'), 'it meets 42 of the other 67 mechanics: it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'); // KNOLL meets ED (meets-v76: 42)
repRe(ws('it meets 38 of the other 66 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'), 'it meets 38 of the other 67 mechanics: it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY'); // ZIGZAG never meets ED
repRe(ws('it meets 35 of the other 66 mechanics: it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'), 'it meets 35 of the other 67 mechanics: it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'); // SLALOM never meets ED
repRe(ws('it meets 36 of the other 66 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT or ER'), 'it meets 36 of the other 67 mechanics: it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED'); // SWITCHBACK never meets ED (TAGFNS order, ED last)
repRe(ws('it meets 43 of the other 66 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'), 'it meets 43 of the other 67 mechanics: it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT'); // AURORA never meets ED
repRe(ws('it meets 57 of the other 66 mechanics: it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'), 'it meets 58 of the other 67 mechanics: it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR'); // ARIA meets ED (meets-v76: 58)
repRe(ws('it meets 35 of the other 66 mechanics: it never meets ARIA, ASCENT, AURORA, DALE, DECADE, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'), 'it meets 35 of the other 67 mechanics: it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'); // ING never meets ED
repRe(ws('it meets 40 of the other 66 mechanics: it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'), 'it meets 41 of the other 67 mechanics: it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG'); // ASCENT meets ED (meets-v76: 41)
repRe(ws('it meets 44 of the other 66 mechanics: it never meets AURORA, CHOIR, CREST, DIP, DRY, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'), 'it meets 44 of the other 67 mechanics: it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'); // ER never meets ED

// --- 3. tag sentences touching ED words (forge-v76 §1: all LINK form) ---
repRe(ws('DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND, a BRIDGE and a TWO-PAIR at once (295 points)'), 'DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND, a BRIDGE, a TWO-PAIR and an ED at once (442 points)', 2);
repRe(ws('DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST and a TRIPLE at once (1558 points as a LINK value)'), 'DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and an ED at once (2337 points as a LINK value)');
repRe(ws('VEXED is a LINK, a WEAVE, a SANDWICH, a DIP, an EIGHTEEN and a KNOLL at once (237 points as a LINK value)'), 'VEXED is a LINK, a WEAVE, a SANDWICH, a DIP, an EIGHTEEN, a KNOLL and an ED at once (355 points as a LINK value)');
repRe(ws('WICKED is a LINK, a DIP, a NINETEEN and a KNOLL at once (117 points as a LINK value)'), 'WICKED is a LINK, a DIP, a NINETEEN, a KNOLL and an ED at once (176 points as a LINK value)');

// --- 4. alleys touching ED words (forge-v76 §2) ---
repRe(ws('The alley runs STUDIOUS (1211) into STUFFED (172) into DEFENDER (1259), 2642 points for three Ascents in one round'), 'The alley runs STUDIOUS (1211) into STUFFED (257) into DEFENDER (1259), 2727 points for three Ascents in one round');

// --- 5. masters lists touching ED words (forge-v76 §3): NONE — the new
//     masters are named only in the new ED paragraph (§8) and the overview.
// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 302 themed levels'), 'Campaign** — 305 themed levels');
repRe(ws('Aerie, Aureole, Aerosol, Guiding, Gliding, Growing, Studious, Defender, Defend, Redivider, Reviver, Repaper, Grand Forge)'), 'Aerie, Aureole, Aerosol, Guiding, Gliding, Growing, Studious, Defender, Defend, Redivider, Reviver, Repaper, Deified, Developed, Addressed, Grand Forge)');
repRe(ws('rotating through 498 forge words'), 'rotating through 499 forge words');
repRe(ws('166 badges to earn'), '168 badges to earn');

// --- 7. Scoring list: ED pays x1.5, after ER ---
repRe(ws('an ASCENT pays ×1.5; an ER pays ×1.5; LINKs in a row'), 'an ASCENT pays ×1.5; an ER pays ×1.5; an ED pays ×1.5; LINKs in a row');

// --- 8. the new ED paragraph, after the ER paragraph ---
// Alley verified by engine seq(): ADDRESSED (1096) > DEVELOPED (2828) >
// DEIFIED (7174) = 11098 (search #1, seq-confirmed 2026-12-06).
// DEIFIED/DEVELOPED tag lists from the engine (LINK form, both loop words,
// so LINK and LOOP are both listed, TREBUCHET style, like REVIVER/REPAPER
// in the ER paragraph). ADDRESSED lists LINK (engine order: LINK first,
// it starts with the anchor but does not end with it).
const ED_PARA = 'A word that **ends in -ED** — DEIFIED, DEVELOPED, ADDRESSED — is an **ED** (×1.5). The two letters at the end are the suffix that turns a verb into its past: the thing already done — deified, developed, addressed — the word that finished the work, the way a worker finished the job. An ED needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: DEIFIED is a LINK, a LOOP, a MIRROR, a DUET, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a CREST, a TWO-PAIR, a THREE-PAIR, an ARIA and an ED at once (4982 points as a LINK value); DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and an ED at once (2337 points as a LINK value); ADDRESSED is a LINK, a DOUBLE, a TWIN, a CLUSTER, a BRIDGE, a PENTA, a SPAN, a TRIPLE, a TWO-PAIR and an ED at once (1096 points as a LINK value). The alley runs ADDRESSED (1096) into DEVELOPED (2828) into DEIFIED (7174), 11098 points for three EDs in one round. 57 words in the dictionary end in -ED — 0 of them is ED-and-nothing-else — and the value lives in its ending: it pays for the past-tense suffix — DEED, SEED, NEED — the -ED that turns a verb into its done form, the way -ER turns a verb into its doer. An ED can never be an AURORA (it ends in D, a consonant, not a vowel), an ING (a word that ends in -ED can never end in -ING) or an ER (a word that ends in -ED can never end in -ER), and in this dictionary it meets 43 of the other 67 mechanics: it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG (a word ending in -ED is none of those shapes) — but it stacks with everything else: DEIFIED, DEVELOPED and ADDRESSED are the masters of the three new levels (7973, 4006 and 2143 points).';
const anchor = 'REDIVIDER, REVIVER and REPAPER are the masters of the three new levels (10854, 8596 and 7351 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: ER paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + ED_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v76: ${applied} replacements applied OK`);
