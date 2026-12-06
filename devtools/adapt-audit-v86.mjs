// Adapt audit-readme-v85.mjs -> audit-readme-v86.mjs.
// Run: node devtools/adapt-audit-v86.mjs
// Every replacement is asserted (exact count or failure). Sources of truth:
//   fix-readme-v86.mjs (what changed in the README) + fix-readme-v86.log
//     (21 mechanics with meets lines — the brief's "19" was wrong in v85,
//     there are 20 old + ET = 21; US gains +1 for 6 of them: THREE-PAIR,
//     KNOLL, ZIGZAG, SWITCHBACK, ARIA, ASCENT; the other 15 gain US in
//     their never lists — after EST where EST is present, after ER where
//     it is not (EST paragraph), SWITCHBACK chronological, ET last, US
//     inserted before the first V-Z item — same rule as fix-readme-v86),
//   meets-v86.log (US meets 41/77),
//   forge-v86.log / verify-us-alley-v86.log / derive-playtest-v86.log.
import fs from 'node:fs';

const src = './audit-readme-v85.mjs';
const dst = './audit-readme-v86.mjs';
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
rep('// v85 README audit (run from devtools/: node audit-readme-v85.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v84 engine census (intrinsicTags, UPPERCASE words),',
    '// v86 README audit (run from devtools/: node audit-readme-v86.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v85 engine census (intrinsicTags, UPPERCASE words),');
rep('// 3. Campaign enumeration: claims 332, enumerates 332 names, LEVELS order+names.',
    '// 3. Campaign enumeration: claims 335, enumerates 335 names, LEVELS order+names.');
rep("check('campaign claims 332', camp && Number(camp[1]) === 332, camp ? camp[1] : 'no match');",
    "check('campaign claims 335', camp && Number(camp[1]) === 335, camp ? camp[1] : 'no match');");
rep("  check('campaign enumerates 332', names.length === 332, `got ${names.length}`);",
    "  check('campaign enumerates 335', names.length === 335, `got ${names.length}`);");
rep("check('LEVELS holds 332', LEVELS.length === 332, `got ${LEVELS.length}`);",
    "check('LEVELS holds 335', LEVELS.length === 335, `got ${LEVELS.length}`);");
rep("check('Grand Forge is level 332', LEVELS[331].name === 'Grand Forge', LEVELS[331].name);",
    "check('Grand Forge is level 335', LEVELS[334].name === 'Grand Forge', LEVELS[334].name);");
rep("check('WORDSMITH is level 332 master', LEVELS[331].master === 'WORDSMITH', LEVELS[331].master);",
    "check('WORDSMITH is level 335 master', LEVELS[334].master === 'WORDSMITH', LEVELS[334].master);");
rep("check('README says 186 badges', /186 badges to earn/.test(text));",
    "check('README says 188 badges', /188 badges to earn/.test(text));");
rep("check('README says 526 forge words', /rotating through 526 forge words/.test(text));",
    "check('README says 529 forge words', /rotating through 529 forge words/.test(text));");

// --- denominator 76 -> 77 on all 21 meets checks (regex first, then names) ---
// After the first rep, only the 21 check-name occurrences of 'of the other 76'
// remain (the regex occurrences were consumed by it).
rep('other 76 mechanics', 'other 77 mechanics', 21);
rep('of the other 76', 'of the other 77', 21);

// --- numerators: the 6 gainers among the 21 ---
rep("check('THREE-PAIR meets 52 of the other 77 (engine: 52)', /it meets 52 of the other 77 mechanics/.test(text));",
    "check('THREE-PAIR meets 53 of the other 77 (engine: 53)', /it meets 53 of the other 77 mechanics/.test(text));");
rep("check('KNOLL meets 44 of the other 77', /it meets 44 of the other 77 mechanics/.test(text));",
    "check('KNOLL meets 45 of the other 77', /it meets 45 of the other 77 mechanics/.test(text));");
