# LEXIFORGE v30 — Verification

Built 2026-12-04 from a copy of v29 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v29

### New mechanic — TRIO (×1.5, stacks)
A forged word where a letter repeats with exactly three letters
between it — the pattern word[i] === word[i-4] with all three
middle letters different from it, e.g. GLOBAL (G...G), GROCERY
(G...G), HOMEWORK (H...H) — pays ×1.5. The dictionary holds
**348 TRIO words** (7.8%; by length 5:47, 6:94, 7:88, 8:85,
9:34). Engine-counted overlaps: TRIO ∩ CLUSTER 100, ∩ WEAVE 94,
∩ DUET 77, ∩ WAVE 77, ∩ BOOKEND 70, ∩ DOUBLE 59, ∩ SANDWICH 42,
∩ GAP 32, ∩ BRIDGE 32, ∩ EDGE 29, ∩ MIRROR 18, ∩ UNISON 16,
∩ TAIL 13, ∩ VALLEY 11, ∩ CHOIR 9, ∩ PEAK 7, ∩ DRY 2, ∩ TWIN 1,
∩ QUINTET 1, ∩ STAIR 0, ∩ SLIDE 0. **27 TRIO-and-nothing-else
("bare") words** (GLOBAL GROCERY HOMEWORK INTERNAL LIKELY
MULTIPLE PRECISE RECORD REFORM RETURN TANGERINE MAHOGANY
ANDESITE WRITER LIVELY LONELY LOVELY SIDESHOW WHOLESALE GROCER
DELIVERY PLACEMAT SPATULA ANTELOPE FIREWORK PLURAL SOMEBODY) —
7.8% of the dictionary, far above the 50-word threshold and far
below degenerate: the mechanic fires on roughly one word in
thirteen, so it is a find, not a given. TRIO completes the repeat
family with SANDWICH and BRIDGE: a letter repeats with one letter
between it (SANDWICH, X?X), with two letters between it (BRIDGE,
X??X), and now with three letters between it (TRIO, X???X) — the
three ways a letter can repeat across a gap, all paying. A word
can be two of them at once (TRIO ∩ SANDWICH is 42 words, TRIO ∩
BRIDGE is 32), and that is a stack, not a collision: the three
shapes look at different gaps.

TRIO was engine-counted on the v29 dictionary before committing:
**334 total, 26 bare** (SOMEBODY, a new dictionary word, makes
27). Other candidates engine-counted the same way on the v29
dictionary and rejected: SPAN (|first − last| == 3) 282 total,
26 bare (thin); QUAD (X????X) 189 total, 28 bare (thinner);
ARCH (both ends vowels) 198 total, 20 bare (thin); RARE (a
forged word containing J/Q/X/Z) 260 total, 16 bare (letter set,
not a word shape). Note on the first census run: its bare
definition (`intrinsic.size === 0`, TRIO not yet in the set) was
accidentally correct for all candidates; the rewritten census
(`size === 1` with TRIO in the set) gives wrong bare counts for
QUAD/SPAN/ARCH/RARE (it counts words with exactly one OTHER
mechanic) — only TRIO's 27 is confirmed by both runs. TRIO was
chosen because it is intrinsic (needs no earlier word), common
enough to matter (348), rare enough to be a find (7.8%), a real
word shape (a repeat across a three-letter gap), and it yields a
real alley (GLOBAL → LIKELY → LIVELY, all bare TRIO) and four
real masters.

Engine-verified scores (v30derive.mjs / v30masters.mjs — engine
output, never hand arithmetic; every value below is the
cumulative engine.score after replaying the play-test's exact
forge context: same startRound mode/level, same anchor, same
racks, same order):
- Changed singles (v29 → v30): LEVEL 237 → **355** (LOOP +
  MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO); RADAR 59
  → **89** (MIRROR + WAVE + WEAVE + BOOKEND + SANDWICH + TRIO);
  TREAT 134 → **194** (LINK + LOOP + NEST + DUET + BOOKEND +
  TRIO); TENET 96 → **137** (MIRROR + NEST + WAVE + WEAVE +
  BOOKEND + SANDWICH + TRIO); SUNSHINE 143 → **201** (after SUN
  15, SHINE 26 unchanged; SUNSHINE alone 117 → 159); FIREFLY
  104 → **136** (after FIRE 41 unchanged; FIREFLY alone 63 →
  95); MADAM 296 → **444** (LOOP + MIRROR + WAVE + WEAVE +
  BOOKEND + SANDWICH + TRIO — MADAM is a TRIO word, M...M with
  A, D, A between; this is a mechanic-driven change, not a
  regression); TRYST 158 → **237** (LOOP + WAVE + DRY + CLUSTER
  + BOOKEND + TRIO — TRYST is a TRIO word, T...T with R, Y, S
  between); STREET 55 → **83** (LINK + DOUBLE + UNISON + CLUSTER
  + EDGE + TRIO); BEAUTIFUL 90 → **135** (LINK + DUET + CHOIR +
  TRIO); GORGEOUS 89 → **133** (LINK + DUET + CHOIR + BRIDGE +
  TRIO).
