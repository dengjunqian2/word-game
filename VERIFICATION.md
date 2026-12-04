# Verification record — LEXIFORGE v7

v7 iterates v6 (32 levels, 28 badges, 3,597-word dictionary, ECHO +
Daily Forge, play-test 85/85). Same game, same twist — the Anchor Chain —
made deeper again, with a seventh layer of wordplay, four more levels, and
more content. Built from a copy of the v6 dir (no .git copied); v6's files
are untouched.

## What changed vs v6

**New mechanic — ANAGRAM.** A forged word that rearranges a word already
forged this round (LISTEN, then SILENT; DUSTY, then STUDY) pays ×1.5
(ANAGRAM_MULTIPLIER 1.5). It is the ECHO's sibling: ECHO is the reverse
of a forged word, ANAGRAM is the rearrangement — and every forged word
now invites both its reverse and its anagrams. It stacks with everything:
a LINK that is also an ANAGRAM and a theme word is a rich word. A word
that is the reverse of a forged word counts as an ECHO, not an ANAGRAM,
and a palindrome is never an ANAGRAM of itself — ECHO takes precedence.
Visible everywhere: the word-value preview shows `worth ~X pts ·
ANAGRAM!`, the floating score shows the ANAGRAM! tag, the chain panel
marks ANAGRAM (and `LINK ANAGRAM` combos), the how-to screen documents
it, and the end screens report `Anagrams N`. ANAGRAM stacks with
everything: SILENT pays 14 as ANAGRAM on its own, ENLIST 16, INLETS 17,
and STUDY pays 29 as THEME + ANAGRAM together.

**More content.**
- Dictionary 3,597 → **3,640 words** (+43, validated by importing the
  module itself: 3,640 tokens, 0 duplicates, every word 3–9 letters,
  every theme word in the dictionary, every master word in the
  dictionary). Anagram groups 190 → **196** (422 words in groups), so
  ANAGRAMs fire constantly in real play — the dictionary already hid
  hundreds of pairs (LISTEN/SILENT, DUSTY/STUDY, EARTH/HEART,
  LEAST/STEAL, TRAIL/TRIAL, NIGHT/THING, DAIRY/DIARY, FLOW/WOLF,
  TEAM/MEAT/MATE, DARE/DEAR/READ, CARE/RACE, EAST/SEAT). 36 palindromes
  and 46 reverse pairs unchanged. New words added deliberately: 23
  anagram words (PLEAT, STALE, CRATE, CARET, VILE, PORE, VASE, WORN,
  TEAS, EATS, ANGEL, GLEAN, PLEA, MITE, DEMON, NOTES, TONES, TARE,
  ARTS, TARS, MEAD, DAME, ENLIST, INLETS), 3 masters (BUTTERCUP,
  STARGAZER, GRAPEVINE), 3 daily masters (PLATINUM, TITANIUM, ZIRCON)
  and 13 theme words (VINTAGE, HILLSIDE, SIGNAL, HOPPER, LADYBUG,
  KITE, ANT, POLLEN, NECTAR, SPROUT, BARREL, CORK, AGED — the last
  three caught as missing by the theme check).
- Campaign 32 → **36 levels**: new Meadow (master BUTTERCUP),
  Observatory (master STARGAZER), Vineyard (master GRAPEVINE) and
  Lighthouse (master LANTERN), slotted before Grand Forge so WORDSMITH
  stays the finale at level 36. Four new theme lists (meadow 40,
  observatory 40, vineyard 40, lighthouse 40 words), all verified in
  the dictionary. New levels ask for 13 words in 240 s — a gentle rise
  at the end of the campaign.
- Badges 28 → **30**: Anagram Smith (forge an ANAGRAM word), Anagram
  Alley (3 ANAGRAM words in one round). Legend now means finishing
  level 36.
- Daily Forge masters 21 → **28** (adds SAPPHIRE, EMERALD, QUARTZ,
  GARNET, PLATINUM, TITANIUM, ZIRCON) — a four-week rotation.
- Level select reflowed to 5 rows of 8 with shorter cells (36 levels
  now fit without moving the BACK button); keyboard up/down still moves
  by 8. Title and campaign screens count from LEVELS.length, no
  hard-coded 32.
- How-to screen reflowed: line spacing 18 → 16 px and the SCORING
  sentence split over three lines, so the new ANAGRAM section fits
  without colliding with the example chain tiles.

**Real bugs found and fixed during v7.**
- My own dictionary append merged line ends again: the appended chunk
  started `'pleat...'` right after `'furnace'` with no space, so the
  module read one token `furnacepleat` and the count came out 3,639
  instead of 3,640. Caught by the module-import validation before any
  screenshot or play-test ran. Lesson (again, from v4): **validate a
  dictionary edit by importing the module, never by regexing the file**
  — and every appended string chunk needs a trailing space.
- My molten screenshot chain was internally inconsistent: PLEA ends in
  A, so PEAK (starts P) was not a LINK — the chain panel showed PEAK
  with no tag while the staged stats claimed 11 LINKs and chain ×11.
  Caught by eyeballing the screenshot. Fixed by swapping PEAK for
  ATTACK (starts A, ends K, keeps KEEP a LINK) and correcting doubles
  to 3. Lesson: **a staged chain must be anchor-consistent word by
  word — check each word's first letter against the previous word's
  last letter, not just the totals.**
