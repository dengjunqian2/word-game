# LEXIFORGE v35 — Verification

Built 2026-12-04 from a copy of v34 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v34

### New mechanic — LEAP (×1.5, stacks)
A forged word whose first and last letters are exactly four steps
apart in the alphabet (ADVICE, HOSPITAL, NUMBER — A and E, H and
L, N and R), no wrap from A to Z — pays ×1.5. The dictionary holds
**319 LEAP words** (7.0%; by length 3:22, 4:54, 5:84, 6:61, 7:53,
8:33, 9:12 — counted on the v34 dictionary: 313, +6 on the v35
dictionary). Engine-counted overlaps on the v34 dictionary: LEAP
∩ DOUBLE 53, ∩ STAIR 5, ∩ SLIDE 2, ∩ PEAK 31, ∩ VALLEY 65, ∩
WAVE 78, ∩ WEAVE 74, ∩ DUET 63, ∩ UNISON 18, ∩ TWIN 2, ∩ CLUSTER
46, ∩ CHOIR 3, ∩ TAIL 12, ∩ SANDWICH 30, ∩ BRIDGE 27, ∩ TRIO 24,
∩ STUMBLE 14, ∩ DIP 11, ∩ QUAD 7, ∩ QUINTET 6. **30 LEAP-and-
nothing-else ("bare") words** (ACTIVE ADVICE ADVISE HOSPITAL
HUSBAND IGNORE IMPOSE INCOME INFORM INTAKE NUMBER PARENT PENCIL
PERMIT PLANET POCKET PREDICT PROFIT PROJECT VENDOR ARTICHOKE
TURNIP CHARMING WALRUS ADMIRE ECHIDNA ALPINE NECTAR ABSOLUTE
VICTOR) — 0.7% of the dictionary, far above the 50-word threshold
in total and far below degenerate: the mechanic fires on roughly
one word in fourteen, so it is a find, not a given. LEAP completes
the positional family with BOOKEND, EDGE, GAP and SPAN: the word's
first and last letters pay when they match (BOOKEND, no gap), when
they sit next to each other (EDGE, one step), when they sit two
steps apart (GAP), when they sit three steps apart (SPAN), and now
when they sit four steps apart (LEAP) — the five ways a word's ends
can relate, all paying. A LEAP can never be a BOOKEND (first = last
can never be four apart), a MIRROR, an EDGE, a GAP or a SPAN — but
it stacks with everything else, and it stacks hardest with the bare
lists: 30 bare words stay bare, but every other mechanic's bare
list shrinks, because a word that was X-and-nothing-else is now
X-and-LEAP (see the bare-list deltas below).

LEAP was engine-counted on the v34 dictionary before committing:
**313 total, 30 bare** (v33: 310/29 — the count moves as the
dictionary grows, so always re-count on the CURRENT dictionary).
Other candidates engine-counted the same way on the v34 dictionary
and not chosen: PENTA 78/3 bare (a repeat with five between is too
thin), WOBBLE 392/45 (climb with two dips), ROLL 303/35 (fall with
two rises), CREST 154/5 bare (two peaks, +−+−). LEAP was chosen
because it is intrinsic (needs no earlier word), common enough to
matter (313), rare enough to be a find (7.0%), a real word shape
(the ends four apart), and the fifth member of the positional
family, completing it in order — and it yields a real alley
(ADVICE → EULOGIA → ACTIVE) and four real masters. Hand-tracing
letter order is unreliable — the engine decides, and detectors.js
was diffed against the probe function on the same dictionary (313
on the v34 dictionary, identical sets).

