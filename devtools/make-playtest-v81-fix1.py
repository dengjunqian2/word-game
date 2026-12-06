#!/usr/bin/env python3
"""Fix the 11 stale expectations play-test run 1 caught (v81).

Run 1 finished 11 FAILURES — all stale checks the first INE grep missed
(because the first grep's output was truncated mid-file; never trust a
truncated grep). Every new value is engine-verified (run 1's actual
scores, all +309 on the FUSE alley = SHINE +13 and SUNSHINE +296):
- FUSE alley (same Blitz round as SUN/SHINE/SUNSHINE): totals 641->950,
  661->970, 670->979, 2008->2317, 2090->2399, 2182->2491, 3366->3675.
  Per-word pays unchanged (TEN 20, ANT 9, TENANT 1338, TEAR 82,
  DROP 92, TEARDROP 1184) — none of those words gained INE.
- REACH alley: MACHINE 76->113, ELM 96->133, MEGAPHONE 331->368
  (MACHINE +37 propagates; ELM pays 20, MEGAPHONE pays 235, as in
  the README). Comment arithmetic fixed too (was 50/20/157/227,
  stale since before v80; MACHINE is not bare — KNOLL + INE;
  MEGAPHONE is also a SWITCHBACK).
- FORTNIGHT SHINE: 35->53 (+INE); comment arithmetic extended to the
  full form (was "bare FORTNIGHT ... = 23", which already omitted
  KNOLL in v80).
Run from the version dir: python3 devtools/make-playtest-v81-fix1.py
"""
import sys

SRC = 'devtools/playtest.cjs'

REPLACEMENTS = [
    # FUSE alley comment totals.
    ("  // alley runs: SUNSHINE (total 641), TEN 20 (total 661), ANT 9\n  // (molten, total 670), TENANT 1338 (total 2008), TEAR 82 (total 2090),\n  // DROP 92 (total 2182), TEARDROP 1184 (total 3366),",
     "  // alley runs: SUNSHINE (total 950), TEN 20 (total 970), ANT 9\n  // (molten, total 979), TENANT 1338 (total 2317), TEAR 82 (total 2399),\n  // DROP 92 (total 2491), TEARDROP 1184 (total 3675),", 1),
    # FUSE alley checks.
    ("check('alley after SUNSHINE (score 641)', alleySunshineState.includes('Score 641')",
     "check('alley after SUNSHINE (score 950)', alleySunshineState.includes('Score 950')", 1),
    ("check('alley TEN (score 661)', alleyTenState.includes('Score 661')",
     "check('alley TEN (score 970)', alleyTenState.includes('Score 970')", 1),
    ("check('alley ANT lights the furnace molten (score 670)', alleyAntState.includes('Score 670')",
     "check('alley ANT lights the furnace molten (score 979)', alleyAntState.includes('Score 979')", 1),
    ("check('alley TENANT pays molten x2 (score 2008)', alleyTenantState.includes('Score 2008')",
     "check('alley TENANT pays molten x2 (score 2317)', alleyTenantState.includes('Score 2317')", 1),
    ("check('alley TEAR pays molten x2 (score 2090)', alleyTearState.includes('Score 2090')",
     "check('alley TEAR pays molten x2 (score 2399)', alleyTearState.includes('Score 2399')", 1),
    ("check('alley DROP pays molten x2 (score 2182)', alleyDropState.includes('Score 2182')",
     "check('alley DROP pays molten x2 (score 2491)', alleyDropState.includes('Score 2491')", 1),
    ("check('alley TEARDROP pays molten x2 + LEAP (score 3366)', alleyTeardropState.includes('Score 3366')",
     "check('alley TEARDROP pays molten x2 + LEAP (score 3675)', alleyTeardropState.includes('Score 3675')", 1),
    # REACH alley comment.
    ("  // REACH alley: MACHINE (50) -> ELM (20) -> MEGAPHONE (157) in one\n  // School round (anchor M, then E, then M). All three are LINKs, so the\n  // chain climbs to 3 and the streak lifts the second forge x1.1 and the\n  // third x1.2: 50 + 20 + 157 = 227. ELM is a LINK, a STAIR and a REACH;\n  // MEGAPHONE is a LINK, a REACH and a GAP6; only MACHINE is a bare REACH here\n  // (ELM is a STAIR too). None of the three is a School theme word, so\n  // no THEME bonus leaks into the alley.",
     "  // REACH alley: MACHINE (113) -> ELM (20) -> MEGAPHONE (235) in one\n  // School round (anchor M, then E, then M). All three are LINKs, so the\n  // chain climbs to 3 and the streak lifts the second forge x1.1 and the\n  // third x1.2: 113 + 20 + 235 = 368. ELM is a LINK, a STAIR and a REACH;\n  // MEGAPHONE is a LINK, a REACH, a GAP6 and a SWITCHBACK; MACHINE is a\n  // LINK, a REACH, a KNOLL and an INE (ELM is a STAIR too). None of the\n  // three is a School theme word, so no THEME bonus leaks into the alley.", 1),
    # REACH alley checks.
    ("check('reach alley MACHINE (score 76)', alleyMachineState.includes('Score 76')",
     "check('reach alley MACHINE (score 113)', alleyMachineState.includes('Score 113')", 1),
    ("check('reach alley ELM (score 96)', alleyElmState.includes('Score 96')",
     "check('reach alley ELM (score 133)', alleyElmState.includes('Score 133')", 1),
    ("check('reach alley MEGAPHONE (score 331)', alleyMegaphoneState.includes('Score 331')",
     "check('reach alley MEGAPHONE (score 368)', alleyMegaphoneState.includes('Score 368')", 1),
    # FORTNIGHT SHINE comment + check.
    ("  // x1.3 length x1.5 link x1.5 fortnight = 20. SHINE (anchor S) is a bare\n  // FORTNIGHT: 8 base x1.3 length x1.5 link x1.5 fortnight = 23.",
     "  // x1.3 length x1.5 link x1.5 fortnight = 20. SHINE (anchor S) is a LINK,\n  // a FORTNIGHT, a KNOLL and an INE: 8 base x1.3 length x1.5 link x1.5 fortnight x1.5 knoll x1.5 ine = 53.", 1),
    ("check('SHINE forges for 35 (LINK+FORTNIGHT+KNOLL)', shineFortnightState.includes('Score 35')",
     "check('SHINE forges for 53 (LINK+FORTNIGHT+KNOLL+INE)', shineFortnightState.includes('Score 53')", 1),
]

def main():
    with open(SRC, encoding='utf-8') as f:
        src = f.read()
    out = src
    for old, new, expected in REPLACEMENTS:
        n = out.count(old)
        if n != expected:
            print(f'COUNT MISMATCH: expected {expected}, found {n}: {old[:90]!r}')
            sys.exit(1)
        out = out.replace(old, new)
    with open(SRC, 'w', encoding='utf-8') as f:
        f.write(out)
    print(f'applied {len(REPLACEMENTS)} replacements')

if __name__ == '__main__':
    main()
