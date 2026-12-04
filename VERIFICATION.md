# LEXIFORGE v9 — verification

Built 2026-12-04. v9 of the word game (make.fun bounty
"Build a Word Game People Want to Play", $100 pool, deadline Dec 7 04:00
Beijing). v9 iterates v8: a new mechanic (NEST), four new levels, 29 new
dictionary words, two new badges, seven more Daily Forge masters.

## What changed vs v8

- **New mechanic — NEST (×1.5, stacks):** a forged word that swallows a
  word already forged this round whole (a proper substring) pays ×1.5. It
  never collides with LADDER, ANAGRAM or ECHO: a NEST is strictly longer
  than the word it swallows, a LADDER is the same length, an ANAGRAM is the
  same length, an ECHO is the reverse. It stacks with LINK, LOOP, DOUBLE,
  MIRROR and the LINK CHAIN. Examples: EAT → BEAT → GREAT → THREAT
  (5 / 16 / 30 / 106); EAT → TREAT is LINK + LOOP + NEST (40); TEN →
  TENET is MIRROR + NEST (21).
- **Content:** dictionary 3,671 → 3,700 words (29 added: nesting, greatest,
  beaten, eaten, hearty, restart, artist, keyboard, firefly, dragonfly,
  speedboat, houseboat, helper, cooker, sweeper, cleaner, football, beryl,
  citrine, spinel, rhino, hippo, antelope, baboon, acacia, baobab, jeep,
  berg, streak); campaign 40 → 44 levels — new Canyon (master CANYON),
  Safari (SAFARI), Glacier (GLACIER), Comet (COMET), slotted before Grand
  Forge, which is now level 44; 4 new 40-word theme lists (canyon, safari,
  glacier, comet); badges 32 → 34 (Nest Smith, Nest Alley); Daily Forge
  masters 35 → 42 (+ DIAMOND, AGATE, JASPER, PERIDOT, BERYL, CITRINE,
  FLINT — a six-week rotation).
- **Counts:** anagram groups 196 (423 words, unchanged); reverse pairs 46
  (unchanged); palindromes 36 (unchanged); words with a one-letter
  neighbour 1,660 → 1,665; words swallowing another dictionary word
  1,687 → 1,706.
- **UI:** word-value preview and chain panel show the NEST tag; end screens
  list "Nests N"; how-to gains a NEST paragraph and the scoring line; the
  level-select grid reflowed to 6 rows × 8 columns; end screens split the
  badge list into two columns past eight badges (see bugs fixed).
- **README:** NEST paragraph, 44 levels / 34 badges, 42 daily masters,
  scoring line, badges + bounty link unchanged.

## Bugs found and fixed during v9 verification

1. **Pre-existing theme duplicates (v8):** the garden theme listed
   'garden' twice and the travel theme listed 'travel' twice. Harmless
   in-game (themeSet is a Set) but dead weight. Fixed: second 'garden' →
   'sprout', second 'travel' → 'adventure' (both in the dictionary).
2. **shots.js play scene pointed at the wrong level:** after inserting
   four levels before Grand Forge, `startRound(engine, 'campaign', 40)`
   is Safari, not Canyon. Fixed to index 39 (level 40 Canyon) and its
   comment corrected.
3. **How-to screenshot over the 256 KiB cap:** the extra NEST paragraph
   pushed 2-howto.jpg to 265,905 B (v8's was already 245,202 B). Fixed by
   a per-shot JPEG quality in shots.json/shots.cjs (how-to at quality 78,
   now 211,587 B; the other three stay at 88).
4. **End-screen buttons clipped with ten badges:** the staged Grand Forge
   finish earns ten badges at once; one column pushed the buttons 12 px
   past the bottom of an 800 px screen. Fixed: two-column badge layout
   past eight badges; buttons now fully visible with room to spare.

## Verification

- **Headless smoke** (`/tmp/v9smoke/smoke.mjs`, Node imports the engine
  directly): **70/70 pass.** The first run had 8 failures — all test-script
  errors, the game was right: level indices off by one (Canyon is level 40,
  index 39), the two theme duplicates, and THREAT/TREAT expectations that
  forgot both are LOOPs (THREAT 76, total 106; TREAT 35, total 40). Fixed
  the test, re-ran to 70/70. Verified numbers: EAT 5, BEAT 11 (total 16),
  GREAT 14 (total 30), THREAT 76 (total 106); EAT 5, TREAT 35 (total 40);
  TEN 5, TENET 16 (total 21, MIRROR + NEST); dictionary 3,700, 0 dups,
  all 3–9 letters.
- **Browser play-test** (`devtools/playtest.cjs`, Chromium, served by
  `node serve.ts` on localhost:8081): **160/160 pass, 0 failures, exit 0.**
  134 v8 regression checks + 8 new level/content checks + 18 new NEST
  checks. No console errors, no page errors, no external requests. Daily
  Forge today (2026-12-04) runs with master ANVIL; the daily master word
  ends the round and pays the +500 bonus (score 516, best recorded).
- **Soak** (`devtools/soak.cjs`, 60 s auto-play): **PASS** — 6 words forged,
  score 143, 0 redraws, no errors.
- **Determinism:** `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into
  fresh dirs — byte-identical output, both exit 0. Dossier 856,401 B
  (under the 1.5 MiB cap).
- **Fresh-dir exit 0:** a copy of the whole tree in /tmp runs
  `node main.ts` and exits 0.
- **Screenshots** (`devtools/shots.cjs`, seed 7): all four staged shots
  under 256 KiB — 1-cover.jpg 97,479 B, 2-howto.jpg 211,587 B,
  3-molten.jpg 112,506 B, 4-end.jpg 93,547 B. Eyeballed: cover shows level
  40 Canyon with TREAT being built ("worth ~79 pts · LOOP! · NEST! ·
  CHAIN x7", "BEAT forged! NEST!"); how-to shows the NEST paragraph and
  the scoring line; molten shows "ANNA" previewed as LOOP! + DOUBLE! +
  MIRROR! at CHAIN x12; end shows LEVEL 44 Grand Forge COMPLETE, score
  1145, "Nests 1", ten badges including Nest Smith. Title screen
  ("44 themed levels", "Badges 0 / 34", "Levels unlocked 1 / 44") and the
  level-select grid (6 × 8, all 44 levels, BACK button visible) also
  eyeballed — no overflow anywhere.

## Verdict vs v8

**Better.** v9 keeps everything v8 had (all 134 regression checks pass
unchanged) and adds a genuinely new wordplay layer — NEST turns the chain
itself into a resource: every word you forge becomes something a longer
word can swallow, so the round rewards planning chains that nest (EAT →
BEAT → GREAT → THREAT is a 106-point line a judge can follow in one
screenshot). It also adds 4 levels, 29 words and 2 badges of content, a
six-week Daily Forge rotation, and fixes two real v8 defects (theme
duplicates, end-screen button clipping) plus two staging defects found
while verifying. No mechanic, mode or level was removed; nothing regressed.

## Hand-in

- `main.ts` (Node, type-stripping) copies `game/` into the output dir and
  writes `dossier.json`; deterministic, no network, no libraries.
- Not pushed, not bundled — the parent handles those.
