#!/usr/bin/env python3
"""Build devtools/audit-readme-v77.mjs from audit-readme-v76.mjs.

Applies every v76->v77 value change with exact-count assertions, then
appends section 21 (LY paragraph + changed masters + changed alleys +
changed sentences + stale guards for every v76 form). Run from the version dir:
  python3 devtools/make-audit-v77.py
"""
import sys

SRC = 'devtools/audit-readme-v76.mjs'
DST = 'devtools/audit-readme-v77.mjs'

# (old, new, expected_count)
REPLACEMENTS = [
    ("// v76 README audit", "// v77 README audit", 1),
    ("against the v76 engine census", "against the v77 engine census", 1),
    ("aria: 'ARIA', ing: 'ING', ascent: 'ASCENT', er: 'ER', ed: 'ED' }", "aria: 'ARIA', ing: 'ING', ascent: 'ASCENT', er: 'ER', ed: 'ED', ly: 'LY' }", 1),
    ("claims 305, enumerates 305 names", "claims 308, enumerates 308 names", 1),
    ("'campaign claims 305', camp && Number(camp[1]) === 305",
     "'campaign claims 308', camp && Number(camp[1]) === 308", 1),
    ("'campaign enumerates 305', names.length === 305",
     "'campaign enumerates 308', names.length === 308", 1),
    ("'LEVELS holds 305', LEVELS.length === 305",
     "'LEVELS holds 308', LEVELS.length === 308", 1),
    ("'Grand Forge is level 305', LEVELS[304].name === 'Grand Forge', LEVELS[301].name",
     "'Grand Forge is level 308', LEVELS[307].name === 'Grand Forge', LEVELS[304].name", 1),
    ("'WORDSMITH is level 305 master', LEVELS[304].master === 'WORDSMITH', LEVELS[301].master",
     "'WORDSMITH is level 308 master', LEVELS[307].master === 'WORDSMITH', LEVELS[304].master", 1),
    ("'README says 168 badges', /168 badges to earn/",
     "'README says 170 badges', /170 badges to earn/", 1),
    ("'README says 499 forge words', /rotating through 499 forge words/",
     "'README says 502 forge words', /rotating through 502 forge words/", 1),
    # Meets counts (other 67 -> 68; DALE 42 -> 43, the only count that moves).
    ("'THREE-PAIR meets 49 of the other 67 (engine: 49, meets ED)', /it meets 49 of the other 67 mechanics/",
     "'THREE-PAIR meets 49 of the other 68 (engine: 49)', /it meets 49 of the other 68 mechanics/", 1),
    ("'DALE meets 42 of the other 67', /it meets 42 of the other 67 mechanics/",
     "'DALE meets 43 of the other 68', /it meets 43 of the other 68 mechanics/", 1),
    ("'KNOLL meets 42 of the other 67', /it meets 42 of the other 67 mechanics/",
     "'KNOLL meets 42 of the other 68', /it meets 42 of the other 68 mechanics/", 1),
    ("'ZIGZAG meets 38 of the other 67', /it meets 38 of the other 67 mechanics/",
     "'ZIGZAG meets 38 of the other 68', /it meets 38 of the other 68 mechanics/", 1),
    ("'SLALOM meets 35 of the other 67', /it meets 35 of the other 67 mechanics/",
     "'SLALOM meets 35 of the other 68', /it meets 35 of the other 68 mechanics/", 1),
    ("'SWITCHBACK meets 36 of the other 67', /it meets 36 of the other 67 mechanics/",
     "'SWITCHBACK meets 36 of the other 68', /it meets 36 of the other 68 mechanics/", 1),
    ("'AURORA meets 43 of the other 67', /it meets 43 of the other 67 mechanics/",
     "'AURORA meets 43 of the other 68', /it meets 43 of the other 68 mechanics/", 1),
    ("'ARIA meets 58 of the other 67', /it meets 58 of the other 67 mechanics/",
     "'ARIA meets 58 of the other 68', /it meets 58 of the other 68 mechanics/", 1),
    ("'ING meets 35 of the other 67', /it meets 35 of the other 67 mechanics/",
     "'ING meets 35 of the other 68', /it meets 35 of the other 68 mechanics/", 1),
    ("'ASCENT meets 41 of the other 67', /it meets 41 of the other 67 mechanics/",
     "'ASCENT meets 41 of the other 68', /it meets 41 of the other 68 mechanics/", 1),
    # Never-meets lists: LY joins where the mechanic never meets it.
    # DALE meets LY — its list is unchanged (only the check name drops
    # the stale "gains ED").
    ("'DALE never-meets list gains ED'", "'DALE never-meets list'", 1),
    ("'THREE-PAIR never-meets list', /it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/",
     "'THREE-PAIR never-meets list gains LY', /it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, LY, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/", 1),
    ("'KNOLL never-meets list', /it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/",
     "'KNOLL never-meets list gains LY', /it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, LY, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/", 1),
    ("'ZIGZAG never-meets list gains ED'",
     "'ZIGZAG never-meets list gains LY'", 1),
    ("ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY",
     "ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, LY, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY", 1),
    ("'SLALOM never-meets list gains ED'",
     "'SLALOM never-meets list gains LY'", 1),
    ("ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG",
     "ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG", 1),
    ("'SWITCHBACK never-meets list gains ED'",
     "'SWITCHBACK never-meets list gains LY'", 1),
    ("DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED/.test(text)",
     "DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER, ED or LY/.test(text)", 1),
    ("'AURORA never-meets list gains ED'",
     "'AURORA never-meets list gains LY'", 1),
    ("it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT",
     "it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, LY, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT", 1),
    ("'ARIA never-meets list', /it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/",
     "'ARIA never-meets list gains LY', /it never meets ASCENT, DRY, ING, LY, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/", 1),
    ("'ING never-meets list gains ED'",
     "'ING never-meets list gains LY'", 1),
    ("ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE",
     "ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, LY, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE", 1),
    ("'ASCENT never-meets list', /it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/",
     "'ASCENT never-meets list gains LY', /it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, LY, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/", 1),
    # ER's own meets line (section 19): count stays 44, never-list gains LY.
    ("check('ER meets 44 of the other 67', /it meets 44 of the other 67 mechanics/.test(text));",
     "check('ER meets 44 of the other 68', /it meets 44 of the other 68 mechanics/.test(text));", 1),
    ("check('ER never-meets list gains ED', /it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
     "check('ER never-meets list gains LY', /it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, LY, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));", 1),
    # ED's own meets line (section 20): count stays 43, never-list gains LY.
    ("check('ED meets 43 of the other 67', /it meets 43 of the other 67 mechanics/.test(text));",
     "check('ED meets 43 of the other 68', /it meets 43 of the other 68 mechanics/.test(text));", 1),
    ("check('ED never-meets list', /it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));",
     "check('ED never-meets list gains LY', /it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, LY, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));", 1),
    # DALE masters list: FIREFLY 937 -> 1156.
    ("check('DALE masters listed (1038, 937, 1129, 1300)', /ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \\(1038, 937, 1129 and 1300 points\\)/.test(text));",
     "check('DALE masters listed (1038, 1156, 1129, 1300)', /ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \\(1038, 1156, 1129 and 1300 points\\)/.test(text));", 1),
    ("check('AVOCADO masters (1038, 937, 1129, 1300)', /\\(1038, 937, 1129 and 1300 points\\)/.test(text));",
     "check('AVOCADO masters (1038, 1156, 1129, 1300)', /\\(1038, 1156, 1129 and 1300 points\\)/.test(text));", 1),
    # Masters lists total: the LY paragraph adds a three-word list.
    ("total masters lists is 48 (41 four-word + 7 three-word)",
     "total masters lists is 49 (41 four-word + 8 three-word)", 1),
    ("are the masters of the three new levels/g) || []).length === 7",
     "are the masters of the three new levels/g) || []).length === 8", 1),
]

