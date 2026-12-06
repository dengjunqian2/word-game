// v86 README fix: apply every engine-derived change, each replacement
// asserted exactly once (or the stated count). Whitespace-tolerant regexes
// (a sentence may span a line break in the raw file — v72 lesson).
// Run: node devtools/fix-readme-v86.mjs
// Adapted from fix-readme-v85.mjs. Sources of truth:
//   census-v86.log (totals — dict UNCHANGED, no census lines move),
//   meets-v86.log (meets/never — US meets 41 of the other 77; SIX
//     mechanics gain +1 among the 21 with meets lines (THREE-PAIR 52 ->
//     53, KNOLL 44 -> 45, ZIGZAG 40 -> 41, SWITCHBACK 38 -> 39, ARIA
//     63 -> 64, ASCENT 42 -> 43); the other
//     fifteen keep their count and gain US in their never-meets lists:
//     US goes in alphabetical position (every never list is alphabetical;
//     SWITCHBACK's is chronological but SWITCHBACK meets US, so no
//     insertion there). Denominator 76 -> 77 on all 21 existing meets
//     lines. The ET paragraph's "can never be" prose list also gains US
//     after AL (suffix family, chronological).),
//   forge-v86.log (masters, new masters, new-word LINKs, staged),
//   verify-us-alley-v86.mjs (US alley CALCULUS 807 > SERIOUS 695 >
//     STUDIOUS 2616 = 4118, seq-verified; TIED with CALCULUS > STRATUS
//     > STUDIOUS, also 4118; #3 FACETIOUS > SERIOUS > STUDIOUS 3993;
//     best all-LINK is the same #1 triple — all three are LINKs).
//   Complete us-grep (devtools/us-grep-v86.txt, 13 hits): tag sentences
//     FACETIOUS x2 (454), GORGEOUS x2 (449), STUDIOUS (1211 LINK),
//     CAMPUS (59), CURIOUS (246 alley); alleys QUINTET + CHOIR + ASCENT
//     + SWEET; masters lists x2 (ASCENT + SWEET). PRECIOUS, ANXIOUS,
//     SERIOUS, WALRUS, OCTOPUS, VENUS, DELICIOUS, LOTUS are example
//     words / daily-list entries only, no value — no change. WALRUS
//     566 -> 599 and OCTOPUS 634 -> 700 move, but neither is named in
//     the README, so no sentence changes for them (their master checks
//     live in the play-test only as names).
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

// --- 1. census totals: NONE change (v86 dict 4,724, identical to v85).
// --- 2. meets counts (other 76 -> other 77; +1 where the mechanic meets US;
//     US joins the never list (alphabetical position) where it does not
//     meet it) ---
// Mechanic -> [v86 meets count, meets US?]. Counts from meets-v86.log.
const MEETS = {
  'THREE-PAIR': [53, true], DALE: [48, false], KNOLL: [45, true],
  ZIGZAG: [41, true], SLALOM: [39, false], SWITCHBACK: [39, true],
  AURORA: [45, false], ARIA: [64, true], ING: [35, false],
  ASCENT: [43, true], ER: [44, false], ED: [43, false], LY: [31, false],
  AGE: [30, false], IC: [30, false], EST: [27, false], INE: [35, false],
  OR: [40, false], AR: [35, false], AL: [33, false], ET: [41, false],
};
const lines = text.split('\n');
for (const [mech, [count, meetsUS]] of Object.entries(MEETS)) {
  const idxs = lines.map((l, i) => (l.includes(`**${mech}** (×1.5)`) ? i : -1)).filter((i) => i >= 0);
  if (idxs.length !== 1) { console.error(`FAIL: mechanic ${mech} paragraph found ${idxs.length}x`); process.exit(1); }
  const i = idxs[0];
  let line = lines[i];
  const mRe = new RegExp(`meets \\d+ of the other 76 mechanics`);
  if (!mRe.test(line)) { console.error(`FAIL: ${mech} meets sentence not found`); process.exit(1); }
  line = line.replace(mRe, `meets ${count} of the other 77 mechanics`);
  // Never list: "it never meets A, B, ... or Z" — insert US alphabetically
  // iff the mechanic does not meet US.
  const nRe = /it never meets ([A-Z0-9-]+(?:, [A-Z0-9-]+)* or [A-Z0-9-]+)/;
  const nm = line.match(nRe);
  if (!nm) { console.error(`FAIL: ${mech} never list not found`); process.exit(1); }
  if (!meetsUS) {
    const items = nm[1].split(/, | or /);
    if (items.includes('US')) { console.error(`FAIL: ${mech} never list already has US`); process.exit(1); }
    // US sorts after every T*/UNISON item and before every V*/W*/Z* item:
    // insert before the first item whose first letter is V–Z. (The lists
    // are alphabetical except for pre-existing quirks, e.g. SLALOM's
    // "ARIA, AURORA, ASCENT" — all before US, so the insertion point is
    // unaffected; only US moves, nothing is re-sorted.)
    const at = items.findIndex((x) => x[0] >= 'V');
    if (at === -1) { console.error(`FAIL: ${mech} never list has no V–Z tail item: ${nm[1]}`); process.exit(1); }
    items.splice(at, 0, 'US');
    const rebuilt = items.slice(0, -1).join(', ') + ' or ' + items[items.length - 1];
    line = line.replace(nRe, `it never meets ${rebuilt}`);
  }
  lines[i] = line;
  applied++;
}
text = lines.join('\n');
console.log(`meets lines updated: ${Object.keys(MEETS).length} (6 gain +1, 15 gain US in never list)`);

