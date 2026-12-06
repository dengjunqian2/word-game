// Adapt audit-readme-v84.mjs -> audit-readme-v85.mjs.
// Run: node devtools/adapt-audit-v85.mjs
// Every replacement is asserted (exact count or failure). Sources of truth:
//   fix-readme-v85.mjs (what changed in the README) + fix-readme-v85-al.log
//     (post-hoc catch: the AL paragraph ALSO has a meets line — the brief's
//     "19 mechanics" count was wrong, there are 20; AL does NOT meet ET,
//     numerator stays 33, ET joins its never list after EST),
//   meets-v85.log (ET meets 41/76; only DALE/SLALOM/ARIA gain +1 among the
//     20 mechanics with meets lines; the other 17 gain ET in their never
//     lists — after EST where EST is present, after ER where it is not
//     (EST paragraph), SWITCHBACK chronological, ET last),
//   forge-v85.log / verify-et-alley-v85.log / derive-playtest-v85.log.
import fs from 'node:fs';

const src = './audit-readme-v84.mjs';
const dst = './audit-readme-v85.mjs';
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
rep('// v84 README audit (run from devtools/: node audit-readme-v84.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v83 engine census (intrinsicTags, UPPERCASE words),',
    '// v85 README audit (run from devtools/: node audit-readme-v85.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v84 engine census (intrinsicTags, UPPERCASE words),');
rep('// 3. Campaign enumeration: claims 329, enumerates 329 names, LEVELS order+names.',
    '// 3. Campaign enumeration: claims 332, enumerates 332 names, LEVELS order+names.');
rep("check('campaign claims 329', camp && Number(camp[1]) === 329, camp ? camp[1] : 'no match');",
    "check('campaign claims 332', camp && Number(camp[1]) === 332, camp ? camp[1] : 'no match');");
rep("check('campaign enumerates 329', names.length === 329, `got ${names.length}`);",
    "check('campaign enumerates 332', names.length === 332, `got ${names.length}`);");
rep("check('LEVELS holds 329', LEVELS.length === 329, `got ${LEVELS.length}`);",
    "check('LEVELS holds 332', LEVELS.length === 332, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 329', LEVELS[328].name === 'Grand Forge', LEVELS[328].name);",
    "check('Grand Forge is level 332', LEVELS[331].name === 'Grand Forge', LEVELS[331].name);");
rep("check('WORDSMITH is level 329 master', LEVELS[328].master === 'WORDSMITH', LEVELS[328].master);",
    "check('WORDSMITH is level 332 master', LEVELS[331].master === 'WORDSMITH', LEVELS[331].master);");
rep("check('README says 184 badges', /184 badges to earn/.test(text));",
    "check('README says 186 badges', /186 badges to earn/.test(text));");
rep("check('README says 523 forge words', /rotating through 523 forge words/.test(text));",
    "check('README says 526 forge words', /rotating through 526 forge words/.test(text));");

// --- denominator 75 -> 76 on all 20 meets checks (regex first, then names) ---
// v84's adapter used 19 here because AL was new in v84; in v85 AL is an
// existing check, so the count is 20.
rep('other 75 mechanics', 'other 76 mechanics', 20);
rep('of the other 75', 'of the other 76', 20); // after the first rep, only the 20 check-name occurrences remain (the regex occurrences were consumed by it)

// --- numerators: the 3 gainers among the 20 ---
rep("check('DALE meets 47 of the other 76', /it meets 47 of the other 76 mechanics/.test(text));",
    "check('DALE meets 48 of the other 76', /it meets 48 of the other 76 mechanics/.test(text));");
rep("check('SLALOM meets 38 of the other 76', /it meets 38 of the other 76 mechanics/.test(text));",
    "check('SLALOM meets 39 of the other 76', /it meets 39 of the other 76 mechanics/.test(text));");
rep("check('ARIA meets 62 of the other 76', /it meets 62 of the other 76 mechanics/.test(text));",
    "check('ARIA meets 63 of the other 76', /it meets 63 of the other 76 mechanics/.test(text));");

// --- never-meets lists: the 17 non-gainers gain ET (fix-readme-v85 positions) ---
rep("check('THREE-PAIR never-meets list gains IC, INE', /it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));",
    "check('THREE-PAIR never-meets list gains ET', /it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, ET, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));");
rep("check('KNOLL never-meets list gains AL', /it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
    "check('KNOLL never-meets list gains ET', /it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, ET, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));");
rep("check('ZIGZAG never-meets list gains AL', /it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));",
    "check('ZIGZAG never-meets list gains ET', /it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, ET, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));");
