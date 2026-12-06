#!/usr/bin/env python3
"""Adapt audit-readme-v78.mjs -> audit-readme-v79.mjs and
crosscheck-age-sentences-v78.mjs -> crosscheck-ic-sentences-v79.mjs.

Run from the version dir: python3 devtools/make-audit-v79.py
Changes: campaign 311 -> 314, badges 172 -> 174, forge words 505 -> 508,
all "other 69" -> "other 70" (KNOLL 42 -> 43), the 12 never-meets lists
gain IC (KNOLL meets IC, so its list is unchanged), TWO-PAIR singles
CLINIC 165 -> 495 (LOOP-first, the v64 error fixed), PLANE masters
(569, 599, 599, 579) -> (569, 649, 599, 579), ANGER masters
(559, 566, 566, 573) -> (559, 566, 599, 573), total masters lists
50 -> 51 (41 four-word + 10 three-word), stale "other 68" guards ->
"other 69" with the v78 counts, plus a new section 23 for IC.
"""
import shutil
import sys

# (old, new, expected_count) — applied to the audit.
REPLACEMENTS = [
    # Header comment.
    ("// v78 README audit (run from devtools/: node audit-readme-v78.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v77 engine census (intrinsicTags, UPPERCASE words),",
     "// v79 README audit (run from devtools/: node audit-readme-v79.mjs): whitespace-insensitive. Census totals + bare-list set\n// comparison against the v78 engine census (intrinsicTags, UPPERCASE words),", 1),
    # 3. Campaign enumeration.
    ("check('campaign claims 311', camp && Number(camp[1]) === 311, camp ? camp[1] : 'no match');",
     "check('campaign claims 314', camp && Number(camp[1]) === 314, camp ? camp[1] : 'no match');", 1),
    ("check('campaign enumerates 311', names.length === 311, `got ${names.length}`);",
     "check('campaign enumerates 314', names.length === 314, `got ${names.length}`);", 1),
    ("check('LEVELS holds 311', LEVELS.length === 311, `got ${LEVELS.length}`);",
     "check('LEVELS holds 314', LEVELS.length === 314, `got ${LEVELS.length}`);", 1),
    ("check('Grand Forge is level 311', LEVELS[310].name === 'Grand Forge', LEVELS[307].name);",
     "check('Grand Forge is level 314', LEVELS[313].name === 'Grand Forge', LEVELS[310].name);", 1),
    ("check('WORDSMITH is level 311 master', LEVELS[310].master === 'WORDSMITH', LEVELS[307].master);",
     "check('WORDSMITH is level 314 master', LEVELS[313].master === 'WORDSMITH', LEVELS[310].master);", 1),
    # 4. Badges + Daily counts.
    ("check('README says 172 badges', /172 badges to earn/.test(text));",
     "check('README says 174 badges', /174 badges to earn/.test(text));", 1),
    ("check('README says 505 forge words', /rotating through 505 forge words/.test(text));",
     "check('README says 508 forge words', /rotating through 508 forge words/.test(text));", 1),
    # 8. TWO-PAIR singles: CLINIC 165 -> 495 (v64 error fixed; LOOP first).
    ("check('TWO-PAIR singles (615, 1015, 264, 165)', /ATHLETE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG and an AURORA at once \\(615 points as a LINK value\\)/.test(text) && /AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once \\(1015 points as a LINK value\\)/.test(text) && /CHURCH is a LINK, a CLUSTER, a TRIO, a VAULT, a TWO-PAIR and a DALE at once \\(264 points as a LINK value\\)/.test(text) && /CLINIC is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST and a TWO-PAIR at once \\(165 points as a LINK value\\)/.test(text));",
     "check('TWO-PAIR singles (615, 1015, 264, 495)', /ATHLETE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG and an AURORA at once \\(615 points as a LINK value\\)/.test(text) && /AVERAGE is a LINK, a WAVE, a WEAVE, a TRIO, a LEAP, a TWO-PAIR, a ZIGZAG, an AURORA, an ARIA and an AGE at once \\(1015 points as a LINK value\\)/.test(text) && /CHURCH is a LINK, a CLUSTER, a TRIO, a VAULT, a TWO-PAIR and a DALE at once \\(264 points as a LINK value\\)/.test(text) && /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \\(495 points as a LINK value\\)/.test(text));", 1),
    # 9. THREE-PAIR meets + never list.
    ("check('THREE-PAIR meets 49 of the other 69 (engine: 49)', /it meets 49 of the other 69 mechanics/.test(text));",
     "check('THREE-PAIR meets 49 of the other 70 (engine: 49)', /it meets 49 of the other 70 mechanics/.test(text));", 1),
    ("check('THREE-PAIR never-meets list gains AGE', /it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));",
     "check('THREE-PAIR never-meets list gains IC', /it never meets ASCENT, AGE, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, IC, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));", 1),
    # 10. DALE meets + never list.
    ("check('DALE meets 43 of the other 69', /it meets 43 of the other 69 mechanics/.test(text));",
     "check('DALE meets 43 of the other 70', /it meets 43 of the other 70 mechanics/.test(text));", 1),
    ("check('DALE never-meets list gains AGE', /it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
     "check('DALE never-meets list gains IC', /it never meets AGE, CREST, DIP, DOUBLE, ED, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));", 1),
    # 11. KNOLL meets 42 -> 43 (the only count that moves); never list unchanged (meets IC).
    ("check('KNOLL meets 42 of the other 69', /it meets 42 of the other 69 mechanics/.test(text));",
     "check('KNOLL meets 43 of the other 70', /it meets 43 of the other 70 mechanics/.test(text));", 1),
    ("check('KNOLL never-meets list gains AGE', /it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));",
     "check('KNOLL never-meets list (no IC — meets IC)', /it never meets AGE, CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));", 1),
    # 11. PLANE masters: GARLIC 599 -> 649.
    ("check('updated masters: PLANE (569, 599, 599, 579)', /\\(569, 599, 599 and 579 points\\)/.test(text));",
     "check('updated masters: PLANE (569, 649, 599, 579)', /\\(569, 649, 599 and 579 points\\)/.test(text));", 1),
    # 12. ZIGZAG meets + never list.
    ("check('ZIGZAG meets 39 of the other 69', /it meets 39 of the other 69 mechanics/.test(text));",
     "check('ZIGZAG meets 39 of the other 70', /it meets 39 of the other 70 mechanics/.test(text));", 1),
    ("check('ZIGZAG never-meets list (no AGE — meets AGE)', /it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));",
     "check('ZIGZAG never-meets list gains IC', /it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, IC, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));", 1),
    # 13. SLALOM meets + never list.
    ("check('SLALOM meets 35 of the other 69', /it meets 35 of the other 69 mechanics/.test(text));",
     "check('SLALOM meets 35 of the other 70', /it meets 35 of the other 70 mechanics/.test(text));", 1),
    ("check('SLALOM never-meets list gains AGE', /it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));",
     "check('SLALOM never-meets list gains IC', /it never meets AGE, ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));", 1),
    # 14. SWITCHBACK meets + never list + masters total.
    ("check('SWITCHBACK meets 37 of the other 69', /it meets 37 of the other 69 mechanics/.test(text));",
     "check('SWITCHBACK meets 37 of the other 70', /it meets 37 of the other 70 mechanics/.test(text));", 1),
    ("check('SWITCHBACK never-meets list (no AGE — meets AGE)', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY/.test(text));",
     "check('SWITCHBACK never-meets list gains IC', /it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED, IC or LY/.test(text));", 1),
    ("check('total masters lists is 50 (41 four-word + 9 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 9);",
     "check('total masters lists is 51 (41 four-word + 10 three-word)', (text.match(/are the masters of the four new levels/g) || []).length === 41 && (text.match(/are the masters of the three new levels/g) || []).length === 10);", 1),
    # 15. AURORA meets + never list.
    ("check('AURORA meets 44 of the other 69', /it meets 44 of the other 69 mechanics/.test(text));",
     "check('AURORA meets 44 of the other 70', /it meets 44 of the other 70 mechanics/.test(text));", 1),
    ("check('AURORA never-meets list (no AGE — meets AGE)', /it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));",
     "check('AURORA never-meets list gains IC', /it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, IC, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));", 1),
    # 16. ARIA meets + never list.
    ("check('ARIA meets 59 of the other 69', /it meets 59 of the other 69 mechanics/.test(text));",
     "check('ARIA meets 59 of the other 70', /it meets 59 of the other 70 mechanics/.test(text));", 1),
    ("check('ARIA never-meets list (no AGE — meets AGE)', /it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));",
     "check('ARIA never-meets list gains IC', /it never meets ASCENT, DRY, IC, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));", 1),
    # 17. ING meets + never list.
    ("check('ING meets 35 of the other 69', /it meets 35 of the other 69 mechanics/.test(text));",
     "check('ING meets 35 of the other 70', /it meets 35 of the other 70 mechanics/.test(text));", 1),
    ("check('ING never-meets list gains AGE', /it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));",
     "check('ING never-meets list gains IC', /it never meets ARIA, AGE, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, IC, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));", 1),
    # 18. ASCENT meets + never list.
    ("check('ASCENT meets 41 of the other 69', /it meets 41 of the other 69 mechanics/.test(text));",
     "check('ASCENT meets 41 of the other 70', /it meets 41 of the other 70 mechanics/.test(text));", 1),
    ("check('ASCENT never-meets list gains AGE', /it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));",
     "check('ASCENT never-meets list gains IC', /it never meets ARIA, AGE, AURORA, BOUND, DECADE, DIP, DRY, GAP7, IC, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));", 1),
    # 19. ER meets + never list + ANGER masters.
    ("check('ER meets 44 of the other 69', /it meets 44 of the other 69 mechanics/.test(text));",
     "check('ER meets 44 of the other 70', /it meets 44 of the other 70 mechanics/.test(text));", 1),
    ("check('ER never-meets list gains AGE', /it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
     "check('ER never-meets list gains IC', /it never meets AGE, AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, IC, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));", 1),
    ("check('ANGER masters (559, 566, 566, 573)', /ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \\(559, 566, 566 and 573 points\\)/.test(text));",
     "check('ANGER masters (559, 566, 599, 573)', /ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \\(559, 566, 599 and 573 points\\)/.test(text));", 1),
    # 20. ED meets + never list.
    ("check('ED meets 43 of the other 69', /it meets 43 of the other 69 mechanics/.test(text));",
     "check('ED meets 43 of the other 70', /it meets 43 of the other 70 mechanics/.test(text));", 1),
    ("check('ED never-meets list gains AGE', /it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
     "check('ED never-meets list gains IC', /it never meets AGE, AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, IC, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));", 1),
    # 21. LY meets + never list.
    ("check('LY meets 31 of the other 69', /it meets 31 of the other 69 mechanics/.test(text));",
     "check('LY meets 31 of the other 70', /it meets 31 of the other 70 mechanics/.test(text));", 1),
    ("check('LY never-meets list gains AGE', /it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));",
     "check('LY never-meets list gains IC', /it never meets ARIA, AGE, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, IC, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));", 1),
    # 21. Stale "other 68" guards -> "other 69" with the v78 counts.
    ("check('no stale THREE-PAIR meets 49 of 67', !/it meets 49 of the other 68 mechanics/.test(text));",
     "check('no stale THREE-PAIR meets 49 of 68', !/it meets 49 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale DALE meets 42 of 67', !/it meets 42 of the other 68 mechanics/.test(text));",
     "check('no stale DALE meets 43 of 68', !/it meets 43 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale KNOLL meets 42 of 67', !/it meets 42 of the other 68 mechanics/.test(text));",
     "check('no stale KNOLL meets 42 of 68', !/it meets 42 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ZIGZAG meets 38 of 67', !/it meets 38 of the other 68 mechanics/.test(text));",
     "check('no stale ZIGZAG meets 39 of 68', !/it meets 39 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale SLALOM meets 35 of 67', !/it meets 35 of the other 68 mechanics/.test(text));",
     "check('no stale SLALOM meets 35 of 68', !/it meets 35 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale SWITCHBACK meets 36 of 67', !/it meets 36 of the other 68 mechanics/.test(text));",
     "check('no stale SWITCHBACK meets 37 of 68', !/it meets 37 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale AURORA meets 43 of 67', !/it meets 43 of the other 68 mechanics/.test(text));",
     "check('no stale AURORA meets 44 of 68', !/it meets 44 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ARIA meets 58 of 67', !/it meets 58 of the other 68 mechanics/.test(text));",
     "check('no stale ARIA meets 59 of 68', !/it meets 59 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ING meets 35 of 67', !/it meets 35 of the other 68 mechanics/.test(text));",
     "check('no stale ING meets 35 of 68', !/it meets 35 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ASCENT meets 41 of 67', !/it meets 41 of the other 68 mechanics/.test(text));",
     "check('no stale ASCENT meets 41 of 68', !/it meets 41 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ER meets 44 of 67', !/it meets 44 of the other 68 mechanics/.test(text));",
     "check('no stale ER meets 44 of 68', !/it meets 44 of the other 69 mechanics/.test(text));", 1),
    ("check('no stale ED meets 43 of 67', !/it meets 43 of the other 68 mechanics/.test(text));",
     "check('no stale ED meets 43 of 68', !/it meets 43 of the other 69 mechanics/.test(text));", 1),
    # 22. AGE meets + never list + stale other-68 guard.
    ("check('AGE meets 30 of the other 69', /it meets 30 of the other 69 mechanics/.test(text));",
     "check('AGE meets 30 of the other 70', /it meets 30 of the other 70 mechanics/.test(text));", 1),
    ("check('AGE never-meets list', /it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));",
     "check('AGE never-meets list gains IC', /it never meets ASCENT, BAKER, CHOIR, DALE, DECADE, DOZEN, DRY, ED, ER, GAP6, IC, ING, KNOLL, LY, MIRROR, NINETEEN, PEAK, PENTA, QUARTER, QUINTET, RANGE, SLALOM, SLIDE, STAIR, STRETCH, STRIDE, STUMBLE, SWEET, TAIL, THREE-PAIR, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY or VAULT/.test(text));", 1),
    ("check('no stale other 68 mechanics', (text.match(/other 68 mechanics/g) || []).length === 0);",
     "check('no stale other 69 mechanics', (text.match(/other 69 mechanics/g) || []).length === 0);", 1),
]