// --- 2b. ET paragraph's "can never be" prose list gains US after AL ---
repRe(ws('or an AL (a word that ends in -ET can never end in -AL), and in this dictionary it meets 41 of the other 77 mechanics'), 'or an AL (a word that ends in -ET can never end in -AL), or a US (a word that ends in -ET can never end in -US), and in this dictionary it meets 41 of the other 77 mechanics');

// --- 3. tag sentences touching US words (forge-v86 §1) ---
// FACETIOUS (QUINTET + RAVINE paragraphs, LINK form, x2): 454 -> 682; US appended.
repRe(ws('FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER and an ARIA at once (454 points)'), 'FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER, an ARIA and a US at once (682 points)', 2);
// GORGEOUS (CHOIR + BRIDGE paragraphs, LINK form, x2): 449 -> 673; US appended.
repRe(ws('GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN and a TWO-PAIR at once (449 points)'), 'GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN, a TWO-PAIR and a US at once (673 points)', 2);
// STUDIOUS (ASCENT paragraph, LINK value): 1211 -> 1816; US appended.
repRe(ws('STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR and an ASCENT at once (1211 points as a LINK value)'), 'STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR, an ASCENT and a US at once (1816 points as a LINK value)');
// CAMPUS (SWEET paragraph, LINK form): 59 -> 88; US appended.
repRe(ws('CAMPUS is a SWEET, a LINK and a KNOLL at once (59 points)'), 'CAMPUS is a SWEET, a LINK, a KNOLL and a US at once (88 points)');
// CURIOUS (SWEET paragraph, in the alley): 246 -> 369; US appended.
repRe(ws('CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET and an ARIA at once (246 points in the alley)'), 'CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET, an ARIA and a US at once (369 points in the alley)');

// --- 4. alleys touching US words (forge-v86 §2) ---
// QUINTET alley: FACETIOUS 364 -> 545, total 788 -> 969.
repRe(ws('The alley runs EDUCATION (260) into EUNOIA (164) into FACETIOUS (364), 788 points for three QUINTETs'), 'The alley runs EDUCATION (260) into EUNOIA (164) into FACETIOUS (545), 969 points for three QUINTETs');
// CHOIR alley: ANXIOUS 204 -> 306, total 890 -> 992.
repRe(ws('The alley runs BEAUTIFUL (454) into LIAISON (232) into ANXIOUS (204), 890 points for three CHOIRs'), 'The alley runs BEAUTIFUL (454) into LIAISON (232) into ANXIOUS (306), 992 points for three CHOIRs');
// ASCENT alley: STUDIOUS 1211 -> 1816, total 2727 -> 3332.
repRe(ws('The alley runs STUDIOUS (1211) into STUFFED (257) into DEFENDER (1259), 2727 points for three Ascents'), 'The alley runs STUDIOUS (1816) into STUFFED (257) into DEFENDER (1259), 3332 points for three Ascents');
// SWEET alley: CURIOUS 246 -> 369, total 752 -> 875.
repRe(ws('The alley runs CURIOUS (246) into SEISMIC (364) into CHAOS (142), 752 points for three SWEETs'), 'The alley runs CURIOUS (369) into SEISMIC (364) into CHAOS (142), 875 points for three SWEETs');

// --- 5. masters lists touching US words (forge-v86 §3) ---
// ASCENT masters: STUDIOUS 2316 -> 3225.
repRe(ws('STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels (2316, 1812 and 1318 points)'), 'STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels (3225, 1812 and 1318 points)');
// SWEET masters: CAMPUS 588 -> 632.
repRe(ws('BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels (621, 566, 559 and 588 points)'), 'BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels (621, 566, 559 and 632 points)');

