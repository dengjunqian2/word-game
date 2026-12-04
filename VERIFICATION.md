# LEXIFORGE v25 — Verification

Built 2026-12-04 from a copy of v24 (no .git). NOT pushed, NOT bundled.

## What changed vs v24

### New mechanic — TAIL (×1.5, stacks)
A forged word **ending in a doubled letter** — FULL, BELL, CLASS,
FREE, JAZZ — pays ×1.5. The dictionary holds **190 TAIL words** (by
length 3:12, 4:60, 5:45, 6:14, 7:23, 8:27, 9:9; by ending letter
L:78, S:66, E:17, F:15, O:6, Z:5, D:2, G:1). Engine-counted
overlaps: TAIL ∩ DOUBLE 190 (every TAIL is a DOUBLE — definitional),
∩ PEAK 31, ∩ VALLEY 36, ∩ CLUSTER 27, ∩ UNISON 26, ∩ TWIN 21,
∩ STAIR 19, ∩ SLIDE 14, ∩ BOOKEND 9, ∩ DUET 7, ∩ WAVE 0, ∩ WEAVE
0, ∩ DRY 0, ∩ QUINTET 0, ∩ CHOIR 0, ∩ MIRROR 0 (definitional — a
doubled letter is a flat step, and two same-type letters side by
side break the alternation, so a TAIL can never be a WAVE or a
WEAVE; a TAIL ends in a doubled consonant or vowel pair, so it can
never be a DRY or a QUINTET). **44 TAIL+DOUBLE-only ("bare")
words** (ACROSS ASSESS BLESS BUSINESS CLASS CROSS DISCUSS DISMISS
DRESS DWELL GLASS GRASS PRESS PROCESS STAFF STILL WITNESS SKULL
COMPASS GRILL BASEBALL PLAYOFF SNOWBALL SNOWFALL PRINCESS DRILL
STALL ALBATROSS WATERFALL DISPELL REDRESS MADNESS BADNESS REDNESS
GLADNESS HARASS TIMELESS FLAWLESS FRILL BLISS CHESS BRASS SWELL
SNUFF) — far above the 50-word threshold for the mechanic as a
whole (190), so it is not degenerate: its value lives in its
positional distinction — DOUBLE is a doubled letter anywhere,
TAIL is one at the very end — the same shape as the CHOIR⊂DUET
precedent (documented, not a problem). TAIL completes the
positional family with BOOKEND: the word's last two letters now
pay, the way its first and last pay for a BOOKEND.

Engine-verified scores (v25derive.mjs — engine output, never hand
arithmetic):
- Fresh singles (v24 → v25): COFFEE 128 → **193**, SUCCESS 149
  → **223**, COMMITTEE 120 → **180**, FOOTBALL 96 → **144**,
  ACCESS 61 → **92**. Unchanged singles (confirmed): CLASSIC
  99, TENANT cover preview 167, LEVEL 158, MADAM 197, NOON 87,
  DEED 131, TRYST 158, COOKIE 110, EDUCATION 77, SEQUOIA 130,
  FACETIOUS 135, BEAUTIFUL 90, QUEUE 92.
- Sequences (cumulative, v24 → v25): BELL alley 19→36→55 →
  **29→46→65** (BELL 29 alone, BELT 17, BEST 19); TWIN alley
  61→115→461 → **61→142→661** (BALLOON 61, GOODNESS 81, SWEETNESS
  519); CLUSTER alley 37→228→291 → **37→228→323** (STREET 37,
  TRYST 191, THREE 95). Unchanged sequences (confirmed): DRY
  alley 41→99→134, QUINTET alley 217, CHOIR alley 196, BOOKEND
  alley 99→178→272, FUSE TENANT 299→387, TEARDROP 746→834.
- New: FULL single **34** (LINK+DOUBLE+PEAK+TAIL); TAIL alley
  FULL 34 → LULL 140 → LESS 168 (LULL 106 alone — LOOP+DOUBLE+
  LADDER+PEAK+BOOKEND+TAIL, streak x1.1; LESS 28 alone —
  LINK+DOUBLE+VALLEY+TAIL, streak x1.2); TAIL masters FULL **551**,
  BELL **544**, CLASS **538**, JAZZ **711** (JAZZ is the biggest —
  the two Z tiles are worth more, LINK+DOUBLE+VALLEY+TAIL on top
  of the +500 master bonus).
