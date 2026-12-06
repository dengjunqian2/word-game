// Adapt audit-readme-v83.mjs -> audit-readme-v84.mjs.
// Run: node devtools/adapt-audit-v84.mjs
// Every replacement is asserted (exact count or failure). Sources of truth:
//   fix-readme-v84.mjs (what changed in the README),
//   meets-v84.log (AL meets 33/75; only THREE-PAIR/DALE/SLALOM/ARIA gain +1
//     among the 19 mechanics with meets lines; the other 15 gain AL in
//     their never lists — after AGE where AGE is present, before AR where
//     it is not, SWITCHBACK chronological, AL last),
//   forge-v84.log / verify-al-alley-v84.log / derive-playtest-v84.log.
import fs from 'node:fs';

const src = './audit-readme-v83.mjs';
const dst = './audit-readme-v84.mjs';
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
rep('// v83 README audit (run from devtools/: node audit-readme-v83.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v82 engine census (intrinsicTags, UPPERCASE words),',
    '// v84 README audit (run from devtools/: node audit-readme-v84.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v83 engine census (intrinsicTags, UPPERCASE words),');
rep('// 3. Campaign enumeration: claims 326, enumerates 326 names, LEVELS order+names.',
    '// 3. Campaign enumeration: claims 329, enumerates 329 names, LEVELS order+names.');
rep("check('campaign claims 326', camp && Number(camp[1]) === 326, camp ? camp[1] : 'no match');",
    "check('campaign claims 329', camp && Number(camp[1]) === 329, camp ? camp[1] : 'no match');");
rep("check('campaign enumerates 326', names.length === 326, `got ${names.length}`);",
    "check('campaign enumerates 329', names.length === 329, `got ${names.length}`);");
rep("check('LEVELS holds 326', LEVELS.length === 326, `got ${LEVELS.length}`);",
    "check('LEVELS holds 329', LEVELS.length === 329, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 326', LEVELS[325].name === 'Grand Forge', LEVELS[325].name);",
    "check('Grand Forge is level 329', LEVELS[328].name === 'Grand Forge', LEVELS[328].name);");
rep("check('WORDSMITH is level 326 master', LEVELS[325].master === 'WORDSMITH', LEVELS[325].master);",
    "check('WORDSMITH is level 329 master', LEVELS[328].master === 'WORDSMITH', LEVELS[328].master);");
rep("check('README says 182 badges', /182 badges to earn/.test(text));",
    "check('README says 184 badges', /184 badges to earn/.test(text));");
rep("check('README says 520 forge words', /rotating through 520 forge words/.test(text));",
    "check('README says 523 forge words', /rotating through 523 forge words/.test(text));");

// --- denominator 74 -> 75 on all 19 meets checks (regex first, then names) ---
rep('other 74 mechanics', 'other 75 mechanics', 19);
rep('of the other 74', 'of the other 75', 19); // after the first rep, only the 19 check-name occurrences remain (the regex occurrences were consumed by it)

// --- numerators: the 4 gainers among the 19 ---
rep("check('THREE-PAIR meets 51 of the other 75 (engine: 51)', /it meets 51 of the other 75 mechanics/.test(text));",
    "check('THREE-PAIR meets 52 of the other 75 (engine: 52)', /it meets 52 of the other 75 mechanics/.test(text));");
rep("check('DALE meets 46 of the other 75', /it meets 46 of the other 75 mechanics/.test(text));",
    "check('DALE meets 47 of the other 75', /it meets 47 of the other 75 mechanics/.test(text));");
rep("check('SLALOM meets 37 of the other 75', /it meets 37 of the other 75 mechanics/.test(text));",
    "check('SLALOM meets 38 of the other 75', /it meets 38 of the other 75 mechanics/.test(text));");
rep("check('ARIA meets 61 of the other 75', /it meets 61 of the other 75 mechanics/.test(text));",
    "check('ARIA meets 62 of the other 75', /it meets 62 of the other 75 mechanics/.test(text));");