// --- 6. overview: levels, Daily pool, badges ---
repRe(ws('Campaign** — 332 themed levels'), 'Campaign** — 335 themed levels');
repRe(ws('Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Rehearsal, Celestial, Seasonal, Trebuchet, Tenet, Trumpet, Grand Forge)'), 'Tempest, Greatest, Conquest, Examine, Magazine, Medicine, Rotator, Phosphor, Rotor, Racecar, Streetcar, Grammar, Rehearsal, Celestial, Seasonal, Trebuchet, Tenet, Trumpet, Calculus, Caesious, Aqueous, Grand Forge)');
repRe(ws('rotating through 526 forge words'), 'rotating through 529 forge words');
repRe(ws('186 badges to earn'), '188 badges to earn');

// --- 7. Scoring list: US pays x1.5, after ET ---
repRe(ws('an AL pays ×1.5; an ET pays ×1.5; LINKs in a row'), 'an AL pays ×1.5; an ET pays ×1.5; a US pays ×1.5; LINKs in a row');

// --- 8. the new US paragraph, after the ET paragraph ---
// Alley verified by engine seq(): CALCULUS (807) > SERIOUS (695) >
// STUDIOUS (2616) = 4118 (search #1 over 148,824 ordered triples,
// seq-confirmed; TIED with CALCULUS > STRATUS > STUDIOUS, also 4118;
// #3 FACETIOUS > SERIOUS > STUDIOUS 3993; best all-LINK is the same
// #1 triple — all three are LINKs). CALCULUS/CAESIOUS/AQUEOUS tag lists
// from the engine (LINK form). US never-meets list is alphabetical
// (36 items: 77 - 41).
const US_PARA = 'A word that **ends in -US** — CALCULUS, CAESIOUS, AQUEOUS — is a **US** (×1.5). The two letters at the end are the -us suffix: the -us of bonus and virus, of octopus and cactus — the ending that names a thing, the way -ET names a thing that holds or carries. A US needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: CALCULUS is a LINK, a WAVE, a SANDWICH, a BRIDGE, a SWEET, a TWO-PAIR, a THREE-PAIR, a SWITCHBACK and a US at once (807 points as a LINK value); CAESIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a TRIO, a RAVINE, a SWEET, an ARIA and a US at once (673 points as a LINK value); AQUEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a CREST, an EIGHTEEN, an ARIA and a US at once (656 points as a LINK value). The alley runs CALCULUS (807) into SERIOUS (695) into STUDIOUS (2616), 4118 points for three USs in one round. 54 words in the dictionary end in -US — 0 of them is US-and-nothing-else — and the value lives in its ending: it pays for the -us suffix — BONUS, VIRUS, OCTOPUS — the -US that names a thing, the way -ET names a thing that holds or carries. A US can never be a DRY (the -US ending carries a U, so a US word always holds a vowel), an ING (a word that ends in -US can never end in -ING), an ER (a word that ends in -US can never end in -ER), an ED (a word that ends in -US can never end in -ED), an LY (a word that ends in -US can never end in -LY), an AGE (a word that ends in -US can never end in -AGE), an IC (a word that ends in -US can never end in -IC), an EST (a word that ends in -US can never end in -EST), an INE (a word that ends in -US can never end in -INE), an OR (a word that ends in -US can never end in -OR), an AR (a word that ends in -US can never end in -AR), an AL (a word that ends in -US can never end in -AL) or an ET (a word that ends in -US can never end in -ET), and in this dictionary it meets 41 of the other 77 mechanics: it never meets AGE, AL, AR, AURORA, DALE, DRY, ED, ER, EST, ET, GAP7, IC, INE, ING, LY, MIRROR, NINETEEN, OR, RANGE, REACH, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY (a word ending in -US is none of those shapes) — but it stacks with everything else: CALCULUS, CAESIOUS and AQUEOUS are the masters of the three new levels (1711, 1509 and 1484 points).';
const anchor = 'TREBUCHET, TENET and TRUMPET are the masters of the three new levels (2058, 1624 and 1101 points).\n';
if (!text.includes(anchor)) { console.error('FAIL: ET paragraph anchor not found'); process.exit(1); }
text = text.replace(anchor, anchor + US_PARA + '\n');
applied++;

fs.writeFileSync(path, text);
console.log(`fix-readme-v86: ${applied} replacements applied OK`);