rep("check('ZIGZAG meets 40 of the other 77', /it meets 40 of the other 77 mechanics/.test(text));",
    "check('ZIGZAG meets 41 of the other 77', /it meets 41 of the other 77 mechanics/.test(text));");
rep("check('SWITCHBACK meets 38 of the other 77', /it meets 38 of the other 77 mechanics/.test(text));",
    "check('SWITCHBACK meets 39 of the other 77', /it meets 39 of the other 77 mechanics/.test(text));");
rep("check('ARIA meets 63 of the other 77', /it meets 63 of the other 77 mechanics/.test(text));",
    "check('ARIA meets 64 of the other 77', /it meets 64 of the other 77 mechanics/.test(text));");
rep("check('ASCENT meets 42 of the other 77', /it meets 42 of the other 77 mechanics/.test(text));",
    "check('ASCENT meets 43 of the other 77', /it meets 43 of the other 77 mechanics/.test(text));");

// --- never-meets lists: the 15 non-gainers gain US (programmatic) ---
// Positive checks only (the 'no stale' checks are historical and untouched).
// US is inserted before the first V-Z item — the same rule fix-readme-v86
// used, so the adapter's lists must match the README's lists exactly.
const NON_GAINERS = new Set(['DALE', 'SLALOM', 'AURORA', 'ING', 'ER', 'ED', 'LY', 'AGE', 'IC', 'EST', 'INE', 'OR', 'AR', 'AL', 'ET']);
const NEVER_RE = /check\('([A-Z0-9-]+) never-meets list ([^']*)', \/it never meets ([^\/]+)\/\.test\(text\)\);/g;
let neverMatched = 0;
let neverUpdated = 0;
text = text.replace(NEVER_RE, (m, mech, name, list) => {
  neverMatched++;
  if (!NON_GAINERS.has(mech)) return m;
  neverUpdated++;
  const hit = list.match(/(, | or )([V-Z][A-Z0-9-]*)/);
  if (!hit) {
    console.error(`FAIL: no V-Z item in ${mech} never list`);
    process.exit(1);
  }
  const sep = hit[1];
  const rest = list.slice(hit.index + sep.length);
  const newList = sep === ' or '
    ? list.slice(0, hit.index) + ', US or ' + rest
    : list.slice(0, hit.index) + ', US, ' + rest;
  let newName = name;
  if (/gains/.test(newName)) newName = 'gains US';
  else if (/\(\d+\)/.test(newName)) newName = newName.replace(/\(\d+\)/, (n) => `(${parseInt(n.slice(1, -1), 10) + 1})`);
  else {
    console.error(`FAIL: unexpected never-list check name for ${mech}: ${name}`);
    process.exit(1);
  }
  return `check('${mech} never-meets list ${newName}', /it never meets ${newList}/.test(text));`;
});
if (neverMatched !== 21 || neverUpdated !== 15) {
  console.error(`FAIL: never-list checks matched=${neverMatched} (want 21) updated=${neverUpdated} (want 15)`);
  process.exit(1);
}
applied++;

// --- changed values: tag sentences, alleys, masters lists ---
rep("check('CHOIR alley (454, 232, 204, 890)', /The alley runs BEAUTIFUL \\(454\\) into LIAISON \\(232\\) into ANXIOUS \\(204\\), 890 points for three CHOIRs in one round/.test(text));",
    "check('CHOIR alley (454, 232, 306, 992)', /The alley runs BEAUTIFUL \\(454\\) into LIAISON \\(232\\) into ANXIOUS \\(306\\), 992 points for three CHOIRs in one round/.test(text));");
rep("check('QUINTET alley (260, 164, 364, 788)', /The alley runs EDUCATION \\(260\\) into EUNOIA \\(164\\) into FACETIOUS \\(364\\), 788 points for three QUINTETs in one round/.test(text));",
    "check('QUINTET alley (260, 164, 545, 969)', /The alley runs EDUCATION \\(260\\) into EUNOIA \\(164\\) into FACETIOUS \\(545\\), 969 points for three QUINTETs in one round/.test(text));");
