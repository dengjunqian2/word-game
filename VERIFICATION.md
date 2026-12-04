# LEXIFORGE v39 — Verification

Built 2026-12-04 from a copy of v38 (no .git). NOT pushed, NOT bundled, NOT submitted.

## What changed vs v38

### New mechanic — RAVINE (×1.5, stacks)
A forged word whose letters **fall, rise, fall, rise, then fall
again** (LEXIFORGE, MISTAKE, TSUNAMI, VINTAGE — exactly four
direction changes, the first a descent, with no flat adjacent pair)
pays ×1.5. The dictionary holds **214 RAVINE words** (4.7%; by length
6:83, 7:82, 8:31, 9:18 — counted on the v39 dictionary; 210 on the
v38 dictionary, +4 from the new words). Engine-counted overlaps on
the v39 dictionary (RAVINE ∩ each intrinsic tag): WAVE 83, DUET 55,
SANDWICH 47, CLUSTER 42, WEAVE 37, TRIO 33, BRIDGE 25, QUAD 23,
SPAN 17, EDGE 13, GAP 13, VAULT 13, BOOKEND 10, CHOIR 9, QUINTET 2,
DRY 1, DOUBLE 0, MIRROR 0, STAIR 0, SLIDE 0, PEAK 0, VALLEY 0,
UNISON 0, TWIN 0, TAIL 0, STUMBLE 0, DIP 0, TROUGH 0, CREST 0.
**14 RAVINE-and-nothing-else ("bare") words** (HARMONICA HAZELNUT
LEXIFORGE MELTING MISTAKE ROBUSTA SAPLING SARDINE SIDEWALK SKATING
TSUNAMI VIBRATO VINTAGE WONDERFUL). RAVINE is the fall-first twin of
RANGE (v40, rise-first) and completes the four-change pair; it is
disjoint from TROUGH and CREST (change count differs), STUMBLE, DIP,
PEAK and VALLEY. Every 6-letter WAVE is a RAVINE too (four changes
on five steps is forced alternation) — that is why WAVE's bare list
falls from 45 to 27 and 210 old words gain a RAVINE tag. Chosen over
RANGE (220 total, 15 bare — saved for v40, rise-first alternation),
C5U 109/4, C5D 94/2, DIFF6 231/6, GAP5 80/3 (strict: the five
between-letters must differ from the repeated one), RIDGE (swallows
STUMBLE whole), GULLY (swallows DIP whole), CREST strict 376/19, SIX
230/12, PENTA 80/3, TERRACE/SHELF/ASCRUN/DESCRUN/HEADDOUBLE (all
≤50, most 0 bare), WOBBLE-A 167/8, WOBBLE-B 1,742 degenerate, ROLL-A
161/6, ROLL-B 1,633 degenerate — all re-counted on the v38/v39
dictionaries before rejecting. Detector `isRavineWord` in
detectors.js, verified 0 diffs against an independent strict probe on
all 4,588 words.

### Dictionary: 4,588 words (was 4,584)
Four added, all RAVINE, all verified missing from the dictionary
first, all real English, ≤9 letters: **PANINI**
(WAVE+WEAVE+SANDWICH+RAVINE), **TAMALE**
(WAVE+WEAVE+SANDWICH+RAVINE), **TOSTADA**
(SANDWICH+BRIDGE+RAVINE), **SALAMI**
(WAVE+WEAVE+SANDWICH+RAVINE). Appended at the end of the literal
(v36/v37/v38 convention — appending avoids re-encoding all themes).