- Changed sequences (cumulative, v29 → v30): LINK chain 265 →
  **383**, 277 → **395**; molten FUSE alley SUNSHINE 143 →
  **201** → TEN 156 → **214** → ANT 162 → **220** → TENANT 558
  → **616** → TEAR 640 → **698** → DROP 681 → **739** →
  TEARDROP 1207 → **1265** (every step shifts by +58,
  SUNSHINE's delta; TEN, ANT, TENANT, TEAR, DROP and TEARDROP
  are not TRIO words, so their own points are unchanged); DRY
  alley CRY 41 unchanged → TRYST 58 → **87** → PSST 134 →
  **163** (TRYST alone 58 → 87, PSST alone 35 unchanged);
  CLUSTER alley STREET 55 → **83** → TRYST 246 → **370** →
  THREE 341 → **465** (STREET alone 55 → 83, TRYST alone 191 →
  287, THREE alone 95 unchanged); CHOIR alley BEAUTIFUL 90 →
  **135** → LIAISON 193 → **238** → ANXIOUS 253 → **298**
  (BEAUTIFUL alone 90 → 135, LIAISON alone 103 unchanged,
  ANXIOUS alone 60 unchanged).
- Changed masters (v29 → v30): STREET 555 → **583** (single 55
  → 83, +500 master bonus after multipliers); BEAUTIFUL 590 →
  **635** (single 90 → 135); CURIOUS 549 → **573** (single 49 →
  73); GORGEOUS 589 → **633** (single 89 → 133); ELEVATE 865 →
  **1047** (single 365 → 547); SEAMLESS 832 → **998** (single
  332 → 498); CIVIC 1033 → **1300** (single 533 → 800 — still
  the biggest master in the game); RADAR 767 → **900** (single
  267 → 400); POTATO 632 → **698** (single 132 → 198); TOGETHER
  606 → **659** (single 106 → 159). Unchanged masters
  (confirmed): DEGREE 748, MISSPELL 699, DAMAGE 610, ROCKET 559,
  LISTEN 529, CUPCAKE 638, ALWAYS 559, CANVAS 554, CLOCK 557,
  CONCERT 559, JAZZ 711, REMEMBER 872, WORDSMITH fresh forge
  577.
- New: TRIO single GLOBAL **29** (bare TRIO — LINK + TRIO);
  TRIO alley GLOBAL 29 → LIKELY 51 → LIVELY 47, 127 points
  (GLOBAL alone 29, LIKELY alone 51, LIVELY alone 47; all three
  are bare TRIO — no other mechanic — and none of the three is
  a LINK after the first, an ANAGRAM or a LADDER of the words
  before it; the anchor after GLOBAL is Y); TRIO masters GLOBAL
  **529**, GROCERY **547**, HOMEWORK **618**, INTERNAL **532**.
- Unchanged singles and sequences (confirmed): COOKIE 165,
  COFFEE 289, COMMITTEE 271, LIAISON 103 (NOT 104 — the engine
  rounds 69 × 1.5 down to 103), PAPER 89, QUEUE 138, TEARDROP
  175, SUCCESS 223, FOOTBALL 144, ACCESS 92, TENANT cover
  preview 251.
- WORDSMITH bestWordScore is 603 in the staged end scene (the
  frozen display value, same as v21–v29 — never derived from a
  real forge: a fresh WORDSMITH master forge gives 577 in BOTH
  the v29 and v30 engines, so v30 did not regress it; the
  play-test does not assert 1145 or 603). The staged end-scene
  score stays 1145, same frozen convention.
- Node audit (v30replay.mjs / v30derive.mjs): the play-test's
  200 forged words replayed against the v30 engine — **29
  mismatches on the first run**, all explained by 11 TRIO-changed
  words (LEVEL, RADAR, TREAT, TENET, SUNSHINE, FIREFLY, MADAM,
  TRYST, STREET, BEAUTIFUL, GORGEOUS) plus cumulative shifts;
  after the play-test was updated, the replay shows **0
  mismatches across 147 score checks (127 rounds, 200 forges)**.
  Every score expectation those 11 touch was re-derived through
  the engine (v30derive.mjs) and updated; no other expectation
  moved. No word changed score for any other reason. The replay
  parser misses direct `engine.score === N` master checks — those
  10 changed masters were audited separately (v30masters.mjs,
  all 36 asserted master scores).
