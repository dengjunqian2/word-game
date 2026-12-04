# LEXIFORGE v38 — Verification

Built 2026-12-04 from a copy of v37 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v37

### New mechanic — CREST (×1.5, stacks)
A forged word whose letters **rise, fall, rise, then fall again**
(CUSTOM, EMBARK, ORANGE, DRAGON — exactly three direction changes,
the first an ascent, with no flat adjacent pair) pays ×1.5. The
dictionary holds **380 CREST words** (8.3%; by length 5:128, 6:130,
7:82, 8:32, 9:8 — counted on the v38 dictionary; 376 on the v37
dictionary, +4 from the new words). Engine-counted overlaps on the
v38 dictionary (CREST ∩ each intrinsic tag): WAVE 128, DUET 83,
BRIDGE 61, CLUSTER 54, LEAP 53, GAP 54, SANDWICH 48, BOOKEND 45,
EDGE 40, WEAVE 37, TRIO 35, QUAD 34, SPAN 30, VAULT 17, CHOIR 14,
MIRROR 2, DRY 3, QUINTET 3, DOUBLE 0, STAIR 0, SLIDE 0, PEAK 0,
VALLEY 0, UNISON 0, TWIN 0, TAIL 0, STUMBLE 0, DIP 0, TROUGH 0.
**20 CREST-and-nothing-else ("bare") words** (CUSTOM EMBARK GOVERN
ORANGE PROFILE PROMISE PUBLIC STABLE SURFING DRAGON ABOLISH CONFIRM
SUPERB ORGANIC CHIPMUNK RUSTIC ACTING INLETS BISMUTH ORACLE).
CREST is TROUGH's rise-first twin and completes the three-change
pair; it is disjoint from TROUGH (first direction differs), STUMBLE,
DIP, PEAK and VALLEY (change count differs). Chosen over RIDGE (601
total, 46 bare — but 383 of 601 are STUMBLE words; RIDGE swallows
STUMBLE whole), GULLY (512 total, 32 bare — 360 of 512 are DIP words;
same problem), WOBBLE4U 220/15, WOBBLE4D 210/14, SIX 231/9, PENTA
80/3, SUMMIT 182/11, BASIN 272/10. Detector `isCrestWord` in
detectors.js, verified 0 diffs against an independent strict probe on
all 4,584 words.

### Dictionary: 4,584 words (was 4,580)
Four added, all CREST, all verified missing from the dictionary first,
all real English, ≤9 letters: **CROWNED** (EDGE+CREST), **BRONZED**
(GAP+CREST), **ORACLE** (bare CREST), **HYDRA** (WAVE+CLUSTER+CREST).
Appended at the end of the literal (v36/v37 convention — appending
avoids re-encoding all themes).

### Campaign: 160 levels (was 156)
New levels 156–159 (indices 155–158) before Grand Forge (now level
160 / index 159): **Dragon** (master DRAGON), **Chipmunk** (CHIPMUNK),
**Surfing** (SURFING), **Orange** (ORANGE). All four masters are bare
CREST words. 160 unique level masters of 160. 4 new 40-word themes
(dragon, chipmunk, surfing, orange), each verified 40 unique, in dict,
≤9 letters, round-trip identical through base-36 encoding; each theme
includes its master word as word #1.

### Badges: 92 (was 90)
New: crest-smith, crest-alley.

### Daily Forge masters: 248 (was 240)
New: CUSTOM, EMBARK, GOVERN, PROFILE, PROMISE, PUBLIC, STABLE,
SUPERB (all bare CREST). Daily master for 2026-12-04 changes: doy
338 % 248 = 90 → **VENUS** (was AGREE at 338 % 240 = 98). Daily
master VENUS forges for **535** (MASTER+LINK+WEAVE+SPAN); dailyBest
535.

## Census (engine-counted, v38 dictionary)

