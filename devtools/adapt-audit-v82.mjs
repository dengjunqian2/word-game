// Adapt audit-readme-v81.mjs -> audit-readme-v82.mjs.
// Run: node devtools/adapt-audit-v82.mjs
// Every replacement is asserted (exact count or failure). Sources of truth:
//   fix-readme-v82.mjs (what changed in the README),
//   meets-v82.log (OR meets 40/73; only THREE-PAIR/DALE/SLALOM/ARIA gain +1
//     among the 17 mechanics with meets lines; the other 13 gain OR in
//     their never lists — SWITCHBACK chronological, OR last),
//   forge-v82.log / verify-or-alley-v82.log / verify-slalom-alley-v82.log.
import fs from 'node:fs';

const src = './audit-readme-v81.mjs';
const dst = './audit-readme-v82.mjs';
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
rep('// v81 README audit (run from devtools/: node audit-readme-v81.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v80 engine census (intrinsicTags, UPPERCASE words),',
    '// v82 README audit (run from devtools/: node audit-readme-v82.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v81 engine census (intrinsicTags, UPPERCASE words),');
rep('// 3. Campaign enumeration: claims 308, enumerates 308 names, LEVELS order+names.',
    '// 3. Campaign enumeration: claims 323, enumerates 323 names, LEVELS order+names.');
rep("check('campaign claims 320', camp && Number(camp[1]) === 320, camp ? camp[1] : 'no match');",
    "check('campaign claims 323', camp && Number(camp[1]) === 323, camp ? camp[1] : 'no match');");
rep("check('campaign enumerates 320', names.length === 320, `got ${names.length}`);",
    "check('campaign enumerates 323', names.length === 323, `got ${names.length}`);");
rep("check('LEVELS holds 320', LEVELS.length === 320, `got ${LEVELS.length}`);",
    "check('LEVELS holds 323', LEVELS.length === 323, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 320', LEVELS[319].name === 'Grand Forge', LEVELS[319].name);",
    "check('Grand Forge is level 323', LEVELS[322].name === 'Grand Forge', LEVELS[322].name);");
rep("check('WORDSMITH is level 320 master', LEVELS[319].master === 'WORDSMITH', LEVELS[319].master);",
    "check('WORDSMITH is level 323 master', LEVELS[322].master === 'WORDSMITH', LEVELS[322].master);");
rep("check('README says 178 badges', /178 badges to earn/.test(text));",
    "check('README says 180 badges', /180 badges to earn/.test(text));");
rep("check('README says 514 forge words', /rotating through 514 forge words/.test(text));",
    "check('README says 517 forge words', /rotating through 517 forge words/.test(text));");

// --- denominator 72 -> 73 on all 17 meets checks (regex first, then names) ---
rep('other 72 mechanics', 'other 73 mechanics', 17);
rep('of the other 72', 'of the other 73', 17);

// --- numerators: the 4 gainers among the 17 ---
rep("check('THREE-PAIR meets 49 of the other 73 (engine: 49)', /it meets 49 of the other 73 mechanics/.test(text));",
    "check('THREE-PAIR meets 50 of the other 73 (engine: 50)', /it meets 50 of the other 73 mechanics/.test(text));");
rep("check('DALE meets 44 of the other 73', /it meets 44 of the other 73 mechanics/.test(text));",
    "check('DALE meets 45 of the other 73', /it meets 45 of the other 73 mechanics/.test(text));");
rep("check('SLALOM meets 35 of the other 73', /it meets 35 of the other 73 mechanics/.test(text));",
    "check('SLALOM meets 36 of the other 73', /it meets 36 of the other 73 mechanics/.test(text));");
rep("check('ARIA meets 60 of the other 73', /it meets 60 of the other 73 mechanics/.test(text));",
    "check('ARIA meets 61 of the other 73', /it meets 61 of the other 73 mechanics/.test(text));");

// --- never-meets lists: the 13 non-gainers gain OR (fix-readme-v82 positions) ---
rep("check('KNOLL never-meets list (no IC — meets IC)', /it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
    "check('KNOLL never-meets list gains OR', /it never meets AGE, CREST, DALE, DOUBLE, ER, EST, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));");
rep("check('ZIGZAG never-meets list gains IC', /it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));",
    "check('ZIGZAG never-meets list gains OR', /it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));");
rep("check('SWITCHBACK never-meets list gains IC', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST or LY/.test(text));",
    "check('SWITCHBACK never-meets list gains OR', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY or OR/.test(text));");
rep("check('AURORA never-meets list gains IC', /it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));",
    "check('AURORA never-meets list gains OR', /it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));");
rep("check('ING never-meets list gains IC, INE', /it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));",
    "check('ING never-meets list gains OR', /it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));");