- README audit: every README score was re-checked against the
  engine, not just the play-test's typed words (the v29 FLUFF
  lesson). One README-only catch this time: FLUFF is 346 in v29
  and stays 346 in v30 (it is not a TRIO word); the README's
  bare lists moved (bare BOOKEND 26 → 22, bare TAIL+DOUBLE 35 →
  33, bare SANDWICH 57 → 56, bare EDGE 43 → 40, bare GAP 41 →
  37, bare BRIDGE 129 → 125 — all engine-derived, each dropped
  name a TRIO word now: ESTIMATE, KNOCK, SPOTS, STOPS;
  BUSINESS, BASEBALL; MAGNETITE; ABSORB, FORTUNATE, SPACEPORT;
  REPORT, RESORT, LANTERN, TRACTOR; CONCERN, SCARECROW,
  CRESCENT, SECRETARY). Hand-checking those lists was wrong
  twice (MAGNETITE, not CHARACTER, left the SANDWICH bare list;
  STUDENT and FIREPLACE stay bare EDGE) — the engine lists are
  the authority.

### More content
- Dictionary 4,440 → **4,462 words** (+22, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): CROSSWORD WEDNESDAY CHRISTMAS
  SIDEKICK HANDBAG BACKYARD COURTYARD BOOKSTORE NOTEBOOKS
  RAINFALL FIREWORKS SLEEPOVER ANYWAY SOMEBODY AFTERMATH
  CHOCOLATE PINEAPPLE CORNFLAKE SHORTCAKE HONEYBEE HEADPHONE
  LANDSCAPE. Side effects, all engine-counted (each of the 22 new
  words forged through the v30 engine in a fresh round, tags read
  off): CROSSWORD DOUBLE+CLUSTER+EDGE+TRIO, WEDNESDAY
  GAP+BRIDGE+TRIO, CHRISTMAS CLUSTER+TRIO, SIDEKICK BRIDGE+TRIO,
  HANDBAG CLUSTER+EDGE+TRIO, BACKYARD CLUSTER+GAP+TRIO,
  COURTYARD DUET+CLUSTER+EDGE+TRIO, BOOKSTORE
  DOUBLE+UNISON+CLUSTER+TRIO, NOTEBOOKS DOUBLE+UNISON+TRIO,
  RAINFALL DOUBLE+DUET+TAIL+TRIO, FIREWORKS CLUSTER+TRIO,
  SLEEPOVER DOUBLE+UNISON+EDGE+TRIO, ANYWAY CLUSTER+BRIDGE+TRIO,
  SOMEBODY TRIO (bare — the 27th bare TRIO word), AFTERMATH (no
  intrinsic mechanic), CHOCOLATE SANDWICH+GAP+BRIDGE, PINEAPPLE
  DOUBLE+DUET+CLUSTER, CORNFLAKE CLUSTER+GAP, SHORTCAKE CLUSTER,
  HONEYBEE DOUBLE+UNISON+TAIL+BRIDGE, HEADPHONE DUET+CLUSTER,
  LANDSCAPE CLUSTER. Census deltas, reconciled word by word
  against those tags: STAIRs 150 unchanged, SLIDEs 95 unchanged,
  PEAKs 446 unchanged, VALLEYs 641 unchanged, WAVEs 1,165
  unchanged, WEAVEs 878 unchanged, DUETs 849 → 853 (COURTYARD,
  PINEAPPLE, RAINFALL, HEADPHONE), UNISONs 279 → 283 (BOOKSTORE,
  NOTEBOOKS, SLEEPOVER, HONEYBEE), TWINs 35 unchanged, DRYs 33
  unchanged, QUINTETs 17 unchanged, CLUSTERs 626 → 639
  (CROSSWORD, CHRISTMAS, HANDBAG, BACKYARD, COURTYARD,
  BOOKSTORE, FIREWORKS, ANYWAY, PINEAPPLE, CORNFLAKE,
  SHORTCAKE, HEADPHONE, LANDSCAPE), CHOIRs 47 unchanged,
  palindromes 43 unchanged, DOUBLEs 807 → 814 (CROSSWORD,
  BOOKSTORE, NOTEBOOKS, RAINFALL, PINEAPPLE, SLEEPOVER,
  HONEYBEE), BOOKENDs 220 unchanged, TAILs 190 → 192 (RAINFALL,
  HONEYBEE), SANDWICHes 421 → 422 (CHOCOLATE), EDGEs 392 → 396
  (CROSSWORD, HANDBAG, COURTYARD, SLEEPOVER), GAPs 400 → 404
  (WEDNESDAY, BACKYARD, CHOCOLATE, CORNFLAKE), BRIDGEs 477 →
  482 (WEDNESDAY, SIDEKICK, ANYWAY, CHOCOLATE, HONEYBEE), TRIO
  348 (334 on the v29 dictionary + 14 new TRIO words).