SECTION_21 = r'''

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
check('LY meets 31 of the other 68', /it meets 31 of the other 68 mechanics/.test(text));
check('LY never-meets list', /it never meets ARIA, ASCENT, AURORA, BOOKEND, BRIDGE, CHOIR, CREST, DIP, DOZEN, ED, EDGE, ELEVEN, ER, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, PENTA, QUAD, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, SPAN, STRETCH, SWEET, SWITCHBACK, TAIL, THREE-PAIR, TRIPLE, VAULT, WEAVE or ZIGZAG/.test(text));
check('Scoring lists LY', /an LY pays ×1\.5/.test(text));
// Changed tag sentences (LINK form, LY appended in engine order).
check('KINDLY 154 with LY', /KINDLY is a LINK, a CLUSTER, a TROUGH, a FORTNIGHT and an LY at once \(154 points as a LINK value\)/.test(text));
check('DAILY 128 with LY (alley marginal)', /DAILY is a LINK, a VALLEY, a DUET, a TWENTYONE and an LY at once \(128 points in the alley\)/.test(text));
// Changed alleys.
check('TRIO alley (66, 173, 159, 398)', /The alley runs GLOBAL \(66\) into LIKELY \(173\) into LIVELY \(159\), 398 points for three TRIOs in one round/.test(text));
check('TWENTYONE alley (69, 108, 128, 305)', /The alley runs DONKEY \(69\) into YIELD \(108\) into DAILY \(128\), 305 points for three TWENTYONEs in one round/.test(text));
// Stale guards for every v76 form that changed.
check('no stale THREE-PAIR meets 49 of 67', !/it meets 49 of the other 67 mechanics/.test(text));
check('no stale DALE meets 42 of 67', !/it meets 42 of the other 67 mechanics/.test(text));
check('no stale KNOLL meets 42 of 67', !/it meets 42 of the other 67 mechanics/.test(text));
check('no stale ZIGZAG meets 38 of 67', !/it meets 38 of the other 67 mechanics/.test(text));
check('no stale SLALOM meets 35 of 67', !/it meets 35 of the other 67 mechanics/.test(text));
check('no stale SWITCHBACK meets 36 of 67', !/it meets 36 of the other 67 mechanics/.test(text));
check('no stale AURORA meets 43 of 67', !/it meets 43 of the other 67 mechanics/.test(text));
check('no stale ARIA meets 58 of 67', !/it meets 58 of the other 67 mechanics/.test(text));
check('no stale ING meets 35 of 67', !/it meets 35 of the other 67 mechanics/.test(text));
check('no stale ASCENT meets 41 of 67', !/it meets 41 of the other 67 mechanics/.test(text));
check('no stale ER meets 44 of 67', !/it meets 44 of the other 67 mechanics/.test(text));
check('no stale ED meets 43 of 67', !/it meets 43 of the other 67 mechanics/.test(text));
check('no stale THREE-PAIR never-meets (no LY)', !/it never meets ASCENT, BAKER, CHOIR, DALE, DOZEN, EIGHTEEN, NINETEEN, PEAK, QUINTET, REACH, SLIDE, STAIR, STUMBLE, TRIPLE, TWENTY, TWENTYFOUR, TWENTYONE or TWENTYTWO/.test(text));
check('no stale KNOLL never-meets (no LY)', !/it never meets CREST, DALE, DOUBLE, ER, GAP6, GAP7, MIRROR, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYTHREE, TWENTYTWO, TWIN, UNISON, VALLEY, WAVE or ZIGZAG/.test(text));
check('no stale ZIGZAG never-meets (no LY)', !/it never meets ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY/.test(text));
check('no stale SLALOM never-meets (no LY)', !/it never meets ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG/.test(text));
check('no stale SWITCHBACK never-meets (no LY)', !/it never meets DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON, TWIN, DRY, CHOIR, TAIL, STUMBLE, DIP, LEAP, TROUGH, CREST, RAVINE, RANGE, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE, TWENTYFOUR, DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED/.test(text));
check('no stale AURORA never-meets (no LY)', !/it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT/.test(text));
check('no stale ARIA never-meets (no LY)', !/it never meets ASCENT, DRY, ING, SLALOM, TWIN, TWENTY, TWENTYTWO, TWENTYTHREE or TWENTYFOUR/.test(text));
check('no stale ING never-meets (no LY)', !/it never meets ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE/.test(text));
check('no stale ASCENT never-meets (no LY)', !/it never meets ARIA, AURORA, BOUND, DECADE, DIP, DRY, GAP7, ING, MIRROR, NINETEEN, QUINTET, RAVINE, REACH, SEVENTEEN, SLALOM, SLIDE, STRETCH, SWITCHBACK, THREE-PAIR, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWIN, WAVE or ZIGZAG/.test(text));
check('no stale ER never-meets (no LY)', !/it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));
check('no stale ED never-meets (no LY)', !/it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));
check('no stale KINDLY 103', !/KINDLY is a LINK, a TROUGH, a CLUSTER and a FORTNIGHT at once \(103 points as a LINK value\)/.test(text));
check('no stale DAILY 85', !/DAILY is a LINK, a VALLEY, a DUET and a TWENTYONE at once \(85 points in the alley\)/.test(text));
check('no stale TRIO alley 265 (GLOBAL 44)', !/The alley runs GLOBAL \(44\) into LIKELY \(115\) into LIVELY \(106\), 265 points for three TRIOs in one round/.test(text));
check('no stale TWENTYONE alley 262', !/The alley runs DONKEY \(69\) into YIELD \(108\) into DAILY \(85\), 262 points for three TWENTYONEs in one round/.test(text));
check('no stale DALE masters (1038, 937, 1129, 1300)', !/ABSTRACT, FIREFLY, EQUINOX and AVOCADO are the masters of the four new levels \(1038, 937, 1129 and 1300 points\)/.test(text));
check('no stale campaign 305', !/Campaign\*\* — 305 themed levels/.test(text));
check('no stale 168 badges', !/168 badges to earn/.test(text));
check('no stale 499 forge words', !/rotating through 499 forge words/.test(text));
'''

def main():
    with open(SRC, encoding='utf-8') as f:
        src = f.read()
    out = src
    for old, new, expected in REPLACEMENTS:
        n = out.count(old)
        if n != expected:
            print(f'COUNT MISMATCH: expected {expected}, found {n}: {old[:80]!r}')
            sys.exit(1)
        out = out.replace(old, new)
    anchor = "console.log(failures === 0 ? `ALL PASS (${passes} checks)`"
    if anchor not in out:
        print('ANCHOR NOT FOUND')
        sys.exit(1)
    out = out.replace(anchor, SECTION_21 + "\n" + anchor, 1)
    with open(DST, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'wrote {DST} ({len(REPLACEMENTS)} replacements + section 21)')

if __name__ == '__main__':
    main()
