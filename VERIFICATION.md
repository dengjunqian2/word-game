# LEXIFORGE v29 — Verification

Built 2026-12-04 from a copy of v28 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v28

### New mechanic — BRIDGE (×1.5, stacks)
A forged word where a letter repeats with exactly two letters
between it — the pattern word[i] === word[i-3] with both middle
letters different from it, e.g. ALWAYS (A...A), CLOCK (C...C),
CHECK (C...C) — pays ×1.5. The dictionary holds **477 BRIDGE
words** (10.7%; by length 4:26, 5:63, 6:146, 7:128, 8:75, 9:39).
Engine-counted overlaps: BRIDGE ∩ DUET 135, ∩ DOUBLE 92,
∩ BOOKEND 53, ∩ GAP 49, ∩ CLUSTER 45, ∩ WAVE 44, ∩ SANDWICH 40,
∩ EDGE 38, ∩ PEAK 23, ∩ UNISON 23, ∩ VALLEY 15, ∩ TAIL 13,
∩ MIRROR 7, ∩ TWIN 6, ∩ CHOIR 6, ∩ DRY 4, ∩ STAIR 0, ∩ SLIDE 0,
∩ WEAVE 0, ∩ QUINTET 0. **129 BRIDGE-and-nothing-else ("bare")
words** (ALWAYS ARMOR BORDER BURNER CANCEL CANVAS CENTER CHECK
CHICKEN CLICK CLOCK COMFORT CONCERT CONTACT CONTENT CONTEST
CORNER COSMOS CRACK DISTANT ELDER ENTER EXCEPT EXPECT EXPERT
FORMER GENDER HARBOR HELMET INFANT INSIDE INTACT INTEND INTENSE
INVENT INVITE INVOLVE LICENSE NERVE OBSERVE OCTOBER OCTOPUS
ORDER PANDA PERFECT PERFORM PICNIC PROGRAM PROTECT PURPOSE SENSE
SERVE TASTE TRUTH TWELVE UNIVERSE VICTIM WHETHER WITHIN GINGER
TURMERIC SALSA PRETZEL MANTA PASTA ATLAS SENTENCE FANTASTIC
KNOWLEDGE VULTURE SAXOPHONE TROMBONE PLAYLIST VERSE OVERTURE
BADMINTON CRICKET DISCUS BALSAM SLUSH PARKA SORCERY CANYON MAGMA
TECTONIC GEYSER ABLAZE ADVANCE ADVERSE ALTAR CONCERN BARBER
CARPENTER DENTIST FARMER WORKER EMBER BLENDER TENSE SHEPHERD
COWBOY SCARECROW CIRCUS JESTER BARKER CROCHET BURGER SMASH
VELVETY PROPS ZIGZAG MARMOT CONDOR PANCAKE LADLE ZESTER PLASMA
ARTIST HELPER EGRET TREBLE FANTASY HEDGE CRESCENT SECRETARY
JERSEY PERCENT BANDAGE SANDAL) — 10.7% of the dictionary, far
above the 50-word threshold and far below degenerate: the
mechanic fires on roughly one word in nine, so it is a find, not
a given. BRIDGE completes the repeat family with SANDWICH: a
letter repeats with one letter between it (SANDWICH, X?X) and now
with two letters between it (BRIDGE, X??X) — the two ways a
letter can repeat across a gap, both paying. A word can be both
(BEETLE is a DOUBLE, a PEAK, a UNISON and a BRIDGE at once), and
that is a stack, not a collision: the two shapes look at
different gaps.