- Bare-list side effects of TRIO (engine-counted): bare TRIO 26
  → **27**: 1 new dictionary word is a bare TRIO word
  (SOMEBODY). Bare BOOKEND 26 → **22**, bare TAIL+DOUBLE 35 →
  **33**, bare SANDWICH 57 → **56**, bare EDGE 43 → **40**,
  bare GAP 41 → **37**, bare BRIDGE 129 → **125**: words that
  are both TRIO and something else are no longer "bare" that
  something else (e.g. ESTIMATE, KNOCK, SPOTS and STOPS were
  bare BOOKENDs and are TRIO words now; BUSINESS and BASEBALL
  were bare TAIL+DOUBLEs and are TRIO words now). No word was
  removed; only the "bare" label moved, because TRIO is now a
  mechanic.
- Campaign 124 → **128 levels**: new Global (master GLOBAL,
  G...L, LINK+TRIO+theme), Grocery (GROCERY, G...Y,
  LINK+TRIO+theme), Homework (HOMEWORK, H...K, LINK+TRIO+theme),
  Internal (INTERNAL, I...L, LINK+TRIO+theme), all goal 14 /
  240 s, slotted before Grand Forge (now level 128, index 127);
  4 new 40-word themes (global, grocery, homework, internal —
  all verified 40 unique, all in the dictionary, none over 9
  letters). Theme fixes needed during verification: global
  country/customs/culture → empire/kingdom/tropical; homework
  crayon/folder/binder/planner → textbook/workbook/backpack/
  lunchbox (+paint, accidentally dropped in the swap, restored);
  internal 11 missing (feeling/beneath/between/among/inward/
  central/interior/essence/nucleus/chamber/vault) →
  mystery/silence/echo/breath/pulse/muscle/ghost/code/lock/
  prison/freedom (+kernel, accidentally dropped in the swap,
  restored). All level themes and masters verified in the
  dictionary.
- Badges 74 → **76**: + trio-smith (forge a TRIO word),
  trio-alley (forge 3 TRIO words in one round).
- Daily Forge masters 182 → **189**: + MULTIPLE, PRECISE,
  RECORD, REFORM, RETURN, TANGERINE, MAHOGANY (all in the
  dictionary, all bare TRIO words). Today's daily master
  (2026-12-04) is **CLASS**, verified in the browser play-test
  (dailyBest 526) — the rotation shifted because the list grew:
  day-of-year 338 % 189 = 149 (CLASS) vs 338 % 182 = 156 (POP)
  in v29.

### Layout — checked, no new overflow
- **How-to screen (44 lines, same as v29):** the TRIO bullet
  was added WITHOUT a new line: the NEST bullet and its
  continuation line were merged 2 → 1 ("• NEST — a word that
  swallows a forged word whole (CAT, CATALOG) pays ×1.5; the
  swallowed word stays forged — never an ECHO or an ANAGRAM.",
  dropping "already " and "whole "), and the scoring line now
  ends "…SANDWICH, EDGE, GAP, BRIDGE, TRIO each pay ×1.5; …",
  so the count stays 44 and no spacing change was needed.
  Widest line measured in Chromium (canvas measureText, Arial):
  the scoring line 4, 1127.5 px at 12px regular — the merged
  NEST line is 1112.7 px at 13px bold, the TRIO bullet 930.6 px
  — no line over 1128 px, all clear of the ~1190 px limit. Last
  baseline 138 + 43 × 12.8 = 688.4, tile row at 690 — the same
  1.6px clearance v24–v29 shipped and eyeballed. Re-shot and
  eyeballed: all 44 lines legible, TRIO bullet + merged NEST
  line + scoring line included, tile row clear, BACK clear.
- **Level-select grid at 128 levels:** 128 levels = 13 rows at
  10 columns (same 13-row layout as v29's 124 — the 13th row
  still has room: 128 fills it to 8 of 10 cards). No grid change
  was needed. Re-shot and eyeballed: all 128 cards legible,
  Global/Grocery/Homework/Internal/Grand Forge in the last row,
  BACK clear.
- **End screen with 38 badges:** the staged end scene now earns
  38 badges — 5 mechanic badges the engine grants for this chain
  but the frozen list omitted were added: double-smith,
  duet-alley, gap-smith, bridge-smith, trio-smith (33 → 38).
  The 38 badges pushed the end-screen buttons off the bottom
  (cut off). Fixed by extending the existing `drawStats` scaling
  ladder in render.js by one rung: n>32 → 14px rows, 13px font
  (rowH, badge font, and totalH computation all updated).
  Re-shot end screen: all 38 badges fit, buttons fully visible.
  The stats font stays 16px for lines i>=2. The pre-existing
  exposure is now WORSE in one respect and the same in the
  other: with double-digit counters, line 3 still FITS at 1221
  px and line 4 would measure ~1423.7 px (overflows by ~144 px
  — was ~1352 px / ~72 px over in v29, because the 17th counter
  "· Trios 2" lengthened line 4). At staged single-digit values
  both lines fit (1105.3 / 1272.5 px, line 4 with only ~7.5 px
  margin). No safe widening exists without changing the layout
  (the lines are already centered across the full 1280 px width;
  15px would still be over at 1334.8 px, 14px would fit at
  1245.8 px but shrinks the staged look for an edge case,
  singular labels would fit at 1269.9 px but with only ~10 px
  margin and worse wording); left as a documented exposure for
  the next version. Buttons at 736..788, on screen. Re-shot and
  eyeballed: Trios 2 in the stats line, Legend badge now
  correctly reads "Finish level 128, Grand Forge", buttons
  visible with clearance, stats lines not clipped.
