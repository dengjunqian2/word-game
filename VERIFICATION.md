# Verification record — LEXIFORGE v5

v5 iterates v4 (24 levels, 24 badges, 3,410-word dictionary, DOUBLE +
Daily Forge, play-test 57/57). Same game, same twist — the Anchor Chain —
made deeper again, with a fifth layer of wordplay, four more levels, and
more content. Built from a copy of the v4 dir (no .git copied); v4's files
are untouched.

## What changed vs v4

**New mechanic — MIRROR.** A forged word that reads the same forwards and
backwards (LEVEL, NOON, MADAM) pays ×1.5 (MIRROR_MULTIPLIER 1.5).
Palindromes are rare, so spotting one is a find — and a MIRROR stacks with
everything: a LOOP that is also a MIRROR is the richest single word in the
game. Visible everywhere: the word-value preview shows `worth ~X pts ·
MIRROR!`, the floating score shows the MIRROR! tag, the chain panel marks
MIRROR (and `LOOP MIRROR` / `DOUBLE MIRROR` combos), the how-to screen
documents it, and the end screens report `Mirrors N`. MIRROR stacks with
everything: LEVEL pays 47 in a fresh School round (8 base ×1.3 length
×1.5 link ×2 loop ×1.5 mirror), NOON pays 26 as LOOP + DOUBLE + MIRROR
together (4 base ×1.15 ×1.5 link ×2 loop ×1.25 double ×1.5 mirror), and
RADAR pays 12 as a MIRROR on its own (6 base ×1.3 ×1.5 mirror).

**More content.**
- Dictionary 3,410 → 3,541 words (+131, validated by importing the module
  itself: 3,541 tokens, 0 duplicates, every word 3–9 letters, every theme
  word in the dictionary, every master word in the dictionary). 36
  palindromes now in the dictionary (7 in v4 + 29 added).
- Campaign 24 → 28 levels: new Workshop (master HAMMER), Bakery (master
  CROISSANT), Theater (master SPOTLIGHT) and Mountain (master AVALANCHE),
  slotted before Grand Forge so WORDSMITH stays the finale at level 28.
  Four new theme lists (workshop 40, bakery 40, theater 41, mountain 47
  words), all verified in the dictionary.
- Badges 24 → 26: Mirror Smith (forge a palindrome), Hall of Mirrors (3
  palindromes in one round). Legend now means finishing level 28.
- Daily Forge masters 7 → 14: EMBER, FORGE, ANVIL, FLAME, STEEL, CROWN,
  SILVER plus GOLD, PEARL, RUBY, COPPER, BRONZE, CRYSTAL, MARBLE — the
  daily rotation now lasts two weeks instead of one.
- Level select reflowed to a 7×4 grid; title and campaign screens count
  from LEVELS.length, no hard-coded 24; keyboard up/down moves by 7.

**Real bugs fixed — found during v5 verification.**
- v5's own count was wrong at first: 24 + 3 new levels is 27, not 28.
  Caught by the headless smoke test (LEVELS.length printed 27) before any
  screenshot or play-test ran. Fixed by adding the fourth level, Workshop
  (master HAMMER), slotted first among the new levels so Bakery stays
  level 25, Theater 26, Mountain 27 and Grand Forge 28.
- Three theme words were 10 letters (playwright, microphone, switchback)
  — longer than MAX_WORD 9, so they could never be forged. Caught by the
  module-import validation (bad length: 3). Replaced with writer,
  megaphone, acting, zigzag. Two more assumed theme words were not in the
  dictionary at all (character, performance) — caught by the same check;
  character added (9 letters), performance dropped for acting (6).
- My own arithmetic for the RADAR test was wrong (used the 4-letter
  length bonus ×1.15 for a 5-letter word; the real bonus is ×1.3). The
  smoke test said 12, my draft said 10 — the engine was right, the draft
  was wrong. Test expectation fixed to 12.

**README fixed**: body now says "28 themed levels" and "26 badges to
earn", lists all 28 levels, and documents MIRROR and the 14 daily masters
in the scoring and modes sections. Badges at the top unchanged.

**Screenshots re-staged to prove the new content** (same 4 slots, all <256 KiB):
- 1-cover.jpg (96,756 B): level 25 Bakery, chain of 5 with 4 LINKs and 1
  LOOP MIRROR (TENET), MADAM being built with
  `worth ~123 pts · LOOP! · MIRROR! · CHAIN x5`, furnace 80%,
  `Link chain ×4 — next LINK pays +40% more`, Badges 0/26.