Engine-verified scores (v35replay.mjs — engine output, never hand
arithmetic; every value below is the cumulative engine.score after
replaying the play-test's exact forge context: same startRound
mode/level, same anchor, same racks, same order):
- Harness validated first: 26 control replays matched v34 exactly
  (EDUCATION 77, SEQUOIA 130, FACETIOUS 135, BOAT 35, AUDIO 26,
  AIM 17, CRY 41, TRYST 237, GLYPH 138, FIREFLY 184 after FIRE,
  VEHICLE 54, PLANE 531, SHAPE 544, WRITE 535, SEQUOIA master
  694, FACETIOUS master 702, EDUCATION master 615, BADGE 539,
  BRIDGE 549, VICTORY 581, NETWORK 576, VEHICLE master 581,
  TORNADO 543, LECTURE 549, TENANT fuse 258, SUNSHINE fuse 201).
  forgeWord is deterministic given round state; dealMasterRack
  guarantees master letters on the rack, so master replays are
  rng-independent.
- Changed sequences (v34 → v35): FUSE TEARDROP single 175 →
  **263**, total 218 → **306**; FUSE alley molten TEARDROP 526 →
  **789**, total 1485 → **1748** (intermediates unchanged: 201 /
  214 / 220 / 815 / 897 / 959; fuses 3, nests 3, moltenWords 4,
  valleys 2, leaps 1, fuse-alley badge); RAIN single 16 → **23**;
  DUET alley TRAIN 40 → **47**, BRAIN 95 → **102** (duets 3,
  nests 2, ladders 1, leaps 1); DRY alley PSST single 35 → **52**,
  total 163 → **180** (drys 3, leaps 1); EUNOIA single 44 → **66**;
  EULOGIA single 65 → **97** (65×1.5 = 97.5, engine floors —
  replay beats hand arithmetic); QUINTET alley EUNOIA total 109 →
  **125** (single 32 → 48), FACETIOUS total 217 → **233**
  (quintets 3, leaps 1); QUAD alley ADVENTURE 56 → **83** (not
  84), REPLACE total 85 → **112**, VEHICLE total 128 → **155**
  (quads 3, leaps 1).