rep("check('SWITCHBACK never-meets list gains AL', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR or AL/.test(text));",
    "check('SWITCHBACK never-meets list gains ET', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR, AL or ET/.test(text));");
rep("check('AURORA never-meets list gains AL', /it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));",
    "check('AURORA never-meets list gains ET', /it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, ET, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));");
rep("check('ING never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));",
    "check('ING never-meets list gains ET', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));");
rep("check('ASCENT never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));",
    "check('ASCENT never-meets list gains ET', /it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, ET, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));");
rep("check('ER never-meets list gains AL', /it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('ER never-meets list gains ET', /it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, ET, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('ED never-meets list gains AL', /it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
    "check('ED never-meets list gains ET', /it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, ET, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));");
rep("check('LY never-meets list gains AL', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));",
    "check('LY never-meets list gains ET', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));");
rep("check('AGE never-meets list gains AL', /it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));",
    "check('AGE never-meets list gains ET', /it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, ET, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));");
rep("check('IC never-meets list gains AL', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));",
    "check('IC never-meets list gains ET', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));");
rep("check('EST never-meets list gains AL', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));",
    "check('EST never-meets list gains ET', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));");
rep("check('INE never-meets list (40)', /it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));",
    "check('INE never-meets list (41)', /it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, ET, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));");
rep("check('OR never-meets list (35)', /it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('OR never-meets list (36)', /it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('AR never-meets list (40)', /it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('AR never-meets list (41)', /it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('AL never-meets list (42)', /it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG/.test(text));",
    "check('AL never-meets list (43)', /it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or ZIGZAG/.test(text));");

// --- changed values: DALE new-word LINKs, TREBUCHET, TROUGH alley, LEAP masters ---
rep("check('DALE new-word LINKs (22, 70, 198, 33)', /ISLET is a LINK, an ELEVEN and a DALE at once \\(22 points as a LINK value\\)/.test(text) && /JUMBO is a LINK, a VAULT and a DALE at once \\(70 points as a LINK value\\)/.test(text) && /QUEASY is a LINK, a DUET, a CHOIR, a REACH and a DALE at once \\(198 points as a LINK value\\)/.test(text) && /INSET is a LINK, a STUMBLE, an ELEVEN and a DALE at once \\(33 points as a LINK value\\)/.test(text));",
    "check('DALE new-word LINKs (33, 70, 198, 49)', /ISLET is a LINK, an ELEVEN, a DALE and an ET at once \\(33 points as a LINK value\\)/.test(text) && /JUMBO is a LINK, a VAULT and a DALE at once \\(70 points as a LINK value\\)/.test(text) && /QUEASY is a LINK, a DUET, a CHOIR, a REACH and a DALE at once \\(198 points as a LINK value\\)/.test(text) && /INSET is a LINK, a STUMBLE, an ELEVEN, a DALE and an ET at once \\(49 points as a LINK value\\)/.test(text));");
rep("check('no stale 308 TREBUCHET (without TWO-PAIR)', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD and a GAP7 at once \\(308 points as a LINK value\\)/.test(text));\ncheck('TREBUCHET 693 with TWO-PAIR and SLALOM', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR and a SLALOM at once \\(693 points as a LINK value\\)/.test(text));",
    "check('no stale 308 TREBUCHET (without TWO-PAIR)', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD and a GAP7 at once \\(308 points as a LINK value\\)/.test(text));\ncheck('TREBUCHET 1039 with TWO-PAIR, SLALOM and ET', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \\(1039 points as a LINK value\\)/.test(text));");
rep("check('TREBUCHET 693', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR and a SLALOM at once \\(693 points as a LINK value\\)/.test(text));",
    "check('TREBUCHET 1039', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \\(1039 points as a LINK value\\)/.test(text));");
rep("check('TROUGH alley (59, 129, 127, 315)', /The alley runs BASKET \\(59\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 315 points for three TROUGHs in one round/.test(text));",
    "check('TROUGH alley (88, 129, 127, 344)', /The alley runs BASKET \\(88\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 344 points for three TROUGHs in one round/.test(text));");
rep("check('ACTIVE masters (621, 673, 559, 610)', /\\(621, 673, 559 and 610 points\\)/.test(text));",
    "check('ACTIVE masters (621, 673, 588, 610)', /\\(621, 673, 588 and 610 points\\)/.test(text));");
rep("check('changed masters list: VENDOR 610 (HOSPITAL 673)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 559 and 610 points\\)/.test(text));",
    "check('changed masters list: VENDOR 610 (PLANET 588)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 588 and 610 points\\)/.test(text));");