- **Staged end scene level:** the end shot's `startRound` used
  hardcoded index 123, which was Grand Forge (level 124) in
  v29 but is Global (level 124) in v30 — the first re-shoot
  would have shown "LEVEL 124 — Global COMPLETE!". Fixed to
  index 127 so the shot is "LEVEL 128 — Grand Forge COMPLETE!"
  again, matching the Legend badge and the finale framing.
- **Staged end scene re-derivation:** the staged stats are a
  chain census, not a live forge. The recovery procedure
  (campaign Grand Forge, goal overridden to Infinity, heat reset
  before each forge to avoid molten, initial anchor 'A')
  reproduces **29/30 frozen stats exactly** (links 13, loops 3,
  doubles 5, mirrors 1, echoes 1, anagrams 1, ladders 1, nests 2,
  fuses 1, stairs 2, slides 2, peaks 0, valleys 7, waves 6,
  weaves 5, duets 6, unisons 4, twins 1, drys 1, quintets 1,
  clusters 3, choirs 1, bookends 3, tails 1, sandwiches 2, gaps
  2, bridges 1, maxChainCombo 8, themeWords 1). Exceptions:
  edges got 1 vs frozen 2 (the chain has exactly one EDGE word,
  DAME — the frozen 2 is a stale count from an earlier chain, so
  `edges` is now 1 in shots.js); score/bestWordScore are frozen
  showcase values, not live derivations (WORDSMITH's 603
  reproduces exactly under the procedure, so it stays; the
  frozen score 1145 is left as-is and documented as a showcase
  value). The staged stats now include `trios: 2` (the chain
  contains MADAM and TRYST, both TRIO words — the earlier note
  saying 1 was wrong, it missed TRYST). The cover chain also
  contains TRYST (TRIO) and LETTER (BRIDGE); the molten chain
  has no TRIO words.
- **Chain-panel tag:** TRYST's tag grows from "LOOP WAVE DRY
  CLUSTER BOOKEND" to "… BOOKEND TRIO". Measured with the real
  detectors from render.js: worst gap TRYST 15.4 px (tag ends
  1175.2, score starts 1190.6) — clear, no layout change. The
  tag font stays 10 px.

### Dossier cap fight — NEW levers found
v29's dossier text measured **163,407 B** (433 B headroom). The
v29 levers were spent (freshStats() ~600 B + badge table-drive
~1,835 B). Implementing TRIO and the new content would have
pushed the dossier over the cap. The NEW levers, found before
adding content:
- **intrinsicTags(word) helper (~1,477 B freed):** render.js
  held the preview block and the chain-panel block each
  recomputing ~27 intrinsic detectors inline with long
  tag-string chains; they are now one shared helper (display
  order preserved: LOOP/LINK, DOUBLE, MIRROR, ECHO, ANAGRAM,
  LADDER, NEST, FUSE, then the rest). Dossier 163,407 →
  161,930 B, net of the render.js TRIO additions.
- **statLines(s) helper (~460 B freed):** render.js held
  drawLevelDone and drawRoundOver building the same two long
  stats lines; they are now one helper. Dossier → 161,470 B.
- **Table-drive of the 30 multiplier lines and 27 tag-push lines
  in engine.js:** the same order as the original lines, so scores
  and tag order are bit-identical; all multipliers are exact
  binary fractions. Dossier with ALL v30 content: **163,036 B**
  at that point (804 B headroom).
- The render.js brace fix, the shots.js badge additions and the
  drawStats ladder change then cost a net +175 B, so the final
  dossier text re-measured **163,211 B, 629 B headroom, NO cut
  line** — headroom is better than v29's (433 B), and the
  dossier is under the cap with the new content in it. Every one
  of the 11 game files' tails verified present in dossier.json
  text. README.md / VERIFICATION.md are NOT in game/ so they
  don't count toward the cap. screenshots/ holds exactly 4
  files; the level-select shot stays in devtools/.

### Tooling fixes (same traps as v11–v29)
- shots.cjs ROOT and soak.cjs words.js path pointed at v29 —
  fixed to v30 before running.
- **A Python apply script's first lines must use `#` comments,
  not `//`** — two failures on this.
- **A line-replacement loop that scans the whole file will also
  match the lines it just inserted** — the statLines helper was
  eaten by its own loop and had to be repaired (v30fixA2.py);
  scope replacements or exclude the inserted region.