// --- never-meets lists: the 15 non-gainers gain AL (fix-readme-v84 positions) ---
rep("check('KNOLL never-meets list gains AR', /it never meets AGE, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
    "check('KNOLL never-meets list gains AL', /it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));");
rep("check('ZIGZAG never-meets list gains AR', /it never meets AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));",
    "check('ZIGZAG never-meets list gains AL', /it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));");
rep("check('SWITCHBACK never-meets list gains AR', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR or AR/.test(text));",
    "check('SWITCHBACK never-meets list gains AL', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR or AL/.test(text));");
rep("check('AURORA never-meets list gains AR', /it never meets AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));",
    "check('AURORA never-meets list gains AL', /it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));");
rep("check('ING never-meets list gains AR', /it never meets ARIA, AGE, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));",
    "check('ING never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));");
rep("check('ASCENT never-meets list gains AR', /it never meets ARIA, AGE, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));",
    "check('ASCENT never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));");
rep("check('ER never-meets list gains AR', /it never meets AGE, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('ER never-meets list gains AL', /it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('ED never-meets list gains AR', /it never meets AGE, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
    "check('ED never-meets list gains AL', /it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));");
rep("check('LY never-meets list gains AR', /it never meets ARIA, AGE, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));",
    "check('LY never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));");
rep("check('AGE never-meets list gains AR', /it never meets AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));",
    "check('AGE never-meets list gains AL', /it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));");
rep("check('IC never-meets list gains AR', /it never meets AGE, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));",
    "check('IC never-meets list gains AL', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));");
rep("check('EST never-meets list gains AR', /it never meets AGE, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));",
    "check('EST never-meets list gains AL', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));");
rep("check('INE never-meets list (39)', /it never meets AGE, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));",
    "check('INE never-meets list (40)', /it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));");
rep("check('OR never-meets list (34)', /it never meets AGE, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('OR never-meets list (35)', /it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('AR never-meets list (39)', /it never meets AGE, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('AR never-meets list (40)', /it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");

// --- changed values: INTERNAL sentence, TRIO alley, TROUGH alley, masters lists ---
rep("check('INTERNAL has no TWO-PAIR tag', /INTERNAL is a LINK, a TRIO, a SPAN and a RANGE at once \\(606 points as a level master\\)/.test(text));",
    "check('INTERNAL has no TWO-PAIR tag (659, AL)', /INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and an AL at once \\(659 points as a level master\\)/.test(text));");
rep("check('HOMEWORK masters (566, 605, 766, 606)', /\\(566, 605, 766 and 606 points\\)/.test(text));",
    "check('HOMEWORK masters (599, 605, 766, 659)', /\\(599, 605, 766 and 659 points\\)/.test(text));");
rep("check('DANDELION masters (559, 573, 566, 1036)', /\\(559, 573, 566 and 1036 points\\)/.test(text));",
    "check('DANDELION masters (559, 573, 599, 1036)', /\\(559, 573, 599 and 1036 points\\)/.test(text));");
rep("check('ACTIVE masters (621, 615, 559, 610)', /\\(621, 615, 559 and 610 points\\)/.test(text));",
    "check('ACTIVE masters (621, 673, 559, 610)', /\\(621, 673, 559 and 610 points\\)/.test(text));");
rep("check('changed masters list: VENDOR 610', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 615, 559 and 610 points\\)/.test(text));",
    "check('changed masters list: VENDOR 610 (HOSPITAL 673)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 559 and 610 points\\)/.test(text));");
rep("check('TRIO alley (66, 173, 159, 398)', /The alley runs GLOBAL \\(66\\) into LIKELY \\(173\\) into LIVELY \\(159\\), 398 points for three TRIOs in one round/.test(text));",
    "check('TRIO alley (99, 173, 159, 431)', /The alley runs GLOBAL \\(99\\) into LIKELY \\(173\\) into LIVELY \\(159\\), 431 points for three TRIOs in one round/.test(text));");
