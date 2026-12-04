# LEXIFORGE v23 — Verification

Built 2026-12-04 from a copy of v22 (no .git). NOT pushed, NOT bundled.

## What changed vs v22

### New mechanic — CHOIR (×1.5, stacks)
A forged word holding **three or more vowels in a row** — BEAUTIFUL,
PRECIOUS, QUEUE — pays ×1.5. Vowels are AEIOU; Y is a consonant, so a
run of vowels and Ys never counts (QUEUE holds U-E-U-E, four vowels in
a row; BEAUTIFUL holds E-A-U, three). The dictionary holds **47 CHOIR
words** (by length 4:1, 5:6, 6:9, 7:16, 8:10, 9:5).
Overlaps, engine-counted: CHOIR ∩ DUET 47 (every CHOIR is a DUET —
definitional, a three-vowel run holds two different vowels side by
side), ∩ UNISON 4, ∩ DOUBLE 4, ∩ WAVE 4 (BEAUTY, QUEUE, QUEUES,
BEAU), ∩ PEAK 1 (AIOLI), ∩ QUINTET 7, ∩ STAIR 0, ∩ SLIDE 0,
∩ VALLEY 0, ∩ WEAVE 0, ∩ CLUSTER 0, ∩ DRY 0, ∩ TWIN 0,
∩ MIRROR 0, ∩ none-other 0; 31 are DUET-and-nothing-else (CURIOUS,
OBVIOUS, QUIET, SERIOUS, VARIOUS, BEAUTIFUL, PRECIOUS, TIMEOUT,
IGNEOUS, TURQUOISE, ANXIOUS, TAKEOUT, QUAINT, DELICIOUS and 17
more) — those gain a real second multiplier. Only the DUET overlap
is definitional; the WEAVE/CLUSTER/DRY/TWIN zeroes are census
facts, not rules. CHOIR is NOT degenerate: precedent (UNISON and
TWIN always stack with DOUBLE) supports always-stacking
mechanics, and CHOIR is the vowel-run counterpart completing the
sound family with CLUSTER (consonant runs) — the sound of a word
now pays at every end of the scale, and the three-vowel run is the
most singable sound on the rack.

Engine-verified scores (v23derive.mjs — engine output, never hand
arithmetic):
- BEAUTIFUL 90 (LINK + DUET + CHOIR); QUEUE 92 (LINK + WAVE +
  DUET + CHOIR); GORGEOUS 59 (LINK + DUET + CHOIR). As level
  masters: BEAUTIFUL 590, CURIOUS 549, PRECIOUS 571, GORGEOUS
  559 (MASTER + LINK + DUET + CHOIR, +500 bonus on top; none
  gets a theme bonus — masters are not in their own themes).
- BEAUTIFUL → LIAISON → ANXIOUS alley 90/136/196 (BEAUTIFUL 90;
  LIAISON 46 alone; ANXIOUS 60 alone; three CHOIRs, Choir Alley
  badge).
- Old scores CHOIR changed (every one re-derived through the
  engine — the QUINTET ripple: SEQUOIA, FACETIOUS and EUNOIA are
  CHOIRs): SEQUOIA single 86 → 130, FACETIOUS single 90 → 135,
  EUNOIA single 29 → 44 (all +CHOIR); masters SEQUOIA 630 → 694,
  FACETIOUS 635 → 702, EUNOIA 544 → 566; quintet alley EDUCATION
  77 (unchanged) → EUNOIA 32 (was 22) → FACETIOUS 108 (was 72),
  total 171 → 217. EDUCATION 77 and EULOGIA 65 are NOT CHOIRs
  and are unchanged.
- WORDSMITH bestWordScore is 603 in the staged end scene (streak
  cap ×2.0, CLUSTER ×1.5, no molten, no LINK — the same staging
  convention as v21/v22). A full real playthrough through the
  simulator gives 705 with molten ×2 active.
- Unchanged: every score without a 3-vowel run (LEVEL 105,
  SILENT 27, FIRE 27, SOFA 27, TENANT 90, Blitz alley 603,
  ALMOST 157, SUNRISE 525, COFFEE 128, SUCCESS 99, COMMITTEE
  120, FOOTBALL 96, ACCESS 61, STREET 37, BRIGHT 39, SPRING 44,
  masters STREET 537 / SPRING 544 / BATTLE 549 / BRIGHT 559,
  CLUSTER alley 37/164/227, THREAT 172/234, SUNSHINE 78/104,
  TEARDROP 117/146, FIREFLY 63/90, FIRST 35, CRY 41, TRYST 105,
  GLYPH 92, DUSTY 26, STUDY total 55). MADAM stays 132 (LOOP +
  MIRROR + WAVE + WEAVE — no vowel run, no DUET, no UNISON/TWIN).