### Campaign: 164 levels (was 160)
New levels 160–163 (indices 159–162) before Grand Forge (now level
164 / index 163): **Tsunami** (master TSUNAMI), **Skating**
(SKATING), **Sidewalk** (SIDEWALK), **Vintage** (VINTAGE). All four
masters are bare RAVINE words. 164 unique level masters of 164. 4
new 40-word themes (tsunami, skating, sidewalk, vintage), each
verified 40 unique, in dict, ≤9 letters, round-trip identical
through base-36 encoding; each theme includes its master word as
word #1. Three theme words were missing from the dictionary and
replaced before encoding: breaker→crash, undertow→tempest
(tsunami); rink→arena, twirl→twist, puck→score, practice→drill
(skating); pavement→path, curb→edge, walker→hiker (sidewalk);
retro→old (vintage).

### Badges: 94 (was 92)
New: ravine-smith, ravine-alley.

### Daily Forge masters: 256 (was 248)
New: LEXIFORGE, MISTAKE, HAZELNUT, WONDERFUL, HARMONICA, VIBRATO,
MELTING, SAPLING (all bare RAVINE). Daily master for 2026-12-04
changes: doy 338 % 256 = 82 → **RIVER** (was VENUS at 338 % 248 =
90). RIVER is not a RAVINE word, so the daily score is unchanged;
dailyBest 737.

## Census (engine-counted, v39 dictionary)

| Mechanic | Total | Bare | v38 total | v38 bare |
|---|---|---|---|---|
| DOUBLE | 838 | 52 | 838 | 52 |
| MIRROR | 43 | 0 | 43 | 0 |
| STAIR | 150 | 46 | 150 | 46 |
| SLIDE | 95 | 20 | 95 | 20 |
| PEAK | 448 | 48 | 448 | 48 |
| VALLEY | 648 | 68 | 648 | 68 |
| WAVE | 1,189 | 27 | 1,186 | 45 |
| WEAVE | 899 | 20 | 896 | 23 |
| DUET | 879 | 58 | 879 | 64 |
| UNISON | 288 | 0 | 288 | 0 |
| TWIN | 35 | 0 | 35 | 0 |
| DRY | 34 | 0 | 34 | 0 |
| QUINTET | 17 | 0 | 17 | 0 |
| CLUSTER | 662 | 55 | 662 | 62 |
| CHOIR | 47 | 0 | 47 | 0 |
| BOOKEND | 227 | 0 | 227 | 2 |
| TAIL | 193 | 0 | 193 | 0 |
| SANDWICH | 438 | 20 | 434 | 24 |
| EDGE | 402 | 10 | 402 | 11 |
| GAP | 415 | 6 | 415 | 7 |
| BRIDGE | 497 | 38 | 496 | 43 |
| TRIO | 360 | 8 | 360 | 8 |
| STUMBLE | 488 | 64 | 488 | 64 |
| DIP | 397 | 48 | 397 | 48 |
| QUAD | 210 | 12 | 210 | 18 |
| SPAN | 289 | 7 | 289 | 9 |
| LEAP | 319 | 10 | 319 | 11 |
| VAULT | 272 | 9 | 272 | 10 |
| TROUGH | 530 | 38 | 530 | 38 |
| CREST | 380 | 20 | 380 | 20 |
| RAVINE | 214 | 14 | — | — |

Census deltas reconciled: RAVINE +214 (210 on the v38 dict + 4 new
words); WAVE +3 (PANINI, TAMALE, SALAMI); WEAVE +3 (same three);
SANDWICH +4 (all four new words); BRIDGE +1 (TOSTADA — T...T with
two letters between). Everything else unchanged. BOOKEND split: 227
total / 43 palindromes / 184 non-palindromes. TAIL: 193 (by length
3:12, 4:61, 5:45, 6:14, 7:23, 8:29, 9:9; by ending L:80, S:66, E:18,
F:15, O:6, Z:5, D:2, G:1). TAIL+DOUBLE-only: 7 (COMPASS, SNOWBALL,
SNOWFALL, DISPELL, MADNESS, BADNESS, GLADNESS), unchanged.

