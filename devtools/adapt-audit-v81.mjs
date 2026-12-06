// Adapt audit-readme-v80.mjs -> audit-readme-v81.mjs.
// All values engine-derived (devtools/meets-v81.log, census-v81.log,
// forge-v81.log, crosscheck-ine-v81.log):
// - six mechanics gain +1 meets: KNOLL 43->44, ZIGZAG 39->40, SWITCHBACK
//   37->38, AURORA 44->45, ARIA 59->60, ASCENT 41->42
// - ten mechanics keep their count and gain INE in their never-meets
//   list: THREE-PAIR 49, DALE 44, SLALOM 35, ING 35, ER 44, ED 43,
//   LY 31, AGE 30, IC 30, EST 27 (denominator 71->72 on all 16)
// - campaign 317->320, badges 176->178, forge words 511->514,
//   masters lists 52->53 (41 four-word + 12 three-word)
// - VALENTINE tag sentence 260->390 (+INE), MACHINE 76->113 (+INE),
//   SHINE 35->53 (+INE); REACH alley 76/331 -> 113/368; MACHINE
//   masters list 613->670; VALENTINE masters list 890->1084; SHINE
//   masters list 553->579
// Run from the version dir: node devtools/adapt-audit-v81.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const SRC = 'devtools/audit-readme-v80.mjs';
const DST = 'devtools/audit-readme-v81.mjs';

function repAll(src, old, replacement, count) {
  const parts = src.split(old);
  if (parts.length - 1 !== count) {
    console.error(`COUNT MISMATCH for ${JSON.stringify(old)}: expected ${count}, got ${parts.length - 1}`);
    process.exit(1);
  }
  return parts.join(replacement);
}
function rep(src, old, replacement) {
  if (!src.includes(old)) {
    console.error(`NOT FOUND: ${JSON.stringify(old.slice(0, 110))}`);
    process.exit(1);
  }
  return src.replace(old, replacement);
}

let s = readFileSync(SRC, 'utf8');
s = rep(s, '// v80 README audit (run from devtools/: node audit-readme-v80.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v79 engine census (intrinsicTags, UPPERCASE words),',
  '// v81 README audit (run from devtools/: node audit-readme-v81.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v80 engine census (intrinsicTags, UPPERCASE words),');

// Campaign / badges / forge words (v80's adapter pattern: code checks, exact strings).
s = rep(s, "check('campaign claims 317', camp && Number(camp[1]) === 317, camp ? camp[1] : 'no match');",
  "check('campaign claims 320', camp && Number(camp[1]) === 320, camp ? camp[1] : 'no match');");
s = rep(s, "check('campaign enumerates 317', names.length === 317, `got ${names.length}`);",
  "check('campaign enumerates 320', names.length === 320, `got ${names.length}`);");
s = rep(s, "check('LEVELS holds 317', LEVELS.length === 317, `got ${LEVELS.length}`);",
  "check('LEVELS holds 320', LEVELS.length === 320, `got ${LEVELS.length}`);");
s = rep(s, "check('Grand Forge is level 317', LEVELS[316].name === 'Grand Forge', LEVELS[313].name);",
  "check('Grand Forge is level 320', LEVELS[319].name === 'Grand Forge', LEVELS[319].name);");
s = rep(s, "check('WORDSMITH is level 317 master', LEVELS[316].master === 'WORDSMITH', LEVELS[313].master);",
  "check('WORDSMITH is level 320 master', LEVELS[319].master === 'WORDSMITH', LEVELS[319].master);");
s = rep(s, "check('README says 176 badges', /176 badges to earn/.test(text));",
  "check('README says 178 badges', /178 badges to earn/.test(text));");
s = rep(s, "check('README says 511 forge words', /rotating through 511 forge words/.test(text));",
  "check('README says 514 forge words', /rotating through 514 forge words/.test(text));");

