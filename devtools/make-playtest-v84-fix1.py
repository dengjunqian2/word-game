#!/usr/bin/env python3
"""Fix the 5 play-test run-1 failures (devtools/playtest-v84-run1.log).

All five are stale v83 expectations the derive script did not cover —
the play-test gate caught them as designed (v80/v81/v82/v83 pattern):
- TROUGH alley: TROPICAL gains AL — 86 -> 129 in the alley, cumulative
  145 -> 188 / 272 -> 315 (BASKET 59, LAWYER 127 unchanged).
- BENGAL single 44 -> 66 (LINK+DECADE+DALE+AL) and BENGAL master 566 -> 599.
- CAPITAL single 200 -> 301 (LINK+WAVE+WEAVE+TRIO+STRETCH+SLALOM+AL),
  neutral 200 (engine-verified).
Also fixed while here (comment-only, engine-verified): the DECADE intro
comment's partial products (DESIGN 26 -> 39, RADISH 33 -> 49, BENGAL
29 -> 66, DANDELION 159 -> 357) and its stale "140 words, 3 bare"
(census: DECADE 142 words, 0 bare); the DECADE masters comment's stale
values (539/549/544/659 -> 559/573/599/1036); and my own AL masters
comment, which wrongly said BENGAL has no dedicated master check —
it does (DECADE masters, now 599).
Run from the version dir: python3 devtools/make-playtest-v84-fix1.py
"""
import pathlib

P = pathlib.Path(__file__).resolve().parent / "playtest.cjs"
s = P.read_text()