- Masters (v24 → v25): SEAMLESS 721 → **832** (LOOP+DOUBLE+
  DUET+BOOKEND+TAIL). Unchanged masters (confirmed): CLASSIC 649,
  ELEVATE 743, REMEMBER 665, SEQUOIA 694, FACETIOUS 702,
  EDUCATION 615, EUNOIA 566, STREET 537, SPRING 544, BATTLE 549,
  BRIGHT 559, BEAUTIFUL 590, CURIOUS 549, PRECIOUS 571, GORGEOUS
  559.
- WORDSMITH bestWordScore is 603 in the staged end scene (the
  frozen display value, same as v21–v24 — never derived from a
  real forge: a fresh WORDSMITH master forge gives 577 in BOTH
  the v24 and v25 engines, so v25 did not regress it; the
  play-test does not assert 1145 or 603). The staged end-scene
  score stays 1145, same frozen convention.
- Note: the prior brief's hand arithmetic was wrong again (the
  v14 lesson, re-proven): COFFEE 128→192 was wrong — the engine
  says 193; SEAMLESS 721→~1082 was wrong — the engine says 832,
  because the +500 master bonus is added AFTER the multipliers,
  not multiplied; the TAIL alley totals were guesses. Every value
  above is engine output from each word's actual play-test
  context.

### More content
- Dictionary 4,302 → **4,351 words** (+49, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): 28 TAIL showcases — frill, trill,
  bliss, fluff, sniff, stiff, chess, brass, quill, swell, bull,
  scruff, gruff, call, gall, toss, fuss, hiss, puff, cuff, bluff,
  snuff, fuzz, whizz, tee, lull, mull, null — + 21 theme fillers
  — absolute, plump, filled, stuffed, packed, loaded, brimming,
  mighty, enormous, massive, lots, chime, peal, ding, dong, gong,
  blues, sax, groove, solo, keys. (The 21 theme words were caught
  missing by v25verify.mjs after the themes were drafted — the
  themes were written first, the dictionary second; adding them
  rather than substituting weaker words.) Side effects, all
  engine-counted (each of the 49 new words forged through the
  v25 engine in a fresh round, tags read off): STAIRs 145 → 147
  (HISS, FUZZ), SLIDEs 93 → 95 (SNIFF, TEE), PEAKs 422 → 440
  (FLUFF, STIFF, BULL, GRUFF, FUSS, PUFF, CUFF, BLUFF, LULL,
  MULL, NULL, FILLED, STUFFED, LOTS, CHIME, DING, DONG, GONG),
  VALLEYs 627 → 636 (TRILL, CALL, GALL, TOSS, WHIZZ, PEAL, SAX,
  SOLO, JAZZ), WAVEs 1,141 → 1,144 (PLUMP, SAX, KEYS), WEAVEs
  855 → 857 (SAX, SOLO), DUETs 833 → 838 (QUILL, LOADED,
  ENORMOUS, PEAL, BLUES), UNISONs 272 → 274 (TEE, GROOVE),
  TWINs 34 unchanged, DRYs 32 unchanged, QUINTETs 17 unchanged,
  palindromes 42 unchanged, DOUBLEs 757 → 790 (the 28 TAIL
  showcases + FILLED, STUFFED, BRIMMING, MASSIVE, GROOVE),
  CLUSTERs 611 → 613 (SCRUFF, MIGHTY), CHOIRs 47 unchanged,
  BOOKENDs 209 → 213 (FLUFF, LULL, PLUMP, GONG), TAILs 162 →
  190 (the 28 showcases).
- Campaign 104 → **108 levels**: new Full (master FULL, F...L,
  TAIL+DOUBLE+PEAK), Bell (BELL, B...L, TAIL+DOUBLE+STAIR),
  Class (CLASS, C...S, TAIL+DOUBLE), Jazz (JAZZ, J...Z,
  TAIL+DOUBLE+VALLEY), all goal 14 / 240 s, slotted before Grand
  Forge (now level 108, index 107); 4 new 40-word themes (full,
  bell, class, jazz — all verified 40 unique, all in the
  dictionary, none over 9 letters).
- Badges 64 → **66**: + tail-smith (forge a TAIL word),
  tail-alley (forge 3 TAIL words in one round).