rep("check('FACETIOUS 454', /FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER and an ARIA at once \\(454 points\\)/.test(text));",
    "check('FACETIOUS 682', /FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER, an ARIA and a US at once \\(682 points\\)/.test(text));");
rep("check('CURIOUS 246', /CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET and an ARIA at once \\(246 points in the alley\\)/.test(text));",
    "check('CURIOUS 369', /CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET, an ARIA and a US at once \\(369 points in the alley\\)/.test(text));");
rep("check('ASCENT masters listed (2316, 1812, 1318)', /STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \\(2316, 1812 and 1318 points\\)/.test(text));",
    "check('ASCENT masters listed (3225, 1812, 1318)', /STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \\(3225, 1812 and 1318 points\\)/.test(text));");
rep("check('ASCENT alley (1211, 257, 1259, 2727)', /The alley runs STUDIOUS \\(1211\\) into STUFFED \\(257\\) into DEFENDER \\(1259\\), 2727 points for three Ascents in one round/.test(text));",
    "check('ASCENT alley (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \\(1816\\) into STUFFED \\(257\\) into DEFENDER \\(1259\\), 3332 points for three Ascents in one round/.test(text));", 3);
rep("check('ASCENT new-master LINKs (1211, 583, 545)', /STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR and an ASCENT at once \\(1211 points as a LINK value\\)/.test(text) && /DEFENDER is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a FORTNIGHT, a TRIPLE, an ASCENT and an ER at once \\(875 points as a LINK value\\)/.test(text) && /DEFEND is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an ASCENT at once \\(545 points as a LINK value\\)/.test(text));",
    "check('ASCENT new-master LINKs (1816, 583, 545)', /STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR, an ASCENT and a US at once \\(1816 points as a LINK value\\)/.test(text) && /DEFENDER is a LINK, a SANDWICH, a BRIDGE, a QUAD, a RANGE, a FORTNIGHT, a TRIPLE, an ASCENT and an ER at once \\(875 points as a LINK value\\)/.test(text) && /DEFEND is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an ASCENT at once \\(545 points as a LINK value\\)/.test(text));");
rep("check('BOTHER masters (621, 566, 559, 588)', /BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \\(621, 566, 559 and 588 points\\)/.test(text));",
    "check('BOTHER masters (621, 566, 559, 632)', /BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \\(621, 566, 559 and 632 points\\)/.test(text));");
rep("check('SWEET alley (246, 364, 142, 752)', /The alley runs CURIOUS \\(246\\) into SEISMIC \\(364\\) into CHAOS \\(142\\), 752 points for three SWEETs in one round/.test(text));",
    "check('SWEET alley (369, 364, 142, 875)', /The alley runs CURIOUS \\(369\\) into SEISMIC \\(364\\) into CHAOS \\(142\\), 875 points for three SWEETs in one round/.test(text));");

// --- total masters lists: +1 three-word list ---
rep("check('total masters lists is 57 (41 four-word + 16 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 16);",
    "check('total masters lists is 58 (41 four-word + 17 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 17);");

// --- §29 ET section -> §30 US section: overview + stale guards for v85 numbers ---
rep("check('overview: 332 levels, Trebuchet/Tenet/Trumpet', /332 themed levels/.test(text) && /Trebuchet, Tenet, Trumpet, Grand Forge/.test(text));",
    "check('overview: 335 levels, Calculus/Caesious/Aqueous', /335 themed levels/.test(text) && /Calculus, Caesious, Aqueous, Grand Forge/.test(text));");
rep("check('overview: 526 forge words', /rotating through 526 forge words/.test(text));",
    "check('overview: 529 forge words', /rotating through 529 forge words/.test(text));");
