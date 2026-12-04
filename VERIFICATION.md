# LEXIFORGE v15 — Verification

Built 2026-12-04 from a copy of v14 (no .git). NOT pushed, NOT bundled.

## What changed vs v14

### New mechanic — WAVE (×1.5, stacks)
A forged word whose letters zigzag up and down the alphabet at every
step — WAVE, WIND, JUMP, SAND — pays ×1.5. Definition (engine's own,
verified by script, never by hand): every step reverses direction,
never two steps the same way, never a flat step. Intrinsic like
MIRROR / DOUBLE / STAIR / SLIDE / PEAK / VALLEY — fires on the first
forge. A WAVE is never a DOUBLE (a doubled letter is a flat step), and
for 4+ letters it is never a STAIR, a SLIDE, a PEAK or a VALLEY (2+
turns — verified: WAVE ∩ STAIR / SLIDE / DOUBLE / PEAK(4+) /
VALLEY(4+) all empty). For 3 letters a WAVE is a PEAK or a VALLEY.
It stacks with everything else: MADAM is a LOOP, a MIRROR and a WAVE
at once (59 → 88 points); LEVEL is a LOOP, a MIRROR and a WAVE at
once (47 → 70 points). The dictionary already held 1,017 WAVEs; v15
adds 70 more, for 1,087 (876 of 4+ letters). WAVE completes the slope
family: STAIR climbs (0 turns, up), SLIDE falls (0 turns, down), PEAK
climbs then falls (1 turn), VALLEY falls then climbs (1 turn), WAVE
zigzags (2+ turns) — every shape a word's letters can take now pays.

Engine-verified scores (devtools/v15analyze.mjs + v15replay.mjs):
- SAUCE 20 → 31, LEVEL 47 → 70, LION 8 → 13 (total 55 → 83),
  SUN 5 → 8 (total 60 → 91)
- RADAR 12 → 18, DOG 11 → 17, GOD 20 → 31 (total 31 → 48)
- LATE 7 → 10, LACE total 24 → 27, LAKE 17 → 25 (total 41 → 52),
  LANE 9 → 13 (total 50 → 65)
- DEAD 38 → 56 (total 51 → 69), EAT 7 → 10, BEAT 11 → 17
  (total 18 → 27), GREAT total 32 → 41, THREAT total 108 → 117,
  TREAT total 60 → 63
- TEN 7 → 10, TENET 16 → 24 (total 23 → 34), SUN total 70 → 73
  (SHINE total 18 → 21), TENANT total 82 → 85, DROP 9 → 13
  (TEARDROP total 71 → 75)
- Blitz alley: SUNSHINE 70 → 73, TEN 76 → 82, ANT 82 → 88 (molten),
  TENANT 258 → 264, TEAR 294 → 300, DROP 321 → 341, TEARDROP
  477 → 497
- CAT 11 → 17, DAD 34 → 51, WET 14 → 20, SET 7 → 11 (total 21 →
  31), LET 8 → 12 (total 29 → 43), BAT 12 → 19 (total 23 → 36),
  BET total 37 → 50, MADAM 59 → 88
- Unchanged: LETTER 16, NOON 39, KEEP 32 / PEEK 59 (total 91),
  LISTEN/SILENT/ENLIST/INLETS 13/27/43/60, DUSTY 18 / STUDY 47,
  LEAD 13, GREAT 14, THREAT 76, TEAR 10, ANT 5, TENANT 70,
  TEARDROP 52, FIRE 18 / FIREFLY 42 (total 60), FIRST 23,
  GHOST 26, BELL 19 / BELT 17 / BEST 19 (total 55), TON 7 / NOT 12
  (total 19), WON 14, TOLD 13 / SOLD 14 / WOLD 25 (total 52),
  NOT 7 / TON 12 (total 19), OLD 9 / TOLD 14 (total 23), MOON 19,
  DEED 58, BOOK 49 / LOOK 28 / COOK 39 (total 116), BEST 16.
  Staged previews unchanged: TENANT 112, ALMOST 157.