SECTION_23 = """
// 23. IC paragraph census + masters + alley + changed sentences/alleys.
// Values engine-forged (forge-v79.mjs + crosscheck-ic-sentences-v79.mjs:
// 9 IC sentences, 0 mismatches; IC alley TECTONIC 538 > CLINIC 600 >
// CIVIC 1727 = 2865, exact arithmetic search over 29,760 ordered
// triples, seq-verified; best all-LINK is the same triple).
check('IC paragraph says 32 words', /32 words in the dictionary end in -IC/.test(text));
check('IC paragraph says 0 bare', /0 of them is IC-and-nothing-else/.test(text));
check('IC masters listed (1307, 1243, 1243)', /TECTONIC, CLINIC and CRITIC are the masters of the three new levels \\(1307, 1243 and 1243 points\\)/.test(text));
check('IC alley (538, 600, 1727, 2865)', /The alley runs TECTONIC \\(538\\) into CLINIC \\(600\\) into CIVIC \\(1727\\), 2865 points for three ICs in one round/.test(text));
check('IC new-master LINKs (538, 495, 495)', /TECTONIC is a LINK, a BRIDGE, a DIP, a QUAD, a SEVENTEEN, a TWO-PAIR, a KNOLL and an IC at once \\(538 points as a LINK value\\)/.test(text) && /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \\(495 points as a LINK value\\)/.test(text) && /CRITIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \\(495 points as a LINK value\\)/.test(text));
check('IC meets 30 of the other 70', /it meets 30 of the other 70 mechanics/.test(text));
check('IC never-meets list', /it never meets AGE, ARIA, ASCENT, AURORA, BOUND, CHOIR, DALE, DRY, ED, EIGHTEEN, ELEVEN, ER, FORTNIGHT, GAP6, GAP7, ING, LY, QUINTET, RANGE, REACH, SLALOM, SLIDE, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, TROUGH, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, UNISON, VALLEY, VAULT or ZIGZAG/.test(text));
check('Scoring lists IC', /an IC pays ×1\\.5/.test(text));
// Changed tag sentences (LINK form unless noted, x1.5).
check('CIVIC 2299 with IC', /CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a TWO-PAIR and an IC at once \\(2299 points as a level master\\)/.test(text));
check('CLINIC 495 with IC', /CLINIC is a LOOP, a BOOKEND, a SANDWICH, a QUAD, a CREST, a TWO-PAIR and an IC at once \\(495 points as a LINK value\\)/.test(text));
check('GARLIC 649 with IC', /GARLIC is a LINK, a DIP, a LEAP, a KNOLL and an IC at once \\(649 points as a level master\\)/.test(text));
check('LOGIC 79 with IC', /LOGIC is a WAVE, a WEAVE, a CREST, a STRETCH and an IC at once \\(79 points\\)/.test(text));
check('PLASTIC 89 with IC', /PLASTIC is a LINK, a BAKER, a KNOLL and an IC at once \\(89 points\\)/.test(text));
check('SEISMIC 364 with IC', /SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR, a KNOLL and an IC at once \\(364 points in the alley\\)/.test(text));
check('STATIC 88 with IC', /STATIC is a LINK, a SANDWICH, a CREST, a SWEET and an IC at once \\(88 points as a LINK value\\)/.test(text));
check('TRAGIC 66 with IC', /TRAGIC is a LINK, a SEVENTEEN, a KNOLL and an IC at once \\(66 points\\)/.test(text));
check('VOLCANIC 299 with IC', /VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN, a KNOLL and an IC at once \\(299 points as a LINK value\\)/.test(text));
// Changed alleys.
check('BOOKEND alley (334, 600, 714, 1648)', /The alley runs CLASSIC \\(334\\) into CLINIC \\(600\\) into CRITIC \\(714\\), 1648 points for three BOOKENDs in one round/.test(text));
check('SWEET alley (246, 364, 142, 752)', /The alley runs CURIOUS \\(246\\) into SEISMIC \\(364\\) into CHAOS \\(142\\), 752 points for three SWEETs in one round/.test(text));
// Changed masters lists (IC gains).
check('PLANE masters (569, 649, 599, 579)', /\\(569, 649, 599 and 579 points\\)/.test(text));
check('PLASTIC masters (634, 546, 597, 533)', /PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels \\(634, 546, 597 and 533 points\\)/.test(text));
check('ANGER masters (559, 566, 599, 573)', /ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \\(559, 566, 599 and 573 points\\)/.test(text));
// Stale guards for every v78 form that changed.
check('no stale CLINIC 165', !/CLINIC is a LINK, a BOOKEND, a SANDWICH, a QUAD, a CREST and a TWO-PAIR at once \\(165 points as a LINK value\\)/.test(text));
check('no stale CIVIC 1699', !/CIVIC is a LOOP, a MIRROR, a PEAK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TWO-PAIR at once \\(1699 points as a level master\\)/.test(text));
check('no stale GARLIC 599', !/GARLIC is a LINK, a DIP, a LEAP and a KNOLL at once \\(599 points as a level master\\)/.test(text));
check('no stale LOGIC 53', !/LOGIC is a WAVE, a WEAVE, a CREST and a STRETCH at once \\(53 points\\)/.test(text));
check('no stale PLASTIC 59', !/PLASTIC is a BAKER, a LINK and a KNOLL at once \\(59 points\\)/.test(text));
check('no stale SEISMIC 243', !/SEISMIC is a LINK, a DUET, a BRIDGE, a SWEET, a TWO-PAIR and a KNOLL at once \\(243 points in the alley\\)/.test(text));
check('no stale STATIC 59', !/STATIC is a LINK, a SANDWICH, a CREST and a SWEET at once \\(59 points as a LINK value\\)/.test(text));
check('no stale TRAGIC 44', !/TRAGIC is a SEVENTEEN, a LINK and a KNOLL at once \\(44 points\\)/.test(text));
check('no stale VOLCANIC 199', !/VOLCANIC is a LINK, a TRIO, a DIP, a NINETEEN and a KNOLL at once \\(199 points as a LINK value\\)/.test(text));
check('no stale BOOKEND alley 1099', !/The alley runs CLASSIC \\(223\\) into CLINIC \\(400\\) into CRITIC \\(476\\), 1099 points for three BOOKENDs in one round/.test(text));
check('no stale SWEET alley 631', !/The alley runs CURIOUS \\(246\\) into SEISMIC \\(243\\) into CHAOS \\(142\\), 631 points for three SWEETs in one round/.test(text));
check('no stale PLANE masters (569, 599, 599, 579)', !/\\(569, 599, 599 and 579 points\\)/.test(text));
check('no stale PLASTIC masters (589, 546, 597, 533)', !/PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels \\(589, 546, 597 and 533 points\\)/.test(text));
check('no stale ANGER masters (559, 566, 566, 573)', !/ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels \\(559, 566, 566 and 573 points\\)/.test(text));
check('no stale campaign 311', !/Campaign\\*\\* — 311 themed levels/.test(text));
check('no stale 172 badges', !/172 badges to earn/.test(text));
check('no stale 505 forge words', !/rotating through 505 forge words/.test(text));

"""