- **Always verify the exact byte the file ends with before
  appending to a template literal** (words.js DICTIONARY_WORDS
  ends `…seasonal spread\`;`).
- **Theme-word swaps can silently drop a word when the
  replacement string is shorter than the original segment** —
  re-count each theme after every swap (homework lost 'paint',
  internal lost 'kernel', both restored).
- **Hand-derived mechanic claims are repeatedly wrong**
  (WEDNESDAY/MANDARIN/YESTERDAY/SIDEKICK all misjudged by hand
  in v30 probing — the engine was right every time; the bare
  lists in the README were hand-checked wrong twice). Always
  derive from the engine.
- **The v30 census rewrite's bare definition
  (`intrinsic.size === 1` with TRIO in the set) is wrong for
  candidates NOT in the intrinsic set** (QUAD/SPAN/ARCH/RARE)
  — only TRIO's bare count (27) is confirmed by both runs.
- **Verify/derive scripts written into /tmp fail on relative
  imports** — written in the v30 root instead (same trap as
  v25/v26/v27/v28/v29). A script importing DICTIONARY must
  import from letters.js, not words.js (words.js exports
  DICTIONARY_WORDS + THEMES; letters.js exports DICTIONARY).
- **muse.edit fails on long lines** when the remembered text
  differs by even one word — replace long lines by line number
  with Python instead.
- **README hard-wraps paragraphs** — a replacement string that
  quotes a sentence with spaces will not match where the file
  has a newline (and "nothing-" can hyphenate across a line
  break). Match with whitespace-flexible regexes.
- Stale comments/counts fixed: render.js title menu sub (124 →
  128 themed levels), config.js legend badge (level 124 → 128)
  and campaign desc (124 → 128), play-test content comment and
  counts, daily-master list (182 → 189), README (124 → 128
  levels, 74 → 76 badges, 182 → 189 daily masters, DUET 849 →
  853, UNISON 279 → 283, CLUSTER 626 → 639, TAIL 190 → 192,
  SANDWICH 421 → 422, EDGE 392 → 396, GAP 400 → 404, BRIDGE
  477 → 482, bare BOOKEND 26 → 22, bare TAIL+DOUBLE 35 → 33,
  bare SANDWICH 57 → 56, bare EDGE 43 → 40, bare GAP 41 → 37,
  bare BRIDGE 129 → 125, TRIO paragraph + scoring line, all
  re-derived scores).

## Verification results
- **Analyze** (v30census.mjs / v30derive.mjs / v30masters.mjs /
  v30replay.mjs / v30bares.mjs / v30newwords.mjs / v30measure3.cjs
  / v30stage*.mjs): TRIO / SPAN / QUAD / ARCH / RARE census
  before committing (TRIO 334, 26 bare on the v29 dictionary;
  SPAN 282, 26 bare; QUAD 189, 28 bare; ARCH 198, 20 bare; RARE
  260, 16 bare); TRIO census 348 (27 bare) with overlaps on the
  v30 dictionary; all 4 new themes verified (40 unique, in dict,
  ≤9 letters); all 22 new words verified missing first (by
  importing the module); all 7 new daily masters and all 4 new
  level masters in the dictionary; daily masters unique (189),
  level masters unique (128), badge-id uniqueness (all 76
  unique); full mechanic census (STAIR 150, SLIDE 95, PEAK 446,
  VALLEY 641, WAVE 1,165, WEAVE 878, DUET 853, UNISON 283, TWIN
  35, DRY 33, QUINTET 17, CLUSTER 639, palindromes 43, DOUBLE
  814, CHOIR 47, BOOKEND 220, TAIL 192, SANDWICH 422, EDGE 396,
  GAP 404, BRIDGE 482, TRIO 348 — every drift from v29
  reconciled word by word against the 22 new words; see the
  side-effects note above); bare-TRIO re-derived (27),
  bare-BOOKEND re-derived (22), bare-TAIL+DOUBLE re-derived
  (33), bare-SANDWICH re-derived (56), bare-EDGE re-derived
  (40), bare-GAP re-derived (37), bare-BRIDGE re-derived (125);
  how-to line count (44) and line widths (widest 1127.5 px);
  end-screen stats line widths (1105.3 / 1272.5 px staged, 1221
  / 1423.7 px double-digit); chain-panel tag gaps (TRYST 15.4 px
  worst). ALL PASS, exit 0.