- 2-howto.jpg (220,665 B): how-to screen with the new MIRROR section and
  the updated scoring line.
- 3-molten.jpg (104,600 B): molten mode, chain of 10 with 7 LINK tags, 1
  LOOP (TENT), 1 DOUBLE (BUTTER) and 1 MIRROR (NOON, tagged DOUBLE
  MIRROR), CIVIC being built with `worth ~84 pts · MIRROR!`, MOLTEN
  banner, streak ×1.8.
- 4-end.jpg (75,994 B): level 28 Grand Forge COMPLETE, Score 1240,
  WORDSMITH (+603), Linked words 9, Loops 1, Doubles 1, Mirrors 1, Longest
  link chain ×5, badges Grand Smith / Legend / Link Smith / Loop Smith /
  Twin Smith / Mirror Smith.
- Title and level-select screens captured separately and eyeballed: 5 menu
  rows (Campaign, Blitz, Zen, Daily Forge, How to Play), "Badges 0 / 26",
  "Levels unlocked 1 / 28"; 28 levels in a clean 7×4 grid, BACK button
  clear.

## Play-test (Playwright, real browser, 66/66)

All 57 v4 checks still pass (title, level select, master word ends level,
hint, SAU refused, anchor refused, normal forge, shuffle/redraw, pause,
quit, Blitz, Zen, SAUCE LINK = 20, LINK CHAIN LION and reset SUN,
LETTER DOUBLE = 16, content checks updated) plus 9 new v5 checks:
- 28 levels, 26 badges, 3,541-word dictionary, level 24 Workshop (master
  HAMMER), level 25 Bakery (master CROISSANT), level 26 Theater (master
  SPOTLIGHT), level 27 Mountain (master AVALANCHE), level 28 master
  WORDSMITH.
- MIRROR: fresh School round (anchor L), LEVEL forged for exactly 47
  points, stats.mirrors = 1, Mirror Smith badge granted.
- LOOP + DOUBLE + MIRROR: fresh School round (anchor N), NOON forged for
  exactly 26 points, stats.loops = 1, stats.doubles = 1, stats.mirrors =
  1, anchor stays N.
- MIRROR on its own: fresh School round (anchor A), RADAR forged for
  exactly 12 points, stats.mirrors = 1, stats.loops = 0, stats.doubles =
  0.
- Daily Forge: master is one of the fourteen (today ANVIL, 2026-12-04).
- No console errors, page errors, failed or external requests.

## Soak (live auto-play, no errors)

60 s auto-play (longest forgeable anchor word each turn) reached level 1's
goal (6 words) with 0 redraws and no errors. Score 123, level-done.

## Hand-in program

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into fresh dirs writes
  byte-identical output (dossier.json 776,134 bytes, under the 1.5 MiB
  cap), both runs exit 0.
- Screenshots eyeballed: cover, how-to, molten, end — all correct, no
  overflow, MIRROR tags visible where claimed. Title and level-select
  screens captured separately and eyeballed: 5 menu rows, 28 levels in a
  clean 7×4 grid, BACK button clear.

## Still needed before signing

- Push this v5 to the public GitHub repo dengjunqian2/word-game (v3 is the
  current candidate there; v4's bundle is being prepared in parallel).
- Bundle this session's transcripts with the kit CLI and run the official
  check again with the bundle.
- The user signs on the phone (Phantom, Safari normal mode) before
  Dec 7 04:00 Beijing; entry is v5 if it beats v4, no resubmission yet.

## Verdict vs v4: BETTER

v5 keeps everything that made v4 work (self-contained, no network, no
libraries, deterministic hand-in, clean play-test) and adds a genuine
fifth layer to the wordplay: the MIRROR turns every rack into a hunt for
palindromes — a decision the player makes every word, visible in the
screenshots, and it stacks with LINK, LOOP, DOUBLE and the chain instead
of replacing any of them. On top of that it has 4 more levels with 4 new
themes, 131 more dictionary words (36 palindromes in the dictionary now),
2 more badges, a two-week daily rotation, and three real validation bugs
fixed. Nothing regressed: same 57 v4 checks pass, soak passes,
determinism holds.
