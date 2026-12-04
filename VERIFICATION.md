# LEXIFORGE v36 — Verification

Built 2026-12-04 from a copy of v35 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v35

### New mechanic — VAULT (×1.5, stacks)
A forged word whose first and last letters are exactly five steps
apart in the alphabet (BOXING, MASTER, WINTER — B and G, M and
R, W and R), no wrap from A to Z — pays ×1.5. The dictionary holds
**271 VAULT words** (5.9%; by length 3:26, 4:56, 5:63, 6:59, 7:37,
8:22, 9:8 — counted on the v35 dictionary: 271, unchanged on the
v36 dictionary, because none of the 4 new words vaults).
Engine-counted overlaps on the v35 dictionary: VAULT ∩ DOUBLE 36,
∩ STAIR 1, ∩ SLIDE 5, ∩ PEAK 31, ∩ VALLEY 56, ∩ WAVE 77, ∩ WEAVE
57, ∩ DUET 52, ∩ UNISON 17, ∩ TWIN 1, ∩ DRY 5, ∩ CLUSTER 43, ∩
CHOIR 4, ∩ TAIL 5, ∩ SANDWICH 17, ∩ BRIDGE 21, ∩ TRIO 21, ∩
STUMBLE 19, ∩ DIP 14, ∩ QUAD 11, ∩ MIRROR 0, ∩ BOOKEND 0, ∩ EDGE
0, ∩ GAP 0, ∩ SPAN 0, ∩ LEAP 0, ∩ QUINTET 0. **31 VAULT-and-
nothing-else ("bare") words** (BOXING GRATEFUL ISLAND MASTER
MOTHER OBJECT WHISPER WINTER SALMON CATFISH TURKEY YOGURT FORMULA
GRACEFUL JUSTICE WANDER SATURN TEMPO BOWLING OVERCAST MENTOR
WASHER PADLOCK SHOWMAN BROWSING TRAGEDY SHARPEN GERBIL SILKEN
INWARD THERAPY) — 0.7% of the dictionary, far above the 50-word
threshold in total and far below degenerate: the mechanic fires on
roughly one word in seventeen, so it is a find, not a given. VAULT
extends the positional family to six members: BOOKEND 0 / EDGE 1 /
GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 — the word's first and last
letters pay when they match (BOOKEND, no gap), when they sit next
to each other (EDGE, one step), when they sit two steps apart
(GAP), when they sit three steps apart (SPAN), when they sit four
steps apart (LEAP), and now when they sit five steps apart
(VAULT) — the six ways a word's ends can relate, all paying. A
VAULT can never be a BOOKEND (first = last can never be five
apart), a MIRROR, an EDGE, a GAP, a SPAN or a LEAP — but it
stacks with everything else, and it stacks hardest with the bare
lists: 31 bare words stay bare, but every other mechanic's bare
list shrinks, because a word that was X-and-nothing-else is now
X-and-VAULT (see the bare-list deltas below).

VAULT was engine-counted on the v35 dictionary before committing:
**271 total, 31 bare** (re-counted on the v36 dictionary:
identical, 271/31). Other candidates engine-counted the same way
on the v35 dictionary and not chosen: PENTA 80/3 bare (a repeat
with five between is too thin), WOBBLE-A 167/8 bare (climb with
exactly two dips and an ascent before/between/after — too thin),
WOBBLE-B 1,742 (38.1% — the loose definition is degenerate),
ROLL-A 161/6 bare (too thin), ROLL-B 1,633 (35.7% — degenerate),
CREST 375/25 bare (two peaks, exactly 3 direction changes
starting + — viable, but it reopens the completed slope family
and is harder for a player to verify than a first-last-letter
shape). Note: v35's probe counted WOBBLE 392/45, ROLL 303/35 and
CREST 154/5 bare under DIFFERENT definitions — always re-count
candidates on the CURRENT dictionary under the definition you
would ship. VAULT was chosen because it is intrinsic (needs no
earlier word), common enough to matter (271), rare enough to be a
find (5.9%), a real word shape (the ends five apart), and the
sixth member of the positional family, extending it in order — and
it yields a real alley (MASTER → RAINBOW → WINTER) and four real
masters. Hand-tracing letter order is unreliable — the engine
decides, and detectors.js was diffed against the probe function
on the same dictionary (271 on the v35 dictionary, identical
sets). Two hand errors this session prove the point again: I first
called WARRIOR a VAULT+TRIO (it is DOUBLE+DUET+BRIDGE+VAULT —
the TRIO between-letters must differ from the repeated letter,
and R(2)…R(6) has an R between them; R(3)…R(6) is the BRIDGE),
and I first wrote RHYTHM's v35 master as 625 and MYTH's as 547
(the true v35 values, replayed against the v35 engine, are 687
and 605 — RHYTHM is also a BRIDGE, MYTH is also a PEAK and a
CLUSTER; see "Changed masters" below).