Bare-list leavers (every leaver engine-verified a RAVINE word):
- WAVE 45→27 (18 leavers — all six-letter WAVEs, which are RAVINEs
  by forced alternation: CAVERN, FALCON, LIZARD, METHOD, OCTAVE,
  RELISH, REMIND, ROWING, SELDOM, SEWING, TRUDGE, UMPIRE, WAVING,
  WAXING, WISDOM, WIZARD, ZENITH, ZIRCON).
- WEAVE 23→20 (CAPITOL, CAREFUL, HEXAGON), DUET 64→58 (BASTION,
  FASHION, LEOPARD, ROAMING, THOUSAND, TRAPEZOID), CLUSTER 62→55
  (NESTLING, RHYOLITE, SHORTCAKE, SPARKLE, SPINDLE, WISHBONE,
  WRESTLING), BOOKEND 2→0 (ECLIPSE, MIDTERM — the last two bare
  BOOKENDs; no word is BOOKEND-and-nothing-else any more),
  SANDWICH 24→20 (MALACHITE, TRAPEZE, VISIBLE, WARNING), EDGE
  11→10 (RHOMBUS), GAP 7→6 (CAPSIZE), BRIDGE 43→38 (BADMINTON,
  OBSERVE, PANCAKE, SHEPHERD, UNIVERSE), QUAD 18→12 (KEYHOLE,
  NESTING, RESOLVE, SPANISH, VEHICLE, WELCOME), SPAN 9→7 (NETWORK,
  PLATINUM), LEAP 11→10 (ECHIDNA), VAULT 10→9 (CATFISH).
- Unchanged: DOUBLE, MIRROR, STAIR, SLIDE, PEAK, VALLEY, UNISON,
  TWIN, DRY, QUINTET, CHOIR, TAIL, TRIO, STUMBLE, DIP, TROUGH,
  CREST.

Paragraph totals in the README were all re-derived from this census,
not copied from v38's prose. v39 corrections: WEAVE 896→899,
SANDWICH 434→438, BRIDGE 496→497; bare lists re-derived for WAVE,
WEAVE, DUET, CLUSTER, BOOKEND, SANDWICH, EDGE, GAP, BRIDGE, QUAD,
SPAN, LEAP, VAULT. Also fixed in the README: the bounty-page link
was plain text — it is now a real Markdown link (`See [the bounty
page](https://make.fun/bounty/...)`), which the make.fun checker
requires (news-image v6 was refused for a plain-text URL).

## Changed scores (engine-replayed; v38 → v39)

Singles (fresh round, anchor = first letter):
- MISTAKE 47 (LINK+RAVINE), TSUNAMI 32 (LINK+RAVINE).
- FACETIOUS 135→202, SPRING 44→66, VEHICLE 54→81.
- Unchanged controls, replayed and play-test-passed: COOKIE 165,
  COFFEE 289, COMMITTEE 271, SUCCESS 501, FOOTBALL 144, ACCESS 92,
  LIAISON 103, MADAM 666, LEVEL 533, TENANT FUSE 377 (cover-scene
  565), THREAT 654, TRYST 355, SAUCE 69.

Alleys (per-word gains; totals are sums):
- RAVINE (new): MISTAKE 47 → WONDERFUL 50 → LEXIFORGE 103, total 200.
- QUINTET: EDUCATION 77 → EUNOIA 73 → FACETIOUS 108→162, total
  258→312.
- QUAD: ADVENTURE 125 → REPLACE 44 → VEHICLE 43→65, total 212→234.
- All other alleys unchanged (replayed or play-test-passed).

Masters:
- New: TSUNAMI 549, SKATING 565, SIDEWALK 595, VINTAGE 559.
- Changed: FACETIOUS 702→803, SPRING 544→566, DAMAGE 610→665,
  POTATO 698→797, VEHICLE 581→622, NETWORK 576→613.
- Unchanged (replayed or play-test-passed): BASKET 559, CARPET 549,
  JACKET 593, MELODY 559, DRAGON 539, CHIPMUNK 624, SURFING 559,
  ORANGE 534, WARRIOR 652, MENTOR 559, SATURN 529, BOXING 617,
  RAINBOW 646, RHYTHM 921, CIVIC 1300, CLOCK 586, WORDSMITH 577.

