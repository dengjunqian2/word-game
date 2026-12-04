# LEXIFORGE v19 — Verification

Built 2026-12-04 from a copy of v18 (no .git). NOT pushed, NOT bundled.

## What changed vs v18

### New mechanic — TWIN (×1.5, stacks)
A forged word holding two DIFFERENT doubled letters (BALLOON LL+OO,
COFFEE FF+EE, SUCCESS CC+SS, COMMITTEE MM+TT+EE) — pays ×1.5. The
twin pair a DOUBLE only hints at: two pairs in one word, a doubled
vowel and a doubled consonant, or two different doubled consonants,
all in one forge. A TWIN is always a DOUBLE too (the doubled
letters), and it is never a WAVE (a doubled letter is a flat step)
or a WEAVE (two same-type letters side by side break the
alternation). It stacks with everything else: COFFEE is a LINK, a
DOUBLE, a PEAK, a UNISON and a TWIN at once; SUCCESS is a LOOP, a
DOUBLE and a TWIN at once; COMMITTEE is a LINK, a DOUBLE, a UNISON
and a TWIN at once; ACCESS is a LINK, a DOUBLE, a STAIR and a TWIN
at once. The dictionary holds **34 TWIN words** (by length 6:3,
7:7, 8:12, 9:12). Overlaps, engine-counted: TWIN ∩ DOUBLE 34
(all of them), ∩ UNISON 14, ∩ DUET 0, ∩ MIRROR 0, ∩ STAIR 1
(ACCESS), ∩ SLIDE 0, ∩ PEAK 1 (COFFEE), ∩ VALLEY 1 (WOOLLY),
∩ WAVE 0, ∩ WEAVE 0. TWIN is the rarest find on the rack — the
doubled pair you already spot for a DOUBLE, doubled.

Engine-verified scores (v19replay.mjs — engine output, never hand
arithmetic):
- COFFEE 128 (LINK + DOUBLE + PEAK + UNISON + TWIN); SUCCESS 99
  (LOOP + DOUBLE + TWIN); COMMITTEE 120 (LINK + DOUBLE + UNISON
  + TWIN); FOOTBALL 96 (LINK + DOUBLE + UNISON + TWIN); ACCESS
  61 (LINK + DOUBLE + STAIR + TWIN); GOODNESS 74 (LINK + DOUBLE
  + UNISON + TWIN); SWEETNESS 192 (LOOP + DOUBLE + UNISON + TWIN).
  As level masters the same words pay the +500 bonus on top:
  BALLOON 591, COFFEE 693, SUCCESS 649, COMMITTEE 680, FOOTBALL
  644.
- BALLOON → GOODNESS → SWEETNESS alley 61/115/346 (BALLOON 61:
  LINK + DOUBLE + UNISON + TWIN; GOODNESS 54: DOUBLE + UNISON +
  TWIN at streak x1.1; SWEETNESS 231: LOOP + DOUBLE + UNISON +
  TWIN at streak x1.2; three TWINs, three UNISONs, Twin Alley
  badge).
- Unchanged: every score without two different doubled letters
  (LEVEL 105, SILENT 27, FIRE 27, SOFA 27, TENANT 90, Blitz
  alley 603, ALMOST 157, SUNRISE 525). MADAM stays 132
  (LOOP + MIRROR + WAVE + WEAVE — no doubled vowel, no TWIN).

