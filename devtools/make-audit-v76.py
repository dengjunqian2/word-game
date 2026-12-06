#!/usr/bin/env python3
"""Build devtools/audit-readme-v76.mjs from audit-readme-v75.mjs.

Applies every v75->v76 value change with exact-count assertions, then
appends section 20 (ED paragraph + changed masters + stale guards for
every v75 form). Run from the version dir:
  python3 devtools/make-audit-v76.py
"""
import sys

SRC = 'devtools/audit-readme-v75.mjs'
DST = 'devtools/audit-readme-v76.mjs'

# (old, new, expected_count)
REPLACEMENTS = [
    ("// v75 README audit", "// v76 README audit", 1),
    ("against the v75 engine census", "against the v76 engine census", 1),
    ("aria: 'ARIA', ing: 'ING', ascent: 'ASCENT', er: 'ER' }", "aria: 'ARIA', ing: 'ING', ascent: 'ASCENT', er: 'ER', ed: 'ED' }", 1),
    ("claims 302, enumerates 302 names", "claims 305, enumerates 305 names", 1),
    ("'campaign claims 302', camp && Number(camp[1]) === 302",
     "'campaign claims 305', camp && Number(camp[1]) === 305", 1),
    ("'campaign enumerates 302', names.length === 302",
     "'campaign enumerates 305', names.length === 305", 1),
    ("'LEVELS holds 302', LEVELS.length === 302",
     "'LEVELS holds 305', LEVELS.length === 305", 1),
    ("'Grand Forge is level 302', LEVELS[301].name === 'Grand Forge', LEVELS[298].name",
     "'Grand Forge is level 305', LEVELS[304].name === 'Grand Forge', LEVELS[301].name", 1),
    ("'WORDSMITH is level 302 master', LEVELS[301].master === 'WORDSMITH', LEVELS[298].master",
     "'WORDSMITH is level 305 master', LEVELS[304].master === 'WORDSMITH', LEVELS[301].master", 1),
    ("'README says 166 badges', /166 badges to earn/",
     "'README says 168 badges', /168 badges to earn/", 1),
    ("'README says 498 forge words', /rotating through 498 forge words/",
     "'README says 499 forge words', /rotating through 499 forge words/", 1),
    # Meets counts (other 66 -> 67; +1 where the mechanic meets ED).
    ("'THREE-PAIR meets 48 of the other 66 (engine: 48, meets ER)', /it meets 48 of the other 66 mechanics/",
     "'THREE-PAIR meets 49 of the other 67 (engine: 49, meets ED)', /it meets 49 of the other 67 mechanics/", 1),
    ("'DALE meets 42 of the other 66', /it meets 42 of the other 66 mechanics/",
     "'DALE meets 42 of the other 67', /it meets 42 of the other 67 mechanics/", 1),
    ("'KNOLL meets 41 of the other 66', /it meets 41 of the other 66 mechanics/",
     "'KNOLL meets 42 of the other 67', /it meets 42 of the other 67 mechanics/", 1),
    ("'ZIGZAG meets 38 of the other 66', /it meets 38 of the other 66 mechanics/",
     "'ZIGZAG meets 38 of the other 67', /it meets 38 of the other 67 mechanics/", 1),
    ("'SLALOM meets 35 of the other 66', /it meets 35 of the other 66 mechanics/",
     "'SLALOM meets 35 of the other 67', /it meets 35 of the other 67 mechanics/", 1),
    ("'SWITCHBACK meets 36 of the other 66', /it meets 36 of the other 66 mechanics/",
     "'SWITCHBACK meets 36 of the other 67', /it meets 36 of the other 67 mechanics/", 1),
    ("'AURORA meets 43 of the other 66', /it meets 43 of the other 66 mechanics/",
     "'AURORA meets 43 of the other 67', /it meets 43 of the other 67 mechanics/", 1),
    ("'ARIA meets 57 of the other 66', /it meets 57 of the other 66 mechanics/",
     "'ARIA meets 58 of the other 67', /it meets 58 of the other 67 mechanics/", 1),
    ("'ING meets 35 of the other 66', /it meets 35 of the other 66 mechanics/",
     "'ING meets 35 of the other 67', /it meets 35 of the other 67 mechanics/", 1),
    ("'ASCENT meets 40 of the other 66', /it meets 40 of the other 66 mechanics/",
     "'ASCENT meets 41 of the other 67', /it meets 41 of the other 67 mechanics/", 1),
    # Never-meets lists: ED joins where the mechanic never meets it.
    # THREE-PAIR, KNOLL, ARIA, ASCENT meet ED — their lists are unchanged
    # (only the check name drops the stale "gains ER" where it had one).
    ("'KNOLL never-meets list gains ER'", "'KNOLL never-meets list'", 1),
    ("'DALE never-meets list'", "'DALE never-meets list gains ED'", 1),
    ("CREST, DIP, DOUBLE, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG",
     "CREST, DIP, DOUBLE, ED, GAP6, GAP7, ING, KNOLL, MIRROR, PEAK, QUINTET, RANGE, RAVINE, SLALOM, SLIDE, STAIR, SWITCHBACK, TAIL, THREE-PAIR, TROUGH, TWIN, UNISON, VALLEY, WAVE or ZIGZAG", 1),
    ("'ZIGZAG never-meets list gains ER'",
     "'ZIGZAG never-meets list gains ED'", 1),
    ("ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY",
     "ASCENT, CREST, DALE, DIP, DOUBLE, DRY, ED, ER, KNOLL, MIRROR, NINETEEN, PEAK, RANGE, RAVINE, SLALOM, SLIDE, STAIR, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, UNISON or VALLEY", 1),
    ("'SLALOM never-meets list'", "'SLALOM never-meets list gains ED'", 1),
    ("ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG",
     "ARIA, AURORA, ASCENT, BAKER, CHOIR, CREST, DALE, DIP, DOUBLE, DRY, ED, ING, KNOLL, NINETEEN, PEAK, QUINTET, RANGE, RAVINE, SLIDE, STAIR, STUMBLE, SWEET, SWITCHBACK, TAIL, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTWO, TWIN, UNISON, VALLEY or ZIGZAG", 1),
    ("'SWITCHBACK never-meets list gains ER'",
     "'SWITCHBACK never-meets list gains ED'", 1),
    ("DALE, KNOLL, ZIGZAG, SLALOM, ASCENT or ER/.test(text)",
     "DALE, KNOLL, ZIGZAG, SLALOM, ASCENT, ER or ED/.test(text)", 1),
    ("'AURORA never-meets list gains ER'",
     "'AURORA never-meets list gains ED'", 1),
    ("it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT",
     "it never meets ASCENT, BAKER, BOUND, DOZEN, DRY, ED, EDGE, ER, EIGHTEEN, ELEVEN, GAP, ING, NINETEEN, QUARTER, SEVENTEEN, SLALOM, SPAN, STRETCH, TROUGH, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or VAULT", 1),
    ("'ING never-meets list gains ER'",
     "'ING never-meets list gains ED'", 1),
    ("ARIA, ASCENT, AURORA, DALE, DECADE, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE",
     "ARIA, ASCENT, AURORA, DALE, DECADE, ED, EIGHTEEN, ER, FORTNIGHT, GAP6, MIRROR, NINETEEN, QUARTER, QUINTET, RANGE, REACH, SEVENTEEN, SLALOM, SLIDE, STAIR, STUMBLE, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, TWIN, VALLEY or WEAVE", 1),
    # ER's own meets line (section 19): count stays 44, never-list gains ED.
    ("check('ER meets 44 of the other 66', /it meets 44 of the other 66 mechanics/.test(text));",
     "check('ER meets 44 of the other 67', /it meets 44 of the other 67 mechanics/.test(text));", 1),
    ("check('ER never-meets list', /it never meets AURORA, CHOIR, CREST, DIP, DRY, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));",
     "check('ER never-meets list gains ED', /it never meets AURORA, CHOIR, CREST, DIP, DRY, ED, EIGHTEEN, ING, KNOLL, NINETEEN, PEAK, QUINTET, RAVINE, SLIDE, SWITCHBACK, TAIL, TWIN, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO or ZIGZAG/.test(text));", 1),
    # Masters lists total: the ED paragraph adds a three-word list.
    ("total masters lists is 47 (41 four-word + 6 three-word)",
     "total masters lists is 48 (41 four-word + 7 three-word)", 1),
    ("are the masters of the three new levels/g) || []).length === 6",
     "are the masters of the three new levels/g) || []).length === 7", 1),
    # Changed tag sentence.
    ("check('DEVELOPED 1558 with LOOP and TRIPLE', /DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST and a TRIPLE at once \\(1558 points as a LINK value\\)/.test(text));",
     "check('DEVELOPED 2337 with LOOP, TRIPLE and ED', /DEVELOPED is a LINK, a LOOP, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7, a CREST, a TRIPLE and an ED at once \\(2337 points as a LINK value\\)/.test(text));", 1),
    # ASCENT alley (appears twice: ASCENT section + section 19).
    ("check('ASCENT alley (1211, 172, 1259, 2642)', /The alley runs STUDIOUS \\(1211\\) into STUFFED \\(172\\) into DEFENDER \\(1259\\), 2642 points for three Ascents in one round/.test(text));",
     "check('ASCENT alley (1211, 257, 1259, 2727)', /The alley runs STUDIOUS \\(1211\\) into STUFFED \\(257\\) into DEFENDER \\(1259\\), 2727 points for three Ascents in one round/.test(text));", 2),
]