rep("check('ASCENT never-meets list gains IC', /it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));",
    "check('ASCENT never-meets list gains OR', /it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, EST, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));");
rep("check('ER never-meets list gains IC, INE', /it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
    "check('ER never-meets list gains OR', /it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));");
rep("check('ED never-meets list gains IC, INE', /it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
    "check('ED never-meets list gains OR', /it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));");
rep("check('LY never-meets list gains IC, INE', /it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));",
    "check('LY never-meets list gains OR', /it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));");
rep("check('AGE never-meets list gains IC, INE', /it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));",
    "check('AGE never-meets list gains OR', /it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));");
rep("check('IC never-meets list gains INE', /it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));",
    "check('IC never-meets list gains OR', /it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));");
rep("check('EST never-meets list gains INE', /it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));",
    "check('EST never-meets list gains OR', /it never meets AGE, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));");
rep("check('INE never-meets list (37)', /it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));",
    "check('INE never-meets list (38)', /it never meets AGE, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY or VAULT/.test(text));");

// --- masters lists ---
rep("check('WARRIOR master 728', /WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \\(728, 559, 544 and 676 points\\)/.test(text));",
    "check('WARRIOR master 842', /WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \\(842, 588, 544 and 676 points\\)/.test(text));");
rep("check('ACTIVE masters (621, 615, 559, 573)', /\\(621, 615, 559 and 573 points\\)/.test(text));",
    "check('ACTIVE masters (621, 615, 559, 610)', /\\(621, 615, 559 and 610 points\\)/.test(text));");

// --- tag sentences ---
rep("check('EQUATOR 130', /EQUATOR is a DUET, a RANGE, a BAKER and an ARIA at once \\(130 points\\)/.test(text));",
    "check('EQUATOR 194', /EQUATOR is a DUET, a RANGE, a BAKER, an ARIA and an OR at once \\(194 points\\)/.test(text));");
rep("check('AVIATOR 182', /AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN and an ARIA at once \\(182 points as a LINK value\\)/.test(text));",
    "check('AVIATOR 273', /AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN, an ARIA and an OR at once \\(273 points as a LINK value\\)/.test(text));");

// --- SLALOM alley (two identical positive checks: §13 and §19) ---
rep("check('SLALOM alley (1938, 5526, 7772, 15236)', /The alley runs ROTATOR \\(1938\\) into REPAPER \\(5526\\) into REVIVER \\(7772\\), 15236 points for three Slaloms in one round/.test(text));",
    "check('SLALOM alley (2906, 5526, 7772, 16204)', /The alley runs ROTATOR \\(2906\\) into REPAPER \\(5526\\) into REVIVER \\(7772\\), 16204 points for three Slaloms in one round/.test(text));", 2);

// --- total masters lists: +1 three-word list ---
rep("check('total masters lists is 53 (41 four-word + 12 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 12);",
    "check('total masters lists is 54 (41 four-word + 13 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 13);");

// --- §25 INE section: overview + stale guards for v81 numbers ---
rep("check('overview: 320 levels, Examine/Magazine/Medicine', /320 themed levels/.test(text) && /Examine, Magazine, Medicine, Grand Forge/.test(text));",
    "check('overview: 323 levels, Rotator/Phosphor/Rotor', /323 themed levels/.test(text) && /Rotator, Phosphor, Rotor, Grand Forge/.test(text));");
rep("check('overview: 514 forge words', /rotating through 514 forge words/.test(text));",
    "check('overview: 517 forge words', /rotating through 517 forge words/.test(text));");
rep("check('overview: 178 badges', /178 badges to earn/.test(text));",
    "check('overview: 180 badges', /180 badges to earn/.test(text));");
rep("check('no stale other 71', !/other 71 mechanics/.test(text));",
    "check('no stale other 71', !/other 71 mechanics/.test(text));\ncheck('no stale other 72', !/other 72 mechanics/.test(text));");
rep("check('no stale campaign 317', !/Campaign\\*\\* \\u2014 317 themed levels/.test(text));",
    "check('no stale campaign 320', !/Campaign\\*\\* \\u2014 320 themed levels/.test(text));");
rep("check('no stale 176 badges', !/176 badges to earn/.test(text));",
    "check('no stale 178 badges', !/178 badges to earn/.test(text));");
rep("check('no stale 511 forge words', !/rotating through 511 forge words/.test(text));",
    "check('no stale 514 forge words', !/rotating through 514 forge words/.test(text));");