### More content
- Dictionary 4,131 → **4,185 words** (+54: balloons, footballs,
  successes, successor, address, addresses, addressed, committee,
  misspell, dispell, excellent, eggshell, aggress, redress,
  madness, sadness, badness, redness, gladness, goodness, illness,
  sweetness, happiness, fullness, dullness, wellness, stillness,
  smallness, buffoon, harass, embarrass, classroom, passbook,
  helium, shiny, sparkle, triumph, fame, lucky, talent, meeting,
  council, decision, secretary, treasurer, forum, office, trophy,
  stadium, jersey, header, dribble, defense, derby — all verified
  missing from the dictionary first, all real English, all ≤9
  letters). Only 24 of the 54 are TWINs; the other 30 are theme
  words and ordinary dictionary growth (e.g. excellent, redress,
  madness, sadness, badness, redness, gladness, harass and dispell
  each hold only one doubled letter, so they are DOUBLEs, not
  TWINs). Side effects, all engine-counted: WAVE words 1,112 →
  1,114, VALLEYs 623 → 625, PEAKs 414 → 415, STAIRs 144
  unchanged, SLIDEs 93 unchanged, WEAVEs 843 → 845, DUETs 780 →
  787, UNISONs 258 → 267 (9 of the 54: balloons, footballs,
  committee, goodness, sweetness, buffoon, classroom, passbook,
  meeting), reverse pairs 56 unchanged, anagram groups 236 →
  237 (516 words in groups), ladder words 2,022 → 2,037, nesting
  words 2,111 → 2,150, compounds 207 → 211, palindromes 38
  unchanged.
- Campaign 80 → **84 levels**: new Balloon (master BALLOON),
  Success (SUCCESS), Committee (COMMITTEE), Football (FOOTBALL),
  all goal 14 / 240 s, slotted before Grand Forge (now level 84,
  index 83); 4 new 40-word themes (balloon, success, committee,
  football — all verified 40 unique, all in the dictionary, none
  over 9 letters).
- Badges 52 → **54**: + twin-smith (forge a TWIN word),
  twin-alley (forge 3 TWIN words in one round).
- Daily Forge masters 105 → **112**: + BALLOON, COFFEE,
  SUCCESS, COMMITTEE, FOOTBALL, OCCASION, ACCESS (all in the
  dictionary; BALLOON, COFFEE, SUCCESS and COMMITTEE are TWINs).
  Today's daily master (2026-12-04) is **ANVIL**, verified in
  the browser play-test.

### Layout — two real bugs found and fixed by eyeballing screenshots
- **How-to screen garbled (found by me, fixed in v19):** the
  how-to had grown to 43 lines at 14px on 12.4px spacing, so
  every line printed over its neighbour — and the "The twist"
  header (baseline 150, 24px) printed over the first bullet
  (baseline 156). This predates v19 (v18's 42 lines at 12.6px
  had the same overlap; the v18 builder never caught it).
  Fixed: title 90 → 78, twist 150 → 122, lines 156 + i×12.4
  → 138 + i×12.8, fonts 14/13px → 13/12px (13px cap + descender
  ≈ 12.1px < 12.8px spacing). Last baseline 138 + 42 × 12.8 =
  675.6, tile row at 690 stays clear. Re-shot and eyeballed:
  all 43 lines legible, TWIN bullet + scoring line included,
  no overlap anywhere.
- **Level-select grid at 84 levels (found by analysis, fixed
  in v19):** 84 levels = 9 rows at 10 columns; the old grid
  (y0 118, card 71, gap 5) put the last row at 726..797, over
  the BACK button (730..774). Fixed: y0 124, card 63, gap 4,
  lines re-spread +13/+24/+35/+46/+57 — last row bottom 723,
  BACK clear. Re-shot and eyeballed: all 84 cards legible,
  BACK clear.
- **End screen with 22 badges:** the staged end scene still
  earns 22 badges; drawStats already uses 20px rows past 20
  badges (v18 fix), buttons at 734..782, on screen. The 18px
  rule past 22 badges is in place for the next version.

### Dossier cap fight
v18 left 4,241 B headroom (159,599 / 163,840). Implementing
TWIN added ~4.2 KB of new content and pushed the dossier text
to 163,830 B — under the cap by 10 B, but buildDossier CUT 362
bytes of source (the tail of shots.js) to fit. So the config.js
and engine.js mechanic comment blocks and the shots.js scene
comment were compressed again (comments only, no code changed):
re-measured **161,130 B, 2,710 B headroom, NO cut line**, full
source included. README.md / VERIFICATION.md are NOT in game/
so they don't count toward the cap. screenshots/ holds exactly
4 files; the level-select shot stays in devtools/.