Engine-verified scores (v36replay.mjs — engine output, never hand
arithmetic; every value below is the cumulative engine.score after
replaying the play-test's exact forge context: same startRound
mode/level, same anchor, same racks, same order):
- Harness validated first: 26+ control replays matched v35 exactly
  (LEVEL 355, LION 397, SUN 409 chain-reset in v35, EDUCATION 77,
  SEQUOIA 130, FACETIOUS 135, BOAT 35, AUDIO 26, AIM 17, CRY 41,
  TRYST 237, GLYPH 138, FIREFLY 184 after FIRE, VEHICLE 54,
  PLANE 531, SHAPE 544, WRITE 535, SEQUOIA master 694,
  FACETIOUS master 702, EDUCATION master 615, BADGE 539, BRIDGE
  549, VICTORY 581, NETWORK 576, VEHICLE master 581, LECTURE
  549, TENANT fuse 258, SUNSHINE fuse 201 in v35). forgeWord is
  deterministic given round state; dealMasterRack guarantees
  master letters on the rack, so master replays are
  rng-independent.
- Changed sequences (v35 → v36): SUN chain-reset cumulative 409 →
  **415** (SUN single 12 → **18**); KEEP single 49 → **73**,
  KEEP+PEEK total 137 → **205** (PEEK single 132); FUSE SUN
  single 15 → **23**, SHINE total 26 → **34**, SUNSHINE total
  201 → **209**; FUSE alley (Blitz) SUN 23, SHINE 34, SUNSHINE
  209, TEN 222, ANT 228, TENANT 823, TEAR 905, DROP 967,
  TEARDROP **1756** (was 201 / 214 / 220 / 815 / 897 / 959 /
  1748 — every step +8 from SUN; vaults 1 in the alley);
  GLOBAL single 29 → **44**, TRIO alley GLOBAL 44 → LIKELY 95
  → LIVELY 142 (was 29 / 80 / 127).
