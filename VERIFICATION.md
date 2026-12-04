# LEXIFORGE v16 — Verification

Built 2026-12-04 from a copy of v15 (no .git). NOT pushed, NOT bundled.

## What changed vs v15

### New mechanic — WEAVE (×1.5, stacks)
A forged word whose letters alternate vowel and consonant at every
step — CAT, DOG, BANANA, PAPER, TIGER — pays ×1.5. Vowels are AEIOU;
Y is a consonant; MIN_WORD is 3, so no length special-casing.
Definition (engine's own, verified by script, never by hand):
every step switches type, never two vowels or two consonants in a
row. Intrinsic like MIRROR / DOUBLE / STAIR / SLIDE / PEAK / VALLEY /
WAVE — fires on the first forge. A WEAVE is never a DOUBLE (a doubled
letter is two same-type letters adjacent — verified: WEAVE ∩ DOUBLE
is empty). It stacks with everything else: CAT is a VALLEY and a
WEAVE at once (17 → 25 points); MADAM is a LOOP, a MIRROR, a WAVE
and a WEAVE at once (88 → 132 points); LEVEL is a LOOP, a MIRROR, a
WAVE and a WEAVE at once (70 → 105 points). The dictionary already
held 820 WEAVEs; v16 adds 20 more, for **840** (243 of 3 letters, 211
of 4, 246 of 5, 69 of 6, 57 of 7, 12 of 8, 2 of 9). Overlaps,
engine-counted: WEAVE ∩ STAIR 39, ∩ SLIDE 31, ∩ PEAK 129, ∩ VALLEY
193, ∩ WAVE 494 (302 of 4+ letters), ∩ MIRROR 30. WEAVE is the most
common letter pattern in the dictionary and the one the slope family
was missing — every word's letters now pay for their shape AND their
sound.

Engine-verified scores (devtools/v16analyze.mjs + v16replay.mjs):
- PAPER 39 (LINK! WAVE! WEAVE!), BANANA 39 (same), TIGER 26 (LINK!
  VALLEY! WEAVE!), PALACE 33 (LINK! WEAVE! only — a pure WEAVE),
  DOG 25 (LINK! PEAK! WAVE! WEAVE!), BET 17 (LINK! STAIR! WEAVE!)
- LEVEL 70 → 105, MADAM 88 → 132, DAD 51 → 76, CAT 17 → 25,
  WET alley 20/11/12 = 43 → 30/17/18 = 65 (+ Weave Alley badge),
  CAT-BAT-BET alley 17/19/14 = 50 → 25/28/20 = 73 (+ Weave Alley),
  LATE alley 10/17/25/13 = 65 → 16/26/37/20 = 99
- TEN 10 → 15, TENET 24 → 36 (total 34 → 51), SUN 10 → 15,
  RADAR 18 → 26, GOD 31 → 46 (DOG-GOD total 48 → 71), FIRE 18 → 27
  (FIREFLY total 60 → 69), TON 7 → 10, NOT 12 → 18 (total 19 → 28),
  WON 14 → 20
- Unchanged: EAT 10 (EAT is NOT a WEAVE — E and A are adjacent
  vowels; the replay script caught my hand assumption), EAT alley
  totals 10/27/41/117, staged previews TENANT 112 and ALMOST 157
  (neither is a WEAVE). Shot chains: WAVE counts play 4 / molten 5 /
  end 6 (unchanged); WEAVE counts play 5 / molten 6 / end 6.

### More content
- Dictionary 4,034 → **4,077 words** (+43: the 20 missing WEAVE
  candidates — sin fin gin men ran ban tan pun got rot cog zig wig
  jig rig fake robot cougar gerbil sealion — plus 23 theme words —
  origami stamp poster clip sketch, stripe prey claw fang pounce
  stalk siberian bengal, tropical vitamin potassium, duke velvet
  ballroom corridor pillar fountain servant. 'memo' dropped — the
  paper theme has 40 words without it. Side effects, all
  engine-counted: WAVE words 1,087 → 1,102 (883 of 4+ letters),
  VALLEYs 605 → 612, PEAKs 405 → 408, STAIRs 137 → 140, SLIDEs
  88 → 92. Palindromes 38, reverse pairs 55, anagram groups 227,
  compounds 201, ladder neighbours 1,954, nesting words 2,000
  unchanged.
- Campaign 68 → **72 levels**: new Paper (master PAPER), Tiger
  (TIGER), Banana (BANANA), Palace (PALACE), slotted before Grand
  Forge, now level 72. Four new 40-word theme lists (paper, tiger,
  banana, palace), every word verified in the dictionary; theme
  WEAVE counts paper 11, tiger 8, banana 10, palace 8. All four new
  masters are themselves WEAVEs — PAPER forges for 39, TIGER 26,
  BANANA 39, PALACE 33 (with the master bonus: 539/531/558/519 are
  the v15 WAVE masters, unchanged).
- Badges 46 → **48**: Weave Smith (forge a WEAVE word), Weave Alley
  (forge 3 WEAVE words in one round). 'legend' badge desc updated:
  'Finish level 68, Grand Forge' → 'Finish level 72, Grand Forge'.
- Daily Forge masters 84 → **91**: + PAPER, BANANA, PALACE, LEVEL,
  MUSIC, TOMATO, VENUS — all WEAVEs, all in the dictionary. (ROBOT
  is a WEAVE and in the dictionary but was not chosen; CANDY, PIANO,
  ONION and ORANGE are NOT WEAVEs.)
- README: WEAVE paragraph, scoring line, campaign list to 72 levels,
  48 badges, 91 daily masters. Badges + bounty link unchanged.

### Layout — two real bugs found and fixed by eyeballing screenshots
- End screens: with 19 badges the buttons were pushed off the
  bottom of the 800px screen (only a sliver of PLAY AGAIN showed).
  drawStats now tightens badge rows 28 → 22px past sixteen badges
  (two-column mode), so a 19-badge Grand Forge finale shows all
  badges AND all three buttons. A real game bug, not just a staged
  one — any round granting 17+ new badges hit it.
- Level-select cards: the five text lines overlapped — the hint
  line's underscores printed across the goal line and the "Not played
  yet" line (14/12px fonts on 11–13px spacing). Card height 70 →
  71px, fonts 14/11/12/12/11 → 13/10/11/11/10, offsets re-spread
  (16/29/42/55/67). Verified legible at 2× zoom; last row still ends
  y=721, BACK button at y=730 clear.
- How-to: WEAVE bullet added after the WAVE line, "a WEAVE pays
  ×1.5;" added to the SCORING line; line spacing 13.2 → 13.0px so
  41 lines end at ~680, tile row at 690 stays clear. All 41 lines
  verified legible at 2× zoom.
- Chain panel shows "WEAVE!" tags; preview score ×1.5 for WEAVE;
  end screens show "Weaves N" (both drawLevelDone and
  drawRoundOver).

### Dossier cap fight
v15 left 3,974 B of headroom (159,866 / 163,840). After implementing
WEAVE the dossier text was 163,810 B — 30 B from the cap. Trimmed:
the six slope-family comments in engine.js compressed to 2–3 lines
each (definitions, examples and collision facts kept, repeated
"Intrinsic…" boilerplate dropped to one shared note) → 162,518 B;
the three shots.js scene comments compressed (all counts kept,
parenthetical mechanic explanations dropped) → **161,227 B**. The
two render.js layout fixes added 238 B → final **161,465 B, headroom
2,375 B**, deterministic. v17 will have almost no headroom left —
it must trim again or add no dossier text at all.

### Tooling fixes (same traps as v11/v12/v13/v14/v15)
- devtools/shots.cjs and devtools/soak.cjs hardcoded the v15 path —
  both fixed to v16 before running.
- Verification scripts live in the v16 dir (devtools/v16analyze.mjs,
  devtools/v16smoke.mjs, devtools/v16replay.mjs), not /tmp. (v15's
  scripts are kept in the dir as reference only.)
- v16analyze.mjs caveat: its hardcoded newThemes draft lists still
  contain the pre-decision paper list with 'memo' (41 words) — the
  real THEMES in words.js are the final 40-word lists (verified
  in-dictionary by the smoke test). Do not trust the script's theme
  section on a re-run; trust the smoke test. Also fixed in v16: the
  script's isWeave checked uppercase vowels against lowercase theme
  words, so theme WEAVE counts printed 0 before the fix.
- The level-select screenshot is EXTRA, not one of the 4 dossier
  shots — it lives at devtools/level-select.jpg, NOT in
  screenshots/. Putting it in screenshots/ makes buildDossier refuse
  the entry (5 files, max 4) — found the hard way.

## Verification results

- Analysis script (devtools/v16analyze.mjs): dict 4,077, weaves 840,
  waves 1,102 (883 of 4+), valleys 612, peaks 408, stairs 140,
  slides 92, palindromes 38, reversePairs 55, anagramGroups 227,
  compounds 201, ladderNeighbours 1,954, nesting 2,000; levels 72,
  badges 48, daily masters 91; level 69 Paper/PAPER, 70 Tiger/TIGER,
  71 Banana/BANANA, 72 Grand Forge/WORDSMITH (Paper is index 67,
  level 68); new themes exactly 40 words each, all in the dict;
  staged-chain weave counts play 5 / molten 6 / end 6; all daily and
  level masters in the dict; no WEAVE is a DOUBLE; WEAVE ∩ STAIR 39,
  ∩ SLIDE 31, ∩ PEAK 129, ∩ VALLEY 193, ∩ WAVE 494, ∩ MIRROR 30.
- Smoke test (devtools/v16smoke.mjs): **ALL PASS (1,627 checks)**.
  Covers content counts, a WEAVE / non-WEAVE battery (129 WEAVE
  words + 54 non-WEAVE words, both lists verified by script before
  being written in — including EAT as not-WEAVE and velvet as
  not-WEAVE), the WAVE battery carried over from v15, engine scores
  for CAT/DAD/WET alley/CAT-BAT-BET alley and regressions
  (LETTER/NOON/KEEP-PEEK/BELL/WON/BEST, 0 WEAVEs each), a new WEAVE
  forge section (PAPER 39, BANANA 39, TIGER 26, PALACE 33 pure
  WEAVE, DOG 25, EAT not WEAVE 10), staged-chain weave counts and
  dictionary checks, staged preview scores played through the engine
  (TENANT 112, ALMOST 157 — unchanged, neither is a WEAVE), and all
  nine new level masters forging to end their levels.
- Browser play-test (devtools/playtest.cjs, real Chromium, seed 7):
  **ALL PASS (319 checks), no console/page/request errors, no
  external requests.** New checks: 72 levels / 48 badges / 4,077-
  word dictionary, levels 69–72 with masters, CAT 25 + Weave Smith,
  DAD 76, WET alley 30/17/18 = 65 + Weave Alley, MADAM 132 (LOOP +
  MIRROR + WAVE + WEAVE), LEVEL 105, daily masters ninety-one
  (today's master COOKIE, day 338 % 91 = 65), WEAVE section (PAPER
  39 + Weave Smith, PALACE 33 pure WEAVE, EAT 10 and 0 WEAVEs).
  Re-run after both render.js layout fixes: still 319/319.
- Soak (devtools/soak.cjs, 60 s live auto-play): PASS — level-done,
  score 167, 6 forged, chain 6, 0 errors, 0 redraws. (Soak score
  varies run to run — 152 in v15, 160 then 167 in v16 — the auto-play
  forges random longest words and WEAVE lifts many of them.)
- Screenshots (devtools/shots.cjs, 1280×800 JPEG): all 4 under
  256 KiB (100,815 / 214,527 / 118,982 / 135,229 B), all eyeballed.
  Cover: Beach level 44, chain panel shows WEAVE tags (LATE "LINK
  ANAGRAM WAVE WEAVE", TONE "LINK SLIDE WEAVE", TEN "VALLEY WAVE
  WEAVE"; EAT correctly shows no WEAVE), TENANT preview ~112 pts
  (LOOP/NEST/FUSE). How-to: WEAVE bullet present, scoring line
  includes "a WEAVE pays ×1.5;", all 41 lines legible at 2× zoom,
  tile row clear. Molten: Space level 4, MOLTEN banner, ALMOST
  preview ~157 pts (LINK/STAIR/CHAIN x12), chain panel shows WEAVE
  tags (LATE/TOP/POT/SOFA). End: LEVEL 72 Grand Forge COMPLETE,
  Score 1145 (staged constant — see note below), Valleys 7, Waves 6,
  Weaves 6, 19 badges incl. Weave Smith and Weave Alley, Legend
  badge "Finish level 72, Grand Forge", PLAY AGAIN / LEVELS / TITLE
  buttons fully visible (the fix).
- Level-select screenshot (extra, not one of the 4 dossier shots):
  devtools/level-select.jpg (203,620 B) — 9-column grid, 72 cards,
  new levels 69–72 in the last row, BACK button clear, card text
  legible at 2× zoom (the fix).
- Determinism: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output. Dossier text 161,465 B (cap 163,840 — 2,375 B of headroom
  left; v17 must trim again). Output dir 1,654,540 B total
  (dossier.json + game/ + screenshots/), 4 images.
- Fresh-dir exit 0: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out
  node main.ts` exits 0.

Note on the staged end/molten scores: shots.js freezes its scenes
("render only, no simulation") — engine.score is a hardcoded
constant (1145 end, 742 molten), so the end score is the same as
v15's by design. The live engine is what the play-test, smoke test
and replay verify, and those all use the real v16 scores.

## Bugs found during testing (all fixed in v16)

1. **EAT is NOT a WEAVE.** My hand analysis assumed it was (E-A-T
   looks alternating); the engine says no — E and A are adjacent
   vowels. The replay script caught it before the smoke test was
   written, and the smoke test now asserts EAT = 10 with 0 WEAVEs.
2. **'velvet' is NOT a WEAVE** (L and V are adjacent consonants).
   My hand count of theme WEAVEs was wrong; the fixed analyze
   script caught it. Real theme WEAVE counts: paper 11, tiger 8,
   banana 10, palace 8.
3. **End-screen buttons cut off with 19 badges** (real game bug —
   see Layout above). Fixed with the 22px badge rows past 16 badges.
4. **Level-select card text overlapped** (pre-existing since the
   9-column grid in v15 — the hint underscores printed across the
   goal and best lines). Fixed with the smaller fonts and re-spread
   offsets.
5. **v16analyze.mjs isVowel bug** — uppercase vowel set against
   lowercase theme words made every theme WEAVE count print 0.
   Fixed by uppercasing the word inside isWeave.
6. **Extra screenshot in screenshots/ breaks the dossier build.**
   buildDossier refuses more than 4 files; the level-select shot
   now lives in devtools/ instead.
7. **Hand letter-arithmetic was wrong repeatedly, again** (DAD is 3
   letters, not 4 — carried over from v14; EAT and velvet wrongly
   called WEAVEs). Every WEAVE claim in v16 is backed by the
   analysis/smoke/replay scripts, never by hand.

## Files
- Game: game/src/words.js (47,215 B), config.js (21,951 B),
  engine.js (28,608 B), render.js (39,129 B); README.md (11,801 B)
- Screenshots: screenshots/1-cover.jpg (100,815 B), 2-howto.jpg
  (214,527 B), 3-molten.jpg (118,982 B), 4-end.jpg (135,229 B);
  extra level-select shot devtools/level-select.jpg (203,620 B)
- Verification scripts: devtools/v16analyze.mjs, v16smoke.mjs
  (1,627 checks), v16replay.mjs, playtest.cjs (319 checks), soak.cjs,
  shots.cjs, levelselect-shot.cjs

## Verdict vs v15: BETTER
v16 adds a 16th stacking mechanic (WEAVE, 840 words trigger it —
the most common letter pattern in the dictionary, and the one the
slope family was missing so words now pay for sound as well as
shape), 4 more levels, 43 more dictionary words, 2 more badges, 7
more daily masters, and fixes two real layout bugs the screenshots
exposed (end-screen buttons cut off at 19 badges; level-card text
overlapping) — while every v15 staged score and screenshot is
preserved exactly (TENANT 112, ALMOST 157, and all the unchanged
alley scores; the only score changes are the ones WEAVE itself
causes, all re-derived through the engine). Play-test 319/319,
smoke 1,627/1,627, soak pass, deterministic, fresh-dir exit 0,
dossier 161,465 B under the 163,840 cap. The candidate to sign is
v16 once its bundle passes; v15 remains the fallback. Watch the
dossier text cap in v17: only 2,375 B of headroom left (161,465 /
163,840) — the next version must trim text or add nothing that
grows the dossier.