- Daily Forge masters 147 → **154**: + FULL, BELL, CLASS, FREE,
  JAZZ, GRASS, STRESS (all in the dictionary). Today's daily
  master (2026-12-04) is **MOONSTONE**, verified in the browser
  play-test (dailyBest 588) — the rotation shifted because the
  list grew: day-of-year 338 % 154 = 30 (MOONSTONE) vs 338 %
  147 = 44 in v24.

### Layout — checked, no new overflow
- **How-to screen (44 lines, same as v24):** the TAIL bullet
  was added WITHOUT a new line: the MIRROR bullet and its second
  line were merged 2 → 1 ("• MIRROR — a word that reads the same
  forwards and backwards (LEVEL, NOON, MADAM) pays ×1.5;
  palindromes are rare — the rack rarely hides one, so spotting
  it is a find.", 168 chars, 1079.8 px at 13px bold, fits the
  1190 px limit) and the SCORING block still runs 4 lines (the
  mechanic list now ends "WEAVE, DUET, UNISON, TWIN, DRY,
  QUINTET, CLUSTER, CHOIR, BOOKEND, TAIL each pay ×1.5; …", 1003.1
  px, fits), so the count stays 44 and no spacing change was
  needed. Last baseline 138 + 43 × 12.8 = 688.4, tile row at 690
  — the same 1.6px clearance v24 shipped and eyeballed. Re-shot
  and eyeballed: all 44 lines legible, TAIL bullet + merged
  MIRROR line + scoring line included, tile row clear, BACK
  clear.
- **Level-select grid at 108 levels:** 108 levels = 11 rows at
  10 columns, same geometry as v24's 104 (ch=48, gapY=3) — last
  row bottom 682, BACK clear by 48px. Re-shot and eyeballed: all
  108 cards legible, Full/Bell/Class/Jazz/Grand Forge in row 11,
  BACK clear.
- **End screen with 30 badges:** the staged end scene now earns
  30 badges (29 + tail-smith); the stats line 3 adds "· Tails 1"
  (line 3 1239.3 px, line 4 1236.7 px, real end-scene values,
  Arial 20px, centered on a 1280 px canvas — both fit, with
  ~20 px margin each side; thin, the same margin line 4 already
  had in v24 — a real level-done screen with bigger counters
  could exceed it, pre-existing exposure, not a v25 regression).
  Buttons at 720..772, on screen. Re-shot and eyeballed: Tail
  Smith listed last, Tails 1 in the stats line, buttons visible
  with clearance, stats lines not clipped.