- Changed masters (v35 → v36): GLOBAL 529 → **544**, TORNADO
  543 → **565**, SAUCEPAN 571 → **606**, RAINBOW 565 → **597**,
  FIREWORK 606 → **659**, RHYTHM 687 → **781**, MYTH 605 →
  **657** (all seven are VAULT words now, each +500 master bonus
  applied after the ×1.5; the RHYTHM/MYTH v35 values were
  verified by replaying the v35 engine itself, not by hand —
  see the note above). **VENTURE 554** replaces ADVENTURE 625
  as the Adventure master (the DUP MASTER fix — see below).
  New masters: WARRIOR **652**, MENTOR **539**, SATURN **529**,
  BOXING **578** (each THEME + LINK + VAULT + MASTER +500;
  WARRIOR is also a DOUBLE, a DUET and a BRIDGE). Daily master
  for 2026-12-04 is **COFFEE**, dailyBest **789** (289+500;
  v35's was GLYPH 638) — the rotation shifted because the list
  grew: day-of-year 338 % 232 = 106 (COFFEE) vs 338 % 224 = 114
  (GLYPH) in v35.
- New VAULT singles: BOXING **52** (LINK + VAULT), MASTER **26**
  (LINK + VAULT). VAULT alley MASTER **26** → RAINBOW-cum
  **104** → WINTER-cum **146** (vaults 3, vault-alley badge).
- Must-not-regress, all verified unchanged: COOKIE 165, COFFEE
  289, COMMITTEE 271, QUEUE 138, TEARDROP 175 (v34 single; v35
  single is 263), LEVEL 355, MADAM 444, SUCCESS 501, THREAT 460,
  TENANT FUSE 258, TENANT cover preview 377, FOOTBALL 144, ACCESS
  92, CIVIC master 1300, CLOCK master 586, WORDSMITH fresh forge
  577 (staged bestWordScore 603 and staged score 1145 are frozen
  display values, never derived — do NOT "fix" them).

### DUP MASTER fix (pre-existing, found in v35 — FIXED here)
ADVENTURE mastered both Travel (level 11) and Adventure (level
136) — 147 unique masters of 148. The Adventure level's master
is now **VENTURE** (bare QUAD; ADVENTURE stays as the Travel
master at 625, verified by replay in the Travel context).
VENTURE master pays **554** (LINK + QUAD + theme + 500), replayed
in the browser play-test. The adventure theme token changed `k`
→ `1ki` (VENTURE index 2034); the theme decodes to 40 words with
VENTURE and no ADVENTURE. All 152 level masters are now unique
of 152. The fix is recorded here with its reason: a duplicated
master means two levels share one goal word, so one level's
content was not its own.

### More content
- Dictionary 4,572 → **4,576 words** (+4, all verified missing
  from the dictionary first by importing the module, all real
  English, all ≤9 letters): BOXER, KNOCKOUT, JAB, BOUT. Side
  effects, all engine-counted (each of the 4 new words forged
  through the v36 engine in a fresh round, tags read off): BOXER
  WEAVE + STUMBLE; KNOCKOUT DUET + BRIDGE + TRIO; JAB VALLEY +
  WAVE + WEAVE; BOUT PEAK + DUET. Census deltas, reconciled word
  by word against those tags: PEAKs 447 → 448 (BOUT), VALLEYs
  647 → 648 (JAB), WAVEs 1,182 → 1,183 (JAB), WEAVEs 893 → 895
  (BOXER, JAB), DUETs 877 → 879 (KNOCKOUT, BOUT), BRIDGES 495 →
  496 (KNOCKOUT), TRIOs 359 → 360 (KNOCKOUT), STUMBLEs 485 →
  486 (BOXER). DOUBLEs 837, STAIRs 150, SLIDEs 95, UNISONs 288,
  TWINs 35, DRYs 33, QUINTETs 17, CLUSTERs 659, CHOIRs 47,
  BOOKENDs 227, TAILs 193, SANDWICHes 434, EDGEs 401, GAPs 414,
  DIPs 397, QUADs 210, SPANs 289, LEAPs 319, palindromes 43
  unchanged.
- Bare-list side effects of VAULT (engine-counted on the v36
  dictionary; every leaver below was verified a VAULT word by
  the engine, |first−last| == 5): bare DOUBLE 57 → **52**
  (MANNER MATTER WINNER STUBBORN MILLER left); bare PEAK 59 →
  **48** (BELONG CLOTH CRUSH FOLK FORK GIRL LONG LUNG FLORA
  BERG FUNK left); bare VALLEY 84 → **68** (PACK PICK SCAN
  SIGN SKIN SPIN THEY TINY TRAY WONDER NACHOS SHIN KELP TIDY
  NAPS SPAN left); bare WAVE 102 → **93** (BRING CRASH JUDGE
  RANDOM NIMBUS STERN GAMBOL PRANK CLASH left); bare DUET 93 →
  **87** (JUICE RAINBOW SECTION TUESDAY WAITER SEALION left);
  bare CLUSTER 97 → **85** (JUNGLE THURSDAY KETCHUP CLOWNFISH
  MARSH WRANGLER PITCHFORK PATCHWORK MUNCH LADYBUG TROPHY
  MIRTH left); bare SANDWICH 34 → **32** (SPINIFEX WANDERER
  left); bare BRIDGE 75 → **72** (INTEND WHETHER WORKER left);
  bare TRIO 17 → **13** (GLOBAL REFORM WRITER FIREWORK left);
  bare STUMBLE 65 → **64** (ORBIT left); bare QUAD 22 → **20**
  (TORNADO SNOWMAN left). Bare STAIR 46, SLIDE 20, WEAVE 27,
  EDGE 32, GAP 31, DIP 48, SPAN 15, LEAP 30, BOOKEND 4
  unchanged; bare TAIL+DOUBLE-only 7 unchanged (COMPASS
  SNOWBALL SNOWFALL DISPELL MADNESS BADNESS GLADNESS). Bare
  VAULT 31 (see above). No word was removed; only the "bare"
  label moved, because VAULT is now a mechanic.
- Campaign 148 → **152 levels**: new Warrior (master WARRIOR,
  W...R, LINK+DOUBLE+DUET+BRIDGE+VAULT+theme), Mentor (MENTOR,
  M...R, LINK+VAULT+theme), Saturn (SATURN, S...N,
  LINK+VAULT+theme), Boxing (BOXING, B...G, LINK+VAULT+theme),
  all goal 14 / 240 s, slotted before Grand Forge (now level
  152, index 151); 4 new 40-word themes (warrior, mentor,
  saturn, boxing — all verified 40 unique, all in the
  dictionary, none over 9 letters). All level themes and masters
  verified in the dictionary.
- Badges 86 → **88**: + vault-smith (forge a VAULT word),
  vault-alley (forge 3 VAULT words in one round).
- Daily Forge masters 224 → **232**: + MASTER, WINTER, TURKEY,
  YOGURT, TEMPO, JUSTICE, GRACEFUL, FORMULA (all in the
  dictionary, all bare VAULT words; the other 23 bare VAULTs
  stay as spares). Today's daily master (2026-12-04) is
  **COFFEE**, verified in the browser play-test (dailyBest 789).
- **README stale figures fixed (from the v35 bundle agent's
  engine counts on the v35 dictionary, re-derived on the v36
  dictionary before use)**: BOOKEND split was "227 words, 43
  palindromes, 181 not" — wrong; it is 227 / 43 / **184**
  (227−43=184). The STUMBLE paragraph said "six ways a word's
  letters can move" — it is **seven** (STAIR/SLIDE/PEAK/VALLEY/
  WAVE/STUMBLE/DIP; the DIP paragraph already said seven).
  The TAIL breakdown is confirmed from the v36 dictionary's own
  census and now stated in the README: 193 total, by length
  3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9, and by ending letter
  L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1 — both breakdowns
  sum to 193.