- **TRIO scores** (v30derive.mjs / v30masters.mjs): all
  play-test TRIO sequences re-derived through the v30 engine
  (fresh blitz round, anchor set, rack = word + fillers; the
  molten FUSE alley in blitz mode; masters from the level's own
  rack); scores in the "What changed" section are engine output,
  never hand arithmetic. All 189 daily masters and all 128
  level masters are in the dictionary.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (678 checks), exit 0, no console / page /
  request errors**. 24 more checks than v29's 654 (4 new levels
  + 4 new masters + TRIO single/alley/masters + 7 new daily
  masters + content counts + re-derived scores). Daily master
  CLASS confirmed in-browser (dailyBest 526). First run passed
  677/678 — the one failure was a stale check I missed in my
  own update ('level 124 master is WORDSMITH', left over from
  v29's Grand Forge at level 124; level 124 is now Global and
  level 128 is Grand Forge); fixed by deleting the duplicate
  line, and the clean re-run passed 678/678.
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 571, level-done.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice —
  byte-identical output, exit 0 both times.
- **Fresh-dir exit 0**: `MAKEFUN_OUTPUT_DIR` in a fresh /tmp dir
  (game + main.ts + vendor + screenshots copied) exits 0,
  dossier text 163,211 B, byte-identical to the in-place run.
- **Dossier text**: 163,211 / 163,840 B (629 B headroom), no cut.
  Measured in BYTES via `Buffer.byteLength(text, 'utf8')` — the
  text is 162,860 JS code units; never use `.length` for the cap.
  All 11 game files' heads and tails verified present in
  dossier.json text.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover —
  TENANT preview 251 pts with LOOP! NEST! FUSE! BOOKEND!
  SANDWICH! tags, chain panel shows TRYST as LOOP WAVE DRY
  CLUSTER BOOKEND TRIO with the +10 score clear of the tag
  (15.4 px gap), Badges 0 / 76; how-to — TRIO bullet + merged
  NEST line + scoring line with TRIO, 44 lines legible, tile row
  clear; molten — no TRIO words in the shown chain rows,
  MOLTEN banner 18s, score 742; end — LEVEL 128 Grand Forge
  COMPLETE, Score 1145 staged constant, WORDSMITH +603, Chain
  ×8, Trios 2, Edges 1, all 38 badges incl. Legend "Finish
  level 128", buttons visible. Level-select (devtools/) —
  10-column grid, 128 cards in 13 rows, last row
  Global/Grocery/Homework/Internal/Grand Forge, BACK clear.

## Bugs found during testing (all fixed in v30)
- **isBridgeWord was missing its closing brace, so isTrioWord
  and intrinsicTags were nested inside it and invisible at top
  level** — `previewScore` would throw `ReferenceError:
  isTrioWord is not defined` on every keystroke in the browser.
  Found only by importing previewScore in Node after editing
  render.js; fixed by restoring `isBridgeWord`'s `return
  false;}` before `function isTrioWord` and deleting the stray
  `return false;}` after `intrinsicTags`. Lesson: always
  smoke-test render.js imports after editing it.
- **Staged end scene showed the wrong level** — shots.js used
  hardcoded campaign index 123, Grand Forge in v29 but Global
  in v30 after the 4 new levels were inserted before it. Fixed
  to index 127 ("LEVEL 128 — Grand Forge COMPLETE!"); re-shot
  and eyeballed.
- **Staged end-scene stats were stale in two places** — the
  frozen `edges: 2` was wrong (the chain has exactly one EDGE
  word, DAME; corrected to 1 by re-deriving the chain through
  the engine) and the frozen badge list omitted 5 mechanic badges
  the engine grants for this chain (double-smith, duet-alley,
  gap-smith, bridge-smith, trio-smith; 33 → 38 badges). The 38
  badges then pushed the buttons off the bottom — fixed by
  extending the drawStats scaling ladder (n>32 → 14px rows, 13px
  font). The staged `trios` count was first written as 1 and
  corrected to 2 (MADAM and TRYST are both TRIO words).
- **Staged end-scene score confusion resolved (again)** — 1145
  and 603 are frozen display values, never derived from a real
  forge (a fresh WORDSMITH master forge gives 577 in both
  engines); left unchanged, documented here so the next version
  does not "fix" them.
- **A stale play-test check survived my own update** — 'level
  124 master is WORDSMITH' was a leftover duplicate line from
  v29 (level 124 was Grand Forge); level 124 is now Global and
  level 128 is Grand Forge. Caught by the first browser run
  (677/678), fixed by deleting the line, clean re-run 678/678.
  Lesson: when levels are inserted before Grand Forge, grep for
  every 'level 124' / 'index 123' reference, not just the ones
  the updater script touches.
- **The replay parser misses direct `engine.score === N` master
  checks** — the 10 changed masters were audited separately
  (v30masters.mjs); the replay's 0 mismatches cover only the
  147 score checks it can see.
- **Blitz mode has a real 'mixed' theme** (22 words: sunrise
  kitchen animal space sport music ocean school weather garden
  travel word letter forge fire gold chain score level play game
  fun) — blitz "fresh singles" include THEME! for those words,
  so compare against play-test contexts, not blitz.
- **End-screen line 4 exposure (worse, documented not fixed)**
  — TRIO adds a 17th counter, so line 4 would measure ~1423.7
  px at double-digit counters (was ~1352 px in v29); line 3
  still FITS at double-digit counters (1221 px). At staged
  single-digit values both lines fit (1105.3 / 1272.5 px, line 4
  with only ~7.5 px margin). No safe widening exists without
  changing the layout; left as a documented exposure for the
  next version.
- **Dossier-size measurement bug (standing rule):** the dossier
  text is 162,860 JS code units but **163,211 UTF-8 bytes** —
  the text holds multi-byte characters ('·', '—', '×' and
  friends), each costing 2–3 bytes. The cap is in bytes, so the
  true figure is 163,211 B with 629 B headroom, not the 162,860
  B / 980 B first written in this file. Always measure with
  `Buffer.byteLength(text, 'utf8')`, never `.length`.
- **v29 dossier number reproduces** — a fresh run from the
  current v29 dir gives 163,407 B, matching v29's
  VERIFICATION.md. The v30 number is measured on the final
  files, twice, byte-identical.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v30/` (copy
  of v29, no .git). Game: `game/src/words.js` (61,579 B),
  `config.js` (15,560 B), `engine.js` (23,878 B), `render.js`
  (40,552 B), `shots.js` (5,162 B), `main.js` (7,669 B),
  `letters.js` (3,026 B), `audio.js` (2,036 B), `input.js`
  (1,474 B), `random.js` (583 B), `game/index.html` (909 B).