// Six meets gainers (+1 count, denominator 71->72).
const GAINERS = [
  ['KNOLL', 43, 44], ['ZIGZAG', 39, 40], ['SWITCHBACK', 37, 38],
  ['AURORA', 44, 45], ['ARIA', 59, 60], ['ASCENT', 41, 42],
];
for (const [m, old, next] of GAINERS) {
  s = rep(s, `check('${m} meets ${old} of the other 71', /it meets ${old} of the other 71 mechanics/.test(text));`,
    `check('${m} meets ${next} of the other 72', /it meets ${next} of the other 72 mechanics/.test(text));`);
}
// The other ten meets lines keep their count; only the denominator moves.
// 16 meets lines x 2 hits (label + regex) = 32; 6 gainers consumed 12
// above, so 20 hits of 'other 71' remain.
s = repAll(s, 'other 71', 'other 72', 20);

// Ten no-gainers gain INE in their never-meets list (alphabetical:
// between IC and ING where both present, after IC where ING absent,
// before ING in IC's own list).
const NEVER = [
  ['DALE', 'it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG',
    'it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG'],
  ['THREE-PAIR', 'it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO',
    'it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO'],
  ['SLALOM', 'it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG',
    'it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG'],
  ['ING', 'it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE',
    'it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE'],
  ['ER', 'it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG',
    'it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG'],
  ['ED', 'it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG',
    'it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG'],
  ['LY', 'it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG',
    'it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG'],
  ['AGE', 'it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT',
    'it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT'],
  ['IC', 'it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG',
    'it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG'],
  ['EST', 'it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG',
    'it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG'],
];
for (const [m, old, next] of NEVER) {
  s = rep(s, old, next);
  // Check names: 'X never-meets list gains IC' -> '... gains IC, INE'.
  if (s.includes(`check('${m} never-meets list gains IC'`)) {
    s = rep(s, `check('${m} never-meets list gains IC'`, `check('${m} never-meets list gains IC, INE'`);
  } else if (m === 'IC') {
    s = rep(s, `check('IC never-meets list'`, `check('IC never-meets list gains INE'`);
  } else if (m === 'EST') {
    s = rep(s, `check('EST never-meets list'`, `check('EST never-meets list gains INE'`);
  }
}

// SWITCHBACK masters list: VALENTINE 890 -> 1084 (its own section check).
s = rep(s, "check('SWITCHBACK masters listed (890, 1669, 987)', /VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels \\(890, 1669 and 987 points\\)/",
  "check('SWITCHBACK masters listed (1084, 1669, 987)', /VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels \\(1084, 1669 and 987 points\\)/");
// SWITCHBACK new-word LINKs: VALENTINE 260 -> 390, +INE in its tag list.
s = rep(s, "check('SWITCHBACK new-word LINKs (260, 779, 325)', /VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR and a SWITCHBACK at once \\(260 points as a LINK value\\)/",
  "check('SWITCHBACK new-word LINKs (390, 779, 325)', /VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR, a SWITCHBACK and an INE at once \\(390 points as a LINK value\\)/");
// REACH alley: 76/331 -> 113/368.
s = rep(s, "check('REACH alley (76, 20, 235, 331)', /The alley runs MACHINE \\(76\\) into ELM \\(20\\) into MEGAPHONE \\(235\\), 331 points for three REACHs in one round/",
  "check('REACH alley (113, 20, 235, 368)', /The alley runs MACHINE \\(113\\) into ELM \\(20\\) into MEGAPHONE \\(235\\), 368 points for three REACHs in one round/");
// MACHINE masters list: 613 -> 670 (KNOLL section's updated-masters check).
s = rep(s, "check('updated masters: MACHINE (613, 597, 766, 745)', /\\(613, 597, 766 and 745 points\\)/",
  "check('updated masters: MACHINE (670, 597, 766, 745)', /\\(670, 597, 766 and 745 points\\)/");
// Masters lists total: 52 -> 53 (41 four-word + 12 three-word).
s = rep(s, "check('total masters lists is 52 (41 four-word + 11 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 11);",
  "check('total masters lists is 53 (41 four-word + 12 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 12);");