### Layout — end screen, how-to, level-select
- **End screen, still balanced (no regression):** the stats
  lines are 3 lines (statLines() in render.js). Line A is 11
  counters (Theme…Choirs), line B is now 13 (Bookends…Vaults —
  "· Vaults N" joined line B), line C is 13 (Fuses…Misses).
  Measured in Chromium at 16px Arial with every counter set to
  10 (two digits; Arial digits are tabular, so 10 and 99 render
  at the same width): line A 922.1px, line B 1100.1px, line C
  1105.1px — all fit the 1280px canvas (worst margin 87px each
  side, on line C; v35's worst was 88px on line C). Line B grew
  1019 → 1100 with the 13th counter; line C is unchanged at
  ~1105. Re-shot and eyeballed: "LEVEL 152 — Grand Forge
  COMPLETE!", Score 1145, WORDSMITH +603, Chain ×8, "Spans 1 ·
  Leaps 1 · Vaults 0", all 42 staged badges, buttons (PLAY
  AGAIN / LEVELS / TITLE) fully visible with clearance.
- **How-to screen (49 lines, was 48):** the VAULT bullet was
  added after LEAP ("• VAULT — a word whose first and last
  letters are exactly five steps apart in the alphabet (BOXING,
  MASTER, WINTER) pays ×1.5; the ends vault five letters."); the
  scoring line now ends "…TRIO, STUMBLE, DIP, QUAD, SPAN, LEAP,
  VAULT each pay ×1.5; …"; the line step went 11.6 → 11.3px so
  the count grows by one without moving the tile row. Last
  baseline 138 + 48 × 11.3 = 680.4, tile row at 690 — ~9.6px
  clearance. Re-shot and eyeballed: all 49 lines legible, VAULT
  bullet + scoring line with VAULT, DAILY FORGE line clear of
  the tile row, BACK clear. Screenshot 239,817 B — only ~22 KB
  under the 256 KiB cap; watch it next version.
- **Level-select grid at 152 levels — re-compacted again:**
  with 152 levels the grid's 16th row would have sat under the
  BACK button again (the v35 fix only covered 148). Fix in
  render.js drawLevels: title y 70 → 66, subtitle 100 → 92,
  y0 106 → 100, card height 40 → 38, text offsets 8/15/22/29/36
  → 8/14/21/28/34. Last row now bottoms at 723, 13px clearance
  above the button; re-shot level-select verified all 152 cards
  visible (last row: 151 Boxing, 152 Grand Forge). A new level
  count can break the level-select screen — check the grid
  geometry after any level-count change.
- **Staged end scene level:** the end shot's `startRound` used
  hardcoded index 147, which was Grand Forge (level 148) in v35
  but is Active (level 144) in v36 — fixed to index 151 so the
  shot is "LEVEL 152 — Grand Forge COMPLETE!" again, matching
  the Legend badge ("Finish level 152, Grand Forge") and the
  finale framing. Staged stats gained `vaults: 0` and the stats
  line B gained "· Vaults N" as its 13th counter; the staged
  badge count stays 42 (no vault-smith — the staged chain holds
  no VAULT word; the count was verified against the actual list,
  not trusted).
- **Staged chain audit (engine) — CORRECTING v35's prose:**
  v35's VERIFICATION.md said the cover chain holds 0 LEAPs and
  the molten chain holds 2 LEAPs; both are wrong. Engine-audited
  on the v36 dictionary: the end chain holds exactly 1 LEAP
  (RAIN) and 0 VAULTs; the cover chain holds 1 LEAP (RAIN) and
  0 VAULTs; the molten chain holds 4 LEAPs (RAIN, TOP, POT,
  LEAP) and 0 VAULTs. Verify staged-chain counts with the
  engine, never trust prose — including this file's predecessors.
- **Legend badge text:** config.js said "Finish level 148,
  Grand Forge" — fixed to "Finish level 152, Grand Forge". The
  grant itself is index-based (`levelIndex === LEVELS.length -
  1`), so it was already correct; only the description was
  stale. Same character count, so the dossier size is unchanged
  by the fix.

### Dossier cap — no new lever needed
v35's dossier text measured **156,372 B** (7,468 B headroom).
Implementing VAULT and the new content cost a net +1,866 B, so
the final dossier text re-measured **158,238 B, 5,602 B
headroom, NO cut line** — measured on the FINAL code (after the
drawLevels fix; the fix changed only same-length numeric
literals, so the size is unchanged from the pre-fix
measurement). Every one of the 12 game files' heads AND tails
verified present in dossier.json text (index.html, audio.js,
config.js, detectors.js, engine.js, input.js, letters.js,
main.js, random.js, render.js, shots.js, words.js). README.md /
VERIFICATION.md are NOT in game/ so they don't count toward
the cap. screenshots/ holds exactly 4 files; the level-select
shot stays in devtools/.

### Tooling fixes (same traps as v11–v35)
- shots.cjs + soak.cjs + levelselect.cjs paths pointed at v35 —
  fixed to v36 before running.
- levelselect.cjs comment said 148-level grid (stale since v35)
  — updated to 152.
- **The play-test TENANT comment says 126** (the check is 258,
  authoritative) — pre-existing stale, out of VAULT's scope,
  left as-is; the play-test check is authoritative.
- **The DRY header says GLYPH 92** (the check is 138) —
  pre-existing stale, left as-is.
- **The TWIN-section intro comment still says COFFEE 193**
  (the v25–v27 value; COFFEE is 289 since v28) — pre-existing
  stale, out of VAULT's scope, left as-is; the play-test check
  (289) is authoritative. Do not "fix" it by hand without a
  replay.
- **The v29 note's CLOCK master figure (557) was stale** — the
  README's 586 is right (verified in-browser). The note, not the
  game, was wrong; no game change needed. (Repeated from v35;
  still true.)

## Bugs found this session
- **words.js dictionary edit duplicated the whole dictionary
  tail:** my edit pasted a multi-line block as new_text against
  a single-line old_text — the tool replaces only old_text, so
  the new content duplicated (dict read 6,481 tokens / 4,576
  unique). Repaired with `sed -i '23,31d'`; re-verified dict
  4,576 unique of 4,576, all themes decode correctly. Lesson:
  never paste a multi-line block as new_text when old_text is a
  single line — the tool replaces only old_text.
- **GLOBAL master check missed in the first play-test run:**
  run 1 finished 832 PASS + 1 FAIL — "GLOBAL master pays 529 —
  score=544". GLOBAL is a TRIO-level master and a VAULT word, so
  its master score rose 529 → 544; I had updated its single and
  alley but not its master check. The engine replay (544, in
  the exact play-test context) confirmed the game right and the
  check stale. Fixed the check (and its comment) to 544; runs 2
  and 3 pass 833/833. Lesson: when a new mechanic lands, audit
  EVERY scored mention — masters included, not just singles and
  alleys. The same sweep found five more old masters that are
  VAULT words (SAUCEPAN 571 → 606, RAINBOW 565 → 597,
  FIREWORK 606 → 659, RHYTHM 687 → 781, MYTH 605 → 657) —
  none of them is score-checked by the play-test, so they did
  not fail, but the README's TRIO bare list and the QUAD
  paragraph still cited two of them stale (FIREWORK as a bare
  TRIO, TORNADO as a bare QUAD) — fixed in the README audit.
- **v35 VERIFICATION staged-chain prose was wrong** (cover 0
  LEAPs, molten 2 LEAPs — true counts are 1 and 4; see Layout).
- **MEMORY.md background job rewrote the word-game paragraph
  with STALE figures a fourth time during the v36 build** (v26
  as "current candidate", COOKIE 110, MADAM 296, dossier
  163,442) — do NOT trust MEMORY.md's word-game paragraph;
  VERIFICATION.md on disk is the source of truth.

## Verification results
- **Analyze** (v36probe.mjs / v36themes.mjs / v36themes2.mjs /
  v36verify-words.mjs / v36census.mjs / v36vault-audit.mjs /
  v36bare.mjs / v36tail.mjs / v36replay.mjs / v36readme-audit.mjs
  / v36spot.mjs / v36measure.mjs): VAULT / PENTA / WOBBLE-A/B /
  ROLL-A/B / CREST census before committing (VAULT 271, 31 bare
  on the v35 dictionary, identical on v36); VAULT census 271 (31
  bare) with overlaps on the v36 dictionary; all 4 new themes
  verified (40 unique, in dict, ≤9 letters); all 4 new words
  verified missing first (by importing the module); all 8 new
  daily masters and all 4 new level masters in the dictionary;
  daily masters unique (232), level masters 152 unique of 152
  (DUP fixed); badge-id uniqueness (all 88 unique); full
  mechanic census (STAIR 150, SLIDE 95, PEAK 448, VALLEY 648,
  WAVE 1,183, WEAVE 895, DUET 879, UNISON 288, TWIN 35, DRY 33,
  QUINTET 17, CLUSTER 659, palindromes 43, DOUBLE 837, CHOIR
  47, BOOKEND 227, TAIL 193, SANDWICH 434, EDGE 401, GAP 414,
  BRIDGE 496, TRIO 360, STUMBLE 486, DIP 397, QUAD 210, SPAN
  289, LEAP 319, VAULT 271 — every drift from v35 reconciled
  word by word against the 4 new words; see the side-effects
  note above); bare lists re-derived (DOUBLE 52, STAIR 46,
  SLIDE 20, PEAK 48, VALLEY 68, WAVE 93, WEAVE 27, DUET 87,
  CLUSTER 85, BOOKEND 4, SANDWICH 32, EDGE 32, GAP 31, BRIDGE
  72, TRIO 13, STUMBLE 64, DIP 48, QUAD 20, SPAN 15, LEAP 30,
  VAULT 31, TAIL+DOUBLE-only 7); BOOKEND split re-derived
  (227 / 43 / 184); TAIL breakdown re-derived from the v36
  dictionary (by length 3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9;
  by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1; both
  sum to 193); README bare lists + totals + score mentions
  re-verified against the fresh census and replay scores
  (v36readme-audit.mjs + a stale-figure grep: **0 stale
  figures**); how-to line count (49); end-screen stats lines
  measured in Chromium (all fit at two-digit counters, worst
  margin 87px/side); staged chains audited (end 0 VAULTs / 1
  LEAP, cover 0 / 1, molten 0 / 4). ALL PASS, exit 0.
- **VAULT scores** (v36replay.mjs): all changed play-test
  sequences re-derived through the engine (see "Engine-verified
  scores" above); 26+ control replays matched v35 exactly. The
  RHYTHM/MYTH v35 "before" values were verified by replaying
  the v35 engine itself (687 / 605), not by hand.
- **Play-test** (devtools/playtest.cjs, in Chromium against
  http://localhost:8081): **ALL PASS, 833 checks, exit 0** — run
  TWICE on the final game code: run 2 (ALL PASS 833/833, after
  the GLOBAL master fix) and run 3 (ALL PASS 833/833, exit 0).
  Run 1 (before the fix) was 832 PASS + 1 FAIL (GLOBAL master
  529 stale — see Bugs). 833 = v35's 806 + 27 new (8 new-level
  content checks, 1 GLOBAL vaults check, 1 FUSE-alley vaults
  check, 9 VAULT single/alley checks, 8 VAULT master checks).
  No console, page or request errors in any run.
- **Soak** (devtools/soak.cjs, re-run on the final code): score
  376, forged 6, level-done, 0 errors, 0 redraws. **SOAK PASS.**
- **Screenshots** (devtools/shots.cjs + levelselect.cjs): all 4
  under 256 KiB — cover 105,086 B (Badges 0/88, TENANT preview
  377 pts), how-to 239,817 B (49 lines, VAULT bullet + scoring
  line, DAILY FORGE clears tile row), molten 114,893 B (MOLTEN
  18s, score 742, chain shows TOP/POT/LEAP with LEAP tags), end
  158,909 B ("LEVEL 152 — Grand Forge COMPLETE!", Score 1145,
  "Spans 1 · Leaps 1 · Vaults 0", "Legend — Finish level 152",
  42 badges). Level-select re-shot after the grid fix: all 152
  cards visible (last row: 151 Boxing, 152 Grand Forge). All
  eyeballed.
- **Determinism**: dossier.json byte-identical across two
  MAKEFUN_OUTPUT_DIR runs (986,516 B each), exit 0 both times;
  fresh-dir exit 0.
- **Dossier** (final code): text **158,238 / 163,840 B (5,602 B
  headroom)**, measured in BYTES via Buffer.byteLength; all 12
  game files' heads AND tails present; 4 screenshots in output.

## Verdict
**v36 is BETTER than v35.** One new mechanic (VAULT, extending
the positional family to six members BOOKEND 0 / EDGE 1 / GAP 2 /
SPAN 3 / LEAP 4 / VAULT 5), +4 dictionary words (4,572 → 4,576),
+4 campaign levels (148 → 152), +2 badges (86 → 88), +8 Daily
Forge masters (224 → 232), daily master COFFEE 789, and two real
fixes: the pre-existing DUP MASTER is gone (152 unique masters
of 152 — VENTURE replaces ADVENTURE on the Adventure level) and
three stale README figures are corrected (BOOKEND 184 not 181,
STUMBLE seven ways not six, TAIL breakdown confirmed at 193).
All final gates pass on the final code: play-test ALL PASS
833/833 (twice), soak PASS, determinism byte-identical,
fresh-dir exit 0, dossier 158,238 / 163,840 B. Ready for bundle;
do NOT bundle, push, upload or submit from this session.