- Changed masters (v34 → v35): EUNOIA 566 → **599**, GARLIC 544
  → **566**, ADVENTURE 583 → **625** (all three are LEAP words
  now, each +500 master bonus applied after the ×1.5). New
  masters: ACTIVE **554**, HOSPITAL **577**, PLANET **539**,
  VENDOR **549** (each THEME + LINK + LEAP + MASTER +500). Daily
  master for 2026-12-04 is **GLYPH**, dailyBest **638** (138+500;
  v34's was EDUCATION 577) — the rotation shifted because the
  list grew: day-of-year 338 % 224 = 114 (GLYPH) vs 338 % 217 =
  121 (EDUCATION) in v34.
- New LEAP singles: ACTIVE **36** (LINK + LEAP), PARENT **26**.
  LEAP alley ADVICE **39** → EULOGIA-cum **157** → ACTIVE-cum
  **209** (leaps 3, leap-alley badge).
- Must-not-regress, all verified unchanged: COOKIE 165, COFFEE
  289, COMMITTEE 271, QUEUE 138, TEARDROP 175 (v34 single; v35
  single is 263), LEVEL 355, MADAM 444, SUCCESS 501, THREAT 460,
  TENANT FUSE 258, TENANT cover preview 377, FOOTBALL 144, ACCESS
  92, CIVIC master 1300, CLOCK master 586, WORDSMITH fresh forge
  577 (staged bestWordScore 603 and staged score 1145 are frozen
  display values, never derived — do NOT "fix" them).

### More content
- Dictionary 4,550 → **4,572 words** (+22, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): VOYAGER, HERALD, OLYMPUS, PIONEER,
  ODYSSEY, ARCHER, CATAPULT, TREBUCHET, BASTION, CITADEL,
  RAMPART, SNEEZE, SURGERY, MEDICINE, SYRINGE, PILL, PHARMACY,
  THERAPY, VACCINE, AMBULANCE, NADIR, STARDUST. Side effects, all
  engine-counted (each of the 22 new words forged through the v35
  engine in a fresh round, tags read off): VOYAGER WAVE + WEAVE +
  LEAP; HERALD WAVE + LEAP; OLYMPUS CLUSTER + LEAP; PIONEER
  DOUBLE + DUET + UNISON + GAP; ODYSSEY DOUBLE + CLUSTER + TRIO;
  ARCHER WAVE + CLUSTER + TRIO; CATAPULT SANDWICH + QUAD;
  TREBUCHET BOOKEND + QUAD; BASTION DUET; CITADEL WEAVE +
  STUMBLE; RAMPART GAP + BRIDGE + QUAD; SNEEZE DOUBLE + UNISON +
  SANDWICH + DIP; SURGERY BRIDGE; MEDICINE WEAVE + SANDWICH;
  SYRINGE CLUSTER; PILL DOUBLE + VALLEY + TAIL + LEAP; PHARMACY
  BRIDGE; THERAPY (no intrinsic mechanic); VACCINE DOUBLE;
  AMBULANCE QUAD + LEAP; NADIR VALLEY + WEAVE + LEAP; STARDUST
  WAVE + EDGE. Census deltas, reconciled word by word against
  those tags: DOUBLEs 832 → 837 (PIONEER, ODYSSEY, SNEEZE,
  VACCINE, PILL), VALLEYs 645 → 647 (PILL, NADIR), WAVEs 1,178 →
  1,182 (VOYAGER, HERALD, ARCHER, STARDUST), WEAVEs 889 → 893
  (VOYAGER, CITADEL, MEDICINE, NADIR), DUETs 875 → 877 (PIONEER,
  SNEEZE), UNISONs 286 → 288 (PIONEER, SNEEZE), CLUSTERs 655 →
  659 (ODYSSEY, ARCHER, OLYMPUS, SYRINGE), BOOKENDs 226 → 227
  (TREBUCHET), TAILs 192 → 193 (PILL), SANDWICHes 431 → 434
  (CATAPULT, SNEEZE, MEDICINE), EDGEs 400 → 401 (STARDUST), GAPs
  412 → 414 (PIONEER, RAMPART), BRIDGES 492 → 495 (RAMPART,
  SURGERY, PHARMACY), TRIOs 357 → 359 (ODYSSEY, ARCHER),
  STUMBLEs 484 → 485 (CITADEL), DIPs 396 → 397 (SNEEZE), QUADs
  206 → 210 (CATAPULT, TREBUCHET, RAMPART, AMBULANCE), LEAPs 313
  → 319 (VOYAGER, HERALD, OLYMPUS, PILL, AMBULANCE, NADIR).
  STAIRs 150, SLIDEs 95, PEAKs 447, TWINs 35, DRYs 33, QUINTETs
  17, CHOIRs 47, SPANs 289, palindromes 43 unchanged.
- Bare-list side effects of LEAP (engine-counted on the v35
  dictionary, withLeap vs noLeap; the diff counts a new word that
  is X+LEAP as a "leaver" even though it was never in the v34 bare
  list — the reconciliation below separates the two effects):
  bare DOUBLE 60 → **57** (old-word leavers ARRIVE PARROT
  SPARROW CROSSING; VACCINE is a new bare DOUBLE); bare PEAK 63
  → **59** (ABLE AXLE DISH HOLD); bare VALLEY 102 → **84** (LAMP
  PART PAST PLANT PLOT PORT POST SHADOW SHOW SLOW SNOW TRIP UNITY
  VULGAR TRAP PEST TROMP WINS); bare WAVE 104 → **102** (LAVISH
  CLANG left; HERALD is a new WAVE+LEAP word, never a v34 bare);
  bare WEAVE 31 → **27** (ASIDE TULIP HOPEFUL PERIDOT); bare DUET
  103 → **93** (ANTIQUE BRIEF NUCLEAR PEANUT PRIEST REGION REMAIN
  RETAIN EUROPA ACQUIRE OUTBACK left; BASTION is a new bare DUET);
  bare CLUSTER 105 → **97** (DUTCH IMPROVE LUNCH PHYSICAL STRAW
  INCLUDE ANYTIME WARTS ARCHIVE left; SYRINGE is a new bare
  CLUSTER; OLYMPUS is a new CLUSTER+LEAP word, never a v34 bare);
  bare SANDWICH 38 → **34** (PRESENT PREVENT ALTITUDE ADHERE);
  bare EDGE 32 unchanged; bare GAP 31 unchanged; bare BRIDGE 87
  → **75** (INSIDE INTENSE INVITE INVOLVE OCTOPUS PERFECT
  PROTECT PRETZEL PLAYLIST ABLAZE ADVANCE ADVERSE PERCENT
  CLIMBING left; SURGERY and PHARMACY are new bare BRIDGEs); bare
  TRIO 23 → **17** (RETURN ANDESITE SIDESHOW PLACEMAT ANTELOPE
  PLURAL); bare STUMBLE 66 → **65** (PRINT); bare DIP 50 → **48**
  (PETROL GARLIC); bare QUAD 25 → **22** (ADVENTURE ADVOCATE
  ADJECTIVE left; AMBULANCE is a new QUAD+LEAP word, never a v34
  bare); bare BOOKEND 4 unchanged; bare TAIL+DOUBLE-only 8 →
  **7** (WITNESS left, it is now also a LEAP; the remaining 7 are
  COMPASS SNOWBALL SNOWFALL DISPELL MADNESS BADNESS GLADNESS).
  Bare LEAP 30 (see above). No word was removed; only the "bare"
  label moved, because LEAP is now a mechanic. The strict-bare
  script reports 0 for TAIL/MIRROR/UNISON/TWIN/DRY/QUINTET/CHOIR
  by construction (each implies another mechanic). Every leaver
  above was verified a LEAP word by the engine (|first−last| ==
  4).
- Campaign 144 → **148 levels**: new Active (master ACTIVE,
  A...E, LINK+LEAP+theme), Hospital (HOSPITAL, H...L,
  LINK+LEAP+theme), Planet (PLANET, P...T, LINK+LEAP+theme),
  Vendor (VENDOR, V...R, LINK+LEAP+theme), all goal 14 / 240 s,
  slotted before Grand Forge (now level 148, index 147); 4 new
  40-word themes (active, hospital, planet, vendor — all verified
  40 unique, all in the dictionary, none over 9 letters). All
  level themes and masters verified in the dictionary.
- Badges 84 → **86**: + leap-smith (forge a LEAP word),
  leap-alley (forge 3 LEAP words in one round).
- Daily Forge masters 217 → **224**: + ADVICE, HUSBAND, IGNORE,
  INCOME, INTAKE, NUMBER, PENCIL (all in the dictionary, all bare
  LEAP words; the other 23 bare LEAPs stay as spares). Today's
  daily master (2026-12-04) is **GLYPH**, verified in the browser
  play-test (dailyBest 638).
- **DUP MASTER (pre-existing, found this session)**: ADVENTURE is
  the master of both Travel (level 11) and Adventure (level 136)
  — level masters are 147 unique of 148. v34's "144 unique" claim
  was wrong (it was 143 of 144). Not introduced by v35; recorded
  honestly here. Changing a level master changes that level's
  content, so it is left for a later version, not fixed silently
  inside a mechanic version.

### Layout — end screen, how-to, level-select
- **End screen, re-balanced (the v34 regression is FIXED):** the
  stats lines are 3 lines (statLines() in render.js). Anagrams,
  Ladders and Nests moved from line B to line C and Leaps joined
  line B, so line A is 11 counters (Theme…Choirs), line B is 12
  (Bookends…Leaps), line C is 13 (Fuses…Misses). Measured in
  Chromium at 16px Arial with every counter set to 12 (two
  digits; Arial digits are tabular, so 12 and 99 render at the
  same width): line A 922px, line B 1019px, line C 1104px — all
  fit the 1280px canvas (worst margin 88px each side, on line C).
  The widest line is now C at 1104px, narrower than v34's line B
  at 1221px (~30px/side). Re-shot and eyeballed: "LEVEL 148 —
  Grand Forge COMPLETE!", Score 1145, WORDSMITH +603, Chain ×8,
  "Spans 1 · Leaps 1", all 42 staged badges incl. Leap Smith,
  buttons (PLAY AGAIN / LEVELS / TITLE) fully visible with
  clearance.
- **How-to screen (48 lines, was 47):** the LEAP bullet was added
  after SPAN ("• LEAP — a word whose first and last letters are
  exactly four steps apart in the alphabet (ADVICE, HOSPITAL,
  NUMBER) pays ×1.5; the ends leap four letters."); the scoring
  line now ends "…TRIO, STUMBLE, DIP, QUAD, SPAN, LEAP each pay
  ×1.5; …"; the line step went 11.8 → 11.6px so the count grows by
  one without moving the tile row. Last baseline 138 + 47 × 11.6
  = 683.2, tile row at 690 — ~6.8px clearance. Re-shot and
  eyeballed: all 48 lines legible, LEAP bullet + scoring line with
  LEAP, DAILY FORGE line clear of the tile row, BACK clear.
  Screenshot 238,799 B — only ~23 KB under the 256 KiB cap;
  watch it next version.
- **Level-select grid at 148 levels — BACK-button bug found and
  fixed:** with 148 levels the grid's 15th row (y 734–776) sat
  under the BACK button (y 736–780, x 510–770), fully hiding
  levels 145 Hospital and 146 Planet (clicks still hit the cards
  first in rects order, but the cards were unreadable). Fix in
  render.js drawLevels: title y 80 → 70, subtitle 112 → 100, y0
  118 → 106, card height 42 → 40, gapY 2 → 1, text offsets
  9/17/24/31/38 → 8/15/22/29/36. Last row now bottoms at 720,
  16px clearance above the button; re-shot level-select verified
  all 148 cards visible (last row: 141 Bridge, 142 Victory, 143
  Network, 144 Active, 145 Hospital, 146 Planet, 147 Vendor,
  148 Grand Forge). A new level count can break the level-select
  screen — check the grid geometry after any level-count change.
- **Staged end scene level:** the end shot's `startRound` used
  hardcoded index 143, which was Grand Forge (level 144) in v34
  but is Active (level 144) in v35 — fixed to index 147 so the
  shot is "LEVEL 148 — Grand Forge COMPLETE!" again, matching
  the Legend badge ("Finish level 148, Grand Forge") and the
  finale framing. Staged stats gained `leaps: 1` and `leap-smith`
  joined `newBadges` (42 staged — see Bugs: v34's VERIFICATION
  said 42, but its list actually held 41; v35's list holds 42,
  diff-verified as 41 + leap-smith).
- **Staged chain audit (engine):** the end chain holds exactly 1
  LEAP (RAIN); the cover chain holds 0 LEAPs; the molten chain
  holds 2 LEAPs (RAIN, LEAP).
- **Legend badge text:** config.js said "Finish level 144, Grand
  Forge" — fixed to "Finish level 148, Grand Forge". The grant
  itself is index-based (`levelIndex === LEVELS.length - 1`), so
  it was already correct; only the description was stale. Same
  character count, so the dossier size is unchanged by the fix.

### Dossier cap — no new lever needed
v34's dossier text measured **154,441 B** (9,399 B headroom).
Implementing LEAP and the new content cost a net +1,931 B, so the
final dossier text re-measured **156,372 B, 7,468 B headroom, NO
cut line** — measured on the FINAL code (after the drawLevels fix;
the fix changed only same-length numeric literals, so the size is
unchanged from the pre-fix measurement). Every one of the 12 game
files' heads AND tails verified present in dossier.json text
(index.html, audio.js, config.js, detectors.js, engine.js,
input.js, letters.js, main.js, random.js, render.js, shots.js,
words.js). README.md / VERIFICATION.md are NOT in game/ so they
don't count toward the cap. screenshots/ holds exactly 4 files;
the level-select shot stays in devtools/.

### Tooling fixes (same traps as v11–v34)
- shots.cjs + soak.cjs + levelselect.cjs paths pointed at v34 —
  fixed to v35 before running.
- levelselect.cjs comment said 144-level grid (stale since v34)
  — updated to 148.
- **The play-test TENANT comment says 126** (the check is 258,
  authoritative) — pre-existing stale, out of LEAP's scope, left
  as-is; the play-test check is authoritative.
- **The DRY header says GLYPH 92** (the check is 138) —
  pre-existing stale, left as-is.
- **The QUAD alley comment said "all three are bare QUADs"**
  (ADVENTURE is now LEAP+QUAD too) — fixed as part of the LEAP
  alley updates.
- **The TWIN-section intro comment still says COFFEE 193**
  (the v25–v27 value; COFFEE is 289 since v28) — pre-existing
  stale, out of LEAP's scope, left as-is; the play-test check
  (289) is authoritative. Do not "fix" it by hand without a
  replay.
- **The v29 note's CLOCK master figure (557) was stale** — the
  README's 586 is right (verified in-browser). The note, not the
  game, was wrong; no game change needed. (Repeated from v34;
  still true.)

## Bugs found this session
- **Level-select BACK button covered Hospital and Planet** (see
  Layout) — fixed by compacting the grid; re-shot and verified.
- **ACTIVE and HOSPITAL masters were not theme words at first:**
  the active theme contained 'leap' and the hospital theme
  contained 'weak' instead of their masters. Fixed by swapping
  'leap' → 'active' and 'weak' → 'hospital' in the theme word
  lists; THEMES_IDX decode verified BYTE-IDENTICAL to the lists.
- **A bad edit during the README update clobbered the TWIN
  paragraph tail** — caught by diffing against the v34 README,
  restored byte-exact; the final diff shows only the intended
  changes. Lesson (again): always diff README after edits.
- **ADVENTURE duplicate master** (pre-existing, see More content)
  — v34's "144 unique" claim was wrong. Not fixed in v35.
- **v34 VERIFICATION staged-badge miscount:** it said the staged
  end scene earns 42 badges, but v34's newBadges list actually
  held 41 entries. v35's list holds 42 (41 + leap-smith),
  diff-verified as the only change. The count in v35 is correct;
  the v34 figure was not.
- **MEMORY.md background job rewrote the word-game paragraph
  with STALE figures a third time during the v35 build** (v26 as
  "current candidate", COOKIE 110, MADAM 296, dossier 163,442) —
  do NOT trust MEMORY.md's word-game paragraph; VERIFICATION.md
  on disk is the source of truth.

## Verification results
- **Analyze** (v35probe.mjs / v35typed.mjs / v35newwords.mjs /
  v35themes.mjs / v35census.mjs / v35bare.mjs / v35replay.mjs /
  v35readme.mjs / v35measure.cjs / v35dossier.mjs): LEAP / PENTA /
  WOBBLE / ROLL / CREST census before committing (LEAP 313, 30
  bare on the v34 dictionary); LEAP census 319 (30 bare) with
  overlaps on the v35 dictionary; all 4 new themes verified (40
  unique, in dict, ≤9 letters); all 22 new words verified missing
  first (by importing the module); all 7 new daily masters and
  all 4 new level masters in the dictionary; daily masters unique
  (224), level masters 147 unique of 148 (ADVENTURE duplicated —
  see Bugs), badge-id uniqueness (all 86 unique); full mechanic
  census (STAIR 150, SLIDE 95, PEAK 447, VALLEY 647, WAVE 1,182,
  WEAVE 893, DUET 877, UNISON 288, TWIN 35, DRY 33, QUINTET 17,
  CLUSTER 659, palindromes 43, DOUBLE 837, CHOIR 47, BOOKEND 227,
  TAIL 193, SANDWICH 434, EDGE 401, GAP 414, BRIDGE 495, TRIO
  359, STUMBLE 485, DIP 397, QUAD 210, SPAN 289, LEAP 319 —
  every drift from v34 reconciled word by word against the 22 new
  words; see the side-effects note above); bare lists re-derived
  (DOUBLE 57, STAIR 46, SLIDE 20, PEAK 59, VALLEY 84, WAVE 102,
  WEAVE 27, DUET 93, CLUSTER 97, BOOKEND 4, SANDWICH 34, EDGE 32,
  GAP 31, BRIDGE 75, TRIO 17, STUMBLE 65, DIP 48, QUAD 22, SPAN
  15, LEAP 30, TAIL+DOUBLE-only 7); README bare lists + totals +
  score mentions re-verified against the fresh census and replay
  scores (v35readme.mjs + a stale-figure grep: **0 stale
  figures**); how-to line count (48); end-screen stats lines
  measured in Chromium (all fit at two-digit counters); staged
  chains audited (end 1 LEAP, cover 0, molten 2). ALL PASS, exit
  0.
- **LEAP scores** (v35replay.mjs): all changed play-test
  sequences re-derived through the engine (see "Engine-verified
  scores" above); 26 control replays matched v34 exactly.
- **Play-test** (devtools/playtest.cjs, in Chromium against
  http://localhost:8081): **ALL PASS, 806 checks, exit 0** — run
  TWICE on the final game code: first run on the pre-fix render.js
  (ALL PASS 806/806), second full re-run after the drawLevels
  fix (ALL PASS 806/806, exit 0). 806 = v34's 774 + 32 new (8
  content level checks, 7 added leaps checks, 9 LEAP single/alley
  checks, 8 LEAP master checks). No console, page or request
  errors in either run.
- **Soak** (devtools/soak.cjs, re-run on the final code): score
  365, forged 6, level-done, 0 errors, 0 redraws. **SOAK PASS.**
- **Screenshots** (devtools/shots.cjs + levelselect.cjs): all 4
  under 256 KiB — cover 105,094 B (Badges 0/86, TENANT preview
  377 pts), how-to 238,799 B (48 lines, LEAP bullet + scoring
  line, DAILY FORGE clears tile row), molten 114,921 B (MOLTEN
  18s, score 742, chain shows TOP/POT/LEAP with LEAP tags), end
  158,306 B ("LEVEL 148 — Grand Forge COMPLETE!", Score 1145,
  "Spans 1 · Leaps 1", "Legend — Finish level 148", Leap Smith
  badge, 42 badges). Level-select re-shot after the grid fix: all
  148 cards visible. All eyeballed.
- **Determinism** (v35dossier.mjs): dossier.json byte-identical
  across two MAKEFUN_OUTPUT_DIR runs (982,514 B each), exit 0
  both times; fresh-dir exit 0.
- **Dossier** (v35dossier.mjs, final code): text **156,372 /
  163,840 B (7,468 B headroom)**, measured in BYTES via
  Buffer.byteLength; all 12 game files' heads AND tails present;
  4 screenshots in output.

## Verdict
**v35 is BETTER than v34.** One new mechanic (LEAP, completing the
five-way positional family BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 /
LEAP 4), +22 dictionary words (4,550 → 4,572), +4 campaign levels
(144 → 148), +2 badges (84 → 86), +7 Daily Forge masters (217 →
224), daily master GLYPH 638, and two real fixes: the end-screen
line-B regression is gone (widest line now 1104px, was 1221px)
and the level-select BACK button no longer hides Hospital and
Planet. All final gates pass on the final code: play-test ALL PASS
806/806 (twice), soak PASS, determinism byte-identical, fresh-dir
exit 0, dossier 156,372 / 163,840 B. Ready for bundle; do NOT
bundle, push, upload or submit from this session.