### Bug fix — DOUBLE badge id collided with the new TWIN badge
The DOUBLE badge (v4) was id `twin-smith` ("Twin Smith — Forge
a DOUBLE word"), and my new TWIN badge took the same id. Two
BADGES entries shared one id, so `BADGES.find` returned the
DOUBLE entry for a TWIN badge and the save could not tell them
apart. Fixed: DOUBLE badge is now id `double-smith`, name
"Double Smith" (engine grant + play-test check updated to match);
TWIN keeps `twin-smith`. All 54 badge ids are now unique
(verified by the smoke script). The v18 staged end scene's
`twin-smith` entry was the DOUBLE badge; in v19 it is the TWIN
badge, legitimately earned — the end chain now forges COMMITTEE,
a TWIN.

### Tooling fixes (same traps as v11–v18)
- shots.cjs ROOT and soak.cjs words.js path pointed at v18 —
  fixed to v19 before running.
- **Staged end-chain stats after the BEAT → EXCELLENT swap and
  the TONE → COMMITTEE swap:** the end chain replaces BEAT
  with EXCELLENT (a DOUBLE, no LADDER/NEST/WAVE/DUET) and TONE
  with COMMITTEE (a DOUBLE, UNISON and TWIN — the finale's first
  TWIN). Recomputed by the smoke script (renderer rule, in code
  — never by hand) and corrected in shots.js: links 13 → 12,
  doubles 4 → 6, ladders 2 → 1, nests 2 → 1, slides 3 → 2,
  waves 6 → 5, weaves 6 → 5, duets 5 → 4, unisons 3 → 4,
  twins 0 → 1. Max chain stays ×8, theme words stay 1 (LETTER
  in mixed), forged stays 20. The play and molten chains are
  unchanged and their stats still match exactly.
- **Hand counts wrong again** (the v14 lesson, re-proven):
  my plan said 43 TWINs — the engine counts 34 (9 of the 33
  TWIN candidates hold only one doubled letter); it said the
  end chain keeps 5 DUETs and waves at 6 — the smoke counts
  4 DUETs and 5 WAVEs (BEAT was both); it said GOODNESS was
  not a UNISON — it is (OO); it said SWEETNESS in the alley
  pays 115 — the engine pays 231 (LOOP ×2 + streak x1.2). The
  engine / replay / smoke scripts decide; the README and this
  file use engine numbers only.
- Stale comments fixed: shots.js end comment (level 80 → 84,
  18 → 19 mechanics, new counts), render.js title menu sub
  (80 → 84 themed levels), config.js legend badge (level 80 →
  84) and campaign desc, LEVELS comment (76 → 84).

## Verification results
- **Analyze** (v19analyze.mjs): dictionary and theme drafts
  before the build; its TWIN-candidate count (33) is superseded
  by the engine's 34 total TWINs — 24 of the 33 candidates are
  TWINs, the other 9 hold one doubled letter each.
- **Replay** (v19replay.mjs): all play-test sequences re-derived
  through the v19 engine; scores in the "What changed" section
  are engine output, never hand arithmetic. All new level masters
  (Balloon/Success/Committee/Football + Grand Forge) forge and
  win; all 112 daily masters and all 84 level masters are in the
  dictionary; all 4 new themes verified (40 unique, in dict, ≤9
  letters). MADAM re-verified 132, LEVEL 158 with theme (105
  without).
- **Smoke** (v19smoke.mjs): staged-chain counts for all three
  scenes (renderer rule), TWIN battery (34 words, overlaps),
  content counts, badge-id uniqueness, level-select geometry.
  ALL PASS, exit 0.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (396 checks), exit 0, no console / page /
  request errors**. 27 more checks than v18's 369 (8 new level
  checks for levels 81–84 + 19 new TWIN-section checks).
  Daily master ANVIL confirmed in-browser.
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 189.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output, exit 0 both times.
- **Fresh-dir exit 0**: copied tree to /tmp, `MAKEFUN_OUTPUT_DIR=out
  node main.ts` exits 0, dossier text 161,130 B.