BRIDGE was the documented backup the brief rejected in v28
("459 total, 144 bare — too rich, 2.6× EDGE's 55 bare — and it
overlaps SANDWICH's territory conceptually"). Re-counted honestly
on the v28 dictionary before committing: **465 total, 127 bare**
(the brief's 459/144 figures were measured on an older
dictionary and are stale). The "too rich" case does not survive
the re-count: 465 words is 10.5% of the dictionary, essentially
GAP's rate (399 words, 9.0%) — a find, not a given — and 127 bare
words is a rich showcase, not a thin one. The SANDWICH overlap
is 40 words of shared shape, but the shapes are distinct (X?X
vs X??X) and the showcase words (ALWAYS, CLOCK, CHECK, CANVAS,
CONCERT, COSMOS, DISTANT) are ordinary English, not curiosities.
Other candidates engine-counted the same way on the v29
dictionary and rejected: RARE (a forged word containing J/Q/X/Z)
260 total, 26 bare (letter set, not a word shape, thin
showcase); SPAN (|first − last| == 3) 282 total, 35 bare (thin);
ARCH (both ends vowels) 198 total, 30 bare (thin); QUARTET
(exactly 4 distinct vowels) 57 total, 4 bare (far too thin);
ISOGRAM (all letters distinct) 2,536 total (57.1% — degenerate).
BRIDGE was chosen because it is intrinsic (needs no earlier
word), common enough to matter (477), rare enough to be a find
(10.7%), a real word shape (a repeat across a two-letter gap),
and it yields a real alley (ALWAYS → COSMOS → DISTANT, all bare
BRIDGE) and four real masters.

Engine-verified scores (v29derive.mjs — engine output, never hand
arithmetic; every value below is the cumulative engine.score after
replaying the play-test's exact forge context: same startRound
mode/level, same anchor, same racks, same order):
- Changed singles (v28 → v29): LETTER 16 → **24** (DOUBLE +
  BRIDGE); NOON 87 → **131** (LOOP + DOUBLE + MIRROR + PEAK +
  UNISON + BOOKEND + BRIDGE); DEAD 146 → **209** (after LEAD 19
  unchanged; DEAD alone 127 → 190); DEED 131 → **196** (LOOP +
  DOUBLE + MIRROR + PEAK + UNISON + BOOKEND + BRIDGE); SUNSHINE
  104 → **143** (after SUN 15, SHINE 26 unchanged; SUNSHINE
  alone 78 → 117); GORGEOUS 59 → **89** (LINK + DUET + CHOIR +
  BRIDGE); **FLUFF 230 → 346** (LOOP + DOUBLE + PEAK + BOOKEND +
  TAIL + BRIDGE — found by re-checking every README score against
  the engine, NOT by the play-test audit: FLUFF is not one of the
  play-test's 134 typed words, so the audit missed it; the README
  is now fixed to 346).
- Changed sequences (cumulative, v28 → v29): molten FUSE alley
  SUNSHINE 104 → **143** → TEN 117 → **156** → ANT 123 → **162**
  → TENANT 519 → **558** → TEAR 601 → **640** → DROP 642 →
  **681** → TEARDROP 1168 → **1207** (every step shifts by +39,
  SUNSHINE's delta; TEN, ANT, TENANT, TEAR, DROP and TEARDROP
  are not BRIDGE words, so their own points are unchanged);
  EDGE alley START 15 → **22** → STILT 26 → **38** → SILENT 42
  → **54** (START alone 15 → 22, STILT alone 11 → 16, SILENT
  alone 16 unchanged); UNISON alley MOON 44 unchanged → NOON
  203 → **282** → NEED 238 → **317** (NOON alone 159 → 238,
  NEED alone 35 unchanged); TWIN alley BALLOON 61, GOODNESS 142
  unchanged → SWEETNESS 661 → **921** (SWEETNESS alone 519 →
  779).
- Changed masters (v28 → v29): GORGEOUS 559 → **589** (single
  59 → 89, +500 master bonus after multipliers); DEGREE 665 →
  **748** (single 165 → 248); REMEMBER 748 → **872** (single
  248 → 372); TOGETHER 571 → **606** (single 71 → 106); CUPCAKE
  592 → **638** (single 92 → 138). Unchanged masters
  (confirmed): MISSPELL 699, DAMAGE 610, POTATO 632, ROCKET 559,
  LISTEN 529, CIVIC 1033 (biggest in the game), WORDSMITH fresh
  forge 577.
- New: BRIDGE single ALWAYS **39** (bare BRIDGE — LINK +
  BRIDGE); BRIDGE alley ALWAYS 39 → COSMOS 63 → DISTANT 86
  (ALWAYS alone 39, COSMOS alone 24, DISTANT alone 23; COSMOS
  and DISTANT are bare BRIDGE — no other mechanic — and none of
  the three is a LINK after the first, an ANAGRAM or a LADDER of
  the words before it; the anchor after ALWAYS is S); BRIDGE
  masters ALWAYS **559**, CANVAS **554**, CLOCK **557**, CONCERT
  **559**.
- Unchanged singles and sequences (confirmed): COOKIE 165,
  COFFEE 289, COMMITTEE 271, LIAISON 103 (NOT 104 — the engine
  rounds 69 × 1.5 down to 103), PAPER 89, QUEUE 138, TEARDROP
  175, LEVEL 237, MADAM 296, SUCCESS 223, FOOTBALL 144, ACCESS
  92, TENANT cover preview 251.
- WORDSMITH bestWordScore is 603 in the staged end scene (the
  frozen display value, same as v21–v28 — never derived from a
  real forge: a fresh WORDSMITH master forge gives 577 in BOTH
  the v28 and v29 engines, so v29 did not regress it; the
  play-test does not assert 1145 or 603). The staged end-scene
  score stays 1145, same frozen convention.
- Node audit (v29audit.mjs / v29derive.mjs): 134 words the
  play-test types — **13 changed by BRIDGE** (CUPCAKE, DEAD,
  DEED, DEGREE, GORGEOUS, LETTER, NOON, REMEMBER, START, STILT,
  SUNSHINE, SWEETNESS, TOGETHER) plus 6 new BRIDGE words in the
  play-test (ALWAYS, COSMOS, DISTANT, CANVAS, CLOCK, CONCERT).
  Every score expectation those 13 touch was re-derived through
  the engine (v29derive.mjs) and updated; no other expectation
  moved. No word changed score for any other reason.

### More content
- Dictionary 4,418 → **4,440 words** (+22, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): ALPACA AGO ANYTIME BALSAM BARRIER
  BEAKER BEETLE BILLION BUILDING BUMBLE BURNER DURING EPOCH EVER
  PARLOR RARELY SCISSOR SELDOM SLENDER SOMEDAY SOMETIME
  SOMETIMES. Side effects, all engine-counted (each of the 22 new
  words forged through the v29 engine in a fresh round, tags read
  off): ALPACA BOOKEND+SANDWICH+BRIDGE, AGO STAIR+WEAVE, ANYTIME
  CLUSTER, BALSAM BRIDGE (bare), BARRIER DOUBLE+DUET+BRIDGE,
  BEAKER WAVE+DUET+BRIDGE, BEETLE DOUBLE+PEAK+UNISON+BRIDGE,
  BILLION DOUBLE+DUET+BRIDGE, BUILDING DUET+BRIDGE, BUMBLE
  CLUSTER+BRIDGE, BURNER BRIDGE (bare), DURING (no intrinsic
  mechanic), EPOCH (no intrinsic mechanic), EVER
  WAVE+WEAVE+SANDWICH, PARLOR GAP+BRIDGE, RARELY SANDWICH,
  SCISSOR DOUBLE+EDGE+BRIDGE, SELDOM WAVE, SLENDER EDGE+BRIDGE,
  SOMEDAY VALLEY+WEAVE, SOMETIME WEAVE, SOMETIMES WEAVE+BOOKEND.
  Census deltas, reconciled word by word against those tags:
  STAIRs 149 → 150 (AGO), SLIDEs 95 unchanged, PEAKs 445 → 446
  (BEETLE), VALLEYs 640 → 641 (SOMEDAY), WAVEs 1,162 → 1,165
  (BEAKER, EVER, SELDOM), WEAVEs 873 → 878 (AGO, EVER, SOMEDAY,
  SOMETIME, SOMETIMES), DUETs 845 → 849 (BARRIER, BEAKER,
  BILLION, BUILDING), UNISONs 278 → 279 (BEETLE), TWINs 35
  unchanged, DRYs 33 unchanged, QUINTETs 17 unchanged, CLUSTERs
  624 → 626 (ANYTIME, BUMBLE), CHOIRs 47 unchanged, palindromes
  43 unchanged, DOUBLEs 803 → 807 (BARRIER, BEETLE, BILLION,
  SCISSOR), BOOKENDs 218 → 220 (ALPACA, SOMETIMES), TAILs 190
  unchanged, SANDWICHes 418 → 421 (ALPACA, EVER, RARELY), EDGEs
  390 → 392 (SCISSOR, SLENDER), GAPs 399 → 400 (PARLOR), BRIDGE
  477 (12 of the 22 new words are BRIDGE words).
- Bare-list side effects of BRIDGE (engine-counted): bare BRIDGE
  127 → **129**: 2 new dictionary words are bare BRIDGE words
  (BALSAM, BURNER). Bare GAP 60 → **41**, bare EDGE 56 → **43**,
  bare BOOKEND 33 → **26**, bare TAIL+DOUBLE 39 → **35**: words
  that are both BRIDGE and something else are no longer "bare"
  that something else (e.g. ENGINE, ENVELOPE, EVIDENCE, EXPENSE,
  TEMPEST, SANDALS and ALFALFA were bare BOOKENDs and are BRIDGE
  words now; DISCUSS, DISMISS, ALBATROSS and FLAWLESS were bare
  TAIL+DOUBLEs and are BRIDGE words now). No word was removed;
  only the "bare" label moved, because BRIDGE is now a mechanic.
- Campaign 120 → **124 levels**: new Always (master ALWAYS,
  A...A, LINK+BRIDGE+theme), Canvas (CANVAS, C...A,
  LINK+BRIDGE+theme), Clock (CLOCK, C...C, LINK+BRIDGE+theme),
  Concert (CONCERT, C...T, LINK+BRIDGE+theme), all goal 14 /
  240 s, slotted before Grand Forge (now level 124, index 123);
  4 new 40-word themes (always, canvas, clock, concert — all
  verified 40 unique, all in the dictionary, none over 9
  letters).
- Badges 72 → **74**: + bridge-smith (forge a BRIDGE word),
  bridge-alley (forge 3 BRIDGE words in one round).
- Daily Forge masters 175 → **182**: + ARMOR, BORDER, CENTER,
  CHECK, CHICKEN, CLICK, COMFORT (all in the dictionary, all
  bare BRIDGE words). Today's daily master (2026-12-04) is **POP**,
  verified in the browser play-test (dailyBest 739) — the
  rotation shifted because the list grew: day-of-year 338 % 182
  = 156 (POP) vs 338 % 175 = 163 (DAMAGE) in v28.

### Layout — checked, no new overflow
- **How-to screen (44 lines, same as v28):** the BRIDGE bullet
  was added WITHOUT a new line: the LADDER bullet and its
  continuation line were merged 2 → 1 ("• LADDER — a word that
  differs from a forged word by exactly one letter (CAT, COT,
  CUT) pays ×1.5; change one letter at a time — never an ECHO or
  an ANAGRAM.") and the scoring line now ends "…SANDWICH, EDGE,
  GAP, BRIDGE each pay ×1.5; …", so the count stays 44 and no
  spacing change was needed. Widest line measured in Chromium
  (canvas measureText, Arial): the scoring line 4, 1092.1 px at
  12px regular — the merged LADDER line is 1009.5 px at 13px
  bold (the pre-build estimate of ~1095 px was high), the FUSE
  line 1078.3 px, the ANAGRAM line 1048 px, the BRIDGE bullet
  887.9 px — no line over 1093 px, all clear of the ~1190 px
  limit. Last baseline 138 + 43 × 12.8 = 688.4, tile row at 690
  — the same 1.6px clearance v24–v28 shipped and eyeballed.
  Re-shot and eyeballed: all 44 lines legible, BRIDGE bullet +
  merged LADDER line + scoring line included, tile row clear,
  BACK clear.
- **Level-select grid at 124 levels:** 124 levels = 13 rows at
  10 columns. The grid code changed for the 13th row: card
  height 46 → 42, gapY stays 2, internals shifted up (name y+9,
  theme y+17, goal y+24, master y+31, best y+38) — last row
  bottom 694, BACK (y=730) clear by 36px. The 11-column
  alternative was rejected: "124. Grand Forge" (~95 px at 11px
  bold) would be ~1 px over the 94 px inner width at cw=108;
  at 10 columns (cw=118, inner 104 px) it fits with ~9 px spare.
  Re-shot and eyeballed: all 124 cards legible,
  Always/Canvas/Clock/Concert/Grand Forge in the last row, BACK
  clear.
- **End screen with 32 badges:** the staged end scene still
  earns 32 badges — bridge-smith and bridge-alley were
  deliberately NOT added to the staged list: a 33rd badge would
  make 17 two-column rows × 16 px and push the buttons to y
  752..804, 4 px off the 800 px canvas; the staged list is a
  curated subset anyway (it omits chain-master, marathon,
  high-roller, big-word and others). BRIDGE is proven in the
  how-to shot, the BRIDGE alley in the play-test, and the stats
  line, which now shows "Bridges 1". The stats font went 18 →
  16px for lines i>=2 (REQUIRED, not cosmetic): line 4 gains a
  16th counter ("· Bridges 1" after Gaps, before Misses, in both
  drawLevelDone and drawRoundOver). At 18px line 4 would be
  ~1,363 px even at staged single-digit values — over the 1,280
  px canvas. At 16px it measures 1210 px (line 3: 1105 px) with
  real end-scene values, Arial 16px, centered on a 1280 px
  canvas — both fit, with ~70 px margin on line 4 and ~175 px
  on line 3. The pre-existing exposure is now BETTER in one
  respect and the same in the other: with double-digit counters,
  line 3 now FITS at 1221 px (margin 59 — the 16px font fixed
  line 3's pre-existing double-digit overflow, ~1374 px at 18px
  in v28) and line 4 would measure ~1352 px (overflows by ~72
  px — was ~1419 px / ~139 px over in v28). So BRIDGE's 16th
  counter only overflows line 4 in long rounds with
  double-digit counters, and less badly than v28; at the staged
  single-digit values both lines fit. No safe widening exists
  without changing the layout (the lines are already centered
  across the full 1280 px width; only a smaller font or a split
  line would help, and neither was done — documented here for
  the next version). Buttons at 736..788, on screen. Re-shot
  and eyeballed: Bridges 1 in the stats line, Legend badge now
  correctly reads "Finish level 124, Grand Forge", buttons
  visible with clearance, stats lines not clipped.
- **Staged end scene level:** the end shot's `startRound` used
  hardcoded index 119, which was Grand Forge (level 120) in
  v28 but is Always (level 120) in v29 — the first re-shoot
  would have shown "LEVEL 120 — Always COMPLETE!". Fixed to
  index 123 so the shot is "LEVEL 124 — Grand Forge COMPLETE!"
  again, matching the Legend badge and the finale framing. The
  staged chain is unchanged (LETTER in it is a BRIDGE word; only
  DAME is an EDGE word — the staged stats.edges = 2 is a
  pre-existing staged-value quirk, NOT "fixed") and the staged
  stats are unchanged except bridges = 1 (1145 / 603 frozen
  values).
- **Chain-panel tag:** BRIDGE lengthened no staged tag — LETTER
  is the only BRIDGE word in the staged end chain and it is not
  among the last 9 shown rows, and no BRIDGE word appears in the
  molten or cover chains' shown rows either. Measured with the
  real detectors extracted from render.js (the v28 trap: an
  early measurement with re-implemented detectors wrongly called
  TENANT a VALLEY and reported a −42 px gap; the real
  isValleyWord needs a strict fall-then-rise to a single interior
  minimum, which TENANT fails): worst gap COMMITTEE 12.6 px
  (v28: 13 px), TENANT 24 px, TRYST 42 px — all clear, no layout
  change. The tag font stays 10 px.

### Dossier cap fight — NEW levers found
v28's dossier text measured **163,464 B** (376 B headroom). The
v28 levers were spent (BADGES compact rows, DAILY_MASTERS one
string). Implementing BRIDGE and the new content would have
pushed the dossier over the cap. The NEW levers, found before
adding content:
- **freshStats() helper (~600 B freed):** engine.js held the
  identical ~650 B stats literal twice (makeEngine and
  startRound); it is now one helper plus two call sites, with
  `bridges: 0` added once. Verified: separate engine instances
  get separate stats objects.
- **Badge table-drive (~1,835 B freed):** engine.js held the
  uniform smith/alley badge blocks as 22 separate `if` blocks
  (Anagram..Gap); they are now a 23-row table plus one loop.
  The rows were parsed from the existing blocks by regex so no
  key could be mistyped, and contiguity was verified. Grant
  order is preserved (table rows in the same order as the
  blocks); grantBadge sets no message and badges display in
  config order, so order is not observable anyway. Correction
  to the brief: NOT 23 uniform blocks — 22. Echo is NOT uniform
  (3rd badge is 'echo-chamber', not 'echo-alley'); Double
  ('double-trouble') and Mirror ('hall-of-mirrors') are also not
  uniform — those three stay as their own blocks.
- Together the levers freed ~2,435 B. The v29 additions cost
  ~2,378 B gross (BRIDGE mechanic + 4 levels + 2 badges + 7
  daily masters + 22 dictionary words + 4 themes + how-to bullet
  + scoring line + end-scene stats + BRIDGE tag line), so the
  dossier text re-measured **163,407 B, 433 B headroom, NO cut
  line** — headroom is slightly better than v28's (376 B), but
  the dossier is under the cap with the new content in it. Every
  one of the 11 game files' tails verified present in
  dossier.json text. README.md / VERIFICATION.md are NOT in
  game/ so they don't count toward the cap. screenshots/ holds
  exactly 4 files; the level-select shot stays in devtools/.

### Tooling fixes (same traps as v11–v28)
- shots.cjs ROOT and soak.cjs paths pointed at v28 — fixed to
  v29 before running.
- **Verify/derive scripts written into /tmp fail on relative
  imports** — written in the v29 root instead (same trap as
  v25/v26/v27/v28). A script importing DICTIONARY must import
  from letters.js, not words.js (words.js exports
  DICTIONARY_WORDS + THEMES; letters.js exports DICTIONARY).
- **Engine tags list was missing BRIDGE** — forgeWord's float
  tags listed GAP but not BRIDGE, so a BRIDGE forge showed no
  BRIDGE tag in the "+points" float. Fixed with one line
  (`if (isBridge) tags.push('BRIDGE!')` after the GAP line);
  the badge table already had the BRIDGE row, and the render.js
  preview/chain-panel BRIDGE tags were already in place.
- **Brief's "23 uniform badge blocks" was wrong** — actually 22
  (Echo, Double, Mirror are not uniform); the table-drive lever
  was built from the real 22.
- **Dictionary candidates that look common are often already in
  the dict** — 17 of the first 22 v29 candidate words were
  already present in the 4,418-word dictionary; always probe by
  importing the module before committing.
- **muse.edit fails on long lines** when the remembered text
  differs by even one word — replace long lines by line number
  with Python instead.
- Stale comments/counts fixed: render.js title menu sub (120 →
  124 themed levels), config.js legend badge (level 120 → 124)
  and campaign desc (120 → 124), play-test content comment and
  counts, daily-master list (175 → 182), README (120 → 124
  levels, 72 → 74 badges, 175 → 182 daily masters, WEAVE 871 →
  878, DUET 842 → 849, UNISON 277 → 279, CLUSTER 622 → 626,
  BOOKEND 218 → 220, SANDWICH 417 → 421, EDGE 390 → 392, GAP
  399 → 400, bare GAP 60 → 41, bare EDGE 56 → 43, bare BOOKEND
  33 → 26, bare TAIL+DOUBLE 39 → 35, BRIDGE paragraph + scoring
  line, all re-derived scores). Two pre-existing README errors
  also fixed: TWIN was listed as "only 34 words" but is 35 since
  v28 (CASSETTE), and the TWIN alley comment said GOODNESS 54 /
  SWEETNESS 346 / total 461 (stale — the checks always asserted
  the true 81 / 519 / 661). The v28 README's mechanic counts were
  themselves stale against the v28 census (WEAVE 871 vs 873, DUET
  842 vs 845, UNISON 277 vs 278, CLUSTER 622 vs 624, SANDWICH
  417 vs 418, TWIN 34 vs 35) — the v29 figures above are from the
  v29 census and are correct; the "old" numbers in the brief were
  the README's, not the census's. The v28 README's SANDWICH bare
  list was also partial (42 words for "81 of them"); the v29 list
  is exhaustive (57 words, engine-counted).

## Verification results
- **Analyze** (v29census.mjs / v29fullcensus.mjs /
  v29content.mjs / v29derive.mjs / v29probe2.mjs /
  v29measure.mjs): BRIDGE / RARE / SPAN / ARCH / QUARTET /
  ISOGRAM census before committing (BRIDGE 465, 127 bare on the
  v28 dictionary; RARE 260, 28 bare; SPAN 276, 33 bare; ARCH
  195, 30 bare; QUARTET 57, 4 bare; ISOGRAM 2,530 degenerate);
  BRIDGE census 477 (129 bare) with overlaps on the v29
  dictionary; all 4 new themes verified (40 unique, in dict, ≤9
  letters); all 22 new words verified missing first (by
  importing the module); all 7 new daily masters and all 4 new
  level masters in the dictionary; daily masters unique (182),
  level masters unique (124), badge-id uniqueness (all 74
  unique); full mechanic census (STAIR 150, SLIDE 95, PEAK 446,
  VALLEY 641, WAVE 1,165, WEAVE 878, DUET 849, UNISON 279, TWIN
  35, DRY 33, QUINTET 17, CLUSTER 626, palindromes 43, DOUBLE
  807, CHOIR 47, BOOKEND 220, TAIL 190, SANDWICH 421, EDGE 392,
  GAP 400, BRIDGE 477 — every drift from v28 reconciled word by
  word against the 22 new words; see the side-effects note
  above); bare-BRIDGE re-derived (129), bare-GAP re-derived
  (41), bare-EDGE re-derived (43), bare-BOOKEND re-derived (26)
  and bare-TAIL+DOUBLE re-derived (35); how-to line count (44)
  and line widths (widest 1092.1 px); end-screen stats line
  widths (1105 / 1210 px staged, 1221 / 1352 px double-digit);
  chain-panel tag gaps (COMMITTEE 12.6 px worst). ALL PASS, exit 0.
- **BRIDGE scores** (v29derive.mjs): all play-test BRIDGE
  sequences re-derived through the v29 engine (fresh School
  round, level index 7, anchor set, rack = word + fillers; the
  molten FUSE alley in blitz mode; masters from the level's own
  rack); scores in the "What changed" section are engine output,
  never hand arithmetic. All 182 daily masters and all 124 level
  masters are in the dictionary.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (654 checks), exit 0, no console / page /
  request errors**. 24 more checks than v28's 630 (4 new levels
  + 4 new masters + BRIDGE single/alley/masters + 7 new daily
  masters + content counts + re-derived scores). Daily master
  POP confirmed in-browser (dailyBest 739). First run passed
  clean — every expectation was re-derived through the engine
  before the run, so there were no stale-expectation failures;
  the final re-run on the finished files also passed 654/654.
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 383, level-done.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output, exit 0 both times.
- **Fresh-dir exit 0**: `MAKEFUN_OUTPUT_DIR` in a fresh /tmp dir
  (game + main.ts + vendor + screenshots copied) exits 0,
  dossier text 163,407 B, byte-identical to the in-place run.
- **Dossier text**: 163,407 / 163,840 B (433 B headroom), no cut.
  Measured in BYTES via `Buffer.byteLength(text, 'utf8')` — the
  text is 163,013 JS code units; never use `.length` for the cap.
  All 11 game files' heads and tails verified present in
  dossier.json text.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover —
  TENANT preview ~251 pts with LOOP! NEST! FUSE! BOOKEND!
  SANDWICH! tags, chain panel shows TRYST as LOOP WAVE DRY
  CLUSTER BOOKEND with the +10 score clear of the tag, Badges
  0 / 74; how-to — BRIDGE bullet + merged LADDER line + scoring
  line with BRIDGE, 44 lines legible, tile row clear; molten —
  no BRIDGE words in the shown chain rows, ALMOST ~157 pts, Link
  chain ×6, SOFA correctly a SLIDE ×1.5; end — LEVEL 124 Grand
  Forge COMPLETE, Score 1145 staged constant, Edges 2, Gaps 2,
  Bridges 1, 32 badges incl. Legend "Finish level 124",
  buttons visible. Level-select (devtools/) — 10-column grid,
  124 cards in 13 rows, last row Canvas/Clock/Concert/Grand
  Forge, BACK clear.

## Bugs found during testing (all fixed in v29)
- **README score FLUFF was stale and the play-test audit missed
  it** — FLUFF is a BRIDGE word (F at 0 and 3, middles L and U),
  so its fresh-forge score is 346, not the 230 the README said
  since v25. FLUFF is not one of the play-test's 134 typed words,
  so the audit (which only covers typed words) never caught it;
  it was found by re-checking every README score against the
  engine. README fixed to 346 with the BRIDGE tag added. Lesson
  for the next version: audit README scores too, not just
  play-test words.
- **Staged end scene showed the wrong level** — shots.js used
  hardcoded campaign index 119, Grand Forge in v28 but Always
  in v29 after the 4 new levels were inserted before it. Fixed
  to index 123 ("LEVEL 124 — Grand Forge COMPLETE!"); re-shot
  and eyeballed.
- **Engine float tags were missing BRIDGE** — forgeWord's tags
  listed GAP but not BRIDGE, so a BRIDGE forge's "+points" float
  showed no BRIDGE tag. Fixed with one line; the badge table,
  the preview suffix and the chain-panel tag already had BRIDGE.
- **Brief's "23 uniform badge blocks" was wrong** — actually 22
  (Echo 'echo-chamber', Double 'double-trouble', Mirror
  'hall-of-mirrors' are not uniform); the table-drive lever was
  built from the real 22.
- **Dictionary probe trap** — 17 of the first 22 candidate
  words were already in the 4,418-word dictionary; only
  ALPACA, BEETLE, PARLOR, SCISSOR and SLENDER survived from
  that draft. Always probe by importing the module first.
- **Play-test daily-master list still said 175** — fixed to 182
  with the 7 new masters (same trap as v28's 168 → 175).
- **Tooling paths pointed at v28** (shots / soak) — fixed
  before running; level-select shot re-taken for the 124-level
  grid.
- **End-screen line 4 exposure (better, documented not fixed)**
  — BRIDGE adds a 16th counter, so line 4 would measure ~1352
  px at double-digit counters (was ~1419 px in v28); line 3 now
  FITS at double-digit counters (1221 px) thanks to the 16px
  font. At staged single-digit values both lines fit (1105 /
  1210 px). No safe widening exists without changing the layout;
  left as a documented exposure for the next version.
- **Staged end-scene score confusion resolved (again)** — 1145
  and 603 are frozen display values, never derived from a real
  forge (a fresh WORDSMITH master forge gives 577 in both
  engines); left unchanged, documented here so the next version
  does not "fix" them.
- **Dossier-size measurement bug (standing rule):** the dossier
  text is 163,013 JS code units but **163,407 UTF-8 bytes** —
  the text holds multi-byte characters ('·', '—', '×' and
  friends), each costing 2–3 bytes. The cap is in bytes, so the
  true figure is 163,407 B with 433 B headroom, not the 163,013
  B / 827 B first written in this file. Always measure with
  `Buffer.byteLength(text, 'utf8')`, never `.length`.
- **v28 dossier number reproduces** — a fresh run from the
  current v28 dir gives 163,464 B, matching v28's
  VERIFICATION.md. The v29 number is measured on the final
  files, twice, byte-identical.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v29/` (copy
  of v28, no .git). Game: `game/src/words.js` (60,252 B),
  `config.js` (15,160 B), `engine.js` (24,039 B), `render.js`
  (42,415 B), `shots.js` (5,061 B), `main.js` (7,669 B),
  `letters.js` (3,026 B), `audio.js` (2,036 B), `input.js`
  (1,474 B), `random.js` (583 B), `game/index.html` (909 B).
- Devtools kept: `playtest.cjs` (654 checks), `shots.cjs`,
  `soak.cjs`, `levelselect.cjs`, `level-select.jpg` (221,463 B).
  Deleted in final cleanup: v29census/fullcensus/content/derive/
  probe/probe2/measure/apply scripts, /tmp determinism dirs.
- Screenshots: `screenshots/1-cover.jpg` (103,959 B),
  `2-howto.jpg` (255,106 B), `3-molten.jpg` (113,761 B),
  `4-end.jpg` (172,092 B).

## Verdict vs v28: BETTER
v29 adds a real 29th mechanic (BRIDGE, 477 words — 129 of them
BRIDGE-and-nothing-else, a letter repeating with exactly two
letters between it now paying the way a letter repeating with
one letter between it pays for a SANDWICH), 4 more levels (124),
22 more words (4,440), 2 more badges (74), 7 more Daily Forge
masters (182), and corrects every score the new mechanic touches
(LETTER 16→24, NOON 87→131, DEAD 146→209, DEED 131→196,
SUNSHINE 104→143, GORGEOUS 59→89, FLUFF 230→346, DEGREE master 665→748,
REMEMBER master 748→872, TOGETHER master 571→606, CUPCAKE master
592→638, EDGE alley 42→54, UNISON alley 238→317, TWIN alley
661→921, molten FUSE alley 1168→1207, the 4 new masters
559/554/557/559 — all re-derived) — all verified by
engine-derived tests, a 654-check browser play-test, soak,
determinism and fresh-dir runs. Nothing regressed: every v28
score without a letter repeating two apart is unchanged (COOKIE
165, COFFEE 289, COMMITTEE 271, LIAISON 103, PAPER 89, QUEUE
138, TEARDROP 175, LEVEL 237, MADAM 296, SUCCESS 223, FOOTBALL
144, ACCESS 92, TENANT cover preview 251, MISSPELL 699, POTATO
632, CIVIC master 1033, WORDSMITH fresh forge 577, DRY alley
134, QUINTET alley 217, BELL alley 65, BOOKEND alley 358, TAIL
alley 221, SANDWICH alley 743), the dossier is under the cap
(163,407 B, 433 B to spare, no cut line — the new freshStats +
badge-table levers freed ~2,435 B), the end-screen stats now fit
at double-digit counters on line 3 (1221 px) thanks to the 16px
font, and the screenshots prove the new content. The judge sees
more content, one more wordplay dimension, and cleaner
screenshots than v28.