Only 6 of the 194 words forged in the play-test gain a RAVINE tag
(DAMAGE, FACETIOUS, NETWORK, POTATO, SPRING, VEHICLE); every other
play-test score is unchanged, which is why run 1 had only the 6
level-label failures below and no score failures.

## Verification gates

- Play-test: **908 checks** (883 v38 + 25 new: 8 new-level checks
  (levels 160–163) and 17 RAVINE checks; the 2 Grand Forge checks
  moved from level 160 to 164, and the 3 count checks were updated in
  place). Run
  1: **900 PASS, 6 FAIL** — all six were my level-label error (levels
  160–163 mislabeled one off: Tsunami is level 160, not 161), no
  score failures; every replay-updated score passed on the first run.
  Run 2 (after the label fix, on the final code): **908/908 ALL
  PASS**, exit 0, no console/page/request errors. Daily master RIVER,
  dailyBest 737.
- Soak: **PASS** (final screen level-done, score 291, forged 6,
  chain 6, redraws 0, errors none).
- Determinism: dossier.json **byte-identical** across two main.ts
  runs.
- Fresh-dir: main.ts in a fresh copy exits **0**.

### Dossier cap — fits, with two levers
v38's dossier text measured 163,140 B (700 B headroom). The RAVINE
mechanic + 4 levels + 4 themes + 4 dictionary words cost ~1,958 B,
so two compression levers were applied first, each deep-compare
verified byte-identical against v38:
- **BADGES name-derivation (~1,450 B):** badge display names now
  derive from the id (title-cased segments, 'of' lowercase, a
  numeric segment takes 'of' before it: 'chain-5' → 'Chain of 5',
  'hall-of-mirrors' → 'Hall of Mirrors'); 70 rows became `[id]`, 22
  custom-desc rows became `[id, desc]`. All 92 badges deep-compare
  identical.
- **LEVELS theme-default (~1,330 B):** the theme is omitted when it
  equals the lowercase level name; only 7 rows keep an explicit
  theme (First Light→everyday, Master Forge→mixed, Summit→sky,
  Sweetshop→sweets, Playground→play, Misspell→spell, Grand
  Forge→mixed). All 160 levels deep-compare identical.
After the levers the dossier measured 161,430 B; after the RAVINE
work the final dossier text re-measured **163,690 / 163,840 B (150 B
headroom)**. All 12 game files' heads AND tails verified present in
the dossier text (index.html, audio, config, detectors, engine,
input, letters, main, random, render, shots, words). Headroom is now
150 B: the next version will need another lever or a smaller change.

### End screen — no regression
"LEVEL 164 — Grand Forge COMPLETE!", Score 1145, 44 staged badges
(counted from the list in shots.js, not claimed). Stat lines at 16px
Arial, centered at 640: A staged 992.3px / two-digit 1099.1px
(90.4px/side margin — grew from 907.0px staged / 1004.8px two-digit
by the new '· Ravines' counter, still clears); B staged 1070.1px /
two-digit 1194.7px
(**42.7px/side, worst — unchanged from v38**); C staged 989.4px /
two-digit 1105.1px (87.5px/side). Staged stats: Ravines 0 (no RAVINE
word in the staged chain, engine-audited), Crests 0, Troughs 3
(MADAM, TRYST, TENANT), Vaults 0. No ravine badges in the staged
list. The staged chain was re-audited against the v39 engine: no
word in it is a RAVINE.