def main():
    shutil.copy('devtools/audit-readme-v78.mjs', 'devtools/audit-readme-v79.mjs')
    with open('devtools/audit-readme-v79.mjs', encoding='utf-8') as f:
        src = f.read()
    out = src
    for old, new, expected in REPLACEMENTS:
        n = out.count(old)
        if n != expected:
            print(f'COUNT MISMATCH: expected {expected}, found {n}: {old[:90]!r}')
            sys.exit(1)
        out = out.replace(old, new)
    anchor = "\nconsole.log(failures === 0 ? `ALL PASS (${passes} checks)` : `${failures} FAILURES (${passes} pass)`);"
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, SECTION_23 + anchor, 1)
    with open('devtools/audit-readme-v79.mjs', 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'audit adapted: {len(REPLACEMENTS)} replacements + section 23')

    # Crosscheck: AGE -> IC.
    shutil.copy('devtools/crosscheck-age-sentences-v78.mjs', 'devtools/crosscheck-ic-sentences-v79.mjs')
    with open('devtools/crosscheck-ic-sentences-v79.mjs', encoding='utf-8') as f:
        cc = f.read()
    cc = cc.replace('crosscheck-age-sentences-v78.mjs', 'crosscheck-ic-sentences-v79.mjs')
    cc = cc.replace('Focused cross-check (v78): every README sentence naming an AGE word must match',
                    'Focused cross-check (v79): every README sentence naming an IC word must match')
    cc = cc.replace('checked by forge-v77.mjs', 'checked by forge-v79.mjs')
    cc = cc.replace('det.isAgeWord(word)', 'det.isIcWord(word)')
    cc = cc.replace('age sentences checked=', 'ic sentences checked=')
    with open('devtools/crosscheck-ic-sentences-v79.mjs', 'w', encoding='utf-8') as f:
        f.write(cc)
    print('crosscheck adapted: AGE -> IC')

if __name__ == '__main__':
    main()
