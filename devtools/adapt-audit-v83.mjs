// Adapt audit-readme-v82.mjs -> audit-readme-v83.mjs.
// Run: node devtools/adapt-audit-v83.mjs
// Every replacement is asserted (exact count or failure). Sources of truth:
//   fix-readme-v83.mjs (what changed in the README),
//   meets-v83.log (AR meets 35/74; only THREE-PAIR/DALE/SLALOM gain +1
//     among the 18 mechanics with meets lines; the other 15 gain AR in
//     their never lists — after AGE where AGE is present, before ASCENT
//     where it is not, SWITCHBACK chronological, AR last),
//   forge-v83.log / verify-ar-alley-v83.log / derive-playtest-v83.log.
import fs from 'node:fs';

const src = './audit-readme-v82.mjs';
const dst = './audit-readme-v83.mjs';
let text = fs.readFileSync(src, 'utf8');
let applied = 0;

function rep(oldS, newS, count = 1) {
  const found = text.split(oldS).length - 1;
  if (found !== count) {
    console.error(`FAIL: expected ${count}x but found ${found}x: ${JSON.stringify(oldS.slice(0, 120))}`);
    process.exit(1);
  }
  text = text.split(oldS).join(newS);
  applied++;
}

// --- header + campaign + counts ---
rep('// v82 README audit (run from devtools/: node audit-readme-v82.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v81 engine census (intrinsicTags, UPPERCASE words),',
    '// v83 README audit (run from devtools/: node audit-readme-v83.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v82 engine census (intrinsicTags, UPPERCASE words),');
rep('// 3. Campaign enumeration: claims 323, enumerates 323 names, LEVELS order+names.',
    '// 3. Campaign enumeration: claims 326, enumerates 326 names, LEVELS order+names.');
rep("check('campaign claims 323', camp && Number(camp[1]) === 323, camp ? camp[1] : 'no match');",
    "check('campaign claims 326', camp && Number(camp[1]) === 326, camp ? camp[1] : 'no match');");
rep("check('campaign enumerates 323', names.length === 323, `got ${names.length}`);",
    "check('campaign enumerates 326', names.length === 326, `got ${names.length}`);");
rep("check('LEVELS holds 323', LEVELS.length === 323, `got ${LEVELS.length}`);",
    "check('LEVELS holds 326', LEVELS.length === 326, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 323', LEVELS[322].name === 'Grand Forge', LEVELS[322].name);",
    "check('Grand Forge is level 326', LEVELS[325].name === 'Grand Forge', LEVELS[325].name);");
rep("check('WORDSMITH is level 323 master', LEVELS[322].master === 'WORDSMITH', LEVELS[322].master);",
    "check('WORDSMITH is level 326 master', LEVELS[325].master === 'WORDSMITH', LEVELS[325].master);");
rep("check('README says 180 badges', /180 badges to earn/.test(text));",
    "check('README says 182 badges', /182 badges to earn/.test(text));");
rep("check('README says 517 forge words', /rotating through 517 forge words/.test(text));",
    "check('README says 520 forge words', /rotating through 520 forge words/.test(text));");

// --- denominator 73 -> 74 on all 18 meets checks (regex first, then names) ---
rep('other 73 mechanics', 'other 74 mechanics', 18);
rep('of the other 73', 'of the other 74', 18);

// --- numerators: the 3 gainers among the 18 ---
rep("check('THREE-PAIR meets 50 of the other 74 (engine: 50)', /it meets 50 of the other 74 mechanics/.test(text));",
    "check('THREE-PAIR meets 51 of the other 74 (engine: 51)', /it meets 51 of the other 74 mechanics/.test(text));");
rep("check('DALE meets 45 of the other 74', /it meets 45 of the other 74 mechanics/.test(text));",
    "check('DALE meets 46 of the other 74', /it meets 46 of the other 74 mechanics/.test(text));");
rep("check('SLALOM meets 36 of the other 74', /it meets 36 of the other 74 mechanics/.test(text));",
    "check('SLALOM meets 37 of the other 74', /it meets 37 of the other 74 mechanics/.test(text));");

// --- never-meets lists: the 15 non-gainers gain AR (fix-readme-v83 positions) ---
rep("check('KNOLL never-meets list gains OR', /it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
    "check('KNOLL never-meets list gains AR', /it never meets AGE, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));");
rep("check('ZIGZAG never-meets list gains OR', /it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));",
    "check('ZIGZAG never-meets list gains AR', /it never meets AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));");
rep("check('SWITCHBACK never-meets list gains OR', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY or OR/.test(text));",
    "check('SWITCHBACK never-meets list gains AR', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR or AR/.test(text));");
rep("check('AURORA never-meets list gains OR', /it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));",
    "check('AURORA never-meets list gains AR', /it never meets AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));");
rep("check('ARIA never-meets list gains IC', /it never meets ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));",
    "check('ARIA never-meets list gains AR', /it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));");
rep("check('ING never-meets list gains OR', /it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));",
    "check('ING never-meets list gains AR', /it never meets ARIA, AGE, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));");
rep("check('ASCENT never-meets list gains OR', /it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));",
    "check('ASCENT never-meets list gains AR', /it never meets ARIA, AGE, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));");
rep("check('ER never-meets list gains OR', /it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('ER never-meets list gains AR', /it never meets AGE, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('ED never-meets list gains OR', /it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
    "check('ED never-meets list gains AR', /it never meets AGE, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));");
rep("check('LY never-meets list gains OR', /it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));",
    "check('LY never-meets list gains AR', /it never meets ARIA, AGE, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));");
rep("check('AGE never-meets list gains OR', /it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));",
    "check('AGE never-meets list gains AR', /it never meets AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));");