rep("check('changed alley: TROUGH (59, 129, 127, 315)', /The alley runs BASKET \\(59\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 315 points for three TROUGHs in one round/.test(text));",
    "check('changed alley: TROUGH (88, 129, 127, 344)', /The alley runs BASKET \\(88\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 344 points for three TROUGHs in one round/.test(text));");
rep("check('changed masters list: LEAP (621, 673, 559, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 559 and 610 points\\)/.test(text));",
    "check('changed masters list: LEAP (621, 673, 588, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 588 and 610 points\\)/.test(text));");

// --- total masters lists: +1 three-word list ---
rep("check('total masters lists is 56 (41 four-word + 15 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 15);",
    "check('total masters lists is 57 (41 four-word + 16 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 16);");

// --- §28 AL section -> §29 ET section: overview + stale guards for v84 numbers ---
rep("check('overview: 329 levels, Rehearsal/Celestial/Seasonal', /329 themed levels/.test(text) && /Rehearsal, Celestial, Seasonal, Grand Forge/.test(text));",
    "check('overview: 332 levels, Trebuchet/Tenet/Trumpet', /332 themed levels/.test(text) && /Trebuchet, Tenet, Trumpet, Grand Forge/.test(text));");
rep("check('overview: 523 forge words', /rotating through 523 forge words/.test(text));",
    "check('overview: 526 forge words', /rotating through 526 forge words/.test(text));");
rep("check('overview: 184 badges', /184 badges to earn/.test(text));",
    "check('overview: 186 badges', /186 badges to earn/.test(text));");
rep("check('no stale other 74', !/other 74 mechanics/.test(text));",
    "check('no stale other 74', !/other 74 mechanics/.test(text));\ncheck('no stale other 75', !/other 75 mechanics/.test(text));");
rep("check('no stale campaign 326', !/Campaign\\*\\* \\u2014 326 themed levels/.test(text));",
    "check('no stale campaign 326', !/Campaign\\*\\* \\u2014 326 themed levels/.test(text));\ncheck('no stale campaign 329', !/Campaign\\*\\* \\u2014 329 themed levels/.test(text));");
rep("check('no stale 182 badges', !/182 badges to earn/.test(text));",
    "check('no stale 182 badges', !/182 badges to earn/.test(text));\ncheck('no stale 184 badges', !/184 badges to earn/.test(text));");
rep("check('no stale 520 forge words', !/rotating through 520 forge words/.test(text));",
    "check('no stale 520 forge words', !/rotating through 520 forge words/.test(text));\ncheck('no stale 523 forge words', !/rotating through 523 forge words/.test(text));");