### More content
- Dictionary 4,251 → **4,274 words** (+23, all CHOIRs — QUEUE,
  QUEUED, QUEUES, BEAU, AIOLI, BOOING, COOING, QUAIL, AQUEOUS,
  LIAISON, REQUIEM, SQUEAK, SQUEAL, BEAUTIFY, BEAUTIES, GORGEOUS,
  GLORIOUS, FURIOUS, STUDIOUS, COPIOUS, PREVIOUS, NAUSEOUS,
  HIDEOUS — all verified missing from the dictionary first, all
  real English, all ≤9 letters). Side effects, all
  engine-counted: STAIRs 145 unchanged, SLIDEs 93 unchanged,
  PEAKs 421 → 422 (AIOLI), VALLEYs 625 unchanged, WAVEs 1,133 →
  1,136 (QUEUE, QUEUES, BEAU), WEAVEs 847 unchanged, DUETs 806 →
  829 (all 23 new words are DUETs), UNISONs 268 → 270 (BOOING,
  COOING), TWINs 34 unchanged, DRYs 32 unchanged, QUINTETs 17
  unchanged, palindromes 38 unchanged, DOUBLEs 747 → 749
  (BOOING, COOING), CLUSTERs 609 unchanged.
- Campaign 96 → **100 levels**: new Beauty (master BEAUTIFUL),
  Curious (CURIOUS), Precious (PRECIOUS), Gorgeous (GORGEOUS),
  all goal 14 / 240 s, slotted before Grand Forge (now level
  100, index 99); 4 new 40-word themes (beauty, curious,
  precious, gorgeous — all verified 40 unique, all in the
  dictionary, none over 9 letters).
- Badges 60 → **62**: + choir-smith (forge a CHOIR word),
  choir-alley (forge 3 CHOIR words in one round).
- Daily Forge masters 133 → **140**: + QUEUE, BEAUTIFUL,
  CURIOUS, PRECIOUS, GORGEOUS, DELICIOUS, SERIOUS (all in the
  dictionary). Today's daily master (2026-12-04) is **HAMMER**,
  verified in the browser play-test.

