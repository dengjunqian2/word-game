// Adapt audit-readme-v79.mjs -> audit-readme-v80.mjs (one-off adapter).
// Every replacement is asserted to occur exactly once.
import fs from 'node:fs';
const src = './devtools/audit-readme-v79.mjs';
let t = fs.readFileSync(src, 'utf8');
let n = 0;
function rep(oldS, newS) {
  const count = t.split(oldS).length - 1;
  if (count !== 1) { console.error(`FAIL: expected 1x but found ${count}x: ${oldS.slice(0, 80)}`); process.exit(1); }
  t = t.replace(oldS, newS);
  n++;
}
function repAll(oldS, newS, expected) {
  const count = t.split(oldS).length - 1;
  if (count !== expected) { console.error(`FAIL: expected ${expected}x but found ${count}x: ${oldS}`); process.exit(1); }
  t = t.split(oldS).join(newS);
  n++;
}

// Header.
rep("// v79 README audit (run from devtools/: node audit-readme-v79.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v78 engine census (intrinsicTags, UPPERCASE words),",
    "// v80 README audit (run from devtools/: node audit-readme-v80.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v79 engine census (intrinsicTags, UPPERCASE words),");

// DALE meets 43 -> 44 (full line, unique — ED also meets 43).
rep("check('DALE meets 43 of the other 70', /it meets 43 of the other 70 mechanics/.test(text));",
    "check('DALE meets 44 of the other 71', /it meets 44 of the other 71 mechanics/.test(text));");

// Denominator 70 -> 71 on every remaining positive meets check (15 total
// meets lines; the DALE one is already done, so 28 hits of 'other 70'
// remain: 14 meets lines x label + regex).
repAll('other 70', 'other 71', 28);

// Campaign 314 -> 317.
rep("check('campaign claims 314', camp && Number(camp[1]) === 314, camp ? camp[1] : 'no match');",
    "check('campaign claims 317', camp && Number(camp[1]) === 317, camp ? camp[1] : 'no match');");
rep("check('campaign enumerates 314', names.length === 314, `got ${names.length}`);",
    "check('campaign enumerates 317', names.length === 317, `got ${names.length}`);");
rep("check('LEVELS holds 314', LEVELS.length === 314, `got ${LEVELS.length}`);",
    "check('LEVELS holds 317', LEVELS.length === 317, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 314', LEVELS[313].name === 'Grand Forge', LEVELS[310].name);",
    "check('Grand Forge is level 317', LEVELS[316].name === 'Grand Forge', LEVELS[313].name);");
rep("check('WORDSMITH is level 314 master', LEVELS[313].master === 'WORDSMITH', LEVELS[310].master);",
    "check('WORDSMITH is level 317 master', LEVELS[316].master === 'WORDSMITH', LEVELS[313].master);");

// Badges 174 -> 176, forge words 508 -> 511.
rep("check('README says 174 badges', /174 badges to earn/.test(text));",
    "check('README says 176 badges', /176 badges to earn/.test(text));");
rep("check('README says 508 forge words', /rotating through 508 forge words/.test(text));",
    "check('README says 511 forge words', /rotating through 511 forge words/.test(text));");

// Never-list insertions (full clause each — unique).
rep('it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO',
    'it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO');
rep('it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG',
    'it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG');
rep('it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY',
    'it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY');
rep('it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG',
    'it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG');
rep('it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC or LY',
    'it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY');
rep('it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT',
    'it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT');
rep('it never meets ASCENT, DRY, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR',
    'it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR');
rep('it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE',
    'it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE');
rep('it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG',
    'it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG');
rep('it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG',
    'it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG');
rep('it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG',
    'it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG');
rep('it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG',
    'it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG');
rep('it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT',
    'it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT');
rep('it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG',
    'it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG');

// BROKEN masters 566 -> 599 (positive check only; stale guard has 573).
// Label uses commas, regex uses 'and' before the last number.
rep("check('BROKEN masters (588, 610, 566, 610)',",
    "check('BROKEN masters (588, 610, 599, 610)',");