| Mechanic | Total | Bare | v37 total | v37 bare |
|---|---|---|---|---|
| DOUBLE | 838 | 52 | 838 | 52 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 46 | 150 | 46 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 448 | 48 | 448 | 48 |
| VALLEY | 648 | 68 | 648 | 68 |
| WAVE | 1,186 | 45 | 1,185 | 83 |
| WEAVE | 896 | 23 | 896 | 24 |
| DUET | 879 | 64 | 879 | 73 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 662 | 62 | 661 | 76 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 227 | 2 | 227 | 4 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 434 | 24 | 434 | 26 |
| EDGE | 402 | 11 | 401 | 18 |
| GAP | 415 | 7 | 414 | 14 |
| BRIDGE | 496 | 43 | 496 | 50 |
| TRIO | 360 | 8 | 360 | 9 |
| STUMBLE | 488 | 64 | 488 | 64 |
| DIP | 397 | 48 | 397 | 48 |
| QUAD | 210 | 18 | 210 | 19 |
| SPAN | 289 | 9 | 289 | 14 |
| LEAP | 319 | 11 | 319 | 22 |
| VAULT | 272 | 10 | 272 | 16 |
| TROUGH | 530 | 38 | 530 | 38 |
| CREST | 380 | 20 | — | — |

Census deltas reconciled: CREST +380 (376 on the v37 dict + 4 new
words); WAVE +1 (HYDRA); CLUSTER +1 (HYDRA — H-Y-D-R is a
four-consonant run); EDGE +1 (CROWNED); GAP +1 (BRONZED). Everything
else unchanged. BOOKEND split: 227 total / 43 palindromes / 184
non-palindromes. TAIL: 193 (by length 3:12, 4:61, 5:45, 6:14, 7:23,
8:29, 9:9; by ending L:80, S:66, E:18, F:15, O:6, Z:5, D:2, G:1).
TAIL+DOUBLE-only: 7 (COMPASS, SNOWBALL, SNOWFALL, DISPELL, MADNESS,
BADNESS, GLADNESS), unchanged.

Bare-list leavers (every leaver engine-verified a CREST word):
- WAVE 83→45 (38 leavers — all five-letter zigzags starting with an
  ascent, which are CREST by construction).
- DUET 73→64 (9), CLUSTER 76→62 (14), BOOKEND 4→2 (ALGEBRA, GLOWING),
  SANDWICH 26→24 (MORNING, PROBABLE), EDGE 18→11 (7), GAP 14→7 (7),
  BRIDGE 50→43 (7), TRIO 9→8 (PRECISE), QUAD 19→18 (NOTHING), SPAN
  14→9 (5), LEAP 22→11 (11), VAULT 16→10 (6), WEAVE 24→23 (LOCATE).
- Unchanged: DOUBLE, STAIR, SLIDE, PEAK, VALLEY, STUMBLE, DIP, TROUGH.

Paragraph totals in the README were all re-derived from this census,
not copied from v37's prose (v37's prose carried three stale totals
its bundle prompt fixed — WEAVE 895→896, CLUSTER 659→661, STUMBLE
486→488). v38 corrections: CLUSTER 661→662, EDGE 401→402, GAP
414→415; WEAVE 896 and STUMBLE 488 confirmed correct in v37's README.

## Changed scores (engine-replayed; v37 → v38)

Singles (fresh round, anchor = first letter):
- CUSTOM 33 (LINK+CREST), ORANGE 23 (LINK+CREST).
- ACTIVE 36→54, ADVENTURE 83→125 (QUAD paragraph single),
  BOXING 52→78, BRIDGE 33→49, EUNOIA 66→99, GORGEOUS 133→199,
  QUEUE 138→207.
- Unchanged controls, replayed: COOKIE 165, COFFEE 289, COMMITTEE 271,
  SUCCESS 501, FOOTBALL 144, ACCESS 92, LIAISON 103.