// --- new §26 OR section, before the final console.log ---
const OR_SECTION = `

// Section 26: OR.
// Values engine-forged (forge-v82.mjs + crosscheck-or-sentences-v82.mjs:
// 4 OR sentences, 0 mismatches; OR alley PHOSPHOR 807 > ROTOR 907 >
// ROTATOR 4185 = 5899, exact arithmetic search over 262,080 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('OR paragraph (65 words, 0 bare)', /65 words in the dictionary end in -OR.{0,80}0 of them is OR-and-nothing-else/.test(text));
check('OR masters (4859, 1711, 1624)', /ROTATOR, PHOSPHOR and ROTOR are the masters of the three new levels \\(4859, 1711 and 1624 points\\)/.test(text));
check('OR new-word LINKs (2906, 807, 750)', /ROTATOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and an OR at once \\(2906 points as a LINK value\\)/.test(text) && /PHOSPHOR is a LINK, a CLUSTER, a GAP, a TRIO, a TROUGH, a TWO-PAIR, a THREE-PAIR and an OR at once \\(807 points as a LINK value\\)/.test(text) && /ROTOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an OR at once \\(750 points as a LINK value\\)/.test(text));
check('OR alley (807, 907, 4185, 5899)', /The alley runs PHOSPHOR \\(807\\) into ROTOR \\(907\\) into ROTATOR \\(4185\\), 5899 points for three ORs in one round/.test(text));
check('OR meets 40 of the other 73', /it meets 40 of the other 73 mechanics/.test(text));
check('OR never-meets list (33)', /it never meets AGE, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));
check('scoring list: OR pays x1.5 after INE', /an INE pays \\u00d71.5; an OR pays \\u00d71.5/.test(text));
check('changed tag sentence: PROFESSOR 568', /PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR, a THREE-PAIR and an OR at once \\(568 points as a LINK value\\)/.test(text));
check('changed tag sentence: ADVISOR 89', /ADVISOR is a LINK, a RANGE, a SEVENTEEN and an OR at once \\(89 points as a LINK value\\)/.test(text));
check('changed tag sentence: EQUATOR 194', /EQUATOR is a DUET, a RANGE, a BAKER, an ARIA and an OR at once \\(194 points\\)/.test(text));
check('changed tag sentence: AVIATOR 273', /AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN, an ARIA and an OR at once \\(273 points as a LINK value\\)/.test(text));
check('changed alley: RANGE (89, 85, 61, 235)', /The alley runs ADVISOR \\(89\\) into DISCOVERY \\(85\\) into BLUSTERY \\(61\\), 235 points for three RANGEs in one round/.test(text));
check('changed alley: SLALOM (2906, 5526, 7772, 16204)', /The alley runs ROTATOR \\(2906\\) into REPAPER \\(5526\\) into REVIVER \\(7772\\), 16204 points for three Slaloms in one round/.test(text));
check('changed masters list: PROFESSOR 1352', /STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels \\(781, 1547, 731 and 1352 points\\)/.test(text));
check('changed masters list: VENDOR 610', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 615, 559 and 610 points\\)/.test(text));
check('changed masters list: WARRIOR 842', /WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \\(842, 588, 544 and 676 points\\)/.test(text));
check('no stale PROFESSOR 379', !/PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR and a THREE-PAIR at once \\(379 points as a LINK value\\)/.test(text));
check('no stale ADVISOR 59', !/ADVISOR is a RANGE and a SEVENTEEN at once \\(59 points\\)/.test(text));
check('no stale EQUATOR 130', !/EQUATOR is a DUET, a RANGE, a BAKER and an ARIA at once \\(130 points\\)/.test(text));
check('no stale AVIATOR 182', !/AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN and an ARIA at once \\(182 points as a LINK value\\)/.test(text));
check('no stale RANGE alley 205', !/The alley runs ADVISOR \\(59\\) into DISCOVERY \\(85\\) into BLUSTERY \\(61\\), 205 points for three RANGEs in one round/.test(text));
check('no stale SLALOM alley 15236', !/The alley runs ROTATOR \\(1938\\) into REPAPER \\(5526\\) into REVIVER \\(7772\\), 15236 points for three Slaloms in one round/.test(text));
check('no stale PROFESSOR masters 1068', !/STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels \\(781, 1547, 731 and 1068 points\\)/.test(text));
check('no stale VENDOR masters 573', !/ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \\(621, 615, 559 and 573 points\\)/.test(text));
check('no stale WARRIOR masters 728', !/WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \\(728, 559, 544 and 676 points\\)/.test(text));
`;
const tail = "console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!text.includes(tail)) { console.error('FAIL: final console.log not found'); process.exit(1); }
text = text.replace(tail, OR_SECTION + '\n' + tail);
applied++;

fs.writeFileSync(dst, text);
console.log(`adapt-audit-v82: ${applied} replacements applied OK -> ${dst}`);