REPLACEMENTS = [
    # TROUGH alley comment + checks
    ("  // TROUGH alley: BASKET (59) -> TROPICAL (145) -> LAWYER (272) in one",
     "  // TROUGH alley: BASKET (59) -> TROPICAL (188) -> LAWYER (315) in one"),
    ("  // TROPICAL is a TROUGH and a REACH (T and L are eight apart), so it\n  // pays 86 on its own;",
     "  // TROPICAL is a TROUGH, a REACH (T and L are eight apart) and an AL, so it\n  // pays 129 on its own;"),
    ("check('trough alley TROPICAL (score 145)', alleyTropicalState.includes('Score 145') && alleyTropicalState.includes('TROPICAL forged!'), alleyTropicalState);",
     "check('trough alley TROPICAL (score 188)', alleyTropicalState.includes('Score 188') && alleyTropicalState.includes('TROPICAL forged!'), alleyTropicalState);"),
    ("check('trough alley LAWYER (score 272)', alleyLawyerState.includes('Score 272') && alleyLawyerState.includes('LAWYER forged!'), alleyLawyerState);",
     "check('trough alley LAWYER (score 315)', alleyLawyerState.includes('Score 315') && alleyLawyerState.includes('LAWYER forged!'), alleyLawyerState);"),
    # DECADE intro comment: full products matching the checks, true census counts
    ("  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10. 140 words in the dictionary are\n  // DECADEs, 3 of them bare (DESIGN, RADISH, BENGAL). DESIGN (anchor D) is\n  // a bare DECADE: 8 base x1.45 length x1.5 link x1.5 decade = 26.\n  // RADISH (anchor R) is a bare DECADE: 10 base x1.45 length x1.5 link\n  // x1.5 decade = 33. BENGAL (anchor B) is a bare DECADE: 9 base\n  // x1.45 length x1.5 link x1.5 decade = 29. DANDELION (anchor D) is a\n  // DECADE, a DUET, a BRIDGE and a PENTA: 11 base x1.9 length x1.5 link\n  // x1.5 duet x1.5 bridge x1.5 decade x1.5 penta = 159.",
     "  // STRIDE 6, BOUND 7, REACH 8, STRETCH 9, DECADE 10. 142 words in the dictionary are\n  // DECADEs, 0 of them bare. DESIGN (anchor D) is a DECADE and a DALE:\n  // 8 base x1.45 length x1.5 link x1.5 decade x1.5 dale = 39.\n  // RADISH (anchor R) is a DECADE and a KNOLL: 10 base x1.45 length\n  // x1.5 link x1.5 decade x1.5 knoll = 49. BENGAL (anchor B) is a DECADE,\n  // a DALE and an AL: 9 base x1.45 length x1.5 link x1.5 decade x1.5 dale\n  // x1.5 al = 66. DANDELION (anchor D) is a\n  // DECADE, a DUET, a BRIDGE, a PENTA, a TWO-PAIR and a SWITCHBACK:\n  // 11 base x1.9 length x1.5 link x1.5 duet x1.5 bridge x1.5 decade\n  // x1.5 penta x1.5 two-pair x1.5 switchback = 357."),
    # BENGAL single + DECADE masters comment + BENGAL master
    ("check('BENGAL forges for 44 (LINK+DECADE+DALE)', bengalState.includes('Score 44') && bengalState.includes('BENGAL forged!'), bengalState);",
     "check('BENGAL forges for 66 (LINK+DECADE+DALE+AL)', bengalState.includes('Score 66') && bengalState.includes('BENGAL forged!'), bengalState);"),
    ("  // DECADE masters: DESIGN 539, RADISH 549, BENGAL 544, DANDELION 659 —",
     "  // DECADE masters: DESIGN 559, RADISH 573, BENGAL 599, DANDELION 1036 —"),
    ("  // DECADE, on top of the +500 master bonus. DESIGN, RADISH and BENGAL\n  // are bare DECADEs; DANDELION is a DUET and a BRIDGE too.",
     "  // DECADE, on top of the +500 master bonus. DESIGN is a DALE too,\n  // RADISH a KNOLL too, BENGAL a DALE and an AL too; DANDELION is a DUET\n  // and a BRIDGE too. (v84: BENGAL 566 -> 599 — BENGAL is an AL word now.)"),
    ("check('BENGAL master pays 566', bengalMasterScore === 566, 'score=' + bengalMasterScore);",
     "check('BENGAL master pays 599', bengalMasterScore === 599, 'score=' + bengalMasterScore);"),
    # SLALOM comment + CAPITAL check
    ("  // WAVE, a WEAVE, a TRIO, a STRETCH and a SLALOM: 200 points (neutral\n  // 134). DAUGHTER (anchor D) is a LINK, a DUET, a CLUSTER, a",
     "  // WAVE, a WEAVE, a TRIO, a STRETCH, a SLALOM and an AL: 301 points (neutral\n  // 200). DAUGHTER (anchor D) is a LINK, a DUET, a CLUSTER, a"),
    ("check('CAPITAL forges for 200 (LINK+WAVE+WEAVE+TRIO+STRETCH+SLALOM)', capitalState.includes('Score 200') && capitalState.includes('CAPITAL forged!'), capitalState);",
     "check('CAPITAL forges for 301 (LINK+WAVE+WEAVE+TRIO+STRETCH+SLALOM+AL)', capitalState.includes('Score 301') && capitalState.includes('CAPITAL forged!'), capitalState);"),
    # my own AL masters comment: BENGAL DOES have a dedicated master check
    ("  // Five older masters gained AL and are re-checked above: CRYSTAL\n  // 646 -> 719 has no dedicated master check in this file; GLOBAL\n  // 566 -> 599 and INTERNAL 606 -> 659 (TRIO masters), HOSPITAL\n  // 615 -> 673 (LEAP masters); BENGAL 566 -> 599 has no dedicated\n  // master check in this file.",
     "  // Five older masters gained AL and are re-checked above: CRYSTAL\n  // 646 -> 719 has no dedicated master check in this file; GLOBAL\n  // 566 -> 599 and INTERNAL 606 -> 659 (TRIO masters), HOSPITAL\n  // 615 -> 673 (LEAP masters), BENGAL 566 -> 599 (DECADE masters)."),
]

for old, new in REPLACEMENTS:
    n = s.count(old)
    assert n == 1, f"expected 1x, found {n}x: {old[:90]!r}"
    s = s.replace(old, new)

P.write_text(s)
print(f"fix1 OK: {len(REPLACEMENTS)} replacements")