Alleys (per-word gains; totals are sums):
- CREST (new): INLETS 20 → STABLE 32 → EMBARK 66, total 118.
- BOOKEND: CLASSIC 99 → CLINIC 178→266 → CRITIC 211→317, total 488→682.
- SANDWICH: POP 239 → PAPA 85 → ALARM 44→66 → MOM 404, total 772→794.
- GAP: CABLE 26 → CHARGE 29→43 → ROCKET 47, total 102→116.
- BRIDGE: ALWAYS 39→59 → COSMOS 36 → DISTANT 35, total 110→130.
- SPAN: BADGE 26 → BRIDGE 24→36 → EPOCH 42, total 92→104.
- LEAP: ADVICE 39 → EULOGIA 118 → ACTIVE 52→78, total 209→235.
- QUAD: ADVENTURE 83→125 → REPLACE 44 → VEHICLE 43, total 170→212.
- CHOIR: BEAUTIFUL 135 → LIAISON 103 → ANXIOUS 60→91, total 298→329.
- QUINTET: EDUCATION 77 → EUNOIA 48→73 → FACETIOUS 108, total 233→258.
- ANAGRAM sequence: LISTEN 29 → SILENT 61 → ENLIST 77 → INLETS 94→102
  (INLETS gain 17→25).

Masters:
- New: DRAGON 539, CHIPMUNK 624, SURFING 559, ORANGE 534.
- Changed: ACTIVE 554→581, ADVENTURE (Travel) 625→688, ALARM 546→569,
  ALWAYS 559→588, BOXING 578→617, BRIDGE 549→573, CUPCAKE 638→707,
  CURIOUS 573→609, EUNOIA 599→649, GORGEOUS 633→699, PRECIOUS 606→659.
- Unchanged (replayed or play-test-passed): BASKET 559, CARPET 549,
  JACKET 593, MELODY 559, WARRIOR 652, MENTOR 559, SATURN 529,
  CIVIC 1300, CLOCK 586, WORDSMITH 577.

### RAINBOW and RHYTHM — corrected v37 master scores

RAINBOW (Summit master, level 19) and RHYTHM (Rhythm master, level 84)
are TROUGH words whose v36 master scores (597 / 781) were quoted in
prose but never verified for v37. Replayed as masters on the **v37
engine**: RAINBOW **646** (MASTER+THEME+LINK+DUET+VAULT+TROUGH),
RHYTHM **921** (MASTER+THEME+LINK+DRY+CLUSTER+BRIDGE+VAULT+TROUGH).
Cross-checked on the v38 engine: identical (646 / 921) — neither word
is a CREST word, so CREST does not move them. The README now carries
646 / 921 in the TROUGH paragraph; the v36 figures 597 / 781 were
stale and are not used anywhere.

## Verification gates

- Play-test: **883 checks** (858 v37 + 25 new: 3 structural counts, 8
  new-level checks, 14 CREST checks). Run 1: 36 failures, all
  CREST-affected expectations, each re-derived by node replay under the
  play-test's exact conditions (or taken from the browser run's own
  engine values, cross-checked by replay) before updating the check.
  Run 2: **883/883 ALL PASS**. Run 3 (after the how-to step change
  below): **883/883 ALL PASS**. Run 4 (second run on the final code):
  **883/883 ALL PASS**.
- Soak: **PASS** (final screen level-done, score 234, forged 6, chain 6,
  redraws 0, errors none).
- Determinism: dossier.json **byte-identical** across two main.ts runs.
- Fresh-dir: main.ts in a fresh copy exits **0**.

### Dossier cap — fits, no lever needed
v37's dossier text measured 160,920 B (2,920 B headroom). CREST cost
2,220 B: the final dossier text re-measured **163,140 / 163,840 B
(700 B headroom)**. All 12 game files' heads AND tails verified present
in the dossier text (index.html, audio, config, detectors, engine,
input, letters, main, random, render, shots, words). No compression
lever was applied.