rep("check('TROUGH alley (59, 86, 127, 272)', /The alley runs BASKET \\(59\\) into TROPICAL \\(86\\) into LAWYER \\(127\\), 272 points for three TROUGHs in one round/.test(text));",
    "check('TROUGH alley (59, 129, 127, 315)', /The alley runs BASKET \\(59\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 315 points for three TROUGHs in one round/.test(text));");

// --- total masters lists: +1 three-word list ---
rep("check('total masters lists is 55 (41 four-word + 14 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 14);",
    "check('total masters lists is 56 (41 four-word + 15 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 15);");

// --- §25 INE section -> §26 OR section: overview + stale guards for v83 numbers ---
rep("check('overview: 326 levels, Racecar/Streetcar/Grammar', /326 themed levels/.test(text) && /Racecar, Streetcar, Grammar, Grand Forge/.test(text));",
    "check('overview: 329 levels, Rehearsal/Celestial/Seasonal', /329 themed levels/.test(text) && /Rehearsal, Celestial, Seasonal, Grand Forge/.test(text));");
rep("check('overview: 520 forge words', /rotating through 520 forge words/.test(text));",
    "check('overview: 523 forge words', /rotating through 523 forge words/.test(text));");
rep("check('overview: 182 badges', /182 badges to earn/.test(text));",
    "check('overview: 184 badges', /184 badges to earn/.test(text));");
rep("check('no stale other 73', !/other 73 mechanics/.test(text));",
    "check('no stale other 73', !/other 73 mechanics/.test(text));\ncheck('no stale other 74', !/other 74 mechanics/.test(text));");
rep("check('no stale campaign 323', !/Campaign\\*\\* \\u2014 323 themed levels/.test(text));",
    "check('no stale campaign 323', !/Campaign\\*\\* \\u2014 323 themed levels/.test(text));\ncheck('no stale campaign 326', !/Campaign\\*\\* \\u2014 326 themed levels/.test(text));");
rep("check('no stale 180 badges', !/180 badges to earn/.test(text));",
    "check('no stale 180 badges', !/180 badges to earn/.test(text));\ncheck('no stale 182 badges', !/182 badges to earn/.test(text));");
rep("check('no stale 517 forge words', !/rotating through 517 forge words/.test(text));",
    "check('no stale 517 forge words', !/rotating through 517 forge words/.test(text));\ncheck('no stale 520 forge words', !/rotating through 520 forge words/.test(text));");