// --- new §29 ET section, before the final console.log ---
const ET_SECTION = `

// Section 29: ET.
// Values engine-forged (forge-v85.mjs + crosscheck-et-sentences-v85.mjs:
// 8 ET sentences, 0 mismatches; ET alley TRUMPET 401 > TENET 907 >
// TREBUCHET 1496 = 2804, exact arithmetic search over 274,560 ordered
// triples, seq-verified; best all-LINK is the same triple — all three
// are LINKs; #2 PAMPHLET > TENET > TREBUCHET 2742, no tie).
check('ET paragraph (66 words, 0 bare)', /66 words in the dictionary end in -ET.{0,80}0 of them is ET-and-nothing-else/.test(text));
check('ET masters (2058, 1624, 1101)', /TREBUCHET, TENET and TRUMPET are the masters of the three new levels \\(2058, 1624 and 1101 points\\)/.test(text));
check('ET new-word LINKs (1039, 750, 401)', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \\(1039 points as a LINK value\\)/.test(text) && /TENET is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an ET at once \\(750 points as a LINK value\\)/.test(text) && /TRUMPET is a LINK, a LOOP, a WAVE, a BOOKEND, a PENTA, a SLALOM and an ET at once \\(401 points as a LINK value\\)/.test(text));
check('ET alley (401, 907, 1496, 2804)', /The alley runs TRUMPET \\(401\\) into TENET \\(907\\) into TREBUCHET \\(1496\\), 2804 points for three ETs in one round/.test(text));
check('ET meets 41 of the other 76', /it meets 41 of the other 76 mechanics/.test(text));
check('ET never-meets list (35)', /it never meets AGE, AL, AR, ASCENT, AURORA, CREST, DIP, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, OR, PEAK, QUINTET, RAVINE, REACH, SLIDE, STRETCH, SWITCHBACK, TAIL, THREE-PAIR, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VAULT or ZIGZAG/.test(text));
check('scoring list: ET pays x1.5 after AL', /an AL pays \\u00d71.5; an ET pays \\u00d71.5/.test(text));
check('changed tag sentence: STREET 186 (x3)', (text.match(/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a TWO-PAIR and an ET at once \\(186 points\\)/g) || []).length === 3);
check('changed tag sentence: SWEET 99', /SWEET is a LINK, a DOUBLE, a UNISON, an EDGE, a STUMBLE and an ET at once \\(99 points\\)/.test(text));
check('changed tag sentence: TREBUCHET 1039', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \\(1039 points as a LINK value\\)/.test(text));
check('changed tag sentence: ISLET 33', /ISLET is a LINK, an ELEVEN, a DALE and an ET at once \\(33 points as a LINK value\\)/.test(text));
check('changed tag sentence: INSET 49', /INSET is a LINK, a STUMBLE, an ELEVEN, a DALE and an ET at once \\(49 points as a LINK value\\)/.test(text));
check('changed tag sentence: BASKET 59 (neutral, ET added)', /BASKET is a TROUGH, an EIGHTEEN and an ET at once \\(59 points\\)/.test(text));
check('changed tag sentence: ROCKET 632 (master)', /ROCKET is a LINK, a theme word, a GAP and an ET at once \\(632 points as a level master\\)/.test(text));
check('changed tag sentence: JACKET 709 (master)', /JACKET is a LINK, a theme word, a TROUGH and an ET at once \\(709 points as a level master\\)/.test(text));
check('changed alley: GAP (39, 43, 70, 152)', /The alley runs CABLE \\(39\\) into CHARGE \\(43\\) into ROCKET \\(70\\), 152 points for three GAPs in one round/.test(text));
check('changed alley: TROUGH (88, 129, 127, 344)', /The alley runs BASKET \\(88\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 344 points for three TROUGHs in one round/.test(text));
check('changed masters list: LEAP (621, 673, 588, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 673, 588 and 610 points\\)/.test(text));
check('changed masters list: TROUGH (632, 610, 709, 588)', /BASKET, CARPET, JACKET and MELODY are the masters of the four new levels \\(632, 610, 709 and 588 points\\)/.test(text));
check('no stale STREET 124', !/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO and a TWO-PAIR at once \\(124 points\\)/.test(text));
check('no stale STREET 83 (malformed TRIO form)', !/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE and a TRIO at once \\(83 points\\)/.test(text));
check('no stale SWEET 66', !/SWEET is a LINK, a DOUBLE, a UNISON, an EDGE and a STUMBLE at once \\(66 points\\)/.test(text));
check('no stale TREBUCHET 693', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR and a SLALOM at once \\(693 points as a LINK value\\)/.test(text));
check('no stale ISLET 22', !/ISLET is a LINK, an ELEVEN and a DALE at once \\(22 points as a LINK value\\)/.test(text));
check('no stale INSET 33', !/INSET is a LINK, a STUMBLE, an ELEVEN and a DALE at once \\(33 points as a LINK value\\)/.test(text));
check('no stale BASKET 59 (without ET)', !/BASKET is a TROUGH and an EIGHTEEN at once \\(59 points\\)/.test(text));
check('no stale ROCKET 588', !/ROCKET is a LINK, a theme word and a GAP at once \\(588 points as a level master\\)/.test(text));
check('no stale JACKET 639', !/JACKET is a LINK, a theme word and a TROUGH at once \\(639 points as a level master\\)/.test(text));
check('no stale GAP alley 129', !/The alley runs CABLE \\(39\\) into CHARGE \\(43\\) into ROCKET \\(47\\), 129 points for three GAPs in one round/.test(text));
check('no stale TROUGH alley 315', !/The alley runs BASKET \\(59\\) into TROPICAL \\(129\\) into LAWYER \\(127\\), 315 points for three TROUGHs in one round/.test(text));
check('no stale LEAP masters (621, 673, 559, 610)', !/\\(621, 673, 559 and 610 points\\)/.test(text));
check('no stale TROUGH masters (588, 573, 639, 588)', !/\\(588, 573, 639 and 588 points\\)/.test(text));
`;
const tail = "console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!text.includes(tail)) { console.error('FAIL: final console.log not found'); process.exit(1); }
text = text.replace(tail, ET_SECTION + '\n' + tail);
applied++;

fs.writeFileSync(dst, text);
console.log(`adapt-audit-v85: ${applied} replacements applied OK -> ${dst}`);