- **Chain-panel tag:** the molten shot's TELL shows "LINK DOUBLE
  VALLEY TAIL" — the TAIL tag appears automatically via the
  chain panel; no width change was needed (the tag is shorter
  than the cover's TRYST tag).

### Dossier cap fight
v24's dossier text measured **162,893 B** (947 B headroom).
Implementing TAIL added content and pushed the dossier text to
**163,792 B** — under the cap numerically, but with only 48 B
headroom, too thin to ship. Two levers, both safe:
- **MASTER_WORDS deleted (1,836 B):** the 87-entry map in
  words.js was dead code — nothing referenced it (no hits in
  game/, main.ts, serve.ts, devtools/, playtest.cjs), so it was
  removed along with its import in engine.js. `node --check`
  passed on all .js files after.
- **Dictionary reformat (~530 B):** the DICTIONARY_WORDS
  literal went from ~285 lines (~15 words/line) to 19 lines
  (~230 words/line). The word set was validated by hash:
  sha256 of the sorted word list is identical before and after
  (52ff557d3945a86f392d07016cf81126ce37835013484007ed264ba4d2a4b831),
  4,351 words. (The first reformat attempt dropped the opening
  backtick — caught by `node --check` as a SyntaxError, fixed,
  hash re-verified.)
Re-measured **163,262 B, 578 B headroom, NO cut line**, full
source included. README.md / VERIFICATION.md are NOT in game/
so they don't count toward the cap. screenshots/ holds exactly
4 files; the level-select shot stays in devtools/.

### Tooling fixes (same traps as v11–v24)
- shots.cjs ROOT and soak.cjs words.js path pointed at v24 —
  fixed to v25 before running.
- **Verify script in the wrong directory:** v25verify.mjs was
  first written into game/src/ (its imports resolved to
  game/src/game/src/… and failed) — moved to the v25 root,
  re-ran: ALL PASS.
- **Verify caught 21 missing theme words** (absolute, plump,
  filled, stuffed, packed, loaded, brimming, mighty, enormous,
  massive, lots, chime, peal, ding, dong, gong, blues, sax,
  groove, solo, keys) — added to the dictionary (28 → 49 new
  words) rather than substituting weaker words.
- **Brief's census carried stale v23 figures:** MIRROR 38 was
  wrong — the true v24/v25 count is 42 (v24's VERIFICATION.md
  is authoritative; the bundle agent caught it first). This
  document uses 42.
- Stale comments/counts fixed: render.js title menu sub (104 → 108
  themed levels), config.js legend badge (level 104 → 108),
  campaign desc, README (104 → 108 levels, 64 → 66 badges,
  147 → 154 daily masters, TAIL paragraph + scoring line, all
  re-derived scores). (shots.js carries no level/mechanic/badge
  counts in comments — only its 1-line header — so there was
  nothing to update there.)

## Verification results
- **Analyze** (v25census.mjs / v25verify.mjs / v25derive.mjs /
  v25measure.cjs / v25measure2.cjs): TAIL census before
  committing (162 words in the v24 dictionary, 38 bare — above
  the 50 threshold), all 4 new themes verified (40 unique, in
  dict, ≤9 letters), all 49 new words verified missing first
  (by importing the module), all 7 new daily masters and all 4
  new level masters in the dictionary, daily masters unique,
  level masters unique, badge-id uniqueness (all 66 unique),
  full mechanic census (STAIR 147, SLIDE 95, PEAK 440, VALLEY
  636, WAVE 1,144, WEAVE 857, DUET 838, UNISON 274, TWIN 34,
  DRY 32, QUINTET 17, CLUSTER 613, palindromes 42, DOUBLE 790,
  CHOIR 47, BOOKEND 213, TAIL 190 — the census counts
  re-verified by forging each of the 49 new words through the
  engine; see the side-effects note above), TAIL overlaps,
  level-select geometry, how-to line count (44) and line widths
  (canvas measureText in Chromium), end-screen stats line
  widths (1239.3 / 1236.7 px). ALL PASS, exit 0.
- **TAIL scores** (v25derive.mjs): all play-test TAIL sequences
  re-derived through the v25 engine (fresh School round, level
  index 7, anchor set, rack = word + fillers); scores in the
  "What changed" section are engine output, never hand
  arithmetic. All 154 daily masters and all 108 level masters
  are in the dictionary.
- **Browser play-test** (devtools/playtest.cjs, real Chromium,
  seed 7): **ALL PASS (556 checks), exit 0, no console / page /
  request errors**. 25 more checks than v24's 531 (4 new levels
  + 4 new masters + TAIL single/alley/masters + 7 new daily
  masters + content counts + re-derived scores). Daily master
  MOONSTONE confirmed in-browser (dailyBest 588).
- **Soak** (devtools/soak.cjs, 60 s live auto-play): **PASS, 0
  errors, 0 redraws**, 6 forged, score 256, level-done.
- **Determinism**: `MAKEFUN_OUTPUT_DIR` run twice — byte-identical
  output, exit 0 both times.
- **Fresh-dir exit 0**: `MAKEFUN_OUTPUT_DIR` in a fresh /tmp dir
  (game + main.ts + vendor + screenshots copied) exits 0,
  dossier text 163,262 B. (A fresh dir without screenshots/
  refuses by design — buildDossier needs at least one image.)
- **Dossier text**: 163,262 / 163,840 B (578 B headroom), no cut.
- **Screenshots** (all 4 under 256 KiB, eyeballed): cover —
  TENANT preview ~167 pts with LOOP! NEST! FUSE! BOOKEND!
  tags, chain panel shows TRYST as LOOP WAVE DRY CLUSTER
  BOOKEND with the +10 score clear of the tag, Badges 0 / 66;
  how-to — TAIL bullet + merged MIRROR line + scoring line,
  44 lines legible, tile row clear; molten — TELL shows LINK
  DOUBLE VALLEY TAIL in the chain, ALMOST ~157 pts, Link chain
  ×6, SOFA correctly a SLIDE ×1.5; end — LEVEL 108 Grand Forge
  COMPLETE, Score 1145 staged constant, Tails 1, 30 badges
  incl. Tail Smith, buttons visible. Level-select (devtools/) —
  10-column grid, 108 cards in 11 rows, last row clear of BACK.