rep("check('overview: 186 badges', /186 badges to earn/.test(text));",
    "check('overview: 188 badges', /188 badges to earn/.test(text));");
rep("check('no stale other 75', !/other 75 mechanics/.test(text));",
    "check('no stale other 75', !/other 75 mechanics/.test(text));\ncheck('no stale other 76', !/other 76 mechanics/.test(text));");
rep("check('no stale campaign 329', !/Campaign\\*\\* \\u2014 329 themed levels/.test(text));",
    "check('no stale campaign 329', !/Campaign\\*\\* \\u2014 329 themed levels/.test(text));\ncheck('no stale campaign 332', !/Campaign\\*\\* \\u2014 332 themed levels/.test(text));");
rep("check('no stale 184 badges', !/184 badges to earn/.test(text));",
    "check('no stale 184 badges', !/184 badges to earn/.test(text));\ncheck('no stale 186 badges', !/186 badges to earn/.test(text));");
rep("check('no stale 523 forge words', !/rotating through 523 forge words/.test(text));",
    "check('no stale 523 forge words', !/rotating through 523 forge words/.test(text));\ncheck('no stale 526 forge words', !/rotating through 526 forge words/.test(text));");

// --- new §30 US section, before the final console.log ---
const US_SECTION = `

// Section 30: US.
// Values engine-forged (forge-v86.mjs + crosscheck-us-sentences-v86.mjs:
// 7 US sentences, 0 mismatches; US alley CALCULUS 807 > SERIOUS 695 >
// STUDIOUS 2616 = 4118, exact arithmetic search over 148,824 ordered
// triples, seq-verified; TIED at the top with CALCULUS > STRATUS >
// STUDIOUS 807/695/2616 = 4118 — first in search order chosen, both
// all-LINK; #3 FACETIOUS > SERIOUS > STUDIOUS 3993).
check('US paragraph (54 words, 0 bare)', /54 words in the dictionary end in -US.{0,80}0 of them is US-and-nothing-else/.test(text));
check('US masters (1711, 1509, 1484)', /CALCULUS, CAESIOUS and AQUEOUS are the masters of the three new levels \\(1711, 1509 and 1484 points\\)/.test(text));
check('US new-word LINKs (807, 673, 656)', /CALCULUS is a LINK, a WAVE, a SANDWICH, a BRIDGE, a SWEET, a TWO-PAIR, a THREE-PAIR, a SWITCHBACK and a US at once \\(807 points as a LINK value\\)/.test(text) && /CAESIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a TRIO, a RAVINE, a SWEET, an ARIA and a US at once \\(673 points as a LINK value\\)/.test(text) && /AQUEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a CREST, an EIGHTEEN, an ARIA and a US at once \\(656 points as a LINK value\\)/.test(text));
check('US alley (807, 695, 2616, 4118)', /The alley runs CALCULUS \\(807\\) into SERIOUS \\(695\\) into STUDIOUS \\(2616\\), 4118 points for three USs in one round/.test(text));
check('US meets 41 of the other 77', /it meets 41 of the other 77 mechanics/.test(text));
check('US never-meets list (36)', /it never meets AGE, AL, AR, AURORA, DALE, DRY, ED, ER, EST, ET, GAP7, IC, INE, ING, LY, MIRROR, NINETEEN, OR, RANGE, REACH, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('scoring list: US pays x1.5 after ET', /an ET pays \\u00d71.5; a US pays \\u00d71.5/.test(text));
check('changed tag sentence: FACETIOUS 682 (x2)', (text.match(/FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER, an ARIA and a US at once \\(682 points\\)/g) || []).length === 2);
check('changed tag sentence: GORGEOUS 673 (x2)', (text.match(/GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN, a TWO-PAIR and a US at once \\(673 points\\)/g) || []).length === 2);
check('changed tag sentence: STUDIOUS 1816', /STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR, an ASCENT and a US at once \\(1816 points as a LINK value\\)/.test(text));
check('changed tag sentence: CAMPUS 88', /CAMPUS is a LINK, a SWEET, a KNOLL and a US at once \\(88 points\\)/.test(text));
check('changed tag sentence: CURIOUS 369', /CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET, an ARIA and a US at once \\(369 points in the alley\\)/.test(text));
check('changed alley: QUINTET (260, 164, 545, 969)', /The alley runs EDUCATION \\(260\\) into EUNOIA \\(164\\) into FACETIOUS \\(545\\), 969 points for three QUINTETs in one round/.test(text));
check('changed alley: CHOIR (454, 232, 306, 992)', /The alley runs BEAUTIFUL \\(454\\) into LIAISON \\(232\\) into ANXIOUS \\(306\\), 992 points for three CHOIRs in one round/.test(text));
check('changed alley: ASCENT (1816, 257, 1259, 3332)', /The alley runs STUDIOUS \\(1816\\) into STUFFED \\(257\\) into DEFENDER \\(1259\\), 3332 points for three Ascents in one round/.test(text));
check('changed alley: SWEET (369, 364, 142, 875)', /The alley runs CURIOUS \\(369\\) into SEISMIC \\(364\\) into CHAOS \\(142\\), 875 points for three SWEETs in one round/.test(text));
check('changed masters list: ASCENT (3225, 1812, 1318)', /STUDIOUS, DEFENDER and DEFEND are the masters of the three new levels \\(3225, 1812 and 1318 points\\)/.test(text));
check('changed masters list: SWEET (621, 566, 559, 632)', /BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels \\(621, 566, 559 and 632 points\\)/.test(text));
check('no stale FACETIOUS 454', !/FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE, a BAKER and an ARIA at once \\(454 points\\)/.test(text));
check('no stale GORGEOUS 449', !/GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST, a DOZEN and a TWO-PAIR at once \\(449 points\\)/.test(text));
check('no stale STUDIOUS 1211', !/STUDIOUS is a LOOP, a DUET, a CHOIR, a BOOKEND, a TRIO, a GAP6, a CREST, a TWO-PAIR and an ASCENT at once \\(1211 points as a LINK value\\)/.test(text));
check('no stale CAMPUS 59', !/CAMPUS is a SWEET, a LINK and a KNOLL at once \\(59 points\\)/.test(text));
check('no stale CURIOUS 246', !/CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST, a SWEET and an ARIA at once \\(246 points in the alley\\)/.test(text));
check('no stale QUINTET alley 788', !/The alley runs EDUCATION \\(260\\) into EUNOIA \\(164\\) into FACETIOUS \\(364\\), 788 points for three QUINTETs in one round/.test(text));
check('no stale CHOIR alley 890', !/The alley runs BEAUTIFUL \\(454\\) into LIAISON \\(232\\) into ANXIOUS \\(204\\), 890 points for three CHOIRs in one round/.test(text));
check('no stale ASCENT alley 2727', !/The alley runs STUDIOUS \\(1211\\) into STUFFED \\(257\\) into DEFENDER \\(1259\\), 2727 points for three Ascents in one round/.test(text));
check('no stale SWEET alley 752', !/The alley runs CURIOUS \\(246\\) into SEISMIC \\(364\\) into CHAOS \\(142\\), 752 points for three SWEETs in one round/.test(text));
check('no stale ASCENT masters (2316, 1812, 1318)', !/\\(2316, 1812 and 1318 points\\)/.test(text));
check('no stale SWEET masters (621, 566, 559, 588)', !/\\(621, 566, 559 and 588 points\\)/.test(text));
`;
const tail = "console.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);";
if (!text.includes(tail)) { console.error('FAIL: final console.log not found'); process.exit(1); }
text = text.replace(tail, US_SECTION + '\n' + tail);
applied++;

fs.writeFileSync(dst, text);
console.log(`adapt-audit-v86: ${applied} replacements applied OK -> ${dst}`);