SECTION_20 = r'''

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
check('ED meets 43 of the other 67', /it meets 43 of the other 67 mechanics/.test(text));
check('ED never-meets list', /it never meets AURORA, BOUND, DALE, DRY, ELEVEN, ER, GAP6, ING, RANGE, RAVINE, SLALOM, STAIR, STRIDE, STUMBLE, SWITCHBACK, TAIL, TROUGH, TWENTY, TWENTYFOUR, TWENTYONE, TWENTYTHREE, TWENTYTWO, VALLEY or ZIGZAG/.test(text));
check('Scoring lists ED', /an ED pays ×1\.5/.test(text));
// Changed tag sentences (all LINK form, ED appended).
check('DEED 442 with ED', /DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND, a BRIDGE, a TWO-PAIR and an ED at once \(442 points\)/.test(text));
check('VEXED 355 with ED', /VEXED is a LINK, a WEAVE, a SANDWICH, a DIP, an EIGHTEEN, a KNOLL and an ED at once \(355 points as a LINK value\)/.test(text));
check('WICKED 176 with ED', /WICKED is a LINK, a DIP, a NINETEEN, a KNOLL and an ED at once \(176 points as a LINK value\)/.test(text));
// Changed alleys.
check('ASCENT alley (1211, 257, 1259, 2727)', /The alley runs STUDIOUS \(1211\) into STUFFED \(257\) into DEFENDER \(1259\), 2727 points for three Ascents in one round/.test(text));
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
    out = out.replace(anchor, SECTION_20 + "\n" + anchor, 1)
    with open(DST, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'wrote {DST} ({len(REPLACEMENTS)} replacements + section 20)')

if __name__ == '__main__':
    main()