rep("check('IC never-meets list gains OR', /it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));",
    "check('IC never-meets list gains AR', /it never meets AGE, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));");
rep("check('EST never-meets list gains OR', /it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));",
    "check('EST never-meets list gains AR', /it never meets AGE, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));");
rep("check('INE never-meets list (38)', /it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));",
    "check('INE never-meets list (39)', /it never meets AGE, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));");
rep("check('OR never-meets list (33)', /it never meets AGE, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('OR never-meets list (34)', /it never meets AGE, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");

// --- total masters lists: +1 three-word list ---
rep("check('total masters lists is 54 (41 four-word + 13 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 13);",
    "check('total masters lists is 55 (41 four-word + 14 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 14);");

// --- §25 INE section -> §25 OR section: overview + stale guards for v82 numbers ---
rep("check('overview: 323 levels, Rotator/Phosphor/Rotor', /323 themed levels/.test(text) && /Rotator, Phosphor, Rotor, Grand Forge/.test(text));",
    "check('overview: 326 levels, Racecar/Streetcar/Grammar', /326 themed levels/.test(text) && /Racecar, Streetcar, Grammar, Grand Forge/.test(text));");
rep("check('overview: 517 forge words', /rotating through 517 forge words/.test(text));",
    "check('overview: 520 forge words', /rotating through 520 forge words/.test(text));");
rep("check('overview: 180 badges', /180 badges to earn/.test(text));",
    "check('overview: 182 badges', /182 badges to earn/.test(text));");
rep("check('no stale other 72', !/other 72 mechanics/.test(text));",
    "check('no stale other 72', !/other 72 mechanics/.test(text));\ncheck('no stale other 73', !/other 73 mechanics/.test(text));");
rep("check('no stale campaign 320', !/Campaign\\*\\* \\u2014 320 themed levels/.test(text));",
    "check('no stale campaign 320', !/Campaign\\*\\* \\u2014 320 themed levels/.test(text));\ncheck('no stale campaign 323', !/Campaign\\*\\* \\u2014 323 themed levels/.test(text));");
rep("check('no stale 178 badges', !/178 badges to earn/.test(text));",
    "check('no stale 178 badges', !/178 badges to earn/.test(text));\ncheck('no stale 180 badges', !/180 badges to earn/.test(text));");
rep("check('no stale 514 forge words', !/rotating through 514 forge words/.test(text));",
    "check('no stale 514 forge words', !/rotating through 514 forge words/.test(text));\ncheck('no stale 517 forge words', !/rotating through 517 forge words/.test(text));");

// --- new §27 AR section, before the final console.log ---
const AR_SECTION = `

// Section 27: AR.
// Values engine-forged (forge-v83.mjs + crosscheck-ar-sentences-v83.mjs:
// 6 AR sentences, 0 mismatches; AR alley STREETCAR 1004 > RADAR 1088 >
// RACECAR 4384 = 6476, exact arithmetic search over 157,410 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('AR paragraph (55 words, 0 bare)', /55 words in the dictionary end in -AR.{0,80}0 of them is AR-and-nothing-else/.test(text));
check('AR masters (5067, 2006, 1115)', /RACECAR, STREETCAR and GRAMMAR are the masters of the three new levels \\(5067, 2006 and 1115 points\\)/.test(text));
check('AR new-word LINKs (3045, 1004, 410)', /RACECAR is a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TROUGH, a TWO-PAIR, a THREE-PAIR and an AR at once \\(3045 points as a LINK value\\)/.test(text) && /STREETCAR is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR and an AR at once \\(1004 points as a LINK value\\)/.test(text) && /GRAMMAR is a LINK, a DOUBLE, a BRIDGE, a QUAD, an ELEVEN, a TWO-PAIR, a THREE-PAIR and an AR at once \\(410 points as a LINK value\\)/.test(text));
check('AR alley (1004, 1088, 4384, 6476)', /The alley runs STREETCAR \\(1004\\) into RADAR \\(1088\\) into RACECAR \\(4384\\), 6476 points for three ARs in one round/.test(text));
check('AR meets 35 of the other 74', /it meets 35 of the other 74 mechanics/.test(text));
check('AR never-meets list (39)', /it never meets AGE, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));
check('scoring list: AR pays x1.5 after OR', /an OR pays \\u00d71.5; an AR pays \\u00d71.5/.test(text));
check('changed tag sentence: CROSSBAR 299', /CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER, a TWO-PAIR and an AR at once \\(299 points as a LINK value\\)/.test(text));
check('changed tag sentence: DREAR 89', /DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT, a DALE and an AR at once \\(89 points as a LINK value\\)/.test(text));
check('changed tag sentence: COSTAR 88', /COSTAR is a LINK, a STUMBLE, a QUARTER, a DALE and an AR at once \\(88 points as a LINK value\\)/.test(text));
check('no stale CROSSBAR 199', !/CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER and a TWO-PAIR at once \\(199 points as a LINK value\\)/.test(text));
check('no stale DREAR 59', !/DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT and a DALE at once \\(59 points as a LINK value\\)/.test(text));
check('no stale COSTAR 59', !/COSTAR is a LINK, a STUMBLE, a QUARTER and a DALE at once \\(59 points as a LINK value\\)/.test(text));
`;
const tail = "console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!text.includes(tail)) { console.error('FAIL: final console.log not found'); process.exit(1); }
text = text.replace(tail, AR_SECTION + '\n' + tail);
applied++;

fs.writeFileSync(dst, text);
console.log(`adapt-audit-v83: ${applied} replacements applied OK -> ${dst}`);
