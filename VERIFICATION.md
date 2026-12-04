# LEXIFORGE v14 — Verification

Built 2026-12-04 from a copy of v13 (no .git). NOT pushed, NOT bundled.

## What changed vs v13

### New mechanic — VALLEY (×1.5, stacks)
A forged word whose letters fall to a single low point, then rise, pays
×1.5. Definition (engine's own, verified by script, never by hand):
non-increasing up to the first min letter, non-decreasing after, with at
least one strict fall before the valley and at least one strict rise
after. Intrinsic like MIRROR / DOUBLE / STAIR / SLIDE / PEAK — fires on
the first forge. A VALLEY is never a STAIR (a STAIR never falls), a SLIDE
(a SLIDE never rises) or a PEAK (a PEAK rises then falls; a VALLEY falls
then rises — the two can never meet in one word; verified: no dictionary
word is both). It stacks with LINK, LOOP, DOUBLE, MIRROR, ECHO, ANAGRAM,
LADDER, NEST and FUSE. DAD is a LOOP, a MIRROR and a VALLEY at once (34
points). The dictionary already held 546 VALLEYs; v14 adds 58 more, for
604. VALLEY completes the slope quartet: STAIR climbs, SLIDE falls, PEAK
climbs then falls, VALLEY falls then climbs — the shape of every word on
the rack now pays.

Engine-verified scores (devtools/v14analyze.mjs + v14replay.mjs):
- CAT 11 (LINK + VALLEY), tags LINK! / VALLEY!
- DAD 34 (LOOP + MIRROR + VALLEY), 0 STAIRs, 0 SLIDEs, 0 PEAKs
- VALLEY alley WET → SET → LET = 14 / 7 / 8, total 29, 3 VALLEYs,
  2 LADDERs, Valley Alley badge
- CAT → BAT → BET = 11 / 12 / 14, total 37, 2 VALLEYs, 2 LADDERs,
  1 STAIR (BET is a STAIR, not a valley)
- MADAM still 59 with 0 VALLEYs; BELL still 19; WON still 14; BEST
  still 16

### More content
- Dictionary 3,889 → **3,960 words** (+71: 58 verified VALLEYs — cab,
  dab, gab, nab, cad, fad, lad, wad, sag, wag, tag, lag, nag, jag, ham,
  yap, sap, rap, bad, pad, had, gag, nan, wax, wry, tow, paw, jaw, caw,
  maw, pew, mew, hew, get, met, zag, zap, wade, rode, wader, wades,
  woken, poker, tokens, cabins, waxy, weakly, weeds, weekly, weep, went,
  widen, wider, wilt, wily, wins, women, yell — plus 13 missing theme
  words: droop, sway, warren, burrow, furry, den, bunny, outback, emu,
  dingo, spinifex, billy, damper). Side effects, all engine-counted:
  reverse pairs 51 → 55, anagram groups 212 → 219 (476 words),
  compounds 194 → 200, ladder neighbours 1,804 → 1,876, nesting words
  1,852 → 1,936, palindromes 36 → 38 (gag, nan), STAIRs 134 → 137 (den,
  emu, billy). PEAKs 404, SLIDEs 88 unchanged.
- Campaign 60 → **64 levels**: new Willow (master WILLOW), Warren
  (RABBIT), Cabin (CABIN), Outback (WOMBAT), slotted before Grand Forge,
  now level 64. Four new 40-word theme lists (willow, warren, cabin,
  outback), every word verified in the dictionary. All four new masters
  are themselves VALLEYs — WILLOW even forges as LOOP + DOUBLE + VALLEY
  (647 pts with the master bonus).
- Badges 42 → **44**: Valley Smith (forge a VALLEY word), Valley Alley
  (forge 3 VALLEY words in one round).
- Daily Forge masters 70 → **77**: + CAT, RAIN, TEAL, TIGER, NIGHT,
  WET, SAW — all VALLEYs, all in the dictionary.
- README: VALLEY paragraph, scoring line, campaign list to 64 levels,
  44 badges, 77 daily masters. Badges + bounty link unchanged.

### Layout
- Level-select grid unchanged: 64 levels in 8 columns = 8 rows, same
  layout as 60 (last row ends 713, BACK button at 730). Keyboard ±8
  still matches cols=8. (The v13 title-screen sub said "56 themed
  levels" — stale since v12; fixed to "64 themed levels".)
- End screens show "Valleys N" (both drawLevelDone and drawRoundOver).
- How-to: VALLEY bullet added after the PEAK line, "a VALLEY pays ×1.5;"
  added to the SCORING line; line spacing 14 → 13.5px so 39 lines end at
  673, tile row at 690 stays clear. All 39 lines verified legible at 2×
  zoom — tight but nothing obscured (the v13 14px spacing could not fit
  the extra line without cutting the tile row).

### Tooling fixes (same traps as v11/v12/v13)
- devtools/shots.cjs and devtools/soak.cjs hardcoded the v13 path — both
  fixed to v14 before running.
- Verification scripts live in the v14 dir (devtools/v14analyze.mjs,
  devtools/v14smoke.mjs, devtools/v14replay.mjs), not /tmp. (v13's
  scripts are kept in the dir as reference only.)

## Verification results

- Analysis script (devtools/v14analyze.mjs): dict 3,960, valleys 604,
  peaks 404, stairs 137, slides 88, palindromes 38, reversePairs 55,
  anagramGroups 219, compounds 200, ladderNeighbours 1,876, nesting
  1,936; levels 64, badges 44, daily masters 77; level 60 Willow/
  WILLOW, 61 Warren/RABBIT, 62 Cabin/CABIN, 63 Outback/WOMBAT, 64 Grand
  Forge/WORDSMITH; new themes exactly 40 words each; staged-chain
  valley counts play 7 / molten 10 / end 7; all daily and level masters
  in the dict; no word is both a PEAK and a VALLEY.
- Smoke test (devtools/v14smoke.mjs): **380/380 pass**. Covers content
  counts, a 90+ word VALLEY / non-VALLEY battery (definition-checked,
  including all 58 new words), the PEAK batteries carried over from v13,
  engine scores for CAT/DAD/VALLEY alley/CAT-BAT-BET alley and
  regressions (MADAM/BELL/WON/BEST, 0 VALLEYs each), staged-chain valley
  counts and dictionary checks, staged preview scores played through the
  engine (TENANT 112, ALMOST 157 — unchanged, neither is a valley), and
  all nine new level masters forging to end their levels (WILLOW as
  master pays 647 with tags MASTER!/THEME!/LOOP!/DOUBLE!/VALLEY!).
- Browser play-test (devtools/playtest.cjs, real Chromium, seed 7):
  **288/288 ALL PASS, no console/page/request errors, no external
  requests.** New checks: 64 levels / 44 badges / 3,960-word dictionary,
  levels 60–64 with masters, CAT 11 + Valley Smith, DAD 34, VALLEY
  alley 14/7/8 = 29 + Valley Alley, MADAM 0 VALLEYs, daily masters
  seventy-seven (today's master MOONSTONE, day 338 % 77 = 30).
- Soak (devtools/soak.cjs, 60 s live auto-play): PASS — level-done,
  score 148, 6 forged, chain 6, 0 errors, 0 redraws.
- Screenshots (devtools/shots.cjs, 1280×800 JPEG): all 4 under 256 KiB
  (97,562 / 207,676 / 114,831 / 120,766 B), all eyeballed. Cover: Beach
  level 44, chain panel shows VALLEY tags (RAIN/NIGHT/TEAL/EAT/TEN),
  TENANT preview ~112 pts (LOOP/NEST/FUSE). How-to: VALLEY bullet
  present, scoring line includes "a VALLEY pays ×1.5;", all 39 lines
  legible, tile row clear. Molten: Space level 4, MOLTEN banner, ALMOST
  preview ~157 pts (LINK/STAIR/CHAIN x12), chain panel shows VALLEY
  tags (EAT/TOP/POT/TELL/LEAP). End: LEVEL 64 Grand Forge COMPLETE,
  Score 1145, Peaks 0, Valleys 7, 15 badges incl. Valley Smith and
  Valley Alley, Legend badge "Finish level 64, Grand Forge".
- Determinism: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical output.
  Dossier 851,419 B, 4 images.
- Fresh-dir exit 0: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out node
  main.ts` exits 0.

## Bugs found during testing (all fixed in v14, none were game bugs)

1. **Stale play-test expectations — engine was right.** VALLEYs shifted
   old scores: NEST alley 5/16/30/106 → 7/18/32/108 (EAT is a VALLEY);
   EAT→TREAT 40 → 60 (TREAT is a VALLEY too); TEN→TENET 21 → 23 (TEN is
   a VALLEY); TEN→ANT→TENANT 80 → 82; TEAR→DROP→TEARDROP 68 → 71 (TEAR
   is a VALLEY); LEAD→DEAD 47 → 51 (LEAD is a VALLEY); KEEP→PEEK 61 →
   91 (both are VALLEYs); LATE→LACE→LAKE→LANE 44 → 50 (LACE is a
   VALLEY); FUSE alley 70/74/80/256/280/307/463 → 70/76/82/258/294/321/
   477 (TEN and TEAR are VALLEYs). Every new value was re-derived
   through the engine (devtools/v14replay.mjs) before the play-test was
   updated — never by hand.
2. **Hand letter-arithmetic was wrong repeatedly, again** (DAD called
   4 letters — it is 3; 'woke'/'node'/'poke'/'toke'/'yoke'/'wagon'/
   'poking'/'toking'/'wombats'/'rabbits'/'willows' wrongly called
   valleys; DROP wrongly called a STAIR in the alley math). Every slope
   claim in v14 is backed by the analysis/smoke scripts, never by hand.
   The DAD "discrepancy" (engine 23, hand 26) was my own miscount —
   DAD is 3 letters, so the length bonus is ×1.0, not ×1.15.
3. **Planned CAT→BAT→BAG alley fails at BAG** — after BAT the anchor is
   T and BAG contains no T, so the forge refuses it. Replaced with
   CAT→BAT→BET (BET is a STAIR, not a valley) for the smoke battery and
   WET→SET→LET as the play-test VALLEY alley (all three are valleys).
4. **How-to spacing** — adding the VALLEY line at v13's 14px spacing
   pushed the last line onto the tile row; 13.5px fits 39 lines ending
   at 673. Verified legible at 2× zoom.
5. **Title-screen sub was stale** ("56 themed levels", missed since
   v12) — fixed to "64 themed levels".

## Files
- Game: game/src/words.js (44,305 B), config.js (20,662 B),
  engine.js (28,274 B), render.js (36,905 B); README.md (9,950 B)
- Screenshots: screenshots/1-cover.jpg (97,562 B), 2-howto.jpg
  (207,676 B), 3-molten.jpg (114,831 B), 4-end.jpg (120,766 B)
- Verification scripts: devtools/v14analyze.mjs, v14smoke.mjs
  (380 checks), v14replay.mjs, playtest.cjs (288 checks), soak.cjs,
  shots.cjs

## Verdict vs v13: BETTER
v14 adds a 14th stacking mechanic (VALLEY, 604 words trigger it — the
most common slope shape in the dictionary), 4 more levels, 71 more
dictionary words, 2 more badges, 7 more daily masters, and completes
the slope quartet (STAIR/SLIDE/PEAK/VALLEY) so every letter-shape now
pays — while every v13 staged score and screenshot is preserved exactly
(TENANT 112, ALMOST 157, MADAM/BELL/WON/BEST unchanged; the only
score changes are the ones VALLEY itself causes, all re-derived through
the engine). Play-test 288/288, smoke 380/380, soak pass, deterministic,
fresh-dir exit 0. The candidate to sign is v14 once its bundle passes;
v13 remains the fallback.