### More content
- Dictionary 3,960 → **4,034 words** (+74: 69 verified WAVE words —
  waver, waves, waving, woven, rover, roves, lives, winds, minds,
  kinds, sands, bands, hands, lands, wands, saver, saves, caver,
  caves, paver, bakes, waker, wakes, taker, takes, taken, makes,
  carer, cares, dares, fares, hares, harem, mares, rares, rarer,
  wares, bases, baser, cases, dates, fates, gates, hates, hater,
  later, mates, mater, rates, rater, handy, bandy, dandy, wipes,
  wiper, ripes, ripen, pipes, piper, liver, wove, rove, haven, nave,
  navel, gavel, gave, pave, paves — plus 'gale' (a WAVE and a VALLEY
  in the dictionary's sense, though not an engine VALLEY — see bug 1
  below), 'puzzle' (a PEAK), 'giggle', 'recess' (a VALLEY) and
  'playroom'. NOT added: 'playground' (10 letters — MAX_WORD is 9,
  so it could never be forged). Side effects, all engine-counted:
  anagram groups 219 → 227 (496 words), compounds 200 → 201, ladder
  neighbours 1,876 → 1,954, nesting words 1,936 → 2,000, VALLEYs
  604 → 605 (RECESS), PEAKs 404 → 405 (PUZZLE). STAIRs 137, SLIDEs
  88, palindromes 38, reverse pairs 55 unchanged.
- Campaign 64 → **68 levels**: new Surf (master WAVE), Gale (WIND),
  Playground (JUMP), Dunes (SAND), slotted before Grand Forge, now
  level 68. Four new 40-word theme lists (surf, gale, play, dunes),
  every word verified in the dictionary. All four new masters are
  themselves WAVEs — WAVE forges for 539, WIND 531, JUMP 558, SAND
  519 (with the master bonus).
- Badges 44 → **46**: Wave Smith (forge a WAVE word), Wave Alley
  (forge 3 WAVE words in one round). 'legend' badge desc updated:
  'Finish level 64, Grand Forge' → 'Finish level 68, Grand Forge'.
- Daily Forge masters 77 → **84**: + WAVE, WIND, JUMP, SAND, LIVE,
  RIVER, WATER — all WAVEs, all in the dictionary.
- README: WAVE paragraph, scoring line, campaign list to 68 levels,
  46 badges, 84 daily masters. Badges + bounty link unchanged.

### Layout
- Level-select grid 8 → **9 columns** (68 levels would not fit 8
  columns cleanly): card width 140 → 128, gapX 12; 8 rows, last row
  ends y=713, BACK button at y=730 clear. Keyboard ArrowUp/Down in
  main.js ±8 → ±9. Verified by screenshot: all 68 cards legible,
  new levels 64–68 in the last row, BACK clear.
- End screens show "Waves N" (both drawLevelDone and drawRoundOver).
- How-to: WAVE bullet added after the VALLEY line, "a WAVE pays
  ×1.5;" added to the SCORING line; line spacing 13.5 → 13.2px so
  40 lines end at ~675, tile row at 690 stays clear. All 40 lines
  verified legible at 2× zoom — tight but nothing obscured.
- Chain panel shows "WAVE!" tags; preview score ×1.5 for WAVE.

### Tooling fixes (same traps as v11/v12/v13/v14)
- devtools/shots.cjs and devtools/soak.cjs hardcoded the v14 path —
  both fixed to v15 before running.
- Verification scripts live in the v15 dir (devtools/v15analyze.mjs,
  devtools/v15smoke.mjs, devtools/v15replay.mjs), not /tmp. (v14's
  scripts are kept in the dir as reference only.)
- v15analyze.mjs caveat: its hardcoded newThemes draft lists still
  contain the pre-decision 46-word surf/gale lists and the 44-word
  play list with 'playground' — the real THEMES in words.js are the
  final 40-word lists (verified in-dictionary by the smoke test). Do
  not trust the script's theme section on a re-run; trust the smoke
  test.

## Verification results

- Analysis script (devtools/v15analyze.mjs): dict 4,034, waves 1,087
  (876 of 4+ letters), valleys 605, peaks 405, stairs 137, slides 88,
  palindromes 38, reversePairs 55, anagramGroups 227, compounds 201,
  ladderNeighbours 1,954, nesting 2,000; levels 68, badges 46, daily
  masters 84; level 64 Surf/WAVE, 65 Gale/WIND, 66 Playground/JUMP,
  67 Dunes/SAND, 68 Grand Forge/WORDSMITH; new themes exactly 40
  words each; staged-chain wave counts play 4 / molten 5 / end 6;
  all daily and level masters in the dict; no 4+ WAVE is a PEAK or a
  VALLEY; no WAVE is a STAIR, SLIDE or DOUBLE.
- Smoke test (devtools/v15smoke.mjs): **ALL PASS (1,402 checks)**.
  Covers content counts, a WAVE / non-WAVE battery (definition-
  checked, including all 69 new words), the VALLEY battery carried
  over from v14 (+ RECESS, not-VALLEY + GALE), the PEAK battery
  (+ PUZZLE), engine scores for CAT/DAD/WET alley/CAT-BAT-BET alley
  and regressions (LETTER/NOON/KEEP-PEEK/BELL/WON/BEST, 0 WAVEs
  each), staged-chain wave counts and dictionary checks, staged
  preview scores played through the engine (TENANT 112, ALMOST 157
  — unchanged, neither is a wave), and all nine new level masters
  forging to end their levels (WAVE as master pays 539 with tags
  MASTER!/LINK!/WAVE!).
- Browser play-test (devtools/playtest.cjs, real Chromium, seed 7):
  **ALL PASS (302 checks), no console/page/request errors, no
  external requests.** New checks: 68 levels / 46 badges / 4,034-
  word dictionary, levels 64–68 with masters, CAT 17 + Wave Smith,
  DAD 51, WET alley 20/11/12 = 43 + Wave Alley, MADAM 88 (LOOP +
  MIRROR + WAVE), daily masters eighty-four (today's master ANVIL,
  day 338 % 84 = 2).
- Soak (devtools/soak.cjs, 60 s live auto-play): PASS — level-done,
  score 152, 6 forged, chain 6, 0 errors, 0 redraws.
- Screenshots (devtools/shots.cjs, 1280×800 JPEG): all 4 under
  256 KiB (98,983 / 210,979 / 116,683 / 128,575 B), all eyeballed.
  Cover: Beach level 44, chain panel shows WAVE tags (LATE "LINK
  ANAGRAM WAVE", EAT "LINK LADDER VALLEY WAVE", TEN "VALLEY WAVE"),
  TENANT preview ~112 pts (LOOP/NEST/FUSE). How-to: WAVE bullet
  present, scoring line includes "a WAVE pays ×1.5;", all 40 lines
  legible at 2× zoom, tile row clear. Molten: Space level 4, MOLTEN
  banner, ALMOST preview ~157 pts (LINK/STAIR/CHAIN x12), chain
  panel shows WAVE tags (LATE/EAT/TOP/POT/TELL). End: LEVEL 68 Grand
  Forge COMPLETE, Score 1145 (staged constant — see note below),
  Peaks 0, Valleys 7, Waves 6, 17 badges incl. Wave Smith and Wave
  Alley, Legend badge "Finish level 68, Grand Forge".
- Level-select screenshot (extra, not one of the 4 dossier shots):
  9-column grid, 68 cards, new levels 64–68 in the last row, BACK
  button clear.
- Determinism: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output. Dossier text 159,866 B (cap 163,840 — only 3,974 B of
  headroom left; v16 must watch this: the dossier text grows with
  every version). Output dir 1,618,700 B total (dossier.json +
  game/ + screenshots/), 4 images.
- Fresh-dir exit 0: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out
  node main.ts` exits 0.

Note on the staged end/molten scores: shots.js freezes its scenes
("render only, no simulation") — engine.score is a hardcoded
constant (1145 end, 742 molten), so the end score is the same as
v14's by design. The live engine is what the play-test, smoke test
and replay verify, and those all use the real v15 scores.

## Bugs found during testing (all fixed in v15, none were game bugs)

1. **GALE is a WAVE but NOT an engine VALLEY.** My hand analysis
   called GALE a VALLEY (falls to A, rises to L, falls to E — the
   engine's VALLEY needs a monotonic rise after the low point).
   The smoke test caught it ("VALLEY GALE" FAIL). Fixed by replacing
   GALE with RECESS in the VALLEY battery and adding GALE to the
   not-VALLEY list. GALE stays in the dictionary as a WAVE word.
2. **A second MADAM check was missed in the first play-test run.**
   The STAIR/SLIDE section re-forges MADAM and expected 59 (v14);
   with WAVE it is 88. Fixed the expectation and added a waves=1
   check. Play-test then passed 302/302.
3. **Hand letter-arithmetic was wrong repeatedly, again** (DAD
   called 4 letters in an early draft — it is 3; 'roved', 'finds',
   'pavers', 'waters', 'types', 'sander', 'lander', 'woken',
   'jumble'/'tumble'/'humble'/'bumble' and their -ed forms wrongly
   called waves). Every slope claim in v15 is backed by the
   analysis/smoke/replay scripts, never by hand.
4. **'playground' cannot be a dictionary word** — 10 letters, over
   the MAX_WORD 9 cap, so it could never be forged. It is a level
   name and theme name only; the play theme's 40th word is
   'playroom'. The v15analyze.mjs draft theme lists still contain
   it — see the tooling caveat above.
5. **How-to spacing** — adding the WAVE line at v14's 13.5px spacing
   pushed the last line onto the tile row; 13.2px fits 40 lines
   ending at ~675. Verified legible at 2× zoom.

## Files
- Game: game/src/words.js (45,843 B), config.js (21,288 B),
  engine.js (29,717 B), render.js (37,987 B); README.md (11,000 B)
- Screenshots: screenshots/1-cover.jpg (98,983 B), 2-howto.jpg
  (210,979 B), 3-molten.jpg (116,683 B), 4-end.jpg (128,575 B)
- Verification scripts: devtools/v15analyze.mjs, v15smoke.mjs
  (1,402 checks), v15replay.mjs, playtest.cjs (302 checks), soak.cjs,
  shots.cjs

## Verdict vs v14: BETTER
v15 adds a 15th stacking mechanic (WAVE, 1,087 words trigger it —
the most common slope shape in the dictionary, and the one that
completes the slope family so every letter-shape now pays), 4 more
levels, 74 more dictionary words, 2 more badges, 7 more daily
masters, a fixed 9-column level grid, and WAVE tags visible in the
chain panel and on both end screens — while every v14 staged score
and screenshot is preserved exactly (TENANT 112, ALMOST 157, and
all the unchanged alley scores; the only score changes are the ones
WAVE itself causes, all re-derived through the engine). Play-test
302/302, smoke 1,402/1,402, soak pass, deterministic, fresh-dir
exit 0. The candidate to sign is v15 once its bundle passes; v14
remains the fallback. Watch the dossier text cap in v16: only
3,974 B of headroom left (159,866 / 163,840).