### End screen — no regression
"LEVEL 160 — Grand Forge COMPLETE!", Score 1145, 44 staged badges
(counted from the list in shots.js, not claimed). Stat lines at 16px
Arial, centered at 640: A staged 907.0px / two-digit 1004.8px
(137.6px/side margin); B staged 1070.1px / two-digit 1194.7px
(**42.7px/side, worst — unchanged from v37**); C staged 989.4px /
two-digit 1105.1px (87.5px/side). Line A grew 922.1→1004.8 at
two-digit counters (12th counter added) and still clears by
137.6px/side. Staged stats: Crests 0 (no CREST word in the staged
chain), Troughs 3, Vaults 0. No crest badges in the staged list.

### How-to — 51 lines, step shrunk
The CREST bullet makes 51 lines (was 50). The scoring line with CREST
measures 1266.8px right edge (13.2px margin) at 12px Arial — fits.
The last baseline sat 2px above the tile row at step 11.0 (688 vs
690), so the step was shrunk to **10.8** (last baseline 678, 12px
gap); re-shot and eyeballed. How-to 243,233 B, under the 256 KiB cap.

### Screenshots
Cover 106,073 B, how-to 243,233 B, molten 114,918 B, end 165,685 B —
all under 256 KiB. Cover worth line intact (all 8 tags, no clip — the
v37 shrink-to-fit holds; TENANT is not a CREST word, so the cover
gains no tag). Level-select (devtools/, extra): 160 cards, all
visible, last row (151 Boxing … 160 Grand Forge) clear of BACK.

## Bugs, traps and fixes

- **Probe trap (dictionary split)**: the first probe used
  `DICTIONARY_WORDS.split(' ')` — the literal has line breaks with
  2-space indentation, so 21 words at line ends carried a trailing
  "\n" (e.g. "BRIDGE\n"), corrupting counts. The real code splits with
  `/\s+/` (letters.js line 5, words.js line 30). Fixed the probe; the
  corrected counts are the ones above. Lesson: always split with /\s+/.
- **Stale server trap**: killed any server on port 8081 before the
  play-test and curl-verified the served game shows "160 themed levels"
  and CREST_MULTIPLIER before running (v37 lesson).
- **Level-index miscount (mine)**: my first play-test edit mapped the
  four new levels one off (level 157 = Dragon) — the real mapping is
  level 156 = Dragon, 157 = Chipmunk, 158 = Surfing, 159 = Orange,
  160 = Grand Forge (config.js verified: 160 levels, Grand Forge index
  159). Caught by re-reading config.js before running; fixed.
- **Hand-counting errors (mine)**: I misjudged CREST status by hand for
  EPOCH (2 changes, not CREST), SPRING (4 changes, not CREST) and
  ANXIOUS (3 changes, CREST). All three were corrected by the engine
  audit (v38wordaudit.mjs) and the play-test, which is authoritative.
  Never hand-derive a mechanic claim — run it through the detector.
- **ANAGRAM comment hand-math**: the play-test comment said INLETS = 17
  (total 94); the engine says 25 (total 102) with CREST. Comment and
  check updated from the replay.

## Verdict

**v38 is BETTER than v37.** More content on every axis (160 vs 156
levels, 4,584 vs 4,580 words, 92 vs 90 badges, 248 vs 240 daily
masters), a new mechanic with 380 words / 20 bare, 883 play-test
checks, soak/determinism/fresh-dir all pass, dossier fits with 700 B
headroom, and every CREST-affected score in the README was re-derived
from the engine (plus two stale v36 master figures, RAINBOW 597 and
RHYTHM 781, corrected to 646 and 921 by v37-engine replay). No
compression lever was needed; the only layout change was the how-to
step 11.0→10.8. Ready for bundle/push; the bundle upload waits until
near the Dec 7 04:00 signing (links expire ~48h).