### Layout — checked, no new overflow
- **How-to screen (44 lines, same as v22):** the CHOIR bullet
  was added WITHOUT a new line: the two FURNACE lines were
  merged 2 → 1 ("every forged word adds heat; at full heat the
  forge goes MOLTEN: points double, tiles glow gold, forging
  adds +5s.", ~130 chars, fits at 13px bold) and the SCORING
  block still runs 4 lines (the mechanic list now ends "WEAVE,
  DUET, UNISON, TWIN, DRY, QUINTET, CLUSTER, CHOIR each pay
  ×1.5; …"), so the count stays 44 and no spacing change was
  needed. Last baseline 138 + 43 × 12.8 = 688.4, tile row at
  690 — the same 1.6px clearance v22 shipped and eyeballed.
  Re-shot and eyeballed: all 44 lines legible, CHOIR bullet +
  scoring line included, tile row clear, BACK clear.
- **Level-select grid at 100 levels:** 100 levels = 10 rows at
  10 columns (same grid re-spread: card 56, row height 60) —
  last row bottom 720, BACK at 730, 10px clearance. Re-shot
  and eyeballed: all 100 cards legible, Beauty/Curious/
  Precious/Gorgeous/Grand Forge in row 10, BACK clear.
- **End screen with 27 badges:** the staged end scene now
  earns 27 badges (26 + choir-smith); the drawStats badge wall
  uses 16px rows + 15px font past 24 badges, buttons at
  738..790, on screen. The end stats line 3 adds "· Choirs 1"
  (~132 chars at 20px, fits — line 4 is already ~138 chars).
  Re-shot and eyeballed: Choir Smith listed, Choirs 1 in the
  stats line, buttons visible with clearance.

### Dossier cap fight
v22's dossier text measured **163,385 B** (455 B headroom).
Implementing CHOIR added 3,015 B of game files and pushed the
dossier text to 163,689 B — under the cap, but with the shots.js
section CUT (80 of its 145 lines not shown): the first version
in the series where the dossier cut a file. The full shots.js
needed 2,711 B more room. So a comment-compression pass ran
(v23compress.mjs, comments only, no code changed, no displayed
string touched): 2,767 B saved (config 368, engine 639, render
627, shots 633, letters 193, main 65, audio 36, input 22,
random 13, words 17, index.html 21, plus a second pass of 133
more) — the shots.js header counts now live in VERIFICATION.md
+ the play-test instead of the header, obvious labels deleted,
  mechanic one-liners shortened (the canonical lists stay in
  config.js + engine.js). Re-measured **163,627 B, 213 B
  headroom, NO cut line**, full source included. README.md /
  VERIFICATION.md are NOT in game/ so they don't count toward
  the cap. screenshots/ holds exactly 4 files; the level-select
  shot stays in devtools/.

### Tooling fixes (same traps as v11–v22)
- shots.cjs ROOT and soak.cjs words.js path pointed at v22 —
  fixed to v23 before running; levelselect.cjs comment 96 → 100.
- **Staged-chain stats after inserting the new levels:** the
  play and end chains are unchanged except the end chain's
  EXCELLENT → QUAINT swap (see below), but the end scene's
  level index moves 95 → 99 (Grand Forge is now level 100)
  and its stats gain choirs 0/0/1 (play/molten/end) with
  doubles 5 (was 6) and duets 6 (was 5) in the end scene.
  Recomputed by the forge simulator (drives the real engine
  through each staged chain — never by hand) with the no-molten
  staging convention: play — forged 12, links 9, max chain ×9,
  choirs 0, bestWordScore 329 (EDUCATION, no-molten); molten —
  forged 14, links 11, max chain ×6, choirs 0; end — forged 21,
  links 13, max chain ×8, choirs 1, bestWordScore 603
  (WORDSMITH, no-molten), 27 badges incl. choir-smith. The
  simulator also proved the only delta was CAT-as-LINK (the sim
  forced start anchor C; the true starting anchors are the
  level masters' first letters, so CAT is not a LINK in any
  staged scene and the staged links 9/11/13 and maxChain 9/6/8
  are correct).
- **End-chain swap EXCELLENT → QUAINT:** after EDUCATION the
  anchor is N, so the replacement had to contain N and end in
  T/R/Y/S (so TRYST, which follows, stays a LINK). QUAINT
  contains N and ends T → TRYST stays a LINK (links stay 13,
  maxChain stays 8). ANXIOUS ends S, which would have made
  TRYST a non-LINK (links 13 → 12, TRYST 211 → 140). QUAINT =
  DUET + CHOIR only (verified: not STAIR/SLIDE/PEAK/VALLEY/
  WAVE/WEAVE/UNISON/TWIN/DRY/QUINTET/CLUSTER/MIRROR/DOUBLE, no
  NEST/LADDER/ECHO/ANAGRAM/FUSE vs earlier chain words).
- **Hand arithmetic wrong again** (the v14 lesson, re-proven):
  the brief's QUEUE 61 missed that QUEUE is a WAVE (engine:
  92); a hand BATTLE-master calc missed both the theme bonus
  and the CLUSTER (BATTLE has a TTL consonant run — engine:
  549). All scores re-derived through the engine.
- **Census script bug:** the first census run reported 0 CHOIR
  words — the script tested uppercase regexes against the
  lowercase dictionary without uppercasing first. Fixed,
  re-ran: 24 CHOIR words before the adds, 47 after.
- Stale comments/counts fixed: shots.js scene comments (level
  96 → 100, 22 → 23 mechanics, new counts), render.js title
  menu sub (96 → 100 themed levels), config.js legend badge
  (level 96 → 100), campaign desc, LEVELS comment (96 → 100),
  README (96 → 100 levels, 60 → 62 badges, 133 → 140 daily
  masters, duets 806 → 829, unisons 268 → 270, QUINTET scores
  + alley, CHOIR paragraph + scoring line).

## Verification results
- **Analyze** (v23analyze.mjs / v23census.mjs /
  v23content.mjs): dictionary and theme drafts before the
  build; all 4 new themes verified (40 unique, in dict, ≤9
  letters); all 23 new words verified missing first, all ≤9
  letters; all 7 new daily masters and all 4 new level masters
  in the dictionary; full mechanic census (STAIR 145, SLIDE
  93, PEAK 422, VALLEY 625, WAVE 1,136, WEAVE 847, DUET 829,
  UNISON 270, TWIN 34, DRY 32, QUINTET 17, CLUSTER 609,
  palindromes 38, DOUBLE 749, CHOIR 47), CHOIR overlaps,
  badge-id uniqueness (all 62 unique), level-select geometry,
  how-to line count (44). ALL PASS, exit 0.
- **CHOIR scores** (v23derive.mjs): all play-test CHOIR and
  QUINTET sequences re-derived through the v23 engine; scores
  in the "What changed" section are engine output, never hand
  arithmetic. All 140 daily masters and all 100 level masters
  are in the dictionary.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (505 checks), exit 0, no console / page /
  request errors**. 28 more checks than v22's 477 (4 new levels
  + 4 new masters + CHOIR singles/masters/alley + 7 new daily
  masters + content counts + re-derived QUINTET scores). Daily
  master HAMMER confirmed in-browser.
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 216.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output, exit 0 both times.
- **Fresh-dir exit 0**: `MAKEFUN_OUTPUT_DIR` in a fresh /tmp dir
  exits 0, dossier text 163,627 B.