rep('\\(588, 610, 566 and 610 points\\)',
    '\\(588, 610, 599 and 610 points\\)');

// Masters total 51 -> 52 (41 four-word + 11 three-word).
rep("check('total masters lists is 51 (41 four-word + 10 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 10);",
    "check('total masters lists is 52 (41 four-word + 11 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 11);");

// --- 24. EST paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v80.mjs + crosscheck-est-sentences-v80.mjs:
// 4 EST sentences, 0 mismatches; EST alley PEST 35 > TEST 127 >
// TEMPEST 1299 = 1461, exact arithmetic search over 13,800 ordered
// triples, seq-verified; best all-LINK is the same triple).
const section24 = `
// 24. EST paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v80.mjs + crosscheck-est-sentences-v80.mjs:
// 4 EST sentences, 0 mismatches; EST alley PEST 35 > TEST 127 >
// TEMPEST 1299 = 1461, exact arithmetic search over 13,800 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('EST paragraph says 25 words', /25 words in the dictionary end in -EST/.test(text));
check('EST paragraph says 0 bare', /0 of them is EST-and-nothing-else/.test(text));
check('EST masters listed (1402, 904, 879)', /TEMPEST, GREATEST and CONQUEST are the masters of the three new levels \\(1402, 904 and 879 points\\)/.test(text));
check('EST alley (35, 127, 1299, 1461)', /The alley runs PEST \\(35\\) into TEST \\(127\\) into TEMPEST \\(1299\\), 1461 points for three ESTs in one round/.test(text));
check('EST new-master LINKs (601, 269, 252)', /TEMPEST is a LOOP, a BOOKEND, a BRIDGE, a PENTA, a TROUGH, a TWO-PAIR and an EST at once \\(601 points as a LINK value\\)/.test(text) && /GREATEST is a LINK, a DUET, a BRIDGE, a RANGE, a BAKER, a TWO-PAIR and an EST at once \\(269 points as a LINK value\\)/.test(text) && /CONQUEST is a LINK, a DUET, a RANGE, a SEVENTEEN and an EST at once \\(252 points as a LINK value\\)/.test(text));
check('EST meets 27 of the other 71', /it meets 27 of the other 71 mechanics/.test(text));
check('EST never-meets list', /it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));
check('Scoring lists EST', /an EST pays ×1\\.5/.test(text));
// Changed tag sentences (LINK form, x1.5).
check('HONEST 66 with EST', /HONEST is a LINK, a DOZEN, a DALE and an EST at once \\(66 points\\)/.test(text));
// Changed masters lists (EST gains).
check('BROKEN masters (588, 610, 599, 610)', /BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \\(588, 610, 599 and 610 points\\)/.test(text));
// Stale guards for every v79 form that changed.
check('no stale other 70 mechanics', (text.match(/other 70 mechanics/g) || []).length === 0);
check('no stale HONEST 44', !/HONEST is a DOZEN, a LINK and a DALE at once \\(44 points\\)/.test(text));
check('no stale BROKEN masters (588, 610, 566, 610)', !/BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \\(588, 610, 566 and 610 points\\)/.test(text));
check('no stale BEST (without EST)', !/BEST is a LADDER, a STAIR and an EIGHTEEN\\./.test(text));
check('no stale campaign 314', !/Campaign\\*\\* — 314 themed levels/.test(text));
check('no stale 174 badges', !/174 badges to earn/.test(text));
check('no stale 508 forge words', !/rotating through 508 forge words/.test(text));

`;
const tail = "\nconsole.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!t.includes(tail)) { console.error('FAIL: tail anchor not found'); process.exit(1); }
t = t.replace(tail, section24 + tail);
n++;

fs.writeFileSync('./devtools/audit-readme-v80.mjs', t);
console.log(`adapt-audit-v80: ${n} replacements applied OK`);