// Section 25: the INE paragraph + the three changed sentences/lists.
const SECTION_25 = `
// Section 25: INE.
check('INE paragraph (31 words, 0 bare)', /31 words in the dictionary end in -INE.{0,80}0 of them is INE-and-nothing-else/.test(text));
check('INE masters (3452, 1397, 1375)', /EXAMINE, MAGAZINE and MEDICINE are the masters of the three new levels \\(3452, 1397 and 1375 points\\)/.test(text));
check('INE new-word LINKs (1968, 598, 583)', /EXAMINE is a LOOP, a WAVE, a WEAVE, a BOOKEND, a PENTA, a ZIGZAG, an AURORA, an ARIA and an INE at once \\(1968 points as a LINK value\\)/.test(text) && /MAGAZINE is a LINK, a WAVE, a WEAVE, a SANDWICH, a REACH, a SWITCHBACK and an INE at once \\(598 points as a LINK value\\)/.test(text) && /MEDICINE is a LINK, a WEAVE, a SANDWICH, a PENTA, a RAVINE, a REACH, a TWO-PAIR and an INE at once \\(583 points as a LINK value\\)/.test(text));
check('INE alley (79, 630, 4252, 4961)', /The alley runs MINE \\(79\\) into ENGINE \\(630\\) into EXAMINE \\(4252\\), 4961 points for three INEs in one round/.test(text));
check('INE meets 35 of the other 72', /it meets 35 of the other 72 mechanics/.test(text));
check('INE never-meets list (37)', /it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));
check('scoring list: INE pays x1.5 after EST', /an EST pays \\u00d71.5; an INE pays \\u00d71.5/.test(text));
check('overview: 320 levels, Examine/Magazine/Medicine', /320 themed levels/.test(text) && /Examine, Magazine, Medicine, Grand Forge/.test(text));
check('overview: 514 forge words', /rotating through 514 forge words/.test(text));
check('overview: 178 badges', /178 badges to earn/.test(text));
check('changed tag sentence: VALENTINE 390', /VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR, a SWITCHBACK and an INE at once \\(390 points as a LINK value\\)/.test(text));
check('changed tag sentence: MACHINE 113', /MACHINE is a LINK, a REACH, a KNOLL and an INE at once \\(113 points\\)/.test(text));
check('changed tag sentence: SHINE 53', /SHINE is a LINK, a FORTNIGHT, a KNOLL and an INE at once \\(53 points\\)/.test(text));
check('changed masters list: VALENTINE 1084', /VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels \\(1084, 1669 and 987 points\\)/.test(text));
check('changed masters list: MACHINE 670', /\\(670, 597, 766 and 745 points\\)/.test(text));
check('changed masters list: SHINE 579', /FORECAST, SHORE, SLOPE and SHINE are the masters of the four new levels \\(615, 553, 546 and 579 points\\)/.test(text));
check('no stale other 71', !/other 71 mechanics/.test(text));
check('no stale VALENTINE 260', !/VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR and a SWITCHBACK at once \\(260 points as a LINK value\\)/.test(text));
check('no stale MACHINE 76', !/MACHINE is a LINK, a REACH and a KNOLL at once \\(76 points\\)/.test(text));
check('no stale SHINE 35', !/SHINE is a LINK, a FORTNIGHT and a KNOLL at once \\(35 points\\)/.test(text));
check('no stale REACH alley 331', !/The alley runs MACHINE \\(76\\) into ELM \\(20\\) into MEGAPHONE \\(235\\), 331 points for three REACHs in one round/.test(text));
check('no stale campaign 317', !/Campaign\\*\\* \\u2014 317 themed levels/.test(text));
check('no stale 176 badges', !/176 badges to earn/.test(text));
check('no stale 511 forge words', !/rotating through 511 forge words/.test(text));
`;
s = rep(s, "\nconsole.log(failures === 0", SECTION_25 + "\nconsole.log(failures === 0");

writeFileSync(DST, s);
console.log('wrote ' + DST);