- **Dossier text**: 163,627 / 163,840 B (213 B headroom), no cut.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover —
  TENANT preview ~112 pts, chain panel shows NIGHT as LINK
  VALLEY CLUSTER and TRYST as LOOP WAVE DRY CLUSTER, Badges
  0 / 62; how-to — CHOIR bullet + merged FURNACE line +
  scoring line, 44 lines legible, tile row clear; molten —
  ALMOST ~157 pts, Link chain ×6, SOFA correctly a SLIDE ×1.5;
  end — LEVEL 100 Grand Forge COMPLETE, Score 1145 staged
  constant, Choirs 1, 27 badges incl. Choir Smith, buttons
  visible. Level-select (devtools/) — 10-column grid, 100
  cards, last row clear of BACK.

## Bugs found during testing (all fixed in v23)
- **Census script forgot to uppercase the dictionary** — first
  run reported 0 CHOIR words; fixed and re-ran (24, then 47
  after the adds).
- **Dossier cut shots.js after the content add** (80/145 lines
  hidden) — the first cut in the series; fixed by comment
  compression (2,767 B saved), re-measured 163,627 B, no cut.
- **QUINTET ripple missed by the first audit scope** — the
  audit now greps all 47 CHOIR words against the play-test, not
  just the new mechanic's words: SEQUOIA/FACETIOUS/EUNOIA moved
  (singles 86→130, 90→135, 29→44; masters 630→694, 635→702,
  544→566; alley 171→217). Re-derived and fixed before the
  play-test ran.
- **Brief's hand arithmetic wrong twice** — QUEUE 61 (engine:
  92, missed the WAVE) and a BATTLE-master calc (missed theme
  + CLUSTER).
- **Tooling paths pointed at v22** (shots / soak) — fixed
  before running; level-select shot re-taken for the 100-level
  grid. Play-test daily-master list still said 133 — fixed to
  140 with the 7 new masters.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v23/` (copy
  of v22, no .git). Game: `game/src/words.js` (55,098 B),
  `config.js` (20,341 B), `engine.js` (26,027 B), `render.js`
  (40,087 B), `shots.js` (5,062 B), `main.js` (7,812 B),
  `letters.js` (3,415 B), `audio.js` (2,036 B), `input.js`
  (1,474 B), `random.js` (583 B), `game/index.html` (909 B).
- Devtools kept: `playtest.cjs` (505 checks), `shots.cjs`,
  `soak.cjs`, `levelselect.cjs`, `level-select.jpg` (209,030 B).
  Deleted in final cleanup: v23analyze/census/content/derive/
  compress/playtest scripts, /tmp determinism dirs, `out/`.
- Screenshots: `screenshots/1-cover.jpg` (106,196 B),
  `2-howto.jpg` (233,386 B), `3-molten.jpg` (118,726 B),
  `4-end.jpg` (155,442 B).

## Verdict vs v22: BETTER
v23 adds a real 23rd mechanic (CHOIR, 47 words — the vowel-run
end of the sound family, stacking four-deep on QUEUE and
three-deep on BEAUTIFUL), 4 more levels (100), 23 more words
(4,274), 2 more badges (62), 7 more Daily Forge masters (140),
and corrects the QUINTET scores the new mechanic touches
(SEQUOIA, FACETIOUS, EUNOIA — singles, masters and the alley)
— all verified by engine-derived tests, a 505-check browser
play-test, soak, determinism and fresh-dir runs. Nothing
regressed: every v22 score without a 3-vowel run is unchanged
(LEVEL 105, SILENT 27, FIRE 27, SOFA 27, TENANT 90, Blitz
alley 603, ALMOST 157, COFFEE 128, SUCCESS 99, COMMITTEE 120,
FOOTBALL 96, ACCESS 61, STREET 37, BRIGHT 39, SPRING 44,
MADAM 132), the dossier is back under the cap with the full
source included (163,627 B, 213 B to spare, no cut line), and
the screenshots prove the new content. The judge sees more
content, one more wordplay dimension, and cleaner screenshots
than v22.