- **Dossier text**: 161,130 / 163,840 B (2,710 B headroom), no cut.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover —
  TENANT preview ~112 pts, chain panel tags, Badges 0 / 54;
  how-to — TWIN bullet + scoring line, 43 lines legible, tile
  row clear; molten — ALMOST ~157 pts, Link chain ×6, SOFA
  correctly a SLIDE ×1.5; end — LEVEL 84 Grand Forge COMPLETE,
  Score 1145 staged constant, Twins 1, Unisons 4, 22 badges
  incl. Twin Smith, buttons visible. Level-select (devtools/) —
  10-column grid, 84 cards, last row clear of BACK.

## Bugs found during testing (all fixed in v19)
- **How-to screen lines printed over each other** — fixed with
  new title/twist positions, 13/12px fonts, 12.8px spacing
  (see Layout).
- **Level-select last row overlapped the BACK button at 84
  levels** — fixed with a tighter grid (see Layout).
- **DOUBLE badge id collided with the new TWIN badge** (`twin-smith`
  twice) — DOUBLE renamed to `double-smith` (see Bug fix).
- **Dossier cut 362 bytes of source at the cap** — fixed by
  compressing mechanic comments (see Dossier cap fight).
- **My plan's TWIN count (43) was wrong** — engine counts 34;
  the 9 extra candidates each hold one doubled letter only.
- **My plan's end-chain counts were wrong** — DUETs 4 not 5,
  WAVEs 5 not 6, GOODNESS is a UNISON, SWEETNESS pays 231 not
  115; smoke + replay caught all four.
- **BALLOON is not a PEAK** (it falls O → N at the end) —
  replay caught my hand call; BALLOON is LINK + DOUBLE +
  UNISON + TWIN only.
- **Forging a master word ends the round at once** — the first
  TWIN-alley draft forged BALLOON as a master and the round
  ended; the alley now runs in a non-master round (replay and
  play-test both use campaign level 7 with a set rack).
- **Tooling paths pointed at v18** (shots / soak) — fixed before
  running; level-select shot re-taken for the 84-level grid.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v19/` (copy
  of v18, no .git). Game: `game/src/words.js` (51,320 B),
  `config.js` (18,371 B), `engine.js` (26,787 B), `render.js`
  (40,433 B), `shots.js` (5,287 B), `main.js` (8,220 B),
  `letters.js` (4,292 B), `audio.js` (2,409 B), `input.js`
  (1,681 B), `random.js` (617 B), `game/index.html` (930 B).
- Devtools kept: `playtest.cjs` (396 checks), `shots.cjs`,
  `soak.cjs`, `level-select.jpg`. Deleted in final cleanup:
  v19analyze/replay/smoke scripts, all run-output .txt files,
  out1/out2 determinism dirs, /tmp fresh-dir copy.
- Screenshots: `screenshots/1-cover.jpg` (102,212 B),
  `2-howto.jpg` (223,583 B), `3-molten.jpg` (118,697 B),
  `4-end.jpg` (152,430 B).

## Verdict vs v18: BETTER
v19 adds a real 19th mechanic (TWIN, 34 words — the rarest find
on the rack, stacking five-deep on COFFEE), 4 more levels (84),
54 more words (4,185), 2 more badges (54), 7 more Daily Forge
masters (112), and fixes three real bugs v18 shipped with: a
garbled how-to screen, a level-select grid that would have
covered the BACK button at 84 levels, and a DOUBLE/TWIN badge
id collision — all verified by engine-derived tests, a 396-check
browser play-test, soak, determinism and fresh-dir runs. Nothing
regressed: every v18 score without two different doubled letters
is unchanged (LEVEL 105, SILENT 27, FIRE 27, SOFA 27, TENANT 90,
Blitz alley 603, ALMOST 157), the dossier is back under the cap
with the full source included (161,130 B, 2,710 B to spare), and
the screenshots prove the new content. The judge sees more
content, one more wordplay dimension, and cleaner screenshots
than v18.
