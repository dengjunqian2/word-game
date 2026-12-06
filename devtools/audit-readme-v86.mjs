// v86 README audit (run from devtools/: node audit-readme-v86.mjs): whitespace-insensitive. Census totals + bare-list set
// comparison against the v85 engine census (intrinsicTags, UPPERCASE words),
// plus campaign enumeration, bounty link, and the positional/EDGE counts.
import { readFileSync } from 'node:fs';
import { WORDS } from '../game/src/words.js';
import { intrinsicTags } from '../game/src/detectors.js';
import { LEVELS } from '../game/src/config.js';

const raw = readFileSync('../README.md', 'utf8');
const text = raw.replace(/\s+/g, ' ');
let failures = 0;
let passes = 0;
function check(name, ok, extra = '') {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (extra ? ' — ' + extra : ''));
  if (ok) passes += 1; else failures += 1;
}

// Engine census.
const words = WORDS.map((w) => w.toUpperCase());
const totals = {};
const bare = {};
for (const w of words) {
  for (const t of intrinsicTags(w)) totals[t] = (totals[t] || 0) + 1;
  const ts = intrinsicTags(w);
  if (ts.length === 1) {
    bare[ts[0]] = bare[ts[0]] || [];
    bare[ts[0]].push(w);
  }
}

// 1. Census totals: "N words in the dictionary hold a X" / "Only N ... hold a X"
// / "Only N ... hold all five vowels" (QUINTET).
const nameMap = { five: 'QUINTET', 'two-pair': 'TWO-PAIR', 'three-pair': 'THREE-PAIR', dale: 'DALE', knoll: 'KNOLL', zigzag: 'ZIGZAG', slalom: 'SLALOM', switchback: 'SWITCHBACK', aurora: 'AURORA', aria: 'ARIA', ing: 'ING', ascent: 'ASCENT', er: 'ER', ed: 'ED', ly: 'LY' };
const totalRe = /(?:Only )?(\d+) words in the dictionary hold (?:a|all) ([a-z0-9-]+)/g;
let m;
const seenTotals = new Set();
while ((m = totalRe.exec(text)) !== null) {
  const n = Number(m[1]);
  const tag = (nameMap[m[2]] || m[2]).toUpperCase();
  seenTotals.add(tag);
  check(`census total ${tag} = ${n}`, totals[tag] === n, `engine=${totals[tag] ?? 0}`);
}

// 2. Bare lists: "M of them is/are TAG-and-nothing-else (LIST)" or no list.
const bareRe = /(\d+) of them (?:is|are) ([A-Z0-9]+)-and-nothing-else(?: \(([A-Z, ]+)\))?/g;
const seenBare = new Set();
while ((m = bareRe.exec(text)) !== null) {
  const n = Number(m[1]);
  const tag = m[2];
  seenBare.add(tag);
  const engineBare = bare[tag] || [];
  check(`bare count ${tag} = ${n}`, engineBare.length === n, `engine=${engineBare.length} [${engineBare.join(', ')}]`);
  if (m[3] !== undefined) {
    const listed = m[3].split(',').map((s) => s.trim()).filter(Boolean);
    const same = listed.length === engineBare.length && listed.every((w) => engineBare.includes(w));
    check(`bare list ${tag} matches`, same, `readme=[${listed.join(', ')}] engine=[${engineBare.join(', ')}]`);
  }
}

// 3. Campaign enumeration: claims 335, enumerates 335 names, LEVELS order+names.
const campRe = /Campaign\*\* — (\d+) themed levels \(([^)]+)\)/;
const camp = campRe.exec(text);
check('campaign claims 335', camp && Number(camp[1]) === 335, camp ? camp[1] : 'no match');
if (camp) {
  const names = camp[2].split(',').map((s) => s.trim()).filter(Boolean);
  check('campaign enumerates 335', names.length === 335, `got ${names.length}`);
  const levelNames = LEVELS.map((l) => l.name);
  check('campaign names == LEVELS order+names', JSON.stringify(names) === JSON.stringify(levelNames), names.length !== levelNames.length ? `levels=${levelNames.length}` : '');
}
check('LEVELS holds 335', LEVELS.length === 335, `got ${LEVELS.length}`);
check('Grand Forge is level 335', LEVELS[334].name === 'Grand Forge', LEVELS[334].name);
check('WORDSMITH is level 335 master', LEVELS[334].master === 'WORDSMITH', LEVELS[334].master);

// 4. Badges + Daily counts.
check('README says 188 badges', /188 badges to earn/.test(text));
check('README says 529 forge words', /rotating through 529 forge words/.test(text));

// 5. Bounty link is a real Markdown link.
check('bounty link is a real Markdown link', /See \[the bounty page\]\(https:\/\/make\.fun\/bounty\/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01\)/.test(text));

