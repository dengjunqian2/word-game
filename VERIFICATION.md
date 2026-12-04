# LEXIFORGE v13 — Verification

Built 2026-12-04 from a copy of v12 (no .git). NOT pushed, NOT bundled.

## What changed vs v12

### New mechanic — PEAK (×1.5, stacks)
A forged word whose letters rise to a single high point, then fall, pays
×1.5. Definition (engine's own, verified by script, never by hand):
non-decreasing up to the first max letter, non-increasing after, with at
least one strict rise before the peak and at least one strict fall after.
Intrinsic like MIRROR / DOUBLE / STAIR / SLIDE — fires on the first forge.
A PEAK is never a STAIR (a STAIR never falls) or a SLIDE (a SLIDE never
rises). It stacks with LINK, LOOP, DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER,
NEST and FUSE. DEED is a LOOP, a MIRROR, a DOUBLE and a PEAK at once (58
points). The dictionary already held 347 PEAKs; v13 adds 57 more, for 404.

Engine-verified scores (devtools/v13analyze.mjs + v13smoke.mjs):
- MOON 19 (LINK + DOUBLE + PEAK), tags LINK! / DOUBLE! / PEAK!
- DEED 58 (LOOP + MIRROR + DOUBLE + PEAK), 0 STAIRs, 0 SLIDEs
- PEAK alley BOOK → LOOK → COOK = 49 / 28 / 39, total 116, 3 PEAKs,
  2 LADDERs, Peak Alley badge
- MADAM still 59 with 0 PEAKs; BELL still 19; WON still 14; BEST still 16

### More content
- Dictionary 3,832 → **3,889 words** (+57 verified PEAKs: gloom, groom,
  bleed, breed, freed, greed, creed, steed, boon, coon, goon, loon, aloof,
  crook, stook, glued, glue, clue, flue, brute, glute, cooked, booked,
  looked, hooked, bloomed, groomed, boomed, doomed, loomed, brood, stood,
  stool, coupe, louse, blouse, flume, glume, bunk, hunk, junk, dunk, funk,
  bud, bug, dug, hug, jug, tug, lug, gut, rut, jut, cub, hub, sub, tub).
  Side effects, all engine-counted: reverse pairs 48 → 51, anagram groups
  208 → 212 (462 words), compounds 190 → 194, ladder neighbours 1,748 →
  1,804, nesting words 1,810 → 1,852. STAIRs 134, SLIDEs 88, palindromes 36
  unchanged.
- Campaign 56 → **60 levels**: new Grove (master APPLE), Bookshop (BOOK),
  Sweetshop (COOKIE), Blossom (BLOOM), slotted before Grand Forge, now
  level 60. Four new 40-word theme lists (grove, bookshop, sweets,
  blossom), every word verified in the dictionary.
- Badges 40 → **42**: Peak Smith (forge a PEAK word), Peak Alley (forge
  3 PEAK words in one round).
- Daily Forge masters 63 → **70**: + APPLE, BOOK, COOKIE, BLOOM, MOON,
  DEED, NOON — all PEAKs, all in the dictionary. (Note: the v12 playtest's
  daily-master list was wrong — it listed MOUNTAIN/RIVER/OCEAN/FOREST/
  DESERT/ISLAND/VOLCANO, which are level masters, not daily masters. The
  real v12 list ends ALLOY, INGOT, HAMMER, SPARK, WELD, GRIND, MOLD.
  Fixed in the v13 playtest; see "Bugs found" below.)
- README: PEAK paragraph, scoring line, campaign list to 60 levels,
  42 badges, 70 daily masters. Badges + bounty link unchanged.

### How-to screen fixed (pre-existing flaw, now readable)
The how-to drew 16–17px text on 13.5px line spacing, so every line
printed over the next one — garbled in v12's screenshot too. v13 draws
13–14px text on 14px spacing from y=160 (last line ~678, tile row at 690
stays clear). All 38 lines kept, nothing cut. The re-captured how-to
screenshot is now fully legible, PEAK bullet included.

### Layout
- Level-select grid: 60 levels in 8 columns = 8 rows; cards compressed
  (ch 80→70, gapY 6→5, text lines +16/+29/+41/+53/+64) so the last row
  ends at 713 and the BACK button at 730 stays clear. Keyboard ±8 still
  matches cols=8.
- End screens show "Peaks N" (both drawLevelDone and drawRoundOver).

### Tooling fixes (same traps as v11/v12)
- devtools/shots.cjs and devtools/soak.cjs hardcoded the v12 path — both
  fixed to v13 before running (v11's shots script overwrote v10's
  screenshots the same way; v12's soak.cjs read v10's words file).
- Verification scripts live in the v13 dir (devtools/v13analyze.mjs,
  devtools/v13analyze2.mjs, devtools/v13smoke.mjs, devtools/v13replay.mjs),
  not /tmp.

## Verification results

- Analysis script (devtools/v13analyze.mjs): dict 3,889, peaks 404,
  stairs 134, slides 88, palindromes 36, reversePairs 51, anagramGroups
  212, compounds 194, ladderNeighbours 1,804, nesting 1,852; levels 60,
  badges 42, daily masters 70; level 56 Grove/APPLE, 57 Bookshop/BOOK,
  58 Sweetshop/COOKIE, 59 Blossom/BLOOM, 60 Grand Forge/WORDSMITH; new
  themes exactly 40 words each; zero staged-chain PEAKs (play/molten/end),
  so no staged score changed; all daily and level masters in the dict.
- Smoke test (devtools/v13smoke.mjs, NEW — the v12 one was lost with
  /tmp): **223/223 pass**. Covers content counts, a 100+ word PEAK /
  non-PEAK battery (definition-checked), engine scores for MOON/DEED/alley
  and regressions (MADAM/BELL/WON/BEST), staged-chain PEAK/dictionary
  checks, staged preview scores played through the engine (TENANT 112,
  ALMOST 157 — unchanged), and all five new level masters forging to end
  their levels (BLOOM as master pays 549 with tags MASTER!/THEME!/LINK!/
  DOUBLE!/PEAK!).
- Browser play-test (devtools/playtest.cjs, real Chromium, seed 7):
  **266/266 ALL PASS, no console/page/request errors, no external
  requests.** New checks: 60 levels / 42 badges / 3,889-word dictionary,
  levels 56–60 with masters, MOON 19 + Peak Smith, DEED 58, PEAK alley
  49/28/39 = 116 + Peak Alley, MADAM 0 PEAKs, daily masters seventy.
- Soak (devtools/soak.cjs, 60 s live auto-play): PASS — level-done,
  score 177, 6 forged, chain 6, 0 errors, 0 redraws.
- Screenshots (devtools/shots.cjs, 1280×800 JPEG): all 4 under 256 KiB
  (94,353 / 202,510 / 111,614 / 111,152 B), all eyeballed. Cover: Beach
  level 44, chain panel, TENANT preview ~112 pts (LOOP/NEST/FUSE).
  How-to: now legible, PEAK bullet present. Molten: Space level 4, MOLTEN
  banner, ALMOST preview ~157 pts (LINK/STAIR/CHAIN x12). End: LEVEL 60
  Grand Forge COMPLETE, Score 1145, Peaks 0, Legend badge "Finish level
  60, Grand Forge".
- Determinism: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical output.
  Dossier 844,575 B, 4 images. (Smaller than v12's 879,525 B: the
  legible how-to screenshot compresses better.)
- Fresh-dir exit 0: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out node
  main.ts` exits 0.

## Bugs found during testing (all fixed in v13, none were game bugs)

1. **15 play-test failures on first run — all stale expectations, engine
   was right.** SUN, NOON, GOD, DOG and FIRE are PEAKs, so old expected
   scores shifted: non-LINK round 59→60, NOON 26→39 (LOOP+DOUBLE+MIRROR+
   PEAK), ECHO round 22→31 (DOG 11, GOD 20), SUN 5→7, SHINE 16→18, FUSE
   68→70, FIREFLY 54→60 (FIRE is a PEAK), Blitz alley +2 throughout
   (SUNSHINE 70, TEN 74, ANT 80, TENANT 256, TEAR 280, DROP 307,
   TEARDROP 463). The 15th failure was the daily-master list (see 2).
   Every new value was re-derived through the engine
   (devtools/v13replay.mjs) before the play-test was updated — never by
   hand. The engine replay initially gave GOD 12, not 20: my replay
   wrongly reset the anchor to D before GOD; the browser leaves the
   anchor at G after DOG, making GOD a LINK. Fixed the replay, not the
   game.
2. **Daily-master list in the play-test was wrong (inherited from v12).**
   It listed MOUNTAIN/RIVER/OCEAN/FOREST/DESERT/ISLAND/VOLCANO as daily
   masters; the real list (config.js) ends ALLOY, INGOT, HAMMER, SPARK,
   WELD, GRIND, MOLD. Today's master is HAMMER (day 338 % 70 = 58).
   v12's play-test passed by luck (day 338 % 63 = 23 → QUARTZ, which is
   in both lists). Fixed the list to match config.js exactly.
3. **Smoke-test battery error (mine, not the game).** COOL, FOOL, GOOD,
   FOOD, HOOD, MOOD, DOOM are genuine PEAKs (O is the max, then it
   falls) — they were already in v12's 347. Moved from the non-PEAK to
   the PEAK battery; smoke test then passed 223/223.
4. **Hand letter-arithmetic was wrong repeatedly** (BEER, CREEP, FEEL,
   SHOOK, TWICE and others were wrongly called peaks early on). Every
   PEAK claim in v13 is backed by the analysis/smoke scripts, never by
   hand.
5. **How-to text overlap** (pre-existing since at least v12, see above)
   — fixed by font/spacing change in render.js; verified by re-captured
   screenshot.

## Files
- Game: game/src/words.js (42,891 B), config.js (19,027 B),
  engine.js (26,493 B), render.js (35,452 B); README.md (8,994 B)
- Screenshots: screenshots/1-cover.jpg (94,353 B), 2-howto.jpg
  (202,510 B), 3-molten.jpg (111,614 B), 4-end.jpg (111,152 B)
- Verification scripts: devtools/v13analyze.mjs, v13analyze2.mjs,
  v13smoke.mjs (223 checks), v13replay.mjs, playtest.cjs (266 checks),
  soak.cjs, shots.cjs

## Verdict vs v12: BETTER
v13 adds a 13th stacking mechanic (PEAK, 404 words trigger it), 4 more
levels, 57 more dictionary words, 2 more badges, 7 more daily masters,
and fixes the garbled how-to screen — while every v12 score, staged
chain and screenshot is preserved exactly (no staged chain contains a
PEAK, so no staged score changed; MADAM/BELL/WON/BEST/TENANT/ALMOST all
unchanged). Play-test 266/266, smoke 223/223, soak pass, deterministic,
fresh-dir exit 0. The candidate to sign is v13 once its bundle passes;
v12 remains the fallback.