// --- new §28 AL section, before the final console.log ---
const AL_SECTION = `

// Section 28: AL.
// Values engine-forged (forge-v84.mjs + crosscheck-al-sentences-v84.mjs:
// 5 AL sentences, 0 mismatches; AL alley REHEARSAL 1315 > LOCAL 251 >
// LOYAL 768 = 2334, exact arithmetic search over 830,490 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('AL paragraph (95 words, 0 bare)', /95 words in the dictionary end in -AL.{0,80}0 of them is AL-and-nothing-else/.test(text));
check('AL masters (2472, 1303, 1038)', /REHEARSAL, CELESTIAL and SEASONAL are the masters of the three new levels \\(2472, 1303 and 1038 points\\)/.test(text));
check('AL new-word LINKs (1315, 536, 359)', /REHEARSAL is a LINK, a DUET, a SANDWICH, a BRIDGE, a QUAD, a STRIDE, a TWO-PAIR, a THREE-PAIR, a SLALOM and an AL at once \\(1315 points as a LINK value\\)/.test(text) && /CELESTIAL is a LINK, a DUET, a SANDWICH, a PENTA, a RANGE, a STRETCH, a TWO-PAIR and an AL at once \\(536 points as a LINK value\\)/.test(text) && /SEASONAL is a LINK, a DUET, a BRIDGE, a TRIO, a TROUGH, a BOUND, a TWO-PAIR and an AL at once \\(359 points as a LINK value\\)/.test(text));
check('AL alley (1315, 251, 768, 2334)', /The alley runs REHEARSAL \\(1315\\) into LOCAL \\(251\\) into LOYAL \\(768\\), 2334 points for three ALs in one round/.test(text));
check('AL meets 33 of the other 75', /it meets 33 of the other 75 mechanics/.test(text));
check('AL never-meets list (42)', /it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG/.test(text));
check('scoring list: AL pays x1.5 after AR', /an AR pays \\u00d71.5; an AL pays \\u00d71.5/.test(text));
check('changed tag sentence: GLOBAL 99 (x2)', (text.match(/GLOBAL is a LINK, a TRIO, a VAULT, a DALE and an AL at once \\(99 points\\)/g) || []).length === 2);
check('changed tag sentence: BENGAL 66', /BENGAL is a LINK, a DECADE, a DALE and an AL at once \\(66 points\\)/.test(text));
check('changed tag sentence: INTERNAL 659', /INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and an AL at once \\(659 points as a level master\\)/.test(text));
check('changed tag sentence: HOSPITAL 673', /HOSPITAL is a LINK, a theme word, a LEAP, a RANGE and an AL at once \\(673 points as a level master\\)/.test(text));
check('changed alley: TRIO (99, 173, 159, 431)', /The alley runs GLOBAL \\(99\\) into LIKELY \\(173\\) into LIVELY \\(159\\), 431 points for three TRIOs in one round/.test(text));
check('changed alley: TROUGH (59, 129, 127, 315)', /The alley runs BASKET \\(59\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 315 points for three TROUGHs in one round/.test(text));
check('changed masters list: TRIO (599, 605, 766, 659)', /GLOBAL, GROCERY, HOMEWORK and INTERNAL are the masters of the four new levels \\(599, 605, 766 and 659 points\\)/.test(text));
check('changed masters list: LEAP (621, 673, 559, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 559 and 610 points\\)/.test(text));
check('changed masters list: DECADE (559, 573, 599, 1036)', /DESIGN, RADISH, BENGAL and DANDELION are the masters of the four new levels \\(559, 573, 599 and 1036 points\\)/.test(text));
check('no stale GLOBAL 66 (TRIO form)', !/GLOBAL is a TRIO, a VAULT and a DALE at once \\(66 points\\)/.test(text));
check('no stale GLOBAL 66 (LINK form)', !/GLOBAL is a LINK, a TRIO, a VAULT and a DALE at once \\(66 points\\)/.test(text));
check('no stale BENGAL 44', !/BENGAL is a DECADE, a LINK and a DALE at once \\(44 points\\)/.test(text));
check('no stale INTERNAL 606', !/INTERNAL is a LINK, a TRIO, a SPAN and a RANGE at once \\(606 points as a level master\\)/.test(text));
check('no stale HOSPITAL 615', !/HOSPITAL is a LINK, a theme word, a LEAP and a RANGE at once \\(615 points as a level master\\)/.test(text));
check('no stale TRIO alley 398', !/The alley runs GLOBAL \\(66\\) into LIKELY \\(173\\) into LIVELY \\(159\\), 398 points for three TRIOs in one round/.test(text));
check('no stale TROUGH alley 272', !/The alley runs BASKET \\(59\\) into TROPICAL \\(86\\) into LAWYER \\(127\\), 272 points for three TROUGHs in one round/.test(text));
check('no stale TRIO masters (566, 605, 766, 606)', !/\\(566, 605, 766 and 606 points\\)/.test(text));
check('no stale LEAP masters (621, 615, 559, 610)', !/\\(621, 615, 559 and 610 points\\)/.test(text));
check('no stale DECADE masters (559, 573, 566, 1036)', !/\\(559, 573, 566 and 1036 points\\)/.test(text));
`;
const tail = "console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!text.includes(tail)) { console.error('FAIL: final console.log not found'); process.exit(1); }
text = text.replace(tail, AL_SECTION + '\n' + tail);
applied++;

fs.writeFileSync(dst, text);
console.log(`adapt-audit-v84: ${applied} replacements applied OK -> ${dst}`);