// 6. Positional / EDGE counts.
function countRe(re) { return (text.match(re) || []).length; }
check('"the twenty-five ways ... named in full under TWENTYFOUR below" x19', countRe(/the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below/g) === 19, `got ${countRe(/the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below/g)}`);
check('"the twenty-five ways ... all paying" x4', countRe(/the twenty-five ways a word's ends can relate, all paying/g) === 4, `got ${countRe(/the twenty-five ways a word's ends can relate, all paying/g)}`);
check('"twenty-seven ways" x1', countRe(/twenty-seven ways/g) === 1, `got ${countRe(/twenty-seven ways/g)}`);
check('"the twenty-four ways" x0', countRe(/the twenty-four ways/g) === 0, `got ${countRe(/the twenty-four ways/g)}`);
check('"twenty-six ways" x0', countRe(/twenty-six ways/g) === 0, `got ${countRe(/twenty-six ways/g)}`);
check('"named in full under TWENTYTHREE below" x0', countRe(/named in full under TWENTYTHREE below/g) === 0, `got ${countRe(/named in full under TWENTYTHREE below/g)}`);

// 7. TRIPLE paragraph census + masters + alley.
check('TRIPLE paragraph says 147 words', /147 words in the dictionary hold a triple/.test(text));
check('TRIPLE paragraph says 0 bare', /0 of them is TRIPLE-and-nothing-else/.test(text));
check('TRIPLE masters listed (933, 933, 1230, 1036)', /CRANBERRY, RASPBERRY, SOCIOLOGY and DETERGENT are the masters of the four new levels \(933, 933, 1230 and 1036 points\)/.test(text));
check('no stale TRIPLE masters (933, 933, 987, 1036)', !/CRANBERRY, RASPBERRY, SOCIOLOGY and DETERGENT are the masters of the four new levels \(933, 933, 987 and 1036 points\)/.test(text));
check('no stale SOCIOLOGY 325', !/SOCIOLOGY is a LINK, a DUET, a SANDWICH, a BRIDGE, a STRIDE and a TRIPLE at once \(325 points as a LINK value\)/.test(text));
check('TRIPLE alley (248, 668, 900, 1816)', /The alley runs CABANA \(248\) into AVALANCHE \(668\) into EERIE \(900\), 1816 points for three TRIPLEs in one round/.test(text));
check('no stale TRIPLE alley running totals (248, 693, 1093)', !/The alley runs CABANA \(248\) into AVALANCHE \(693\) into EERIE \(1093\), 1093 points for three TRIPLEs in one round/.test(text));
check('TRIPLE singles (289, 289, 325, 357)', /CRANBERRY is a LINK, a DOUBLE, a CLUSTER, a QUAD, a TWENTYTWO and a TRIPLE at once \(289 points as a LINK value\)/.test(text) && /SOCIOLOGY is a LINK, a DUET, a SANDWICH, a BRIDGE, a STRIDE, a TRIPLE and a SLALOM at once \(487 points as a LINK value\)/.test(text) && /DETERGENT is a LINK, a SANDWICH, a BRIDGE, a PENTA, a RANGE, a SWEET and a TRIPLE at once \(357 points as a LINK value\)/.test(text));
check('TRIPLE new-word LINKs (625, 248, 279, 406)', /EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE, a TRIPLE, an AURORA and an ARIA at once \(625 points as a LINK value\)/.test(text) && /FRESHNESS is a LINK, a DOUBLE, a CLUSTER, a TAIL, a TRIO, a BAKER and a TRIPLE at once \(406 points as a LINK value\)/.test(text));
check('no stale EERIE 278', !/EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE and a TRIPLE at once \(278 points as a LINK value\)/.test(text));
check('SUCCESS 752 with TRIPLE', /SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE at once \(752 points\)/.test(text));
check('DEGREE 872 with TRIPLE', /DEGREE is a LINK, a DOUBLE, a PEAK, a UNISON, a TAIL, an EDGE, a BRIDGE and a TRIPLE at once \(872 points as a level master\)/.test(text));
check('WARRIOR master 842', /WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \(842, 588, 544 and 676 points\)/.test(text));
check('SEAMLESS master 1621 with TRIPLE', /SEAMLESS is a LOOP, a DOUBLE, a DUET, a BOOKEND, a TAIL, a TRIO, a PENTA and a TRIPLE at once \(1621 points as the Seamless master\)/.test(text));
check('no stale 501 SUCCESS', !/SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE and a QUAD at once \(501 points\)/.test(text));
check('no stale 748 DEGREE', !/DEGREE is a LINK, a DOUBLE, a PEAK, a UNISON, a TAIL, an EDGE and a BRIDGE at once \(748 points as a level master\)/.test(text));
check('WEAVE sentence says 918', /918 words in the dictionary weave/.test(text));
check('TAIL sentence says 197', /197 words in the dictionary end in a doubled letter/.test(text));
check('TAIL by-length breakdown', /by length 3:12, 4:61, 5:45, 6:16, 7:23, 8:30, 9:10/.test(text));
check('TAIL by-ending breakdown', /by ending letter L:81, S:67, E:19, F:15, O:7, Z:5, D:2, G:1/.test(text));
check('no stale 652 WARRIOR', !/\(652, 559, 529 and 617 points\)/.test(text));

// 8. TWO-PAIR paragraph census + masters + alley.
check('TWO-PAIR paragraph says 421 words', /421 words in the dictionary hold a two-pair/.test(text));
check('TWO-PAIR paragraph says 0 bare', /0 of them is TWO-PAIR-and-nothing-else/.test(text));
check('TWO-PAIR masters listed (1423, 855, 825, 810)', /ATHLETE, POPCORN, AFTERNOON and KETTLE are the masters of the four new levels \(1423, 855, 825 and 810 points\)/.test(text));
check('TWO-PAIR alley (206, 60, 856, 1122)', /The alley runs ACCESS \(206\) into SENSE \(60\) into ENGAGE \(856\), 1122 points for three TWO-PAIRs in one round/.test(text));
check('no stale TWO-PAIR alley (206, 60, 571, 837)', !/The alley runs ACCESS \(206\) into SENSE \(60\) into ENGAGE \(571\), 837 points for three TWO-PAIRs in one round/.test(text));
check('no stale TWO-PAIR alley cumulative (206, 246, 627)', !/The alley runs ACCESS \(206\) into SENSE \(246\) into ENGAGE \(627\), 627 points for three TWO-PAIRs in one round/.test(text));
check('TWO-PAIR singles (615, 1015, 264, 495)', /ATHLETE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG and an AURORA at once \(615 points as a LINK value\)/.test(text) && /AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once \(1015 points as a LINK value\)/.test(text) && /CHURCH is a LINK, a CLUSTER, a TRIO, a VAULT, a TWO-PAIR and a DALE at once \(264 points as a LINK value\)/.test(text) && /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \(495 points as a LINK value\)/.test(text));
check('no stale ATHLETE 410', !/ATHLETE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP, a TWO-PAIR and a ZIGZAG at once \(410 points as a LINK value\)/.test(text));
check('no stale AVERAGE 301', !/AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR and a ZIGZAG at once \(301 points as a LINK value\)/.test(text));
check('TWO-PAIR new-word LINKs (124, 372, 299, 411)', /SEESAW is a LINK, a DOUBLE, a UNISON, a BRIDGE, a LEAP and a TWO-PAIR at once \(124 points as a LINK value\)/.test(text) && /TOFFEE is a LINK, a DOUBLE, a SLIDE, a UNISON, a TWIN, a TAIL, a QUARTER and a TWO-PAIR at once \(372 points as a LINK value\)/.test(text) && /STACCATO is a LINK, a DOUBLE, a BRIDGE, a QUAD, a LEAP, a TWO-PAIR and a THREE-PAIR at once \(299 points as a LINK value\)/.test(text) && /DOORBELL is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL, a STUMBLE, a REACH and a TWO-PAIR at once \(411 points as a LINK value\)/.test(text));
check('COFFEE 434 with TWO-PAIR', /COFFEE is a LINK, a DOUBLE, a PEAK, a UNISON, a TWIN, a TAIL, a GAP and a TWO-PAIR at once \(434 points as a LINK value\)/.test(text));
check('COMMITTEE 609 with TWO-PAIR and THREE-PAIR', /COMMITTEE is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL, a GAP, a TWO-PAIR and a THREE-PAIR at once \(609 points as a LINK value\)/.test(text));
check('MADAM 500 with TWO-PAIR', /MADAM is a LINK, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH and a TWO-PAIR at once \(500 points as a LINK value\)/.test(text));
check('no stale 289 COFFEE (without TWO-PAIR)', !/COFFEE is a LINK, a DOUBLE, a PEAK, a UNISON, a TWIN, a TAIL and a GAP at once \(289 points as a LINK value\)/.test(text));
check('no stale 271 COMMITTEE (without TWO-PAIR)', !/COMMITTEE is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL and a GAP at once \(271 points as a LINK value\)/.test(text));
check('no stale 406 COMMITTEE (without THREE-PAIR)', !/COMMITTEE is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL, a GAP and a TWO-PAIR at once \(406 points as a LINK value\)/.test(text));
check('no stale 199 STACCATO (without THREE-PAIR)', !/STACCATO is a LINK, a DOUBLE, a BRIDGE, a QUAD, a LEAP and a TWO-PAIR at once \(199 points as a LINK value\)/.test(text));
check('Scoring lists TWO-PAIR', /a TWO-PAIR pays ×1\.5/.test(text));

// 9. THREE-PAIR paragraph census + masters + alley.
check('THREE-PAIR paragraph says 48 words', /48 words in the dictionary hold a three-pair/.test(text));
check('THREE-PAIR paragraph says 0 bare', /0 of them is THREE-PAIR-and-nothing-else/.test(text));
check('THREE-PAIR masters listed (2368, 1177, 749, 1961)', /OPINION, PREPARE, PRESSURE and BLUEBERRY are the masters of the four new levels \(2368, 1177, 749 and 1961 points\)/.test(text));
check('THREE-PAIR alley (451, 882, 1157, 2490)', /The alley runs PREPARE \(451\) into EGGSHELL \(882\) into LIBRARIAN \(1157\), 2490 points for three THREE-PAIRs in one round/.test(text));
check('no stale THREE-PAIR alley (451, 882, 771, 2104)', !/The alley runs PREPARE \(451\) into EGGSHELL \(882\) into LIBRARIAN \(771\), 2104 points for three THREE-PAIRs in one round/.test(text));
check('no stale THREE-PAIR alley running totals (301, 1183, 1954)', !/The alley runs PREPARE \(301\) into EGGSHELL \(1183\) into LIBRARIAN \(1954\), 1954 points for three THREE-PAIRs in one round/.test(text));
check('THREE-PAIR new-word LINKs (673, 239, 301, 528)', /BAYBERRY is a LINK, a DOUBLE, a CLUSTER, a BRIDGE, a QUAD, a TWENTYTHREE, a TWO-PAIR and a THREE-PAIR at once \(673 points as a LINK value\)/.test(text) && /ANNATTO is a LINK, a DOUBLE, a TWIN, a BRIDGE, a FORTNIGHT, a TWO-PAIR, a THREE-PAIR and an AURORA at once \(239 points as a LINK value\)/.test(text) && /BARBERA is a LINK, an EDGE, a BRIDGE, a QUAD, a RAVINE, a TWO-PAIR and a THREE-PAIR at once \(301 points as a LINK value\)/.test(text) && /SASKATOON is a LINK, a DOUBLE, a UNISON, a SANDWICH, a BRIDGE, a VAULT, a TWO-PAIR and a THREE-PAIR at once \(528 points as a LINK value\)/.test(text));
check('no stale ANNATTO 159', !/ANNATTO is a LINK, a DOUBLE, a TWIN, a BRIDGE, a FORTNIGHT, a TWO-PAIR and a THREE-PAIR at once \(159 points as a LINK value\)/.test(text));
check('THREE-PAIR meets 53 of the other 77 (engine: 53)', /it meets 53 of the other 77 mechanics/.test(text));
check('Scoring lists THREE-PAIR', /a THREE-PAIR pays ×1\.5/.test(text));

// 10. DALE paragraph census + masters + alley.
check('DALE paragraph says 480 words', /480 words in the dictionary hold a dale/.test(text));
check('DALE paragraph says 0 bare', /0 of them is DALE-and-nothing-else/.test(text));
check('DALE masters listed (1038, 1156, 1129, 1300)', /ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \(1038, 1156, 1129 and 1300 points\)/.test(text));
check('no stale DALE masters (1038, 937, 919, 855)', !/ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \(1038, 937, 919 and 855 points\)/.test(text));
check('DALE alley (148, 98, 892, 1138)', /The alley runs CIVIL \(148\) into LYRICS \(98\) into SYZYGY \(892\), 1138 points for three DALEs in one round/.test(text));
check('DALE new-word LINKs (33, 70, 198, 49)', /ISLET is a LINK, an ELEVEN, a DALE and an ET at once \(33 points as a LINK value\)/.test(text) && /JUMBO is a LINK, a VAULT and a DALE at once \(70 points as a LINK value\)/.test(text) && /QUEASY is a LINK, a DUET, a CHOIR, a REACH and a DALE at once \(198 points as a LINK value\)/.test(text) && /INSET is a LINK, a STUMBLE, an ELEVEN, a DALE and an ET at once \(49 points as a LINK value\)/.test(text));
check('DALE meets 48 of the other 77', /it meets 48 of the other 77 mechanics/.test(text));
check('DALE never-meets list gains US', /it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, US, VALLEY, WAVE or ZIGZAG/.test(text));
check('DALE family list gains SWITCHBACK', /it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST, RAVINE, RANGE, KNOLL, ZIGZAG, SLALOM and SWITCHBACK/.test(text));
check('Scoring lists DALE', /a DALE pays ×1\.5/.test(text));
check('CHURCH 264 with DALE', /CHURCH is a LINK, a CLUSTER, a TRIO, a VAULT, a TWO-PAIR and a DALE at once \(264 points as a LINK value\)/.test(text));
check('no stale 176 CHURCH (without DALE)', !/CHURCH is a LINK, a CLUSTER, a TRIO, a VAULT and a TWO-PAIR at once \(176 points as a LINK value\)/.test(text));
check('no stale 133 CROSSBAR (without TWO-PAIR)', !/CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA and a QUARTER at once \(133 points as a LINK value\)/.test(text));
check('CROSSBAR 299 with TWO-PAIR and AR', /CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER, a TWO-PAIR and an AR at once \(299 points as a LINK value\)/.test(text));
check('no stale 213 NECKLACE (without TWO-PAIR)', !/NECKLACE is a CLUSTER, a TRIO, a PENTA, a TROUGH and a STRETCH at once \(213 points\)/.test(text));
check('NECKLACE 319 with TWO-PAIR', /NECKLACE is a CLUSTER, a TRIO, a PENTA, a TROUGH, a STRETCH and a TWO-PAIR at once \(319 points\)/.test(text));
check('no stale 308 TREBUCHET (without TWO-PAIR)', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD and a GAP7 at once \(308 points as a LINK value\)/.test(text));
check('TREBUCHET 1039 with TWO-PAIR, SLALOM and ET', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \(1039 points as a LINK value\)/.test(text));
check('no stale 1039 DEVELOPED (without LOOP and TRIPLE)', !/DEVELOPED is a LINK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7 and a CREST at once \(1039 points as a LINK value\)/.test(text));
check('DEVELOPED 2337 with LOOP, TRIPLE and ED', /DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and an ED at once \(2337 points as a LINK value\)/.test(text));
check('no stale 227 TELESCOPE', !/TELESCOPE is a LINK, a SANDWICH, a QUAD and a QUARTER at once \(227 points in the alley\)/.test(text));
check('TELESCOPE 340', /TELESCOPE is a LINK, a SANDWICH, a QUAD, a QUARTER and a SWITCHBACK at once \(340 points in the alley\)/.test(text));
check('INTERNAL has no TWO-PAIR tag (659, AL)', /INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and an AL at once \(659 points as a level master\)/.test(text));
check('no stale INTERNAL with TWO-PAIR', !/INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and a TWO-PAIR at once \(606 points as a level master\)/.test(text));
check('LULL 238 with TRIPLE', /LULL is a LOOP, a DOUBLE, a LADDER, a PEAK, a BOOKEND, a TAIL, a SANDWICH and a TRIPLE at once/.test(text));
check('TAIL alley (51, 238, 42, 331)', /The alley runs FULL \(51\) into LULL \(238\) into LESS \(42 — a LINK, a DOUBLE, a VALLEY, a TAIL and a BOUND at once\), 331 points for three TAILs in one round/.test(text));
check('THREE-PAIR never-meets list gains ET', /it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, EST, ET, IC, INE, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));
// 11. KNOLL paragraph census + masters + alley + changed sentences.
check('KNOLL paragraph says 305 words', /305 words in the dictionary hold a knoll/.test(text));
check('KNOLL paragraph says 0 bare', /0 of them is KNOLL-and-nothing-else/.test(text));
check('KNOLL masters listed (632, 579, 588, 553)', /UPHOLD, UPEND, UPTURN and VISTA are the masters of the four new levels \(632, 579, 588 and 553 points\)/.test(text));
check('KNOLL alley (31, 215, 384, 630)', /The alley runs PESTO \(31\) into OLIVE \(215\) into EAGLE \(384\), 630 points for three KNOLLs in one round/.test(text));
check('KNOLL new-word LINKs (88, 53, 59, 35)', /UPHOLD is a LINK, a DIP, a SEVENTEEN and a KNOLL at once \(88 points as a LINK value\)/.test(text) && /UPEND is a LINK, a DIP, a SEVENTEEN and a KNOLL at once \(53 points as a LINK value\)/.test(text) && /UPTURN is a LINK, a BRIDGE, a BOUND and a KNOLL at once \(59 points as a LINK value\)/.test(text) && /VISTA is a LINK, a TWENTYONE and a KNOLL at once \(35 points as a LINK value\)/.test(text));
check('KNOLL meets 45 of the other 77', /it meets 45 of the other 77 mechanics/.test(text));
check('KNOLL never-meets list gains ET', /it never meets AGE, AL, AR, CREST, DALE, DOUBLE, ER, EST, ET, GAP6, GAP7, LY, MIRROR, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('KNOLL family list gains SWITCHBACK', /it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST, RAVINE, RANGE, DALE, ZIGZAG, SLALOM and SWITCHBACK/.test(text));
check('Scoring lists KNOLL', /a KNOLL pays ×1\.5/.test(text));
check('DIP alley (46, 48, 63, 157)', /The alley runs PLANE \(46\) into SHAPE \(48\) into WRITE \(63\), 157 points for three DIPs in one round/.test(text));
check('no stale DIP alley (31, 32, 42, 105)', !/The alley runs PLANE \(31\) into SHAPE \(32\) into WRITE \(42\), 105 points for three DIPs in one round/.test(text));
check('updated masters: PLANE (569, 649, 599, 579)', /\(569, 649, 599 and 579 points\)/.test(text));
check('updated masters: VENTURE (622, 682, 597, 609)', /\(622, 682, 597 and 609 points\)/.test(text));
check('updated masters: STARFISH (686, 829, 1156, 2801)', /\(686, 829, 1156 and 2801 points\)/.test(text));
check('no stale STARFISH masters (624, 829, 792, 2034)', !/\(624, 829, 792 and 2034 points\)/.test(text));
check('updated masters: BADGE (559, 573, 622, 613)', /\(559, 573, 622 and 613 points\)/.test(text));
check('updated masters: THORN (553, 610, 682, 588)', /\(553, 610, 682 and 588 points\)/.test(text));
check('updated masters: MACHINE (670, 597, 766, 745)', /\(670, 597, 766 and 745 points\)/.test(text));
check('updated masters: WASTE (553, 572, 572, 635)', /\(553, 572, 572 and 635 points\)/.test(text));
check('updated masters: ASPECT (573, 589, 589, 589)', /\(573, 589, 589 and 589 points\)/.test(text));
check('no stale PLANE masters (546, 566, 566, 553)', !/\(546, 566, 566 and 553 points\)/.test(text));
check('no stale VENTURE masters (581, 682, 597, 573)', !/\(581, 682, 597 and 573 points\)/.test(text));
check('no stale STARFISH masters (624, 719, 792, 2034)', !/\(624, 719, 792 and 2034 points\)/.test(text));
check('no stale BADGE masters (539, 573, 622, 613)', !/\(539, 573, 622 and 613 points\)/.test(text));
check('no stale WASTE masters (535, 548, 548, 590)', !/\(535, 548, 548 and 590 points\)/.test(text));
check('no stale WASTE masters v67 (553, 572, 572, 590)', !/\(553, 572, 572 and 590 points\)/.test(text));
check('no stale ASPECT masters (573, 589, 559, 559)', !/\(573, 589, 559 and 559 points\)/.test(text));
check('no stale SEQUOIA 194', !/SEQUOIA is a LINK, a DUET, a QUINTET, a CHOIR and an EIGHTEEN at once \(194 points\)/.test(text));
check('no stale CABLE 26', !/CABLE is a bare GAP at once \(26 points\)/.test(text));
check('no stale SHAPE 32', !/SHAPE is a DIP and a FORTNIGHT at once \(32 points\)/.test(text));
check('no stale LECTURE 32', !/LECTURE is a QUAD and a BOUND at once \(32 points\)/.test(text));
check('no stale BADGE 26', !/BADGE is a bare SPAN and a LINK at once \(26 points\)/.test(text));
check('no stale GARLIC 566', !/GARLIC is a LINK, a DIP and a LEAP at once \(566 points as a level master\)/.test(text));
check('no stale THORN 23', !/THORN is a bare STRIDE at once \(23 points\)/.test(text));
check('no stale MACHINE 50', !/MACHINE is a bare REACH and a LINK at once \(50 points\)/.test(text));
check('no stale UNIFORM 43', !/UNIFORM is a bare REACH and a LINK at once \(43 points\)/.test(text));
check('no stale THINK 35', !/THINK is a bare STRETCH and a LINK at once \(35 points\)/.test(text));
check('no stale RADISH 33', !/RADISH is a bare DECADE and a LINK at once \(33 points\)/.test(text));
check('no stale PICTURE 40', !/PICTURE is a bare ELEVEN and a LINK at once \(40 points\)/.test(text));
check('no stale PLASTIC 40', !/PLASTIC is a bare BAKER and a LINK at once \(40 points\)/.test(text));
check('no stale RINSE 15', !/RINSE is a bare BAKER and a LINK at once \(15 points\)/.test(text));
check('no stale SHORE 23', !/SHORE is a bare FORTNIGHT and a LINK at once \(23 points\)/.test(text));
check('no stale SLOPE 20', !/SLOPE is a bare FORTNIGHT and a LINK at once \(20 points\)/.test(text));
check('no stale SHINE 23', !/SHINE is a bare FORTNIGHT and a LINK at once \(23 points\)/.test(text));
check('no stale PLUMB 48', !/PLUMB is a LINK, a DIP and a FORTNIGHT at once \(48 points as a LINK value\)/.test(text));
check('no stale TABLE 20', !/TABLE is a bare QUARTER and a LINK at once \(20 points\)/.test(text));
check('no stale CAMPUS 39', !/CAMPUS is a bare SWEET and a LINK at once \(39 points\)/.test(text));
check('no stale TRAGIC 29', !/TRAGIC is a bare SEVENTEEN and a LINK at once \(29 points\)/.test(text));
check('no stale VIRTUE 44', !/VIRTUE is a LINK, a DUET and a SEVENTEEN at once \(44 points as a LINK value\)/.test(text));
check('no stale WASTE 23', !/WASTE is a bare EIGHTEEN and a LINK at once \(23 points\)/.test(text));
check('no stale WHILE 32 bare', !/WHILE is a bare EIGHTEEN and a LINK at once \(32 points\)/.test(text));
check('no stale WHITE 32 bare', !/WHITE is a bare EIGHTEEN and a LINK at once \(32 points\)/.test(text));
check('no stale WHILE 32 alley', !/WHILE is a LINK and an EIGHTEEN at once \(32 points in the alley\)/.test(text));
check('no stale WHITE 69 alley', !/WHITE is a LINK, a LADDER and an EIGHTEEN at once \(69 points in the alley\)/.test(text));
check('no stale VEXED 158', !/VEXED is a LINK, a WEAVE, a SANDWICH, a DIP and an EIGHTEEN at once \(158 points as a LINK value\)/.test(text));
check('no stale TEMPURA 40 bare', !/TEMPURA is a bare NINETEEN and a LINK at once \(40 points\)/.test(text));
check('no stale TEMPURA 48 alley', !/TEMPURA is a LINK and a NINETEEN at once \(48 points in the alley\)/.test(text));
check('no stale WEIRD 39', !/WEIRD is a LINK, a DUET and a NINETEEN at once \(39 points as a LINK value\)/.test(text));
check('no stale WICKED 78', !/WICKED is a LINK, a DIP and a NINETEEN at once \(78 points as a LINK value\)/.test(text));
check('no stale VOLCANIC 133', !/VOLCANIC is a LINK, a TRIO, a DIP and a NINETEEN at once \(133 points as a LINK value\)/.test(text));
check('no stale UMBRA 59', !/UMBRA is a LINK, a CLUSTER, a DIP and a TWENTY at once \(59 points as a LINK value\)/.test(text));
check('no stale ZOMBIE 139', !/ZOMBIE is a LINK, a DUET, a DIP and a TWENTYONE at once \(139 points as a LINK value\)/.test(text));
check('no stale YIELD 72 alley', !/YIELD is a LINK, a DUET, a DIP and a TWENTYONE at once \(72 points in the alley\)/.test(text));
check('no stale PLANE 31', !/PLANE is a DIP and an ELEVEN at once \(31 points as a LINK value\)/.test(text));
check('no stale WRITE 28', !/WRITE is a DIP and a theme word at once \(28 points\)/.test(text));
// 12. ZIGZAG paragraph census + masters + alley + changed sentences.
check('ZIGZAG paragraph says 117 words', /117 words in the dictionary hold a zigzag/.test(text));
check('ZIGZAG paragraph says 0 bare', /0 of them is ZIGZAG-and-nothing-else/.test(text));
check('ZIGZAG masters listed (910, 949, 699, 1177)', /ABANDON, OVERCOME, BECOMING and OVERDUE are the masters of the four new levels \(910, 949, 699 and 1177 points\)/.test(text));
check('ZIGZAG alley (615, 1230, 861, 2706)', /The alley runs ATHLETE \(615\) into EXERCISE \(1230\) into ESTIMATE \(861\), 2706 points for three ZIGZAGs in one round/.test(text));
check('ZIGZAG new-word LINKs (273, 299, 133, 451)', /ABANDON is a LINK, a WAVE, a SANDWICH, a BRIDGE, a BAKER, a TWO-PAIR and a ZIGZAG at once \(273 points as a LINK value\)/.test(text) && /OVERCOME is a LINK, a QUAD, a DECADE, a TWO-PAIR, a ZIGZAG and an AURORA at once \(299 points as a LINK value\)/.test(text) && /BECOMING is a LINK, a VAULT, a ZIGZAG and an ING at once \(133 points as a LINK value\)/.test(text) && /OVERDUE is a LINK, a WAVE, a DUET, a TRIO, a DECADE, a ZIGZAG, an AURORA and an ARIA at once \(451 points as a LINK value\)/.test(text));
check('no stale OVERCOME 199', !/OVERCOME is a LINK, a QUAD, a DECADE, a TWO-PAIR and a ZIGZAG at once \(199 points as a LINK value\)/.test(text));
check('no stale OVERDUE 200', !/OVERDUE is a LINK, a WAVE, a DUET, a TRIO, a DECADE and a ZIGZAG at once \(200 points as a LINK value\)/.test(text));
check('ZIGZAG meets 41 of the other 77', /it meets 41 of the other 77 mechanics/.test(text));
check('ZIGZAG family list gains SWITCHBACK', /it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST, RAVINE, RANGE, DALE, KNOLL, SLALOM and SWITCHBACK/.test(text));
check('ZIGZAG never-meets list gains ET', /it never meets AL, AR, ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, EST, ET, IC, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('Scoring lists ZIGZAG', /a ZIGZAG pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, x1.5).
check('EULOGIA 328', /EULOGIA is a LINK, a WAVE, a DUET, a QUINTET, a LEAP, a ZIGZAG, an AURORA and an ARIA at once \(328 points\)/.test(text));
check('BEAUTIFUL 454', /BEAUTIFUL is a LINK, a DUET, a CHOIR, a TRIO, a DECADE, a ZIGZAG and an ARIA at once \(454 points\)/.test(text));
check('HOMEWORK 266 (x2)', (text.match(/HOMEWORK is a (?:TRIO, a SPAN and a ZIGZAG|LINK, a theme word, a TRIO, a SPAN and a ZIGZAG) at once \(266 points/g) || []).length === 2);
check('STARFISH 124', /STARFISH is a LINK, a PENTA, an ELEVEN and a ZIGZAG at once \(124 points as a LINK value\)/.test(text));
check('ESTIMATE 598', /ESTIMATE is a LINK, a LOOP, a BOOKEND, a TRIO, a GAP6, a TWO-PAIR, a ZIGZAG and an AURORA at once \(598 points as a LINK value\)/.test(text));
check('EXCHANGE 837', /EXCHANGE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a GAP6, a ZIGZAG and an AURORA at once \(837 points as a LINK value\)/.test(text));
check('ENTANGLE 807', /ENTANGLE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a BRIDGE, a GAP6, a TWO-PAIR, a ZIGZAG and an AURORA at once \(807 points as a LINK value\)/.test(text));
check('ENCOURAGE 1169 with AGE', /ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA, an ARIA and an AGE at once \(1169 points as a LINK value\)/.test(text));
check('no stale ENCOURAGE 779 (without AGE)', !/ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA and an ARIA at once \(779 points as a LINK value\)/.test(text));
check('ELABORATE 1607', /ELABORATE is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, a ZIGZAG, an AURORA and an ARIA at once \(1607 points as a LINK value\)/.test(text));
check('AVERAGE 1015 with AGE', /AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once \(1015 points as a LINK value\)/.test(text));
check('ANGELFISH 103', /ANGELFISH is a BOUND, a LINK and a ZIGZAG at once \(103 points\)/.test(text));
check('AFTERMATH 530 in the alley', /AFTERMATH is a LINK, a QUAD, a PENTA, a BOUND, a TWO-PAIR and a ZIGZAG at once \(530 points in the alley\)/.test(text));
check('SUPERNOVA 90', /SUPERNOVA is an EIGHTEEN, a LINK and a ZIGZAG at once \(90 points\)/.test(text));
check('no stale EULOGIA 97', !/EULOGIA is a LINK, a WAVE, a DUET, a QUINTET and a LEAP at once \(97 points\)/.test(text));
check('no stale EULOGIA 146', !/EULOGIA is a LINK, a WAVE, a DUET, a QUINTET, a LEAP and a ZIGZAG at once \(146 points\)/.test(text));
check('no stale BEAUTIFUL 202', !/BEAUTIFUL is a LINK, a DUET, a CHOIR, a TRIO and a DECADE at once \(202 points\)/.test(text));
check('no stale HOMEWORK 177', !/HOMEWORK is a [^\.]*\(177 points/.test(text));
check('no stale STARFISH 83', !/STARFISH is a LINK, a PENTA and an ELEVEN at once \(83 points as a LINK value\)/.test(text));
check('no stale ESTIMATE 266', !/ESTIMATE is a LINK, a LOOP, a BOOKEND, a TRIO, a GAP6 and a TWO-PAIR at once \(266 points as a LINK value\)/.test(text));
check('no stale ESTIMATE 399', !/ESTIMATE is a LINK, a LOOP, a BOOKEND, a TRIO, a GAP6, a TWO-PAIR and a ZIGZAG at once \(399 points as a LINK value\)/.test(text));
check('no stale EXCHANGE 372', !/EXCHANGE is a LINK, a LOOP, a CLUSTER, a BOOKEND and a GAP6 at once \(372 points as a LINK value\)/.test(text));
check('no stale EXCHANGE 558', !/EXCHANGE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a GAP6 and a ZIGZAG at once \(558 points as a LINK value\)/.test(text));
check('no stale ENTANGLE 359', !/ENTANGLE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a BRIDGE, a GAP6 and a TWO-PAIR at once \(359 points as a LINK value\)/.test(text));
check('no stale ENTANGLE 538', !/ENTANGLE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a BRIDGE, a GAP6, a TWO-PAIR and a ZIGZAG at once \(538 points as a LINK value\)/.test(text));
check('no stale ENCOURAGE 231', !/ENCOURAGE is a LINK, a DUET, a BOOKEND and a GAP7 at once \(231 points as a LINK value\)/.test(text));
check('no stale ENCOURAGE 346', !/ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7 and a ZIGZAG at once \(346 points as a LINK value\)/.test(text));
check('no stale ELABORATE 476', !/ELABORATE is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7 and a TWO-PAIR at once \(476 points as a LINK value\)/.test(text));
check('no stale ELABORATE 714', !/ELABORATE is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR and a ZIGZAG at once \(714 points as a LINK value\)/.test(text));
check('no stale ATHLETE 273', !/ATHLETE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP and a TWO-PAIR at once \(273 points as a LINK value\)/.test(text));
check('no stale AVERAGE 200', !/AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP and a TWO-PAIR at once \(200 points as a LINK value\)/.test(text));
check('no stale AVERAGE 301', !/AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR and a ZIGZAG at once \(301 points as a LINK value\)/.test(text));
check('no stale ANGELFISH 68', !/ANGELFISH is a bare BOUND and a LINK at once \(68 points\)/.test(text));
check('no stale AFTERMATH 353', !/AFTERMATH is a LINK, a QUAD, a PENTA, a BOUND and a TWO-PAIR at once \(353 points in the alley\)/.test(text));
check('no stale SUPERNOVA 60', !/SUPERNOVA is a bare EIGHTEEN and a LINK at once \(60 points\)/.test(text));
// 13. SLALOM paragraph census + masters + alley + changed sentences.
check('SLALOM paragraph says 100 words', /100 words in the dictionary hold a slalom/.test(text));
check('SLALOM paragraph says 0 bare', /0 of them is SLALOM-and-nothing-else/.test(text));
check('SLALOM masters listed (1240, 1610, 1008, 839)', /SEAWATER, SEAFARER, WHENEVER and WHATEVER are the masters of the four new levels \(1240, 1610, 1008 and 839 points\)/.test(text));
check('SLALOM alley (2906, 5526, 7772, 16204)', /The alley runs ROTATOR \(2906\) into REPAPER \(5526\) into REVIVER \(7772\), 16204 points for three Slaloms in one round/.test(text));
check('SLALOM new-word LINKs (493, 740, 339, 226)', /SEAWATER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR, a SLALOM and an ER at once \(493 points as a LINK value\)/.test(text) && /SEAFARER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR, a THREE-PAIR, a SLALOM and an ER at once \(740 points as a LINK value\)/.test(text) && /WHENEVER is a LINK, a SANDWICH, a VAULT, a TRIPLE, a SLALOM and an ER at once \(339 points as a LINK value\)/.test(text) && /WHATEVER is a LINK, a SANDWICH, a VAULT, a SLALOM and an ER at once \(226 points as a LINK value\)/.test(text));
check('SLALOM meets 39 of the other 77', /it meets 39 of the other 77 mechanics/.test(text));
check('SLALOM never-meets list gains US', /it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, EST, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, US, VALLEY or ZIGZAG/.test(text));
check('SLALOM family list gains SWITCHBACK', /it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST, RAVINE, RANGE, DALE, KNOLL, ZIGZAG and SWITCHBACK/.test(text));
check('Scoring lists SLALOM', /a SLALOM pays ×1\.5/.test(text));
check('ROSEMARY 115 (x2)', (text.match(/ROSEMARY is a [^\.]*and a SLALOM at once \(115 points/g) || []).length === 2);
check('SOMETIMES 1266', /SOMETIMES is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, a THREE-PAIR and a SLALOM at once \(1266 points as a LINK value\)/.test(text));
check('YESTERDAY 693', /YESTERDAY is a LINK, a BOOKEND, a BRIDGE, a GAP7, a TWO-PAIR and a SLALOM at once \(693 points as a LINK value\)/.test(text));
check('TREBUCHET 1039', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \(1039 points as a LINK value\)/.test(text));
check('TEARDROP 395/1184', /TEARDROP is a NEST, a FUSE, a DUET, a CLUSTER, a SANDWICH, a LEAP and a SLALOM at once \(395 points — 1184 while molten\)/.test(text));
check('BALCONY 113', /BALCONY is a LINK, a WAVE, a TWENTYTHREE and a SLALOM at once \(113 points as a LINK value\)/.test(text));
check('no stale ROSEMARY 77', !/ROSEMARY is a [^\.]*\(77 points/.test(text));
check('no stale SOMETIMES 844', !/SOMETIMES is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR and a THREE-PAIR at once \(844 points as a LINK value\)/.test(text));
check('no stale YESTERDAY 462', !/YESTERDAY is a LINK, a BOOKEND, a BRIDGE, a GAP7 and a TWO-PAIR at once \(462 points as a LINK value\)/.test(text));
check('no stale TREBUCHET 462', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7 and a TWO-PAIR at once \(462 points as a LINK value\)/.test(text));
check('no stale TEARDROP 263', !/TEARDROP is a NEST, a FUSE, a DUET, a CLUSTER, a SANDWICH and a LEAP at once \(263 points — 789 while molten\)/.test(text));
check('no stale BALCONY 76', !/BALCONY is a LINK, a WAVE and a TWENTYTHREE at once \(76 points as a LINK value\)/.test(text));
// Changed alleys.
check('CHOIR alley (454, 232, 306, 992)', /The alley runs BEAUTIFUL \(454\) into LIAISON \(232\) into ANXIOUS \(306\), 992 points for three CHOIRs in one round/.test(text));
check('PENTA alley (124, 923, 385, 1432)', /The alley runs STARFISH \(124\) into HEADACHE \(923\) into ECLIPSE \(385\), 1432 points for three PENTAs in one round/.test(text));
check('GAP6 alley (303, 724, 1206, 2233)', /The alley runs PENTHOUSE \(303\) into ESTIMATE \(724\) into EXCHANGE \(1206\), 2233 points for three GAP6s in one round/.test(text));
check('no stale GAP6 alley running totals (303, 625, 1161)', !/The alley runs PENTHOUSE \(303\) into ESTIMATE \(625\) into EXCHANGE \(1161\), 1161 points for three GAP6s in one round/.test(text));
check('GAP7 alley (2045, 1414, 2314, 5773)', /The alley runs EVAPORATE \(2045\) into ENCOURAGE \(1414\) into ELABORATE \(2314\), 5773 points for three GAP7s in one round/.test(text));
check('no stale GAP7 alley (2045, 943, 2314, 5302)', !/The alley runs EVAPORATE \(2045\) into ENCOURAGE \(943\) into ELABORATE \(2314\), 5302 points for three GAP7s in one round/.test(text));
check('no stale GAP7 alley running totals (909, 1188, 1874)', !/The alley runs EVAPORATE \(909\) into ENCOURAGE \(1188\) into ELABORATE \(1874\), 1874 points for three GAP7s in one round/.test(text));
check('LEAP alley (88, 397, 116, 601)', /The alley runs ADVICE \(88\) into EULOGIA \(397\) into ACTIVE \(116\), 601 points for three LEAPs in one round/.test(text));
check('BOUND alley (103, 143, 530, 776)', /The alley runs ANGELFISH \(103\) into HYDRA \(143\) into AFTERMATH \(530\), 776 points for three BOUNDs in one round/.test(text));
// Changed masters lists.
check('HOMEWORK masters (599, 605, 766, 659)', /\(599, 605, 766 and 659 points\)/.test(text));
check('ENCOURAGE masters (2399, 2399, 3568, 2253)', /\(2399, 2399, 3568 and 2253 points\)/.test(text));
check('no stale ENCOURAGE masters (2399, 2399, 3568, 1669)', !/\(2399, 2399, 3568 and 1669 points\)/.test(text));
check('BALCONY masters (726, 670, 621, 581)', /\(726, 670, 621 and 581 points\)/.test(text));
check('ANGELFISH masters (566, 673, 654, 559)', /\(566, 673, 654 and 559 points\)/.test(text));
check('no stale HOMEWORK masters (566, 605, 677, 606)', !/\(566, 605, 677 and 606 points\)/.test(text));
check('no stale ENCOURAGE masters (1766, 1766, 1863, 846)', !/\(1766, 1766, 1863 and 846 points\)/.test(text));
check('no stale ENCOURAGE masters (1766, 1766, 1863, 1019)', !/\(1766, 1766, 1863 and 1019 points\)/.test(text));
check('no stale ATHLETE masters (910, 855, 825, 810)', !/\(910, 855, 825 and 810 points\)/.test(text));
check('no stale OPINION masters (1330, 951, 749, 1961)', !/\(1330, 951, 749 and 1961 points\)/.test(text));
check('no stale ANGELFISH masters (566, 615, 603, 559)', !/\(566, 615, 603 and 559 points\)/.test(text));
check('no stale ANGELFISH masters (566, 615, 654, 559)', !/\(566, 615, 654 and 559 points\)/.test(text));
// Changed census totals + bare lists.
check('QUAD paragraph says 222 words', /222 words in the dictionary hold a quad/.test(text));
check('TRIO paragraph says 372 words', /372 words in the dictionary hold a trio/.test(text));
check('DUET paragraph says 913 words', /913 words in the dictionary hold a duet/.test(text));
check('SANDWICH paragraph says 458 words', /458 words in the dictionary hold a sandwich/.test(text));
check('BRIDGE paragraph says 518 words', /518 words in the dictionary hold a bridge/.test(text));
check('VAULT paragraph says 278 words', /278 words in the dictionary hold a vault/.test(text));
check('DECADE paragraph says 142 words', /142 words in the dictionary hold a decade/.test(text));
check('BAKER paragraph says 171 words', /171 words in the dictionary hold a baker/.test(text));
check('EDGE bare is 0', /0 of them is EDGE-and-nothing-else/.test(text));
check('STRIDE bare is 0', /0 of them is STRIDE-and-nothing-else/.test(text));
check('no stale EDGE bare 1 (LIVESTOCK)', !/1 of them is EDGE-and-nothing-else \(LIVESTOCK\)/.test(text));
check('no stale STRIDE bare 1 (FESTIVAL)', !/1 of them is STRIDE-and-nothing-else \(FESTIVAL\)/.test(text));
check('LEAP bare is 0', /0 of them is LEAP-and-nothing-else/.test(text));
check('VAULT bare is 0', /0 of them is VAULT-and-nothing-else/.test(text));
check('BOUND bare is 0', /0 of them is BOUND-and-nothing-else/.test(text));
check('DOZEN bare is 0', /0 of them is DOZEN-and-nothing-else/.test(text));
check('EIGHTEEN bare is 0', /0 of them is EIGHTEEN-and-nothing-else/.test(text));
check('no stale EDGE bare 2', !/2 of them are EDGE-and-nothing-else \(FROSTING, LIVESTOCK\)/.test(text));
check('no stale LEAP bare CHARMING', !/LEAP-and-nothing-else \(CHARMING\)/.test(text));
check('no stale VAULT bare GRATEFUL/BROWSING', !/VAULT-and-nothing-else \(GRATEFUL, BROWSING\)/.test(text));
check('no stale BOUND bare ANGELFISH', !/BOUND-and-nothing-else \(ANGELFISH\)/.test(text));
check('no stale DOZEN bare STARLING', !/DOZEN-and-nothing-else \(STARLING\)/.test(text));
check('no stale EIGHTEEN bare SUPERNOVA', !/EIGHTEEN-and-nothing-else \(SUPERNOVA\)/.test(text));
check('no stale QUAD 219', !/219 words in the dictionary hold a quad/.test(text));
check('no stale TRIO 371', !/371 words in the dictionary hold a trio/.test(text));
check('no stale DUET 905', !/905 words in the dictionary hold a duet/.test(text));
check('no stale SANDWICH 452', !/452 words in the dictionary hold a sandwich/.test(text));
check('no stale BRIDGE 514', !/514 words in the dictionary hold a bridge/.test(text));
check('no stale VAULT 276', !/276 words in the dictionary hold a vault/.test(text));
check('no stale DECADE 140', !/140 words in the dictionary hold a decade/.test(text));
check('no stale BAKER 170', !/170 words in the dictionary hold a baker/.test(text));
check('no stale TWO-PAIR 416', !/416 words in the dictionary hold a two-pair/.test(text));
check('no stale THREE-PAIR 47', !/47 words in the dictionary hold a three-pair/.test(text));
check('no stale TRIPLE 144', !/144 words in the dictionary hold a triple/.test(text));
// 14. SWITCHBACK paragraph census + masters + alley + changed sentences.
check('SWITCHBACK paragraph says 46 words', /46 words in the dictionary hold a switchback/.test(text));
check('SWITCHBACK paragraph says 0 bare', /0 of them is SWITCHBACK-and-nothing-else/.test(text));
check('SWITCHBACK masters listed (1084, 1669, 987)', /VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels \(1084, 1669 and 987 points\)/.test(text));
check('SWITCHBACK alley (828, 705, 374, 1907)', /The alley runs PARAGRAPH \(828\) into HEMATITE \(705\) into EDUCATION \(374\), 1907 points for three Switchbacks in one round/.test(text));
check('SWITCHBACK new-word LINKs (390, 779, 325)', /VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR, a SWITCHBACK and an INE at once \(390 points as a LINK value\)/.test(text) && /GARDENING is a LOOP, a BOOKEND, a SANDWICH, a GAP7, a TWO-PAIR, a SWITCHBACK and an ING at once \(779 points as a LINK value\)/.test(text) && /VEGETABLE is a LINK, a SANDWICH, a QUAD, a SEVENTEEN, a TRIPLE and a SWITCHBACK at once \(325 points as a LINK value\)/.test(text));
check('SWITCHBACK meets 39 of the other 77', /it meets 39 of the other 77 mechanics/.test(text));
check('SWITCHBACK never-meets list gains ET', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC, EST, LY, OR, AR, AL or ET/.test(text));
check('SWITCHBACK family list', /it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST, RAVINE, RANGE, DALE, KNOLL, ZIGZAG and SLALOM/.test(text));
check('Scoring lists SWITCHBACK', /a SWITCHBACK pays ×1\.5/.test(text));
check('MEGAPHONE 164', /MEGAPHONE is a LINK, a REACH, a GAP6 and a SWITCHBACK at once \(164 points\)/.test(text));
check('DANDELION 357', /DANDELION is a LINK, a DECADE, a DUET, a BRIDGE, a PENTA, a TWO-PAIR and a SWITCHBACK at once \(357 points\)/.test(text));
check('EDUCATION 260', /EDUCATION is a LINK, a DUET, a QUINTET, a STRETCH, a SWITCHBACK and an ARIA at once \(260 points\)/.test(text));
check('no stale MEGAPHONE 109', !/MEGAPHONE is a LINK, a REACH and a GAP6 at once \(109 points\)/.test(text));
check('no stale DANDELION 238', !/DANDELION is a LINK, a DECADE, a DUET, a BRIDGE, a PENTA and a TWO-PAIR at once \(238 points\)/.test(text));
check('no stale EDUCATION 115', !/EDUCATION is a LINK, a DUET, a QUINTET and a STRETCH at once \(115 points\)/.test(text));
// Changed alleys (SWITCHBACK gains).
check('REACH alley (113, 20, 235, 368)', /The alley runs MACHINE \(113\) into ELM \(20\) into MEGAPHONE \(235\), 368 points for three REACHs in one round/.test(text));
check('DECADE alley (39, 64, 514, 617)', /The alley runs DESIGN \(39\) into NOMAD \(64\) into DANDELION \(514\), 617 points for three DECADEs in one round/.test(text));
check('QUARTER alley (73, 340, 166, 579)', /The alley runs EXPORT \(73\) into TELESCOPE \(340\) into ELEPHANT \(166\), 579 points for three QUARTERs in one round/.test(text));
check('QUINTET alley (260, 164, 545, 969)', /The alley runs EDUCATION \(260\) into EUNOIA \(164\) into FACETIOUS \(545\), 969 points for three QUINTETs in one round/.test(text));
check('no stale QUINTET alley (173, 73, 242, 488)', !/The alley runs EDUCATION \(173\) into EUNOIA \(73\) into FACETIOUS \(242\), 488 points for three QUINTETs in one round/.test(text));
check('no stale REACH alley (76, 20, 157, 253)', !/The alley runs MACHINE \(76\) into ELM \(20\) into MEGAPHONE \(157\), 253 points for three REACHs in one round/.test(text));
check('no stale DECADE alley (39, 64, 343, 446)', !/The alley runs DESIGN \(39\) into NOMAD \(64\) into DANDELION \(343\), 446 points for three DECADEs in one round/.test(text));
check('no stale QUARTER alley (73, 227, 166, 466)', !/The alley runs EXPORT \(73\) into TELESCOPE \(227\) into ELEPHANT \(166\), 466 points for three QUARTERs in one round/.test(text));
check('no stale QUINTET alley (115, 73, 242, 430)', !/The alley runs EDUCATION \(115\) into EUNOIA \(73\) into FACETIOUS \(242\), 430 points for three QUINTETs in one round/.test(text));
// Changed masters lists (SWITCHBACK gains).
check('DANDELION masters (559, 573, 599, 1036)', /\(559, 573, 599 and 1036 points\)/.test(text));
check('no stale MACHINE masters (613, 597, 766, 664)', !/\(613, 597, 766 and 664 points\)/.test(text));
check('no stale DANDELION masters (559, 573, 566, 857)', !/\(559, 573, 566 and 857 points\)/.test(text));
// Changed census totals (SWITCHBACK gains).
check('BOOKEND paragraph says 239 words', /239 words in the dictionary hold a bookend/.test(text));
check('GAP7 paragraph says 11 words', /11 words in the dictionary hold a gap7/.test(text));
check('SEVENTEEN paragraph says 169 words', /169 words in the dictionary hold a seventeen/.test(text));
check('no stale BOOKEND 234', !/234 words in the dictionary hold a bookend/.test(text));
check('no stale GAP7 10', !/10 words in the dictionary hold a gap7/.test(text));
check('no stale SEVENTEEN 167', !/167 words in the dictionary hold a seventeen/.test(text));
check('total masters lists is 58 (41 four-word + 17 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 17);


// 15. AURORA paragraph census + masters + alley + changed sentences.
// AURORA alley check appended after forge-v71.mjs reports the best chain.
check('AURORA paragraph says 220 words', /220 words in the dictionary hold an aurora/.test(text));
check('AURORA paragraph says 0 bare', /0 of them is AURORA-and-nothing-else/.test(text));
check('AURORA masters listed (1924, 3458, 724)', /AEROSPACE, AUSTRALIA and ATTITUDE are the masters of the three new levels \(1924, 3458 and 724 points\)/.test(text));
check('AURORA alley (1076, 2233, 2945, 6254)', /The alley runs ENSEMBLE \(1076\) into ELEVATE \(2233\) into EVAPORATE \(2945\), 6254 points for three Auroras in one round/.test(text));
check('AURORA new-word LINKs (950, 1972, 150)', /AEROSPACE is a LINK, a DUET, a PENTA, a GAP6, a LEAP, a RANGE, a TWO-PAIR, an AURORA and an ARIA at once \(950 points as a LINK value\)/.test(text) && /AUSTRALIA is a LOOP, a DUET, a CLUSTER, a BOOKEND, a BRIDGE, a QUAD, a TRIPLE, a ZIGZAG, an AURORA and an ARIA at once \(1972 points as a LINK value\)/.test(text) && /ATTITUDE is a LINK, a DOUBLE, a SANDWICH, a LEAP, a TRIPLE and an AURORA at once \(150 points as a LINK value\)/.test(text));
check('AURORA meets 45 of the other 77', /it meets 45 of the other 77 mechanics/.test(text));
check('AURORA never-meets list gains US', /it never meets AL, AR, ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, EST, ET, GAP, IC, ING, LY, NINETEEN, OR, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, US or VAULT/.test(text));
check('Scoring lists AURORA', /an AURORA pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, x1.5).
check('ADVENTURE 188', /ADVENTURE is a LINK, a QUAD, a LEAP, a CREST and an AURORA at once \(188 points\)/.test(text));
check('EPISODE 547', /EPISODE is a LOOP, a WEAVE, a BOOKEND, a PENTA, a RANGE, an AURORA and an ARIA at once \(547 points as a LINK value\)/.test(text));
check('ANDROMEDA 1266', /ANDROMEDA is a LINK, a CLUSTER, a BOOKEND, a QUAD, a GAP7, a CREST, a TWO-PAIR and an AURORA at once \(1266 points as a LINK value\)/.test(text));
check('EVAPORATE 2045', /EVAPORATE is a LINK, a WAVE, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, an AURORA and an ARIA at once \(2045 points as a LINK value\)/.test(text));
check('EERIE 625', /EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE, a TRIPLE, an AURORA and an ARIA at once \(625 points as a LINK value\)/.test(text));
check('ACTIVE 81', /ACTIVE is a LINK, a LEAP, a CREST and an AURORA at once \(81 points\)/.test(text));
check('ADVICE 88', /ADVICE is a LEAP, a DALE and an AURORA at once \(88 points\)/.test(text));
check('EUNOIA 223', /EUNOIA is a LINK, a DUET, a QUINTET, a CHOIR, a LEAP, a CREST, an AURORA and an ARIA at once \(223 points\)/.test(text));
check('ADVENTURE master 781', /ADVENTURE is a LINK, a QUAD, a LEAP, a CREST and an AURORA at once \(781 points as the Travel master\)/.test(text));
check('ORANGE 51', /ORANGE is a CREST, a DECADE and an AURORA at once \(51 points\)/.test(text));
check('ALTO 23', /ALTO is a LINK, a PEAK, a FORTNIGHT and an AURORA at once \(23 points as a LINK value\)/.test(text));
check('UMBRA 133', /UMBRA is a LINK, a CLUSTER, a DIP, a TWENTY, a KNOLL and an AURORA at once \(133 points as a LINK value\)/.test(text));
check('no stale ADVENTURE 125', !/ADVENTURE is a LINK, a QUAD, a LEAP and a CREST at once \(125 points\)/.test(text));
check('no stale EPISODE 243', !/EPISODE is a LOOP, a WEAVE, a BOOKEND, a PENTA and a RANGE at once \(243 points as a LINK value\)/.test(text));
check('no stale ANDROMEDA 844', !/ANDROMEDA is a LINK, a CLUSTER, a BOOKEND, a QUAD, a GAP7, a CREST and a TWO-PAIR at once \(844 points as a LINK value\)/.test(text));
check('no stale EVAPORATE 909', !/EVAPORATE is a LINK, a WAVE, a WEAVE, a BOOKEND, a TRIO, a GAP7 and a TWO-PAIR at once \(909 points as a LINK value\)/.test(text));
check('no stale EERIE 278', !/EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE and a TRIPLE at once \(278 points as a LINK value\)/.test(text));
check('no stale ACTIVE 54', !/ACTIVE is a LINK, a LEAP and a CREST at once \(54 points\)/.test(text));
check('no stale ADVICE 59', !/ADVICE is a LEAP and a DALE at once \(59 points\)/.test(text));
check('no stale EUNOIA 99', !/EUNOIA is a LINK, a DUET, a QUINTET, a CHOIR, a LEAP and a CREST at once \(99 points\)/.test(text));
check('no stale ADVENTURE master 688', !/ADVENTURE is a LINK, a QUAD, a LEAP and a CREST at once \(688 points as the Travel master\)/.test(text));
check('no stale ORANGE 34', !/ORANGE is a CREST and a DECADE at once \(34 points\)/.test(text));
check('no stale ALTO 16', !/ALTO is a LINK, a PEAK and a FORTNIGHT at once \(16 points as a LINK value\)/.test(text));
check('no stale UMBRA 89', !/UMBRA is a LINK, a CLUSTER, a DIP, a TWENTY and a KNOLL at once \(89 points as a LINK value\)/.test(text));
// Changed alleys (AURORA gains).
check('QUAD alley (188, 65, 97, 350)', /The alley runs ADVENTURE \(188\) into REPLACE \(65\) into VEHICLE \(97\), 350 points for three QUADs in one round/.test(text));
check('no stale QUAD alley (125, 65, 97, 287)', !/The alley runs ADVENTURE \(125\) into REPLACE \(65\) into VEHICLE \(97\), 287 points for three QUADs in one round/.test(text));
// Changed masters lists (AURORA gains).
check('GAP7 masters (2399, 2399, 3568, 2253)', /\(2399, 2399, 3568 and 2253 points\)/.test(text));
check('ATHLETE masters (1423, 855, 825, 810)', /\(1423, 855, 825 and 810 points\)/.test(text));
check('AVOCADO masters (1038, 1156, 1129, 1300)', /\(1038, 1156, 1129 and 1300 points\)/.test(text));
check('OVERCOME masters (910, 949, 699, 1177)', /\(910, 949, 699 and 1177 points\)/.test(text));
check('ACTIVE masters (621, 673, 588, 610)', /\(621, 673, 588 and 610 points\)/.test(text));
check('ORANGE masters (559, 686, 634, 577)', /\(559, 686, 634 and 577 points\)/.test(text));
check('UMBRELLA masters (648, 603, 699, 773)', /\(648, 603, 699 and 773 points\)/.test(text));
check('no stale GAP7 masters (2399, 1766, 1863, 1019)', !/\(2399, 1766, 1863 and 1019 points\)/.test(text));
check('no stale ATHLETE masters (1115, 855, 825, 810)', !/\(1115, 855, 825 and 810 points\)/.test(text));
check('no stale AVOCADO masters (1038, 937, 919, 855)', !/\(1038, 937, 919 and 855 points\)/.test(text));
check('no stale OVERCOME masters (910, 799, 633, 801)', !/\(910, 799, 633 and 801 points\)/.test(text));
check('no stale ACTIVE masters (581, 615, 559, 573)', !/\(581, 615, 559 and 573 points\)/.test(text));
check('no stale ORANGE masters (559, 686, 589, 551)', !/\(559, 686, 589 and 551 points\)/.test(text));
check('no stale UMBRELLA masters (648, 603, 633, 682)', !/\(648, 603, 633 and 682 points\)/.test(text));
// Changed census totals (AURORA gains) — stale guards; positives are generic.
check('no stale DOUBLE 855', !/855 words in the dictionary hold a double/.test(text));
check('no stale DUET 907', !/907 words in the dictionary hold a duet/.test(text));
check('no stale CLUSTER 681', !/681 words in the dictionary hold a cluster/.test(text));
check('no stale BOOKEND 235', !/235 words in the dictionary hold a bookend/.test(text));
check('no stale SANDWICH 454', !/454 words in the dictionary hold a sandwich/.test(text));
check('no stale BRIDGE 515', !/515 words in the dictionary hold a bridge/.test(text));
check('no stale QUAD 221', !/221 words in the dictionary hold a quad/.test(text));
check('no stale PENTA 89', !/89 words in the dictionary hold a penta/.test(text));
check('no stale GAP6 30', !/30 words in the dictionary hold a gap6/.test(text));
check('no stale LEAP 321', !/321 words in the dictionary hold a leap/.test(text));
check('no stale RANGE 231', !/231 words in the dictionary hold a range/.test(text));
check('no stale TRIPLE 145', !/145 words in the dictionary hold a triple/.test(text));
check('no stale TWO-PAIR 418', !/418 words in the dictionary hold a two-pair/.test(text));
check('no stale ZIGZAG 115', !/115 words in the dictionary hold a zigzag/.test(text));


// 16. ARIA paragraph census + masters + alley + changed sentences.
// Values engine-forged (forge-v72.mjs + crosscheck-aria-sentences-v72.mjs:
// 27 ARIA sentences, 0 mismatches). COOKIE/QUEUE/EDUCATION were stale in the
// first fix pass (line-broken duplicates / missed extraction) and were
// repaired by fix-readme-v72b.mjs — the x2/x1 counts below pin them.
check('ARIA paragraph says 264 words', /264 words in the dictionary hold an aria/.test(text));
check('ARIA paragraph says 0 bare', /0 of them is ARIA-and-nothing-else/.test(text));
check('ARIA masters listed (667, 787, 691)', /AERIE, AUREOLE and AEROSOL are the masters of the three new levels \(667, 787 and 691 points\)/.test(text));
check('ARIA alley (1525, 682, 4783, 6990)', /The alley runs SEQUOIAS \(1525\) into SEAWEED \(682\) into DEIFIED \(4783\), 6990 points for three Arias in one round/.test(text));
check('ARIA new-word LINKs (111, 191, 128)', /AERIE is a LINK, a PEAK, a DUET, a BRIDGE, a LEAP, an AURORA and an ARIA at once \(111 points as a LINK value\)/.test(text) && /AUREOLE is a LINK, a DUET, a BRIDGE, a LEAP, a CREST, an AURORA and an ARIA at once \(191 points as a LINK value\)/.test(text) && /AEROSOL is a LINK, a DUET, a SANDWICH, a CREST, an ELEVEN and an ARIA at once \(128 points as a LINK value\)/.test(text));
check('ARIA meets 64 of the other 77', /it meets 64 of the other 77 mechanics/.test(text));
check('ARIA never-meets list gains AR', /it never meets AR, ASCENT, DRY, EST, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));
check('Scoring lists ARIA', /an ARIA pays ×1\.5/.test(text));
check('SEQUOIA 437', /SEQUOIA is a LINK, a DUET, a QUINTET, a CHOIR, an EIGHTEEN, a KNOLL and an ARIA at once \(437 points\)/.test(text));
check('FACETIOUS 682', /FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER, an ARIA and a US at once \(682 points\)/.test(text));
check('COOKIE 248 parenthesized x2', (text.match(/COOKIE is a LINK, a DOUBLE, a PEAK, a DUET, a UNISON, a GAP and an ARIA at once \(248 points\)/g) || []).length === 2);
check('COOKIE 248 seven-mechanics x1', (text.match(/COOKIE is a LINK, a DOUBLE, a PEAK, a DUET, a UNISON, a GAP and an ARIA at once — seven mechanics on one word, 248 points/g) || []).length === 1);
check('QUEUE 700 x2', (text.match(/QUEUE is a LINK, a WAVE, a DUET, a CHOIR, a SANDWICH, a CREST, a DOZEN, a TWO-PAIR and an ARIA at once \(700 points\)/g) || []).length === 2);
check('EQUATOR 194', /EQUATOR is a DUET, a RANGE, a BAKER, an ARIA and an OR at once \(194 points\)/.test(text));
check('EQUIP 287', /EQUIP is a LINK, a DUET, a STUMBLE, an ELEVEN, a DALE and an ARIA at once \(287 points in the alley\)/.test(text));
check('CAUTION 109', /CAUTION is a LINK, a DUET, a RAVINE, an ELEVEN and an ARIA at once \(109 points as a LINK value\)/.test(text));
check('HAIKU 118', /HAIKU is a LINK, a VALLEY, a DUET, a BAKER and an ARIA at once \(118 points as a LINK value\)/.test(text));
check('ALIEN 49', /ALIEN is a LINK, a DUET, a BAKER, a DALE and an ARIA at once \(49 points as a LINK value\)/.test(text));
check('CURIOUS 369', /CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET, an ARIA and a US at once \(369 points in the alley\)/.test(text));
check('QUOTA 207', /QUOTA is a LINK, a WAVE, a DUET, a CREST, a SWEET and an ARIA at once \(207 points as a LINK value\)/.test(text));
check('RIVIERA 496 alley', /RIVIERA is a LINK, a DUET, a SANDWICH, a QUAD, a RAVINE, a SEVENTEEN, a TWO-PAIR and an ARIA at once \(496 points in the alley\)/.test(text));
check('RIVIERA 410 LINK', /RIVIERA is a LINK, a DUET, a SANDWICH, a QUAD, a RAVINE, a SEVENTEEN, a TWO-PAIR and an ARIA at once \(410 points as a LINK value\)/.test(text));
check('AVIATOR 273', /AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN, an ARIA and an OR at once \(273 points as a LINK value\)/.test(text));
check('OVERDUE 451', /OVERDUE is a LINK, a WAVE, a DUET, a TRIO, a DECADE, a ZIGZAG, an AURORA and an ARIA at once \(451 points as a LINK value\)/.test(text));
// New-word census totals (explicit; generic section 1 also covers them).
check('LEAP paragraph says 325 words', /325 words in the dictionary hold a leap/.test(text));
check('CREST paragraph says 391 words', /391 words in the dictionary hold a crest/.test(text));
check('ELEVEN paragraph says 235 words', /235 words in the dictionary hold an eleven/.test(text));
// Stale guards for every v71 form that changed.
check('no stale COOKIE 165 paren', !/COOKIE is a LINK, a DOUBLE, a PEAK, a DUET, a UNISON and a GAP at once \(165 points\)/.test(text));
check('no stale COOKIE six mechanics', !/six mechanics on one word, 165 points/.test(text));
check('no stale QUEUE 466', !/QUEUE is a LINK, a WAVE, a DUET, a CHOIR, a SANDWICH, a CREST, a DOZEN and a TWO-PAIR at once \(466 points\)/.test(text));
check('no stale EDUCATION 173', !/EDUCATION is a LINK, a DUET, a QUINTET, a STRETCH and a SWITCHBACK at once \(173 points\)/.test(text));
check('no stale EULOGIA 219', !/EULOGIA is a LINK, a WAVE, a DUET, a QUINTET, a LEAP, a ZIGZAG and an AURORA at once \(219 points\)/.test(text));
check('no stale BEAUTIFUL 303', !/BEAUTIFUL is a LINK, a DUET, a CHOIR, a TRIO, a DECADE and a ZIGZAG at once \(303 points\)/.test(text));
check('no stale ENCOURAGE 519', !/ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG and an AURORA at once \(519 points as a LINK value\)/.test(text));
check('no stale ELABORATE 1071', !/ELABORATE is a LINK, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR, a ZIGZAG and an AURORA at once \(1071 points as a LINK value\)/.test(text));
check('no stale AVERAGE 451', !/AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG and an AURORA at once \(451 points as a LINK value\)/.test(text));
check('no stale EERIE 416', !/EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE, a TRIPLE and an AURORA at once \(416 points as a LINK value\)/.test(text));
check('no stale EPISODE 365', !/EPISODE is a LOOP, a WEAVE, a BOOKEND, a PENTA, a RANGE and an AURORA at once \(365 points as a LINK value\)/.test(text));
check('no stale EVAPORATE 1363', !/EVAPORATE is a LINK, a WAVE, a WEAVE, a BOOKEND, a TRIO, a GAP7, a TWO-PAIR and an AURORA at once \(1363 points as a LINK value\)/.test(text));
check('no stale EUNOIA 149', !/EUNOIA is a LINK, a DUET, a QUINTET, a CHOIR, a LEAP, a CREST and an AURORA at once \(149 points\)/.test(text));
check('no stale AEROSPACE 633', !/AEROSPACE is a LINK, a DUET, a PENTA, a GAP6, a LEAP, a RANGE, a TWO-PAIR and an AURORA at once \(633 points as a LINK value\)/.test(text));
check('no stale AUSTRALIA 1315', !/AUSTRALIA is a LOOP, a DUET, a CLUSTER, a BOOKEND, a BRIDGE, a QUAD, a TRIPLE, a ZIGZAG and an AURORA at once \(1315 points as a LINK value\)/.test(text));
check('no stale OVERDUE 301', !/OVERDUE is a LINK, a WAVE, a DUET, a TRIO, a DECADE, a ZIGZAG and an AURORA at once \(301 points as a LINK value\)/.test(text));
check('no stale STARFISH masters (624, 829, 937, 2034)', !/\(624, 829, 937 and 2034 points\)/.test(text));
check('no stale ENCOURAGE masters (2399, 2399, 2545, 1279)', !/\(2399, 2399, 2545 and 1279 points\)/.test(text));
check('no stale THREE-PAIR masters (1746, 1177, 749, 1961)', !/\(1746, 1177, 749 and 1961 points\)/.test(text));
check('no stale DALE masters (1038, 937, 919, 1033)', !/\(1038, 937, 919 and 1033 points\)/.test(text));
check('no stale ZIGZAG masters (910, 949, 633, 951)', !/\(910, 949, 633 and 951 points\)/.test(text));
check('no stale AURORA masters (1450, 2472, 724)', !/\(1450, 2472 and 724 points\)/.test(text));
check('no stale DUET 909', !/909 words in the dictionary hold a duet/.test(text));
check('no stale SANDWICH 455', !/455 words in the dictionary hold a sandwich/.test(text));
check('no stale BRIDGE 516', !/516 words in the dictionary hold a bridge/.test(text));
check('no stale LEAP 323', !/323 words in the dictionary hold a leap/.test(text));
check('no stale CREST 387', !/387 words in the dictionary hold a crest/.test(text));
check('no stale ELEVEN 234', !/234 words in the dictionary hold an eleven/.test(text));
check('no stale AURORA 218', !/218 words in the dictionary hold an aurora/.test(text));



// 17. ING paragraph census + masters + alley + changed sentences.
// Values engine-forged (forge-v73.mjs + crosscheck-ing-sentences-v73.mjs:
// 6 ING sentences, 0 mismatches). SPRING appears twice (CLUSTER + RAVINE
// paragraphs), both in the plain "(149 points)" form.
check('ING paragraph says 81 words', /81 words in the dictionary hold an ing/.test(text));
check('ING paragraph says 0 bare', /0 of them is ING-and-nothing-else/.test(text));
check('ING masters listed (1730, 1320, 1156)', /GUIDING, GLIDING and GROWING are the masters of the three new levels \(1730, 1320 and 1156 points\)/.test(text));
check('ING alley (1534, 662, 1771, 3967)', /The alley runs LIGHTNING \(1534\) into GLIDING \(662\) into GUIDING \(1771\), 3967 points for three INGs in one round/.test(text));
check('ING new-word LINKs (820, 547, 437)', /GUIDING is a LOOP, a DUET, a BOOKEND, a SANDWICH, a PENTA, a CREST, a TWO-PAIR and an ING at once \(820 points as a LINK value\)/.test(text) && /GLIDING is a LOOP, a BOOKEND, a SANDWICH, a PENTA, a CREST, a TWO-PAIR and an ING at once \(547 points as a LINK value\)/.test(text) && /GROWING is a LOOP, a WAVE, a BOOKEND, a PENTA, a ZIGZAG and an ING at once \(437 points as a LINK value\)/.test(text));
check('ING meets 35 of the other 77', /it meets 35 of the other 77 mechanics/.test(text));
check('ING never-meets list gains US', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, IC, INE, LY, MIRROR, NINETEEN, OR, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, US, VALLEY or WEAVE/.test(text));
check('Scoring lists ING', /an ING pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, x1.5).
check('SPRING 149 (x2)', (text.match(/SPRING is a LINK, a WAVE, a CLUSTER, a RAVINE, a DOZEN and an ING at once \(149 points\)/g) || []).length === 2);
check('BOXING 117', /BOXING is a LINK, a VAULT, a CREST and an ING at once \(117 points\)/.test(text));
check('SOMETHING 144', /SOMETHING is a LINK, a RAVINE, a DOZEN and an ING at once \(144 points as a LINK value\)/.test(text));
// Changed masters lists (ING gains).
check('RAVINE masters (573, 646, 642, 634)', /TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels \(573, 646, 642 and 634 points\)/.test(text));
check('no stale RAVINE masters (573, 646, 642, 589)', !/TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels \(573, 646, 642 and 589 points\)/.test(text));
// Stale guards for every v72 form that changed.
check('no stale SPRING 99', !/SPRING is a LINK, a WAVE, a CLUSTER, a RAVINE and a DOZEN at once \(99 points/.test(text));
check('no stale BECOMING 89', !/BECOMING is a LINK, a VAULT and a ZIGZAG at once \(89 points as a LINK value\)/.test(text));
check('no stale GARDENING 519', !/GARDENING is a LOOP, a BOOKEND, a SANDWICH, a GAP7, a TWO-PAIR and a SWITCHBACK at once \(519 points as a LINK value\)/.test(text));
check('no stale BOXING 78', !/BOXING is a LINK, a VAULT and a CREST at once \(78 points\)/.test(text));
check('no stale SOMETHING 96', !/SOMETHING is a LINK, a RAVINE and a DOZEN at once \(96 points as a LINK value\)/.test(text));
check('no stale STARFISH masters (686, 829, 1156, 2034)', !/\(686, 829, 1156 and 2034 points\)/.test(text));
check('no stale WARRIOR masters (728, 559, 544, 617)', !/\(728, 559, 544 and 617 points\)/.test(text));
check('no stale ORANGE masters (559, 686, 589, 577)', !/\(559, 686, 589 and 577 points\)/.test(text));
check('no stale OVERCOME masters (910, 949, 633, 1177)', !/\(910, 949, 633 and 1177 points\)/.test(text));
check('no stale RAVINE masters (573, 597, 642, 589)', !/\(573, 597, 642 and 589 points\)/.test(text));
check('no stale DUET 912', !/912 words in the dictionary hold a duet/.test(text));
check('no stale SANDWICH 456', !/456 words in the dictionary hold a sandwich/.test(text));
check('no stale BOOKEND 236', !/236 words in the dictionary hold a bookend/.test(text));
check('no stale CREST 389', !/389 words in the dictionary hold a crest/.test(text));
check('no stale ZIGZAG 116', !/116 words in the dictionary hold a zigzag/.test(text));
check('no stale TWO-PAIR 419', !/419 words in the dictionary hold a two-pair/.test(text));
check('no stale THREE-PAIR meets 46 of 63', !/it meets 46 of the other 63 mechanics/.test(text));
check('no stale DALE meets 40 of 63', !/it meets 40 of the other 63 mechanics/.test(text));
check('no stale KNOLL meets 39 of 63', !/it meets 39 of the other 63 mechanics/.test(text));
check('no stale ZIGZAG meets 37 of 63', !/it meets 37 of the other 63 mechanics/.test(text));
check('no stale SLALOM meets 34 of 63', !/it meets 34 of the other 63 mechanics/.test(text));
check('no stale SWITCHBACK meets 35 of 63', !/it meets 35 of the other 63 mechanics/.test(text));
check('no stale AURORA meets 43 of 63', !/it meets 43 of the other 63 mechanics/.test(text));
check('no stale ARIA meets 56 of 63', !/it meets 56 of the other 63 mechanics/.test(text));
check('no stale DALE never-meets (no ING)', !/it never meets CREST, DIP, DOUBLE, GAP6, GAP7, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('no stale SLALOM never-meets (no ING)', !/it never meets ARIA, AURORA, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));
check('no stale AURORA never-meets (no ING)', !/it never meets BAKER, BOUND, DOZEN, DRY, EDGE, EIGHTEEN, ELEVEN, GAP, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ARIA never-meets (no ING)', !/it never meets DRY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));



// 18. ASCENT paragraph census + masters + alley + changed sentences.
// Values engine-forged (forge-v74.mjs + crosscheck-ascent-sentences-v74.mjs:
// 3 ASCENT sentences, 0 mismatches). No tag sentence touches an ASCENT word
// outside the new paragraph (extract-sentences-v74 found 0).
check('ASCENT paragraph says 26 words', /26 words in the dictionary hold an ascent/.test(text));
check('ASCENT paragraph says 0 bare', /0 of them is ASCENT-and-nothing-else/.test(text));
check('ASCENT masters listed (3225, 1812, 1318)', /STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \(3225, 1812 and 1318 points\)/.test(text));
check('ASCENT alley (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \(1816\) into STUFFED \(257\) into DEFENDER \(1259\), 3332 points for three Ascents in one round/.test(text));
check('ASCENT new-master LINKs (1816, 583, 545)', /STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR, an ASCENT and a US at once \(1816 points as a LINK value\)/.test(text) && /DEFENDER is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a FORTNIGHT, a TRIPLE, an ASCENT and an ER at once \(875 points as a LINK value\)/.test(text) && /DEFEND is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an ASCENT at once \(545 points as a LINK value\)/.test(text));
check('ASCENT meets 43 of the other 77', /it meets 43 of the other 77 mechanics/.test(text));
check('ASCENT never-meets list gains ET', /it never meets ARIA, AGE, AL, AR, AURORA, BOUND, DECADE, DIP, DRY, EST, ET, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));
check('Scoring lists ASCENT', /an ASCENT pays ×1\.5/.test(text));
// Changed masters list (ESTUARY gains ASCENT).
check('UMBRELLA masters (648, 603, 699, 773)', /\(648, 603, 699 and 773 points\)/.test(text));
// Stale guards for every v73 form that changed.
check('no stale ESTUARY masters (648, 603, 699, 682)', !/\(648, 603, 699 and 682 points\)/.test(text));
check('no stale THREE-PAIR meets 47 of 64', !/it meets 47 of the other 64 mechanics/.test(text));
check('no stale DALE meets 40 of 64', !/it meets 40 of the other 64 mechanics/.test(text));
check('no stale KNOLL meets 40 of 64', !/it meets 40 of the other 64 mechanics/.test(text));
check('no stale ZIGZAG meets 38 of 64', !/it meets 38 of the other 64 mechanics/.test(text));
check('no stale SLALOM meets 34 of 64', !/it meets 34 of the other 64 mechanics/.test(text));
check('no stale SWITCHBACK meets 36 of 64', !/it meets 36 of the other 64 mechanics/.test(text));
check('no stale AURORA meets 43 of 64', !/it meets 43 of the other 64 mechanics/.test(text));
check('no stale ARIA meets 56 of 64', !/it meets 56 of the other 64 mechanics/.test(text));
check('no stale ING meets 35 of 64', !/it meets 35 of the other 64 mechanics/.test(text));
check('no stale THREE-PAIR never-meets (no ASCENT)', !/it never meets BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));
check('no stale ZIGZAG never-meets (no ASCENT)', !/it never meets CREST, DALE, DIP, DOUBLE, DRY, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('no stale SLALOM never-meets (no ASCENT)', !/it never meets ARIA, AURORA, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));
check('no stale SWITCHBACK never-meets (no ASCENT)', !/it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG or SLALOM/.test(text));
check('no stale AURORA never-meets (no ASCENT)', !/it never meets BAKER, BOUND, DOZEN, DRY, EDGE, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ARIA never-meets (no ASCENT)', !/it never meets DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));
check('no stale ING never-meets (no ASCENT)', !/it never meets ARIA, AURORA, DALE, DECADE, EIGHTEEN, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));



// 19. ER paragraph census + masters + alley + changed sentences.
// Values engine-forged (forge-v75.mjs + crosscheck-er-sentences-v75.mjs:
// 15 ER sentences, 0 mismatches; ER alley REPAPER 4567 > REVIVER 6531 >
// REDIVIDER 9940 = 21038, exact arithmetic search over 28,372,320 valid
// triples, seq-verified). GRAVITY 576 -> 613 is a PRE-EXISTING README error
// (the v74 engine and the v74 play-test both say 613); the fix lands in v75
// because the CHAPTER masters list touches ER words.
check('ER paragraph says 306 words', /306 words in the dictionary end in -ER/.test(text));
check('ER paragraph says 0 bare', /0 of them is ER-and-nothing-else/.test(text));
check('ER masters listed (10854, 8596, 7351)', /REDIVIDER, REVIVER and REPAPER are the masters of the three new levels \(10854, 8596 and 7351 points\)/.test(text));
check('ER alley (4567, 6531, 9940, 21038)', /The alley runs REPAPER \(4567\) into REVIVER \(6531\) into REDIVIDER \(9940\), 21038 points for three ERs in one round/.test(text));
check('ER new-master LINKs (6903, 5397, 4567)', /REVIVER is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and an ER at once \(5397 points as a LINK value\)/.test(text) && /REPAPER is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and an ER at once \(4567 points as a LINK value\)/.test(text));
check('ER meets 44 of the other 77', /it meets 44 of the other 77 mechanics/.test(text));
check('ER never-meets list gains US', /it never meets AGE, AL, AR, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, EST, ET, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, US or ZIGZAG/.test(text));
check('Scoring lists ER', /an ER pays ×1\.5/.test(text));
// Changed tag sentences (all LINK form, ER appended, LINK first in engine order).
check('LETTER 83 with ER', /LETTER is a LINK, a DOUBLE, a BRIDGE, a STRIDE, a TWO-PAIR and an ER at once \(83 points\)/.test(text));
check('REDIVIDER 6903 with ER', /REDIVIDER is a LINK, a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a GAP7, a TROUGH, a TWO-PAIR, a THREE-PAIR and an ER at once \(6903 points as a LINK value\)/.test(text));
check('SEAWATER 493 with ER', /SEAWATER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR, a SLALOM and an ER at once \(493 points as a LINK value\)/.test(text));
check('SEAFARER 740 with ER', /SEAFARER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR, a THREE-PAIR, a SLALOM and an ER at once \(740 points as a LINK value\)/.test(text));
check('WHENEVER 339 with ER', /WHENEVER is a LINK, a SANDWICH, a VAULT, a TRIPLE, a SLALOM and an ER at once \(339 points as a LINK value\)/.test(text));
check('WHATEVER 226 with ER', /WHATEVER is a LINK, a SANDWICH, a VAULT, a SLALOM and an ER at once \(226 points as a LINK value\)/.test(text));
check('DEFENDER 875 with ER', /DEFENDER is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a FORTNIGHT, a TRIPLE, an ASCENT and an ER at once \(875 points as a LINK value\)/.test(text));
check('MASTER 59 with ER', /MASTER is a LINK, a VAULT, a TROUGH and an ER at once \(59 points\)/.test(text));
check('CHAPTER 113 with ER', /CHAPTER is a LINK, a RANGE, a QUARTER and an ER at once \(113 points as a LINK value\)/.test(text));
check('LUMBER 73 with ER', /LUMBER is a LINK, a STRIDE, a DALE and an ER at once \(73 points\)/.test(text));
check('FINGER 73 with ER', /FINGER is a LINK, a DOZEN, a DALE and an ER at once \(73 points\)/.test(text));
check('BOTHER 81 with ER', /BOTHER is a LINK, a SWEET, a DALE and an ER at once \(81 points\)/.test(text));
check('ANGER 39 with ER', /ANGER is a LINK, a SEVENTEEN, a DALE and an ER at once \(39 points\)/.test(text));
check('ARCHER 273 with ER', /ARCHER is a LINK, a WAVE, a CLUSTER, a TRIO, a RANGE, a SEVENTEEN and an ER at once \(273 points in the alley\)/.test(text));
// Changed alleys.
check('ASCENT alley (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \(1816\) into STUFFED \(257\) into DEFENDER \(1259\), 3332 points for three Ascents in one round/.test(text));
check('VAULT alley (59, 118, 95, 272)', /The alley runs MASTER \(59\) into RAINBOW \(118\) into WINTER \(95\), 272 points for three VAULTs in one round/.test(text));
check('TROUGH alley (88, 129, 127, 344)', /The alley runs BASKET \(88\) into TROPICAL \(129\) into LAWYER \(127\), 344 points for three TROUGHs in one round/.test(text));
check('DOZEN alley (73, 62, 143, 278)', /The alley runs FINGER \(73\) into ROOF \(62\) into FOSTER \(143\), 278 points for three DOZENs in one round/.test(text));
check('SEVENTEEN alley (273, 496, 969, 1738)', /The alley runs ARCHER \(273\) into RIVIERA \(496\) into ARMCHAIR \(969\), 1738 points for three SEVENTEENs in one round/.test(text));
check('SLALOM alley (2906, 5526, 7772, 16204)', /The alley runs ROTATOR \(2906\) into REPAPER \(5526\) into REVIVER \(7772\), 16204 points for three Slaloms in one round/.test(text));
// Changed masters lists (the other four have no dedicated audit check;
// the total-count check + these cover them).
check('CHAPTER masters (670, 613, 686, 597)', /CHAPTER, GRAVITY, DISCOVER and PRODUCE are the masters of the four new levels \(670, 613, 686 and 597 points\)/.test(text));
check('BROKEN masters (588, 610, 599, 610)', /BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \(588, 610, 599 and 610 points\)/.test(text));
check('BOTHER masters (621, 566, 559, 632)', /BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \(621, 566, 559 and 632 points\)/.test(text));
check('ANGER masters (559, 566, 599, 573)', /ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \(559, 566, 599 and 573 points\)/.test(text));
// Stale guards for every v74 form that changed.
check('no stale THREE-PAIR meets 47 of 65', !/it meets 47 of the other 65 mechanics/.test(text));
check('no stale DALE meets 41 of 65', !/it meets 41 of the other 65 mechanics/.test(text));
check('no stale KNOLL meets 41 of 65', !/it meets 41 of the other 65 mechanics/.test(text));
check('no stale ZIGZAG meets 38 of 65', !/it meets 38 of the other 65 mechanics/.test(text));
check('no stale SLALOM meets 34 of 65', !/it meets 34 of the other 65 mechanics/.test(text));
check('no stale SWITCHBACK meets 36 of 65', !/it meets 36 of the other 65 mechanics/.test(text));
check('no stale AURORA meets 43 of 65', !/it meets 43 of the other 65 mechanics/.test(text));
check('no stale ARIA meets 56 of 65', !/it meets 56 of the other 65 mechanics/.test(text));
check('no stale ING meets 35 of 65', !/it meets 35 of the other 65 mechanics/.test(text));
check('no stale ASCENT meets 39 of 65', !/it meets 39 of the other 65 mechanics/.test(text));
check('no stale KNOLL never-meets (no ER)', !/it never meets CREST, DALE, DOUBLE, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('no stale ZIGZAG never-meets (no ER)', !/it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('no stale SWITCHBACK never-meets (no ER)', !/it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM or ASCENT/.test(text));
check('no stale AURORA never-meets (no ER)', !/it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, EDGE, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ING never-meets (no ER)', !/it never meets ARIA, ASCENT, AURORA, DALE, DECADE, EIGHTEEN, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));
check('no stale SLALOM masters (993, 1240, 839, 726)', !/SEAWATER, SEAFARER, WHENEVER and WHATEVER are the masters of the four new levels \(993, 1240, 839 and 726 points\)/.test(text));
check('no stale ASCENT masters (2316, 1375, 1318)', !/STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \(2316, 1375 and 1318 points\)/.test(text));
check('no stale THORN masters (553, 573, 682, 588)', !/\(553, 573, 682 and 588 points\)/.test(text));
check('no stale CHAPTER masters (613, 576, 624, 597)', !/CHAPTER, GRAVITY, DISCOVER and PRODUCE are the masters of the four new levels \(613, 576, 624 and 597 points\)/.test(text));
check('no stale BROKEN masters (588, 573, 566, 610)', !/BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \(588, 573, 566 and 610 points\)/.test(text));
check('no stale BOTHER masters (581, 566, 559, 588)', !/BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \(581, 566, 559 and 588 points\)/.test(text));
check('no stale ANGER masters (539, 566, 566, 573)', !/ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \(539, 566, 566 and 573 points\)/.test(text));
check('no stale LETTER 55', !/LETTER is a LINK, a DOUBLE, a BRIDGE, a STRIDE and a TWO-PAIR at once \(55 points\)/.test(text));
check('no stale REDIVIDER 4602', !/REDIVIDER is a LINK, a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a GAP7, a TROUGH, a TWO-PAIR and a THREE-PAIR at once \(4602 points as a LINK value\)/.test(text));
check('no stale SEAWATER 329', !/SEAWATER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR and a SLALOM at once \(329 points as a LINK value\)/.test(text));
check('no stale SEAFARER 493', !/SEAFARER is a LINK, a DUET, a SANDWICH, an EDGE, a QUAD, a TWO-PAIR, a THREE-PAIR and a SLALOM at once \(493 points as a LINK value\)/.test(text));
check('no stale WHENEVER 226', !/WHENEVER is a LINK, a SANDWICH, a VAULT, a TRIPLE and a SLALOM at once \(226 points as a LINK value\)/.test(text));
check('no stale WHATEVER 151', !/WHATEVER is a LINK, a SANDWICH, a VAULT and a SLALOM at once \(151 points as a LINK value\)/.test(text));
check('no stale DEFENDER 583', !/DEFENDER is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a FORTNIGHT, a TRIPLE and an ASCENT at once \(583 points as a LINK value\)/.test(text));
check('no stale MASTER 39', !/MASTER is a LINK, a VAULT and a TROUGH at once \(39 points\)/.test(text));
check('no stale CHAPTER 76', !/CHAPTER is a RANGE and a QUARTER at once \(76 points as a LINK value\)/.test(text));
check('no stale LUMBER 49', !/LUMBER is a STRIDE and a DALE at once \(49 points\)/.test(text));
check('no stale FINGER 49', !/FINGER is a DOZEN, a LINK and a DALE at once \(49 points\)/.test(text));
check('no stale BOTHER 54', !/BOTHER is a SWEET, a LINK and a DALE at once \(54 points\)/.test(text));
check('no stale ANGER 26', !/ANGER is a SEVENTEEN, a LINK and a DALE at once \(26 points\)/.test(text));
check('no stale ARCHER 182', !/ARCHER is a LINK, a WAVE, a CLUSTER, a TRIO, a RANGE and a SEVENTEEN at once \(182 points in the alley\)/.test(text));
check('no stale ASCENT alley 2223', !/The alley runs STUDIOUS \(1211\) into STUFFED \(172\) into DEFENDER \(840\), 2223 points for three Ascents in one round/.test(text));
check('no stale VAULT alley 220', !/The alley runs MASTER \(39\) into RAINBOW \(118\) into WINTER \(63\), 220 points for three VAULTs in one round/.test(text));
check('no stale TROUGH alley 230', !/The alley runs BASKET \(59\) into TROPICAL \(86\) into LAWYER \(85\), 230 points for three TROUGHs in one round/.test(text));
check('no stale DOZEN alley 206', !/The alley runs FINGER \(49\) into ROOF \(62\) into FOSTER \(95\), 206 points for three DOZENs in one round/.test(text));
check('no stale SEVENTEEN alley 1647', !/The alley runs ARCHER \(182\) into RIVIERA \(496\) into ARMCHAIR \(969\), 1647 points for three SEVENTEENs in one round/.test(text));
check('no stale SLALOM alley 10804', !/The alley runs ROTATOR \(1938\) into REPAPER \(3684\) into REVIVER \(5182\), 10804 points for three Slaloms in one round/.test(text));



// 20. ED paragraph census + masters + alley + changed sentences.
// Values engine-forged (forge-v76.mjs + crosscheck-ed-sentences-v76.mjs:
// 6 ED sentences, 0 mismatches; ED alley ADDRESSED 1096 > DEVELOPED 2828 >
// DEIFIED 7174 = 11098, exact arithmetic search over 175,560 ordered
// triples, seq-verified).
check('ED paragraph says 57 words', /57 words in the dictionary end in -ED/.test(text));
check('ED paragraph says 0 bare', /0 of them is ED-and-nothing-else/.test(text));
check('ED masters listed (7973, 4006, 2143)', /DEIFIED, DEVELOPED and ADDRESSED are the masters of the three new levels \(7973, 4006 and 2143 points\)/.test(text));
check('ED alley (1096, 2828, 7174, 11098)', /The alley runs ADDRESSED \(1096\) into DEVELOPED \(2828\) into DEIFIED \(7174\), 11098 points for three EDs in one round/.test(text));
check('ED new-master LINKs (4982, 2337, 1096)', /DEIFIED is a LINK, a LOOP, a MIRROR, a DUET, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a CREST, a TWO-PAIR, a THREE-PAIR, an ARIA and an ED at once \(4982 points as a LINK value\)/.test(text) && /DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and an ED at once \(2337 points as a LINK value\)/.test(text) && /ADDRESSED is a LINK, a DOUBLE, a TWIN, a CLUSTER, a BRIDGE, a PENTA, a SPAN, a TRIPLE, a TWO-PAIR and an ED at once \(1096 points as a LINK value\)/.test(text));
check('ED meets 43 of the other 77', /it meets 43 of the other 77 mechanics/.test(text));
check('ED never-meets list gains US', /it never meets AGE, AL, AR, AURORA, BOUND, DALE, DRY, ELEVEN, ER, EST, ET, GAP6, IC, INE, ING, LY, OR, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, US, VALLEY or ZIGZAG/.test(text));
check('Scoring lists ED', /an ED pays ×1\.5/.test(text));
// Changed tag sentences (all LINK form, ED appended).
check('DEED 442 with ED', /DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND, a BRIDGE, a TWO-PAIR and an ED at once \(442 points\)/.test(text));
check('VEXED 355 with ED', /VEXED is a LINK, a WEAVE, a SANDWICH, a DIP, an EIGHTEEN, a KNOLL and an ED at once \(355 points as a LINK value\)/.test(text));
check('WICKED 176 with ED', /WICKED is a LINK, a DIP, a NINETEEN, a KNOLL and an ED at once \(176 points as a LINK value\)/.test(text));
// Changed alleys.
check('ASCENT alley (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \(1816\) into STUFFED \(257\) into DEFENDER \(1259\), 3332 points for three Ascents in one round/.test(text));
// Stale guards for every v75 form that changed.
check('no stale THREE-PAIR meets 48 of 66', !/it meets 48 of the other 66 mechanics/.test(text));
check('no stale DALE meets 42 of 66', !/it meets 42 of the other 66 mechanics/.test(text));
check('no stale KNOLL meets 41 of 66', !/it meets 41 of the other 66 mechanics/.test(text));
check('no stale ZIGZAG meets 38 of 66', !/it meets 38 of the other 66 mechanics/.test(text));
check('no stale SLALOM meets 35 of 66', !/it meets 35 of the other 66 mechanics/.test(text));
check('no stale SWITCHBACK meets 36 of 66', !/it meets 36 of the other 66 mechanics/.test(text));
check('no stale AURORA meets 43 of 66', !/it meets 43 of the other 66 mechanics/.test(text));
check('no stale ARIA meets 57 of 66', !/it meets 57 of the other 66 mechanics/.test(text));
check('no stale ING meets 35 of 66', !/it meets 35 of the other 66 mechanics/.test(text));
check('no stale ASCENT meets 40 of 66', !/it meets 40 of the other 66 mechanics/.test(text));
check('no stale ER meets 44 of 66', !/it meets 44 of the other 66 mechanics/.test(text));
check('no stale DALE never-meets (no ED)', !/it never meets CREST, DIP, DOUBLE, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('no stale ZIGZAG never-meets (no ED)', !/it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('no stale SLALOM never-meets (no ED)', !/it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));
check('no stale SWITCHBACK never-meets (no ED)', !/it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT or ER/.test(text));
check('no stale AURORA never-meets (no ED)', !/it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ING never-meets (no ED)', !/it never meets ARIA, ASCENT, AURORA, DALE, DECADE, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));
check('no stale ER never-meets (no ED)', !/it never meets AURORA, CHOIR, CREST, DIP, DRY, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));
check('no stale DEED 295', !/DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND, a BRIDGE and a TWO-PAIR at once \(295 points\)/.test(text));
check('no stale DEVELOPED 1558', !/DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST and a TRIPLE at once \(1558 points as a LINK value\)/.test(text));
check('no stale VEXED 237', !/VEXED is a LINK, a WEAVE, a SANDWICH, a DIP, an EIGHTEEN and a KNOLL at once \(237 points as a LINK value\)/.test(text));
check('no stale WICKED 117', !/WICKED is a LINK, a DIP, a NINETEEN and a KNOLL at once \(117 points as a LINK value\)/.test(text));
check('no stale ASCENT alley 2642', !/The alley runs STUDIOUS \(1211\) into STUFFED \(172\) into DEFENDER \(1259\), 2642 points for three Ascents in one round/.test(text));
check('no stale campaign 302', !/Campaign\*\* — 302 themed levels/.test(text));
check('no stale 166 badges', !/166 badges to earn/.test(text));
check('no stale 498 forge words', !/rotating through 498 forge words/.test(text));



// 21. LY paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v77.mjs + crosscheck-ly-sentences-v77.mjs:
// 4 LY sentences, 0 mismatches; LY alley ACTUALLY 729 > FIREFLY 321 >
// WOOLLY 446 = 1496, exact arithmetic search over 63,960 ordered
// triples, seq-verified; no all-LINK LY alley exists).
check('LY paragraph says 41 words', /41 words in the dictionary end in -LY/.test(text));
check('LY paragraph says 0 bare', /0 of them is LY-and-nothing-else/.test(text));
check('LY masters listed (1593, 1336, 1057)', /ACTUALLY, WOOLLY and LOUDLY are the masters of the three new levels \(1593, 1336 and 1057 points\)/.test(text));
check('LY alley (729, 321, 446, 1496)', /The alley runs ACTUALLY \(729\) into FIREFLY \(321\) into WOOLLY \(446\), 1496 points for three LYs in one round/.test(text));
check('LY new-master LINKs (729, 557, 372)', /ACTUALLY is a LINK, a DOUBLE, a DUET, a CLUSTER, a TRIO, a STUMBLE, a TWENTYFOUR, a TWO-PAIR and an LY at once \(729 points as a LINK value\)/.test(text) && /WOOLLY is a LINK, a DOUBLE, a VALLEY, a UNISON, a TWIN, a CLUSTER, a GAP, a TWO-PAIR and an LY at once \(557 points as a LINK value\)/.test(text) && /LOUDLY is a LINK, a DUET, a CLUSTER, a TRIO, a STUMBLE, a BAKER, a DALE and an LY at once \(372 points as a LINK value\)/.test(text));
check('LY meets 31 of the other 77', /it meets 31 of the other 77 mechanics/.test(text));
check('LY never-meets list gains US', /it never meets ARIA, AGE, AL, AR, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, MIRROR, OR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, US, VAULT, WEAVE or ZIGZAG/.test(text));
check('Scoring lists LY', /an LY pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, LY appended in engine order).
check('KINDLY 154 with LY', /KINDLY is a LINK, a CLUSTER, a TROUGH, a FORTNIGHT and an LY at once \(154 points as a LINK value\)/.test(text));
check('DAILY 128 with LY (alley marginal)', /DAILY is a LINK, a VALLEY, a DUET, a TWENTYONE and an LY at once \(128 points in the alley\)/.test(text));
// Changed alleys.
check('TRIO alley (99, 173, 159, 431)', /The alley runs GLOBAL \(99\) into LIKELY \(173\) into LIVELY \(159\), 431 points for three TRIOs in one round/.test(text));
check('TWENTYONE alley (69, 108, 128, 305)', /The alley runs DONKEY \(69\) into YIELD \(108\) into DAILY \(128\), 305 points for three TWENTYONEs in one round/.test(text));
// Stale guards for every v76 form that changed.
check('no stale THREE-PAIR meets 49 of 68', !/it meets 49 of the other 69 mechanics/.test(text));
check('no stale DALE meets 43 of 68', !/it meets 43 of the other 69 mechanics/.test(text));
check('no stale KNOLL meets 42 of 68', !/it meets 42 of the other 69 mechanics/.test(text));
check('no stale ZIGZAG meets 39 of 68', !/it meets 39 of the other 69 mechanics/.test(text));
check('no stale SLALOM meets 35 of 68', !/it meets 35 of the other 69 mechanics/.test(text));
check('no stale SWITCHBACK meets 37 of 68', !/it meets 37 of the other 69 mechanics/.test(text));
check('no stale AURORA meets 44 of 68', !/it meets 44 of the other 69 mechanics/.test(text));
check('no stale ARIA meets 59 of 68', !/it meets 59 of the other 69 mechanics/.test(text));
check('no stale ING meets 35 of 68', !/it meets 35 of the other 69 mechanics/.test(text));
check('no stale ASCENT meets 41 of 68', !/it meets 41 of the other 69 mechanics/.test(text));
check('no stale ER meets 44 of 68', !/it meets 44 of the other 69 mechanics/.test(text));
check('no stale ED meets 43 of 68', !/it meets 43 of the other 69 mechanics/.test(text));
check('no stale THREE-PAIR never-meets (no AGE)', !/it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));
check('no stale KNOLL never-meets (no AGE)', !/it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('no stale ZIGZAG never-meets (no AGE)', !/it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('no stale SLALOM never-meets (no AGE)', !/it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));
check('no stale SWITCHBACK never-meets (no AGE)', !/it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED/.test(text));
check('no stale AURORA never-meets (no AGE)', !/it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ARIA never-meets (no AGE)', !/it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));
check('no stale ING never-meets (no AGE)', !/it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));
check('no stale ASCENT never-meets (no AGE)', !/it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));
check('no stale ER never-meets (no AGE)', !/it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));
check('no stale ED never-meets (no AGE)', !/it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));
check('no stale KINDLY 103', !/KINDLY is a LINK, a TROUGH, a CLUSTER and a FORTNIGHT at once \(103 points as a LINK value\)/.test(text));
check('no stale DAILY 85', !/DAILY is a LINK, a VALLEY, a DUET and a TWENTYONE at once \(85 points in the alley\)/.test(text));
check('no stale TRIO alley 265 (GLOBAL 44)', !/The alley runs GLOBAL \(44\) into LIKELY \(115\) into LIVELY \(106\), 265 points for three TRIOs in one round/.test(text));
check('no stale TWENTYONE alley 262', !/The alley runs DONKEY \(69\) into YIELD \(108\) into DAILY \(85\), 262 points for three TWENTYONEs in one round/.test(text));
check('no stale DALE masters (1038, 937, 1129, 1300)', !/ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \(1038, 937, 1129 and 1300 points\)/.test(text));
check('no stale campaign 305', !/Campaign\*\* — 305 themed levels/.test(text));
check('no stale campaign 308', !/Campaign\*\* — 308 themed levels/.test(text));
check('no stale 168 badges', !/168 badges to earn/.test(text));
check('no stale 170 badges', !/170 badges to earn/.test(text));
check('no stale 499 forge words', !/rotating through 499 forge words/.test(text));
check('no stale 502 forge words', !/rotating through 502 forge words/.test(text));


// 22. AGE paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v78.mjs + crosscheck-age-sentences-v78.mjs:
// 4 AGE sentences, 0 mismatches; AGE alley COURAGE 182 > ENGAGE 719 >
// ENCOURAGE 2524 = 3425, exact arithmetic search over 24,360 valid
// triples, seq-verified; best all-LINK is the same triple).
check('AGE paragraph says 30 words', /30 words in the dictionary end in -AGE/.test(text));
check('AGE paragraph says 0 bare', /0 of them is AGE-and-nothing-else/.test(text));
check('AGE masters listed (2022, 1509, 1392)', /AVERAGE, LANGUAGE and ENGAGE are the masters of the three new levels \(2022, 1509 and 1392 points\)/.test(text));
check('AGE alley (182, 719, 2524, 3425)', /The alley runs COURAGE \(182\) into ENGAGE \(719\) into ENCOURAGE \(2524\), 3425 points for three AGEs in one round/.test(text));
check('AGE new-master LINKs (1015, 673, 595)', /AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once \(1015 points as a LINK value\)/.test(text) && /LANGUAGE is a LINK, a WAVE, a DUET, a BRIDGE, a TRIO, a BOUND, a TWO-PAIR, a SWITCHBACK and an AGE at once \(673 points as a LINK value\)/.test(text) && /ENGAGE is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR, an AURORA and an AGE at once \(595 points as a LINK value\)/.test(text));
check('AGE meets 30 of the other 77', /it meets 30 of the other 77 mechanics/.test(text));
check('AGE never-meets list gains US', /it never meets AL, AR, ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, EST, ET, GAP6, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, US, VALLEY or VAULT/.test(text));
check('Scoring lists AGE', /an AGE pays ×1\.5/.test(text));
// Stale guards for every v77 form that changed.
check('no stale other 69 mechanics', (text.match(/other 69 mechanics/g) || []).length === 0);
check('no stale AVERAGE 677 (without AGE)', !/AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA and an ARIA at once \(677 points as a LINK value\)/.test(text));
check('no stale ENCOURAGE 779 (without AGE)', !/ENCOURAGE is a LINK, a DUET, a BOOKEND, a GAP7, a ZIGZAG, an AURORA and an ARIA at once \(779 points as a LINK value\)/.test(text));
check('no stale GAP7 alley 5302', !/The alley runs EVAPORATE \(2045\) into ENCOURAGE \(943\) into ELABORATE \(2314\), 5302 points for three GAP7s in one round/.test(text));
check('no stale TWO-PAIR alley 837', !/The alley runs ACCESS \(206\) into SENSE \(60\) into ENGAGE \(571\), 837 points for three TWO-PAIRs in one round/.test(text));
check('no stale ENCOURAGE masters 1669', !/\(2399, 2399, 3568 and 1669 points\)/.test(text));
check('no stale VINTAGE masters 589', !/TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels \(573, 646, 642 and 589 points\)/.test(text));


// 23. IC paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v79.mjs + crosscheck-ic-sentences-v79.mjs:
// 9 IC sentences, 0 mismatches; IC alley TECTONIC 538 > CLINIC 600 >
// CIVIC 1727 = 2865, exact arithmetic search over 29,760 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('IC paragraph says 32 words', /32 words in the dictionary end in -IC/.test(text));
check('IC paragraph says 0 bare', /0 of them is IC-and-nothing-else/.test(text));
check('IC masters listed (1307, 1243, 1243)', /TECTONIC, CLINIC and CRITIC are the masters of the three new levels \(1307, 1243 and 1243 points\)/.test(text));
check('IC alley (538, 600, 1727, 2865)', /The alley runs TECTONIC \(538\) into CLINIC \(600\) into CIVIC \(1727\), 2865 points for three ICs in one round/.test(text));
check('IC new-master LINKs (538, 495, 495)', /TECTONIC is a LINK, a BRIDGE, a DIP, a QUAD, a SEVENTEEN, a TWO-PAIR, a KNOLL and an IC at once \(538 points as a LINK value\)/.test(text) && /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \(495 points as a LINK value\)/.test(text) && /CRITIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \(495 points as a LINK value\)/.test(text));
check('IC meets 30 of the other 77', /it meets 30 of the other 77 mechanics/.test(text));
check('IC never-meets list gains US', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, INE, ING, LY, OR, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, US, VALLEY, VAULT or ZIGZAG/.test(text));
check('Scoring lists IC', /an IC pays ×1\.5/.test(text));
// Changed tag sentences (LINK form unless noted, x1.5).
check('CIVIC 2299 with IC', /CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TWO-PAIR and an IC at once \(2299 points as a level master\)/.test(text));
check('CLINIC 495 with IC', /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \(495 points as a LINK value\)/.test(text));
check('GARLIC 649 with IC', /GARLIC is a LINK, a DIP, a LEAP, a KNOLL and an IC at once \(649 points as a level master\)/.test(text));
check('LOGIC 79 with IC', /LOGIC is a WAVE, a WEAVE, a CREST, a STRETCH and an IC at once \(79 points\)/.test(text));
check('PLASTIC 89 with IC', /PLASTIC is a LINK, a BAKER, a KNOLL and an IC at once \(89 points\)/.test(text));
check('SEISMIC 364 with IC', /SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR, a KNOLL and an IC at once \(364 points in the alley\)/.test(text));
check('STATIC 88 with IC', /STATIC is a LINK, a SANDWICH, a CREST, a SWEET and an IC at once \(88 points as a LINK value\)/.test(text));
check('TRAGIC 66 with IC', /TRAGIC is a LINK, a SEVENTEEN, a KNOLL and an IC at once \(66 points\)/.test(text));
check('VOLCANIC 299 with IC', /VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN, a KNOLL and an IC at once \(299 points as a LINK value\)/.test(text));
// Changed alleys.
check('BOOKEND alley (334, 600, 714, 1648)', /The alley runs CLASSIC \(334\) into CLINIC \(600\) into CRITIC \(714\), 1648 points for three BOOKENDs in one round/.test(text));
check('SWEET alley (369, 364, 142, 875)', /The alley runs CURIOUS \(369\) into SEISMIC \(364\) into CHAOS \(142\), 875 points for three SWEETs in one round/.test(text));
// Changed masters lists (IC gains).
check('PLANE masters (569, 649, 599, 579)', /\(569, 649, 599 and 579 points\)/.test(text));
check('PLASTIC masters (634, 546, 597, 533)', /PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels \(634, 546, 597 and 533 points\)/.test(text));
check('ANGER masters (559, 566, 599, 573)', /ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \(559, 566, 599 and 573 points\)/.test(text));
// Stale guards for every v78 form that changed.
check('no stale CLINIC 165', !/CLINIC is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST and a TWO-PAIR at once \(165 points as a LINK value\)/.test(text));
check('no stale CIVIC 1699', !/CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TWO-PAIR at once \(1699 points as a level master\)/.test(text));
check('no stale GARLIC 599', !/GARLIC is a LINK, a DIP, a LEAP and a KNOLL at once \(599 points as a level master\)/.test(text));
check('no stale LOGIC 53', !/LOGIC is a WAVE, a WEAVE, a CREST and a STRETCH at once \(53 points\)/.test(text));
check('no stale PLASTIC 59', !/PLASTIC is a BAKER, a LINK and a KNOLL at once \(59 points\)/.test(text));
check('no stale SEISMIC 243', !/SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR and a KNOLL at once \(243 points in the alley\)/.test(text));
check('no stale STATIC 59', !/STATIC is a LINK, a SANDWICH, a CREST and a SWEET at once \(59 points as a LINK value\)/.test(text));
check('no stale TRAGIC 44', !/TRAGIC is a SEVENTEEN, a LINK and a KNOLL at once \(44 points\)/.test(text));
check('no stale VOLCANIC 199', !/VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN and a KNOLL at once \(199 points as a LINK value\)/.test(text));
check('no stale BOOKEND alley 1099', !/The alley runs CLASSIC \(223\) into CLINIC \(400\) into CRITIC \(476\), 1099 points for three BOOKENDs in one round/.test(text));
check('no stale SWEET alley 631', !/The alley runs CURIOUS \(246\) into SEISMIC \(243\) into CHAOS \(142\), 631 points for three SWEETs in one round/.test(text));
check('no stale PLANE masters (569, 599, 599, 579)', !/\(569, 599, 599 and 579 points\)/.test(text));
check('no stale PLASTIC masters (589, 546, 597, 533)', !/PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels \(589, 546, 597 and 533 points\)/.test(text));
check('no stale ANGER masters (559, 566, 566, 573)', !/ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \(559, 566, 566 and 573 points\)/.test(text));
check('no stale campaign 311', !/Campaign\*\* — 311 themed levels/.test(text));
check('no stale 172 badges', !/172 badges to earn/.test(text));
check('no stale 505 forge words', !/rotating through 505 forge words/.test(text));


// 24. EST paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v80.mjs + crosscheck-est-sentences-v80.mjs:
// 4 EST sentences, 0 mismatches; EST alley PEST 35 > TEST 127 >
// TEMPEST 1299 = 1461, exact arithmetic search over 13,800 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('EST paragraph says 25 words', /25 words in the dictionary end in -EST/.test(text));
check('EST paragraph says 0 bare', /0 of them is EST-and-nothing-else/.test(text));
check('EST masters listed (1402, 904, 879)', /TEMPEST, GREATEST and CONQUEST are the masters of the three new levels \(1402, 904 and 879 points\)/.test(text));
check('EST alley (35, 127, 1299, 1461)', /The alley runs PEST \(35\) into TEST \(127\) into TEMPEST \(1299\), 1461 points for three ESTs in one round/.test(text));
check('EST new-master LINKs (601, 269, 252)', /TEMPEST is a LOOP, a BOOKEND, a BRIDGE, a PENTA, a TROUGH, a TWO-PAIR and an EST at once \(601 points as a LINK value\)/.test(text) && /GREATEST is a LINK, a DUET, a BRIDGE, a RANGE, a BAKER, a TWO-PAIR and an EST at once \(269 points as a LINK value\)/.test(text) && /CONQUEST is a LINK, a DUET, a RANGE, a SEVENTEEN and an EST at once \(252 points as a LINK value\)/.test(text));
check('EST meets 27 of the other 77', /it meets 27 of the other 77 mechanics/.test(text));
check('EST never-meets list gains US', /it never meets AGE, AL, AR, ARIA, ASCENT, AURORA, CHOIR, CLUSTER, CREST, DECADE, DIP, DRY, ED, ER, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, OR, PEAK, QUARTER, QUINTET, RAVINE, REACH, SLALOM, SLIDE, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIO, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, US, VAULT, WAVE, WEAVE or ZIGZAG/.test(text));
check('Scoring lists EST', /an EST pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, x1.5).
check('HONEST 66 with EST', /HONEST is a LINK, a DOZEN, a DALE and an EST at once \(66 points\)/.test(text));
// Changed masters lists (EST gains).
check('BROKEN masters (588, 610, 599, 610)', /BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \(588, 610, 599 and 610 points\)/.test(text));
// Stale guards for every v79 form that changed.
check('no stale other 70 mechanics', (text.match(/other 70 mechanics/g) || []).length === 0);
check('no stale HONEST 44', !/HONEST is a DOZEN, a LINK and a DALE at once \(44 points\)/.test(text));
check('no stale BROKEN masters (588, 610, 566, 610)', !/BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels \(588, 610, 566 and 610 points\)/.test(text));
check('no stale BEST (without EST)', !/BEST is a LADDER, a STAIR and an EIGHTEEN\./.test(text));
check('no stale campaign 314', !/Campaign\*\* — 314 themed levels/.test(text));
check('no stale 174 badges', !/174 badges to earn/.test(text));
check('no stale 508 forge words', !/rotating through 508 forge words/.test(text));


// Section 25: INE.
check('INE paragraph (31 words, 0 bare)', /31 words in the dictionary end in -INE.{0,80}0 of them is INE-and-nothing-else/.test(text));
check('INE masters (3452, 1397, 1375)', /EXAMINE, MAGAZINE and MEDICINE are the masters of the three new levels \(3452, 1397 and 1375 points\)/.test(text));
check('INE new-word LINKs (1968, 598, 583)', /EXAMINE is a LOOP, a WAVE, a WEAVE, a BOOKEND, a PENTA, a ZIGZAG, an AURORA, an ARIA and an INE at once \(1968 points as a LINK value\)/.test(text) && /MAGAZINE is a LINK, a WAVE, a WEAVE, a SANDWICH, a REACH, a SWITCHBACK and an INE at once \(598 points as a LINK value\)/.test(text) && /MEDICINE is a LINK, a WEAVE, a SANDWICH, a PENTA, a RAVINE, a REACH, a TWO-PAIR and an INE at once \(583 points as a LINK value\)/.test(text));
check('INE alley (79, 630, 4252, 4961)', /The alley runs MINE \(79\) into ENGINE \(630\) into EXAMINE \(4252\), 4961 points for three INEs in one round/.test(text));
check('INE meets 35 of the other 77', /it meets 35 of the other 77 mechanics/.test(text));
check('INE never-meets list (42)', /it never meets AGE, AL, AR, CHOIR, DALE, DOZEN, DRY, ED, ER, EST, ET, GAP6, GAP7, IC, ING, LY, MIRROR, NINETEEN, OR, QUINTET, RANGE, SLALOM, SLIDE, SPAN, STAIR, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, US, VALLEY or VAULT/.test(text));
check('scoring list: INE pays x1.5 after EST', /an EST pays \u00d71.5; an INE pays \u00d71.5/.test(text));
check('overview: 335 levels, Calculus/Caesious/Aqueous', /335 themed levels/.test(text) && /Calculus, Caesious, Aqueous, Grand Forge/.test(text));
check('overview: 529 forge words', /rotating through 529 forge words/.test(text));
check('overview: 188 badges', /188 badges to earn/.test(text));
check('changed tag sentence: VALENTINE 390', /VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR, a SWITCHBACK and an INE at once \(390 points as a LINK value\)/.test(text));
check('changed tag sentence: MACHINE 113', /MACHINE is a LINK, a REACH, a KNOLL and an INE at once \(113 points\)/.test(text));
check('changed tag sentence: SHINE 53', /SHINE is a LINK, a FORTNIGHT, a KNOLL and an INE at once \(53 points\)/.test(text));
check('changed masters list: VALENTINE 1084', /VALENTINE, GARDENING and VEGETABLE are the masters of the three new levels \(1084, 1669 and 987 points\)/.test(text));
check('changed masters list: MACHINE 670', /\(670, 597, 766 and 745 points\)/.test(text));
check('changed masters list: SHINE 579', /FORECAST, SHORE, SLOPE and SHINE are the masters of the four new levels \(615, 553, 546 and 579 points\)/.test(text));
check('no stale other 71', !/other 71 mechanics/.test(text));
check('no stale other 72', !/other 72 mechanics/.test(text));
check('no stale other 73', !/other 73 mechanics/.test(text));
check('no stale other 74', !/other 74 mechanics/.test(text));
check('no stale other 75', !/other 75 mechanics/.test(text));
check('no stale other 76', !/other 76 mechanics/.test(text));
check('no stale VALENTINE 260', !/VALENTINE is a LINK, a BRIDGE, a QUAD, a SEVENTEEN, a TWO-PAIR and a SWITCHBACK at once \(260 points as a LINK value\)/.test(text));
check('no stale MACHINE 76', !/MACHINE is a LINK, a REACH and a KNOLL at once \(76 points\)/.test(text));
check('no stale SHINE 35', !/SHINE is a LINK, a FORTNIGHT and a KNOLL at once \(35 points\)/.test(text));
check('no stale REACH alley 331', !/The alley runs MACHINE \(76\) into ELM \(20\) into MEGAPHONE \(235\), 331 points for three REACHs in one round/.test(text));
check('no stale campaign 320', !/Campaign\*\* \u2014 320 themed levels/.test(text));
check('no stale campaign 323', !/Campaign\*\* \u2014 323 themed levels/.test(text));
check('no stale campaign 326', !/Campaign\*\* \u2014 326 themed levels/.test(text));
check('no stale campaign 329', !/Campaign\*\* \u2014 329 themed levels/.test(text));
check('no stale campaign 332', !/Campaign\*\* \u2014 332 themed levels/.test(text));
check('no stale 178 badges', !/178 badges to earn/.test(text));
check('no stale 180 badges', !/180 badges to earn/.test(text));
check('no stale 182 badges', !/182 badges to earn/.test(text));
check('no stale 184 badges', !/184 badges to earn/.test(text));
check('no stale 186 badges', !/186 badges to earn/.test(text));
check('no stale 514 forge words', !/rotating through 514 forge words/.test(text));
check('no stale 517 forge words', !/rotating through 517 forge words/.test(text));
check('no stale 520 forge words', !/rotating through 520 forge words/.test(text));
check('no stale 523 forge words', !/rotating through 523 forge words/.test(text));
check('no stale 526 forge words', !/rotating through 526 forge words/.test(text));



// Section 26: OR.
// Values engine-forged (forge-v82.mjs + crosscheck-or-sentences-v82.mjs:
// 4 OR sentences, 0 mismatches; OR alley PHOSPHOR 807 > ROTOR 907 >
// ROTATOR 4185 = 5899, exact arithmetic search over 262,080 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('OR paragraph (65 words, 0 bare)', /65 words in the dictionary end in -OR.{0,80}0 of them is OR-and-nothing-else/.test(text));
check('OR masters (4859, 1711, 1624)', /ROTATOR, PHOSPHOR and ROTOR are the masters of the three new levels \(4859, 1711 and 1624 points\)/.test(text));
check('OR new-word LINKs (2906, 807, 750)', /ROTATOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR, a SLALOM and an OR at once \(2906 points as a LINK value\)/.test(text) && /PHOSPHOR is a LINK, a CLUSTER, a GAP, a TRIO, a TROUGH, a TWO-PAIR, a THREE-PAIR and an OR at once \(807 points as a LINK value\)/.test(text) && /ROTOR is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an OR at once \(750 points as a LINK value\)/.test(text));
check('OR alley (807, 907, 4185, 5899)', /The alley runs PHOSPHOR \(807\) into ROTOR \(907\) into ROTATOR \(4185\), 5899 points for three ORs in one round/.test(text));
check('OR meets 40 of the other 77', /it meets 40 of the other 77 mechanics/.test(text));
check('OR never-meets list (37)', /it never meets AGE, AL, AR, ASCENT, AURORA, BOUND, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SPAN, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, US or ZIGZAG/.test(text));
check('scoring list: OR pays x1.5 after INE', /an INE pays \u00d71.5; an OR pays \u00d71.5/.test(text));
check('changed tag sentence: PROFESSOR 568', /PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR, a THREE-PAIR and an OR at once \(568 points as a LINK value\)/.test(text));
check('changed tag sentence: ADVISOR 89', /ADVISOR is a LINK, a RANGE, a SEVENTEEN and an OR at once \(89 points as a LINK value\)/.test(text));
check('changed tag sentence: EQUATOR 194', /EQUATOR is a DUET, a RANGE, a BAKER, an ARIA and an OR at once \(194 points\)/.test(text));
check('changed tag sentence: AVIATOR 273', /AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN, an ARIA and an OR at once \(273 points as a LINK value\)/.test(text));
check('changed alley: RANGE (89, 85, 61, 235)', /The alley runs ADVISOR \(89\) into DISCOVERY \(85\) into BLUSTERY \(61\), 235 points for three RANGEs in one round/.test(text));
check('changed alley: SLALOM (2906, 5526, 7772, 16204)', /The alley runs ROTATOR \(2906\) into REPAPER \(5526\) into REVIVER \(7772\), 16204 points for three Slaloms in one round/.test(text));
check('changed masters list: PROFESSOR 1352', /STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels \(781, 1547, 731 and 1352 points\)/.test(text));
check('changed masters list: VENDOR 610 (PLANET 588)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \(621, 673, 588 and 610 points\)/.test(text));
check('changed masters list: WARRIOR 842', /WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \(842, 588, 544 and 676 points\)/.test(text));
check('no stale PROFESSOR 379', !/PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD, a GAP6, a TWO-PAIR and a THREE-PAIR at once \(379 points as a LINK value\)/.test(text));
check('no stale ADVISOR 59', !/ADVISOR is a RANGE and a SEVENTEEN at once \(59 points\)/.test(text));
check('no stale EQUATOR 130', !/EQUATOR is a DUET, a RANGE, a BAKER and an ARIA at once \(130 points\)/.test(text));
check('no stale AVIATOR 182', !/AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE, a SEVENTEEN and an ARIA at once \(182 points as a LINK value\)/.test(text));
check('no stale RANGE alley 205', !/The alley runs ADVISOR \(59\) into DISCOVERY \(85\) into BLUSTERY \(61\), 205 points for three RANGEs in one round/.test(text));
check('no stale SLALOM alley 15236', !/The alley runs ROTATOR \(1938\) into REPAPER \(5526\) into REVIVER \(7772\), 15236 points for three Slaloms in one round/.test(text));
check('no stale PROFESSOR masters 1068', !/STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels \(781, 1547, 731 and 1068 points\)/.test(text));
check('no stale VENDOR masters 573', !/ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \(621, 615, 559 and 573 points\)/.test(text));
check('no stale WARRIOR masters 728', !/WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels \(728, 559, 544 and 676 points\)/.test(text));



// Section 27: AR.
// Values engine-forged (forge-v83.mjs + crosscheck-ar-sentences-v83.mjs:
// 6 AR sentences, 0 mismatches; AR alley STREETCAR 1004 > RADAR 1088 >
// RACECAR 4384 = 6476, exact arithmetic search over 157,410 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('AR paragraph (55 words, 0 bare)', /55 words in the dictionary end in -AR.{0,80}0 of them is AR-and-nothing-else/.test(text));
check('AR masters (5067, 2006, 1115)', /RACECAR, STREETCAR and GRAMMAR are the masters of the three new levels \(5067, 2006 and 1115 points\)/.test(text));
check('AR new-word LINKs (3045, 1004, 410)', /RACECAR is a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a TROUGH, a TWO-PAIR, a THREE-PAIR and an AR at once \(3045 points as a LINK value\)/.test(text) && /STREETCAR is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a PENTA, a TWO-PAIR, a THREE-PAIR and an AR at once \(1004 points as a LINK value\)/.test(text) && /GRAMMAR is a LINK, a DOUBLE, a BRIDGE, a QUAD, an ELEVEN, a TWO-PAIR, a THREE-PAIR and an AR at once \(410 points as a LINK value\)/.test(text));
check('AR alley (1004, 1088, 4384, 6476)', /The alley runs STREETCAR \(1004\) into RADAR \(1088\) into RACECAR \(4384\), 6476 points for three ARs in one round/.test(text));
check('AR meets 35 of the other 77', /it meets 35 of the other 77 mechanics/.test(text));
check('AR never-meets list (42)', /it never meets AGE, AL, ARIA, ASCENT, AURORA, BAKER, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ER, EST, ET, GAP6, GAP7, IC, INE, ING, KNOLL, LY, NINETEEN, OR, PEAK, QUINTET, RAVINE, SLIDE, SPAN, STAIR, STRETCH, SWITCHBACK, TAIL, TRIPLE, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, US or ZIGZAG/.test(text));
check('scoring list: AR pays x1.5 after OR', /an OR pays \u00d71.5; an AR pays \u00d71.5/.test(text));
check('changed tag sentence: CROSSBAR 299', /CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER, a TWO-PAIR and an AR at once \(299 points as a LINK value\)/.test(text));
check('changed tag sentence: DREAR 89', /DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT, a DALE and an AR at once \(89 points as a LINK value\)/.test(text));
check('changed tag sentence: COSTAR 88', /COSTAR is a LINK, a STUMBLE, a QUARTER, a DALE and an AR at once \(88 points as a LINK value\)/.test(text));
check('no stale CROSSBAR 199', !/CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA, a QUARTER and a TWO-PAIR at once \(199 points as a LINK value\)/.test(text));
check('no stale DREAR 59', !/DREAR is a LINK, a DUET, a BRIDGE, a FORTNIGHT and a DALE at once \(59 points as a LINK value\)/.test(text));
check('no stale COSTAR 59', !/COSTAR is a LINK, a STUMBLE, a QUARTER and a DALE at once \(59 points as a LINK value\)/.test(text));



// Section 28: AL.
// Values engine-forged (forge-v84.mjs + crosscheck-al-sentences-v84.mjs:
// 5 AL sentences, 0 mismatches; AL alley REHEARSAL 1315 > LOCAL 251 >
// LOYAL 768 = 2334, exact arithmetic search over 830,490 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('AL paragraph (95 words, 0 bare)', /95 words in the dictionary end in -AL.{0,80}0 of them is AL-and-nothing-else/.test(text));
check('AL masters (2472, 1303, 1038)', /REHEARSAL, CELESTIAL and SEASONAL are the masters of the three new levels \(2472, 1303 and 1038 points\)/.test(text));
check('AL new-word LINKs (1315, 536, 359)', /REHEARSAL is a LINK, a DUET, a SANDWICH, a BRIDGE, a QUAD, a STRIDE, a TWO-PAIR, a THREE-PAIR, a SLALOM and an AL at once \(1315 points as a LINK value\)/.test(text) && /CELESTIAL is a LINK, a DUET, a SANDWICH, a PENTA, a RANGE, a STRETCH, a TWO-PAIR and an AL at once \(536 points as a LINK value\)/.test(text) && /SEASONAL is a LINK, a DUET, a BRIDGE, a TRIO, a TROUGH, a BOUND, a TWO-PAIR and an AL at once \(359 points as a LINK value\)/.test(text));
check('AL alley (1315, 251, 768, 2334)', /The alley runs REHEARSAL \(1315\) into LOCAL \(251\) into LOYAL \(768\), 2334 points for three ALs in one round/.test(text));
check('AL meets 33 of the other 77', /it meets 33 of the other 77 mechanics/.test(text));
check('AL never-meets list (44)', /it never meets AGE, AR, ASCENT, AURORA, BAKER, CREST, DIP, DOZEN, DRY, ED, EIGHTEEN, ER, EST, ET, FORTNIGHT, GAP6, GAP7, IC, INE, ING, KNOLL, LY, MIRROR, NINETEEN, OR, PEAK, QUARTER, QUINTET, RAVINE, SEVENTEEN, SLIDE, STAIR, SWEET, SWITCHBACK, TAIL, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, US or ZIGZAG/.test(text));
check('scoring list: AL pays x1.5 after AR', /an AR pays \u00d71.5; an AL pays \u00d71.5/.test(text));
check('changed tag sentence: GLOBAL 99 (x2)', (text.match(/GLOBAL is a LINK, a TRIO, a VAULT, a DALE and an AL at once \(99 points\)/g) || []).length === 2);
check('changed tag sentence: BENGAL 66', /BENGAL is a LINK, a DECADE, a DALE and an AL at once \(66 points\)/.test(text));
check('changed tag sentence: INTERNAL 659', /INTERNAL is a LINK, a TRIO, a SPAN, a RANGE and an AL at once \(659 points as a level master\)/.test(text));
check('changed tag sentence: HOSPITAL 673', /HOSPITAL is a LINK, a theme word, a LEAP, a RANGE and an AL at once \(673 points as a level master\)/.test(text));
check('changed alley: TRIO (99, 173, 159, 431)', /The alley runs GLOBAL \(99\) into LIKELY \(173\) into LIVELY \(159\), 431 points for three TRIOs in one round/.test(text));
check('changed alley: TROUGH (88, 129, 127, 344)', /The alley runs BASKET \(88\) into TROPICAL \(129\) into LAWYER \(127\), 344 points for three TROUGHs in one round/.test(text));
check('changed masters list: TRIO (599, 605, 766, 659)', /GLOBAL, GROCERY, HOMEWORK and INTERNAL are the masters of the four new levels \(599, 605, 766 and 659 points\)/.test(text));
check('changed masters list: LEAP (621, 673, 588, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \(621, 673, 588 and 610 points\)/.test(text));
check('changed masters list: DECADE (559, 573, 599, 1036)', /DESIGN, RADISH, BENGAL and DANDELION are the masters of the four new levels \(559, 573, 599 and 1036 points\)/.test(text));
check('no stale GLOBAL 66 (TRIO form)', !/GLOBAL is a TRIO, a VAULT and a DALE at once \(66 points\)/.test(text));
check('no stale GLOBAL 66 (LINK form)', !/GLOBAL is a LINK, a TRIO, a VAULT and a DALE at once \(66 points\)/.test(text));
check('no stale BENGAL 44', !/BENGAL is a DECADE, a LINK and a DALE at once \(44 points\)/.test(text));
check('no stale INTERNAL 606', !/INTERNAL is a LINK, a TRIO, a SPAN and a RANGE at once \(606 points as a level master\)/.test(text));
check('no stale HOSPITAL 615', !/HOSPITAL is a LINK, a theme word, a LEAP and a RANGE at once \(615 points as a level master\)/.test(text));
check('no stale TRIO alley 398', !/The alley runs GLOBAL \(66\) into LIKELY \(173\) into LIVELY \(159\), 398 points for three TRIOs in one round/.test(text));
check('no stale TROUGH alley 272', !/The alley runs BASKET \(59\) into TROPICAL \(86\) into LAWYER \(127\), 272 points for three TROUGHs in one round/.test(text));
check('no stale TRIO masters (566, 605, 766, 606)', !/\(566, 605, 766 and 606 points\)/.test(text));
check('no stale LEAP masters (621, 615, 559, 610)', !/\(621, 615, 559 and 610 points\)/.test(text));
check('no stale DECADE masters (559, 573, 566, 1036)', !/\(559, 573, 566 and 1036 points\)/.test(text));



// Section 29: ET.
// Values engine-forged (forge-v85.mjs + crosscheck-et-sentences-v85.mjs:
// 8 ET sentences, 0 mismatches; ET alley TRUMPET 401 > TENET 907 >
// TREBUCHET 1496 = 2804, exact arithmetic search over 274,560 ordered
// triples, seq-verified; best all-LINK is the same triple — all three
// are LINKs; #2 PAMPHLET > TENET > TREBUCHET 2742, no tie).
check('ET paragraph (66 words, 0 bare)', /66 words in the dictionary end in -ET.{0,80}0 of them is ET-and-nothing-else/.test(text));
check('ET masters (2058, 1624, 1101)', /TREBUCHET, TENET and TRUMPET are the masters of the three new levels \(2058, 1624 and 1101 points\)/.test(text));
check('ET new-word LINKs (1039, 750, 401)', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \(1039 points as a LINK value\)/.test(text) && /TENET is a LINK, a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TROUGH, a TWO-PAIR and an ET at once \(750 points as a LINK value\)/.test(text) && /TRUMPET is a LINK, a LOOP, a WAVE, a BOOKEND, a PENTA, a SLALOM and an ET at once \(401 points as a LINK value\)/.test(text));
check('ET alley (401, 907, 1496, 2804)', /The alley runs TRUMPET \(401\) into TENET \(907\) into TREBUCHET \(1496\), 2804 points for three ETs in one round/.test(text));
check('ET meets 41 of the other 77', /it meets 41 of the other 77 mechanics/.test(text));
check('ET never-meets list (36)', /it never meets AGE, AL, AR, ASCENT, AURORA, CREST, DIP, DRY, ED, ER, EST, GAP6, IC, INE, ING, KNOLL, LY, OR, PEAK, QUINTET, RAVINE, REACH, SLIDE, STRETCH, SWITCHBACK, TAIL, THREE-PAIR, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, US, VAULT or ZIGZAG/.test(text));
check('scoring list: ET pays x1.5 after AL', /an AL pays \u00d71.5; an ET pays \u00d71.5/.test(text));
check('changed tag sentence: STREET 186 (x3)', (text.match(/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO, a TWO-PAIR and an ET at once \(186 points\)/g) || []).length === 3);
check('changed tag sentence: SWEET 99', /SWEET is a LINK, a DOUBLE, a UNISON, an EDGE, a STUMBLE and an ET at once \(99 points\)/.test(text));
check('changed tag sentence: TREBUCHET 1039', /TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR, a SLALOM and an ET at once \(1039 points as a LINK value\)/.test(text));
check('changed tag sentence: ISLET 33', /ISLET is a LINK, an ELEVEN, a DALE and an ET at once \(33 points as a LINK value\)/.test(text));
check('changed tag sentence: INSET 49', /INSET is a LINK, a STUMBLE, an ELEVEN, a DALE and an ET at once \(49 points as a LINK value\)/.test(text));
check('changed tag sentence: BASKET 59 (neutral, ET added)', /BASKET is a TROUGH, an EIGHTEEN and an ET at once \(59 points\)/.test(text));
check('changed tag sentence: ROCKET 632 (master)', /ROCKET is a LINK, a theme word, a GAP and an ET at once \(632 points as a level master\)/.test(text));
check('changed tag sentence: JACKET 709 (master)', /JACKET is a LINK, a theme word, a TROUGH and an ET at once \(709 points as a level master\)/.test(text));
check('changed alley: GAP (39, 43, 70, 152)', /The alley runs CABLE \(39\) into CHARGE \(43\) into ROCKET \(70\), 152 points for three GAPs in one round/.test(text));
check('changed alley: TROUGH (88, 129, 127, 344)', /The alley runs BASKET \(88\) into TROPICAL \(129\) into LAWYER \(127\), 344 points for three TROUGHs in one round/.test(text));
check('changed masters list: LEAP (621, 673, 588, 610)', /ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels \(621, 673, 588 and 610 points\)/.test(text));
check('changed masters list: TROUGH (632, 610, 709, 588)', /BASKET, CARPET, JACKET and MELODY are the masters of the four new levels \(632, 610, 709 and 588 points\)/.test(text));
check('no stale STREET 124', !/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE, a TRIO and a TWO-PAIR at once \(124 points\)/.test(text));
check('no stale STREET 83 (malformed TRIO form)', !/STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE and a TRIO at once \(83 points\)/.test(text));
check('no stale SWEET 66', !/SWEET is a LINK, a DOUBLE, a UNISON, an EDGE and a STUMBLE at once \(66 points\)/.test(text));
check('no stale TREBUCHET 693', !/TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD, a GAP7, a TWO-PAIR and a SLALOM at once \(693 points as a LINK value\)/.test(text));
check('no stale ISLET 22', !/ISLET is a LINK, an ELEVEN and a DALE at once \(22 points as a LINK value\)/.test(text));
check('no stale INSET 33', !/INSET is a LINK, a STUMBLE, an ELEVEN and a DALE at once \(33 points as a LINK value\)/.test(text));
check('no stale BASKET 59 (without ET)', !/BASKET is a TROUGH and an EIGHTEEN at once \(59 points\)/.test(text));
check('no stale ROCKET 588', !/ROCKET is a LINK, a theme word and a GAP at once \(588 points as a level master\)/.test(text));
check('no stale JACKET 639', !/JACKET is a LINK, a theme word and a TROUGH at once \(639 points as a level master\)/.test(text));
check('no stale GAP alley 129', !/The alley runs CABLE \(39\) into CHARGE \(43\) into ROCKET \(47\), 129 points for three GAPs in one round/.test(text));
check('no stale TROUGH alley 315', !/The alley runs BASKET \(59\) into TROPICAL \(129\) into LAWYER \(127\), 315 points for three TROUGHs in one round/.test(text));
check('no stale LEAP masters (621, 673, 559, 610)', !/\(621, 673, 559 and 610 points\)/.test(text));
check('no stale TROUGH masters (588, 573, 639, 588)', !/\(588, 573, 639 and 588 points\)/.test(text));



// Section 30: US.
// Values engine-forged (forge-v86.mjs + crosscheck-us-sentences-v86.mjs:
// 7 US sentences, 0 mismatches; US alley CALCULUS 807 > SERIOUS 695 >
// STUDIOUS 2616 = 4118, exact arithmetic search over 148,824 ordered
// triples, seq-verified; TIED at the top with CALCULUS > STRATUS >
// STUDIOUS 807/695/2616 = 4118 — first in search order chosen, both
// all-LINK; #3 FACETIOUS > SERIOUS > STUDIOUS 3993).
check('US paragraph (54 words, 0 bare)', /54 words in the dictionary end in -US.{0,80}0 of them is US-and-nothing-else/.test(text));
check('US masters (1711, 1509, 1484)', /CALCULUS, CAESIOUS and AQUEOUS are the masters of the three new levels \(1711, 1509 and 1484 points\)/.test(text));
check('US new-word LINKs (807, 673, 656)', /CALCULUS is a LINK, a WAVE, a SANDWICH, a BRIDGE, a SWEET, a TWO-PAIR, a THREE-PAIR, a SWITCHBACK and a US at once \(807 points as a LINK value\)/.test(text) && /CAESIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a TRIO, a RAVINE, a SWEET, an ARIA and a US at once \(673 points as a LINK value\)/.test(text) && /AQUEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a CREST, an EIGHTEEN, an ARIA and a US at once \(656 points as a LINK value\)/.test(text));
check('US alley (807, 695, 2616, 4118)', /The alley runs CALCULUS \(807\) into SERIOUS \(695\) into STUDIOUS \(2616\), 4118 points for three USs in one round/.test(text));
check('US meets 41 of the other 77', /it meets 41 of the other 77 mechanics/.test(text));
check('US never-meets list (36)', /it never meets AGE, AL, AR, AURORA, DALE, DRY, ED, ER, EST, ET, GAP7, IC, INE, ING, LY, MIRROR, NINETEEN, OR, RANGE, REACH, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('scoring list: US pays x1.5 after ET', /an ET pays \u00d71.5; a US pays \u00d71.5/.test(text));
check('changed tag sentence: FACETIOUS 682 (x2)', (text.match(/FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER, an ARIA and a US at once \(682 points\)/g) || []).length === 2);
check('changed tag sentence: GORGEOUS 673 (x2)', (text.match(/GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN, a TWO-PAIR and a US at once \(673 points\)/g) || []).length === 2);
check('changed tag sentence: STUDIOUS 1816', /STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR, an ASCENT and a US at once \(1816 points as a LINK value\)/.test(text));
check('changed tag sentence: CAMPUS 88', /CAMPUS is a LINK, a SWEET, a KNOLL and a US at once \(88 points\)/.test(text));
check('changed tag sentence: CURIOUS 369', /CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET, an ARIA and a US at once \(369 points in the alley\)/.test(text));
check('changed alley: QUINTET (260, 164, 545, 969)', /The alley runs EDUCATION \(260\) into EUNOIA \(164\) into FACETIOUS \(545\), 969 points for three QUINTETs in one round/.test(text));
check('changed alley: CHOIR (454, 232, 306, 992)', /The alley runs BEAUTIFUL \(454\) into LIAISON \(232\) into ANXIOUS \(306\), 992 points for three CHOIRs in one round/.test(text));
check('changed alley: ASCENT (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \(1816\) into STUFFED \(257\) into DEFENDER \(1259\), 3332 points for three Ascents in one round/.test(text));
check('changed alley: SWEET (369, 364, 142, 875)', /The alley runs CURIOUS \(369\) into SEISMIC \(364\) into CHAOS \(142\), 875 points for three SWEETs in one round/.test(text));
check('changed masters list: ASCENT (3225, 1812, 1318)', /STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \(3225, 1812 and 1318 points\)/.test(text));
check('changed masters list: SWEET (621, 566, 559, 632)', /BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \(621, 566, 559 and 632 points\)/.test(text));
check('no stale FACETIOUS 454', !/FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER and an ARIA at once \(454 points\)/.test(text));
check('no stale GORGEOUS 449', !/GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN and a TWO-PAIR at once \(449 points\)/.test(text));
check('no stale STUDIOUS 1211', !/STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR and an ASCENT at once \(1211 points as a LINK value\)/.test(text));
check('no stale CAMPUS 59', !/CAMPUS is a SWEET, a LINK and a KNOLL at once \(59 points\)/.test(text));
check('no stale CURIOUS 246', !/CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET and an ARIA at once \(246 points in the alley\)/.test(text));
check('no stale QUINTET alley 788', !/The alley runs EDUCATION \(260\) into EUNOIA \(164\) into FACETIOUS \(364\), 788 points for three QUINTETs in one round/.test(text));
check('no stale CHOIR alley 890', !/The alley runs BEAUTIFUL \(454\) into LIAISON \(232\) into ANXIOUS \(204\), 890 points for three CHOIRs in one round/.test(text));
check('no stale ASCENT alley 2727', !/The alley runs STUDIOUS \(1211\) into STUFFED \(257\) into DEFENDER \(1259\), 2727 points for three Ascents in one round/.test(text));
check('no stale SWEET alley 752', !/The alley runs CURIOUS \(246\) into SEISMIC \(364\) into CHAOS \(142\), 752 points for three SWEETs in one round/.test(text));
check('no stale ASCENT masters (2316, 1812, 1318)', !/\(2316, 1812 and 1318 points\)/.test(text));
check('no stale SWEET masters (621, 566, 559, 588)', !/\(621, 566, 559 and 588 points\)/.test(text));

console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);
process.exit(failures === 0 ? 0 : 1);