- My STUDY test arithmetic was wrong (×1.15 instead of ×1.3 length
  bonus, and I forgot STUDY is a School theme word); the engine was
  right at 29 (THEME + ANAGRAM), the draft was fixed.

**README** updated to 36 levels / 30 badges, all 36 levels listed,
ANAGRAM + 28 daily masters documented.

## Play-test (Playwright, real browser, 107/107)

All 85 v6 checks still pass (title, level select, master word ends
level, hint, SAU refused, anchor refused, normal forge, shuffle/redraw,
pause, quit, Blitz, Zen, SAUCE LINK = 20, LINK CHAIN LION and reset SUN,
LETTER DOUBLE = 16, NOON = 26, RADAR = 12, DOG/GOD ECHO = 22, KEEP/PEEK
= 61, daily ANVIL) plus 22 new v7 checks:
- 36 levels, 30 badges, 3,640-word dictionary, level 32 Meadow (master
  BUTTERCUP), level 33 Observatory (master STARGAZER), level 34 Vineyard
  (master GRAPEVINE), level 35 Lighthouse (master LANTERN), level 36
  master WORDSMITH.
- ANAGRAM: fresh School round (anchor L), LISTEN forged for 13, SILENT
  forged for 14 (total 27), stats.anagrams = 1, echoes = 0, Anagram
  Smith badge granted, anchor moves to T; ENLIST forged for 16 (total
  43), anagrams = 2; INLETS forged for 17 (total 60), anagrams = 3,
  Anagram Alley badge granted, anchor moves to S.
- ANAGRAM + THEME: fresh School round (anchor D), DUSTY forged for 18,
  STUDY forged for 29 (total 47), anagrams = 1.
- ECHO is not an ANAGRAM: after GOD, anagrams = 0.
- Daily Forge: master is one of the twenty-eight (today ANVIL,
  2026-12-04).
- No console errors, page errors, failed or external requests.

## Headless smoke test (Node, no browser, 39/39)

Module-import validation (3,640 tokens, 0 duplicates, all 3–9 letters,
196 anagram groups, 46 reverse pairs, 36 palindromes, all themes valid,
all 36 masters and all 28 daily masters in the dictionary) plus exact
engine scores: LISTEN 13, SILENT 14 (total 27, anagrams 1, Anagram
Smith); ENLIST 16 (total 43); INLETS 17 (total 60, anagrams 3, Anagram
Alley); DUSTY 18, STUDY 29 (total 47); DOG 8, GOD 14 (total 22, echoes
1, anagrams 0); RADAR 12 (mirror, echoes 0, anagrams 0); LEVEL 47
(loop + mirror); NOON 26; KEEP 22, PEEK 39 (total 61).

## Soak (live auto-play, no errors)

60 s auto-play (longest forgeable anchor word each turn) reached level
1's goal (6 words) with 0 redraws and no errors. Score 126,
level-done.

## Hand-in program

- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice into fresh dirs writes
  byte-identical output (dossier.json 836,050 bytes, under the 1.5 MiB
  cap), both runs exit 0. A copy in a fresh dir also exits 0.
- Screenshots re-staged and eyeballed — cover (level 32 Meadow, chain
  with 5 LINKs, 1 ECHO and 1 ANAGRAM in TEAM, MADAM `worth ~140 pts ·
  LOOP! · MIRROR! · CHAIN x6`), how-to (ANAGRAM section, no overflow),
  molten (chain of 12 with 11 LINKs, 3 DOUBLEs, 2 ECHOs and 1 ANAGRAM
  in PLEA, KAYAK `worth ~562 pts · LOOP! · MIRROR! · CHAIN x12`), end
  (level 36 Grand Forge COMPLETE, Anagrams 1, 8 badges incl. Anagram
  Smith). All 4 < 256 KiB. Title (5 menu rows, Badges 0/30) and
  level-select (clean 5×8 grid, BACK clear, no overflow) captured and
  eyeballed separately.

## Still needed before signing

- Push v7 to the public GitHub repo `dengjunqian2/word-game` (v5 is
  live there; v6's push is in flight).
- Bundle this session's transcripts with the kit CLI + official check.
- User signs the best version on his phone before **Dec 7 04:00 Beijing**.

## Verdict vs v6: BETTER

v7 keeps everything that made v6 work (self-contained, no network, no
libraries, deterministic hand-in, clean play-test) and adds a genuine
seventh layer to the wordplay: the ANAGRAM turns every forged word into
a standing invitation twice over — its reverse and its rearrangements
are both finds waiting in the rack — and the dictionary already holds
196 anagram groups, so it fires in real play from the first round. On
top of that it has 4 more levels with 4 new themes, 43 more dictionary
words, 2 more badges, a four-week daily rotation, a reflowed level grid
and how-to screen, and two real validation bugs fixed (the dictionary
line-end merge and an anchor-inconsistent staged chain). Nothing
regressed: same 85 v6 checks pass, soak passes, determinism holds.