### How-to — 53 lines, step shrunk
The RAVINE bullet plus the split scoring line make 53 lines (was
51). The second scoring line would have overflowed at 12px Arial
(v38: 1266.8px right edge, 13.2px margin), so it was split in two:
'TWIN … VAULT each pay ×1.5;' (975.9px right edge) and 'TROUGH,
CREST, RAVINE each pay ×1.5; Master Word +500, ends the level.'
(507.1px). The RAVINE bullet measures 1001.5px right edge. At step 10.8 the last
baseline would have been 699.6, 9.6px past the tile row at 690, so
the step was shrunk to **10.4** (last baseline 678.8, 11.2px gap);
re-shot and eyeballed. How-to 241,893 B, under the 256 KiB cap.

### Screenshots
Cover 106,062 B, how-to 241,893 B, molten 114,890 B, end 166,122 B —
all under 256 KiB. Cover worth line intact (TENANT is not a RAVINE
word, so the cover gains no tag; still 8 tags, no clip). Molten
scene intact (no RAVINE word in the molten chain). Level-select
(devtools/, extra): 164 cards, all visible, last row (161 Skating …
164 Grand Forge) clear of BACK.

## Bugs, traps and fixes

- **Probe trap (dictionary split)**: same as v38 — split with /\s+/,
  never split(' ').
- **Stale server trap**: the first play-test run's server died with
  its exec session (SIGTERM) and /tmp was wiped between turns; the
  server was restarted as a tracked background process and
  curl-verified ("164 themed levels", RAVINE_MULTIPLIER) before the
  re-run. Play-test logs now go to the version dir, not /tmp.
- **Level-index miscount (mine)**: my first play-test edit mapped
  the four new levels one off (level 161 = Tsunami) — the real
  mapping is level 160 = Tsunami, 161 = Skating, 162 = Sidewalk,
  163 = Vintage, 164 = Grand Forge (config.js verified: 164 levels,
  Grand Forge index 163). Caught by run 1's 6 failures; fixed.
- **Hand-counting errors (mine)**: I misjudged RAVINE status by hand
  for SKATING (it IS a RAVINE — K→A is a descent, not an ascent),
  SIDEWALK (it IS a RAVINE — S→I and I→D are both descents),
  WINTER (it is NOT a RAVINE — I→N and N→T are both ascents, 3
  changes = TROUGH), and MISTAKE's letter trace (S→T rises, not
  falls). All corrected by the detector and the play-test, which is
  authoritative. Never hand-derive a mechanic claim — run it through
  the detector.
- **Theme words missing from the dictionary (mine)**: the drafted
  theme lists contained 10 words not in the dictionary (breaker,
  undertow, rink, twirl, puck, practice, pavement, curb, walker,
  retro). All replaced with in-dictionary words before encoding;
  the theme builder validates every word (in dict, ≤9 letters,
  unique, 40 words) and throws on the first miss.
- **Stale quintet/quad alley comments**: the v38 play-test comments
  carried wrong per-word numbers (EUNOIA 48, should be 73;
  ADVENTURE 83 / REPLACE 127 / VEHICLE 170, should be 125 / 44 /
  43). Corrected to the replay-verified values (and the v39 values:
  FACETIOUS 162, VEHICLE 65).
- **README bounty link**: the word-game README carried the bounty
  URL as plain text, which the make.fun checker does not count
  (news-image v6 was refused for exactly this). Fixed to a real
  Markdown link in this version.

## Verdict

**v39 is BETTER than v38.** More content on every axis (164 vs 160
levels, 4,588 vs 4,584 words, 94 vs 92 badges, 256 vs 248 daily
masters), a new mechanic with 214 words / 14 bare, 908 play-test
checks, soak/determinism/fresh-dir all pass, dossier fits with 150 B
headroom (after two deep-compare-verified compression levers), the
end screen and how-to hold their margins, and every RAVINE-affected
score in the README was re-derived from the engine. The tight
dossier headroom (150 B) is the one watch-item for v40: the next
mechanic (RANGE, 220/15 bare, already counted) will need another
lever first. Ready for bundle/push; the bundle upload waits until
near the Dec 7 04:00 signing (links expire ~48h).