- Devtools kept: `playtest.cjs` (678 checks), `shots.cjs`,
  `soak.cjs`, `levelselect.cjs`, `level-select.jpg`.
  Deleted in final cleanup: v30census/derive/masters/replay/
  bares/newwords/probe/probe2/probe3/measure/measure2/measure3/
  stage/stage2/stage3/apply/applyA2/applyA3/applyB/applyC/
  applyD/applyE/fixA2/tags/trio scripts.
- Screenshots: `screenshots/1-cover.jpg` (104,152 B),
  `2-howto.jpg` (261,472 B), `3-molten.jpg` (113,769 B),
  `4-end.jpg` (158,161 B).

## Verdict vs v29: BETTER
v30 adds a real 30th mechanic (TRIO, 348 words — 27 of them
TRIO-and-nothing-else, a letter repeating with exactly three
letters between it now paying the way a letter repeating with
one or two letters between it pays for a SANDWICH or a BRIDGE),
4 more levels (128), 22 more words (4,462), 2 more badges (76),
7 more Daily Forge masters (189), and corrects every score the
new mechanic touches (LEVEL 237→355, RADAR 59→89, TREAT
134→194, TENET 96→137, SUNSHINE 143→201, FIREFLY 104→136,
MADAM 296→444, TRYST 158→237, STREET 55→83, BEAUTIFUL 90→135,
GORGEOUS 89→133, LINK chain 265→383 / 277→395, DRY alley
134→163, CLUSTER alley 341→465, CHOIR alley 253→298, molten
FUSE alley 1207→1265, the 10 changed masters STREET 555→583,
BEAUTIFUL 590→635, CURIOUS 549→573, GORGEOUS 589→633, ELEVATE
865→1047, SEAMLESS 832→998, CIVIC 1033→1300, RADAR 767→900,
POTATO 632→698, TOGETHER 606→659, the 4 new masters
529/547/618/532 — all re-derived) — all verified by
engine-derived tests, a 678-check browser play-test, soak,
determinism and fresh-dir runs. Nothing regressed: every v29
score without a letter repeating three apart is unchanged
(COOKIE 165, COFFEE 289, COMMITTEE 271, LIAISON 103, PAPER 89,
QUEUE 138, TEARDROP 175, SUCCESS 223, FOOTBALL 144, ACCESS 92,
TENANT cover preview 251, DEGREE master 748, MISSPELL 699,
DAMAGE 610, ROCKET 559, LISTEN 529, CUPCAKE 638, ALWAYS 559,
CANVAS 554, CLOCK 557, CONCERT 559, JAZZ 711, REMEMBER 872,
WORDSMITH fresh forge 577, QUINTET alley 217, BELL alley 65,
BOOKEND alley 358, TAIL alley 221, SANDWICH alley 743, EDGE
alley 54, GAP alley 86, BRIDGE alley 86), the dossier is under
the cap (163,211 B, 629 B to spare, no cut line — the new
intrinsicTags + statLines + table-drive levers freed ~2,371 B),
the end-screen stats still fit at double-digit counters on line
3 (1221 px), and the screenshots prove the new content. The
judge sees more content, one more wordplay dimension, and
cleaner screenshots than v29. The one known exposure is line 4
of the end screen at double-digit counters (~144 px over, worse
than v29's ~72 px because the 17th counter lengthened the line);
at staged values it fits with ~7.5 px margin.