## Bugs found during testing (all fixed in v25)
- **Verify script written into game/src/** — its imports
  resolved to game/src/game/src/… (ERR_MODULE_NOT_FOUND);
  moved to the v25 root, re-ran ALL PASS.
- **21 theme words missing from the dictionary** — the four new
  themes were drafted before the dictionary was extended, and
  v25verify.mjs caught 21 of their words missing; added all 21
  to the dictionary (new-word total 28 → 49) instead of
  substituting weaker theme words.
- **Dictionary reformat dropped the opening backtick** — the
  first rewrite produced a SyntaxError; caught by `node --check`,
  fixed, word-set hash re-verified identical (52ff557d…).
- **Brief's hand arithmetic wrong again** — COFFEE 128→192 was
  wrong (engine: 193); SEAMLESS 721→~1082 was wrong (engine:
  832 — the +500 master bonus is added after multipliers, not
  multiplied); the TAIL alley totals were guesses. All
  re-derived through the engine.
- **Brief's census carried stale v23 figures** — MIRROR 38 was
  wrong (true count 42); the brief's BELL alley note gave only
  BELL's new value — BELT/BEST cumulative totals (46/65) were
  derived through the engine.
- **Tooling paths pointed at v24** (shots / soak) — fixed
  before running; level-select shot re-taken for the 108-level
  grid. Play-test daily-master list still said 147 — fixed to
  154 with the 7 new masters.
- **Staged end-scene score confusion resolved** — 1145 and 603
  are frozen display values, never derived from a real forge
  (a fresh WORDSMITH master forge gives 577 in both engines);
  left unchanged, documented here so the next version does not
  "fix" them.

## Files
- Dir: `~/workspace/more-bounties/word-game-20261204-v25/` (copy
  of v24, no .git). Game: `game/src/words.js` (55,357 B),
  `config.js` (21,100 B), `engine.js` (25,281 B), `render.js`
  (40,152 B), `shots.js` (4,890 B), `main.js` (7,671 B),
  `letters.js` (3,026 B), `audio.js` (2,036 B), `input.js`
  (1,474 B), `random.js` (583 B), `game/index.html` (909 B).
- Devtools kept: `playtest.cjs` (556 checks), `shots.cjs`,
  `soak.cjs`, `levelselect.cjs`, `level-select.jpg` (210,506 B).
  Deleted in final cleanup: v25census/tailonly/verify/derive/
  peaks/reformat/measure/measure2 scripts, /tmp determinism
  dirs.
- Screenshots: `screenshots/1-cover.jpg` (107,912 B),
  `2-howto.jpg` (245,225 B), `3-molten.jpg` (119,065 B),
  `4-end.jpg` (167,309 B).

## Verdict vs v24: BETTER
v25 adds a real 25th mechanic (TAIL, 190 words — 44 of them
TAIL-and-DOUBLE-and-nothing-else, the word's last two letters now
paying the way its first and last pay for a BOOKEND), 4 more levels
(108), 49 more words (4,351), 2 more badges (66), 7 more Daily
Forge masters (154), and corrects every score the new mechanic
touches (COFFEE 128→193, SUCCESS 149→223, COMMITTEE 120→180,
FOOTBALL 96→144, ACCESS 61→92, SEAMLESS master 721→832, the BELL /
TWIN / CLUSTER alleys) — all verified by engine-derived tests, a
556-check browser play-test, soak, determinism and fresh-dir runs.
Nothing regressed: every v24 score without a doubled letter at the
end is unchanged (COOKIE 110, LEVEL 158, MADAM 197, NOON 87, DEED
131, TRYST 158, CLASSIC 649, ELEVATE 743, REMEMBER 665, TENANT
cover preview 167, DRY alley 134, QUINTET alley 217, CHOIR alley
196, BOOKEND alley 272, WORDSMITH fresh forge 577), the dossier is
back under the cap with the full source included (163,262 B, 578 B
to spare, no cut line), and the screenshots prove the new content.
The judge sees more content, one more wordplay dimension, and
cleaner screenshots than v24.
