![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)
![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dengjunqian2/word-game/rank.svg)
![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/dengjunqian2/word-game/reward.svg)

# LEXIFORGE

Forge words. Feed the furnace. Chain the letters.

A small, complete, original word game that plays in a desktop browser
from static files — no install, no network, no libraries. Open `game/index.html`
(serve the `game/` folder, e.g. `node serve.ts`, then open
http://localhost:8081) and play with keyboard and mouse.

## The twist: the Anchor Chain

You have a rack of 9 letter tiles. Every word you forge must contain the
**Anchor Letter** — the big gold tile. When you forge a word, the anchor
becomes that word's **last letter**, so each word hands its final letter
to the next: a chain of words, linked letter to letter.

Example chain: CAT → TIGER → RAIN — CAT ends in T, TIGER ends in R,
RAIN follows.

## The loop and the chain

A word that starts with the anchor is a **LINK** (+50%). A word that
starts AND ends with the anchor is a **LOOP** (×2) — it also counts as a
LINK, and it keeps the anchor for the next word. LINKs in a row build a
**LINK CHAIN**: each one in a row adds +10%, up to +50%. A word that is
not a LINK, or a miss, breaks the chain.

A word with a **doubled letter** — LETTER, COFFEE, APPLE — is a **DOUBLE**
(+25%). Twin letters are everywhere in English, so the rack is always
hiding a little extra: spot the double and cash it in.

A word that reads the same forwards and backwards — LEVEL, NOON, MADAM —
is a **MIRROR** (×1.5). Palindromes are rare, so spotting one is a find,
and a MIRROR stacks with everything: a LOOP that is also a MIRROR is one
of the richest single words in the game — only a LOOP that is also a NEST
and a FUSE pays more.

A word that is the reverse of a word you already forged this round — LIVE,
then EVIL — is an **ECHO** (×1.5). The mirror's twin: the reverse is
usually a LINK too, since it starts with the letter the word it echoes
ended on, and an ECHO stacks with everything, just like a MIRROR.

A word that rearranges a word you already forged this round — LISTEN,
then SILENT; DUSTY, then STUDY — is an **ANAGRAM** (×1.5). Same letters,
new word: the dictionary hides hundreds of these pairs, and every word
you forge invites its anagrams. An ECHO takes precedence over an ANAGRAM
(a reverse is also a rearrangement), and a palindrome is never an ANAGRAM
of itself.

A word that differs from a word you already forged this round by exactly
one letter — CAT, then COT, then CUT — is a **LADDER** (×1.5). A word
ladder is a classic puzzle: change one letter at a time and climb. A
LADDER can never be an ECHO (a reverse differs in an even number of
letters) or an ANAGRAM (changing one letter changes the letter set), so
the three never collide — and a LADDER that is also a LINK is a rich word.

A word that swallows a word you already forged this round whole — EAT,
then BEAT, GREAT or TREAT — is a **NEST** (×1.5). Longer words hide
shorter ones inside them: spot the word inside the word and cash it in.
A NEST is always longer than the word it swallows, so it can never be a
LADDER, an ANAGRAM or an ECHO — it stacks with all of them, and with a
MIRROR too (TENET swallows TEN and reads the same both ways).

A word that is exactly two words you already forged this round joined
together — SUN, then SHINE, then SUNSHINE; HORSE, then SEA, then
SEAHORSE — is a **FUSE** (×1.5). Two words welded into one: the forge
fuses its own pieces. A FUSE is always a NEST too (it swallows both of
its parts), so it pays the NEST bonus and the FUSE bonus together — and
it stacks with a LINK and a LOOP as well: TENANT is a LOOP, a NEST, a FUSE, a BOOKEND, a SANDWICH, a QUAD and a TROUGH at once, and pays 565 points in the cover scene's chain. A FUSE can never be a LADDER, an ANAGRAM or an ECHO (fusing two
words makes a longer word, never a same-length rearrangement or
reverse), and it needs both parts forged first — FIREFLY after only
FIRE is a NEST, not a FUSE, until FLY is forged too.

A word whose letters climb in alphabetical order — BELL, BEST, FIRST,
GHOST, ALMOST — is a **STAIR** (×1.5). Each letter at least as high as
the one before it: a word that climbs the alphabet like a staircase. A
STAIR needs no earlier word, so it can fire on the very first forge of
a round, and it stacks with everything it can meet: BELL is a LINK, a
DOUBLE, a STAIR, a TAIL and a DECADE at once; NOT is an ECHO and a STAIR; BEST is a LADDER, a STAIR and an EIGHTEEN. A STAIR can never be a LOOP or a MIRROR (a climbing
word that starts and ends on the same letter can only be one letter
repeated).

A word whose letters fall in alphabetical order — WON, POND, ROOF, WOLF —
is a **SLIDE** (×1.5). Each letter at most as high as the one before it:
a word that slides down the alphabet. A SLIDE is the STAIR's twin and
its mirror image: where a STAIR climbs, a SLIDE falls — and the two can
never meet in one word. Like a STAIR it needs no earlier word, so it can
fire on the very first forge of a round, and it stacks with everything
it can meet: WON is a LINK and a SLIDE; TON is an ECHO and a SLIDE;
TOLD is a NEST and a SLIDE. A SLIDE can never be a LOOP or a MIRROR (a
falling word that starts and ends on the same letter can only be one
letter repeated), and it can never be a STAIR.

A word whose letters rise to a high point, then fall — BOOK, MOON,
APPLE, COOKIE, BLOOM — is a **PEAK** (×1.5). Each letter at least as
high as the one before it until the peak, then at most as high after it:
a word that climbs the alphabet and comes back down. A PEAK can never
be a STAIR (a STAIR never falls) or a SLIDE (a SLIDE never rises), so
it never collides with those — but it stacks with everything else: a
LINK and a DOUBLE and a PEAK is a rich word, and DEED is a LOOP, a
MIRROR, a DOUBLE and a PEAK at once. Like the other slope words it needs
no earlier word, so it can fire on the very first forge of a round.

A word whose letters fall to a low point, then rise — CAT, BAG, WET,
SAW — is a **VALLEY** (×1.5). Each letter at most as high as the one
before it until the valley, then at least as high after it: a word that
dips down the alphabet and comes back up. A VALLEY can never be a STAIR
(a STAIR never falls) or a SLIDE (a SLIDE never rises), and it can never
be a PEAK (a PEAK rises then falls; a VALLEY falls then rises — the two
can never meet in one word), so it never collides with those — but it
stacks with everything else: a LINK and a LADDER and a VALLEY is a rich
word, and DAD is a LOOP, a MIRROR, a VALLEY and a SANDWICH at once. Like the other
slope words it needs no earlier word, so it can fire on the very first
forge of a round. VALLEY joins the slope family: STAIR climbs,
SLIDE falls, PEAK climbs then falls, VALLEY falls then climbs — four
shapes, all paying.

A word whose letters zigzag up and down the alphabet at every step —
WAVE, WIND, JUMP, SAND — is a **WAVE** (×1.5). Each step reverses
direction: down, up, down, up, never two steps the same way, never a
flat step — so a WAVE is never a DOUBLE (a doubled letter is a flat
step). For three letters a WAVE is a PEAK or a VALLEY; for four or more
letters it is new territory — two or more turns, so it can never be a
STAIR, a SLIDE, a PEAK or a VALLEY — but it stacks with everything
else: MADAM is a LOOP, a MIRROR, a WAVE, a TRIO and a TROUGH at once (59 points before the WAVE, 88 with it — 296 with the WEAVE, the BOOKEND and the SANDWICH on top, 444 with the TRIO on top, 666 with the TROUGH on top); LEVEL is a LOOP, a MIRROR, a WAVE, a TRIO and a TROUGH at once (47 points before, 70 with it — 237 with the WEAVE, the BOOKEND and the SANDWICH on top, 355 with the TRIO on top, 533 with the TROUGH on top). Like the other
slope words it needs no earlier word, so it can fire on the very first
forge of a round. WAVE joins the slope family: STAIR climbs (0
turns, up), SLIDE falls (0 turns, down), PEAK climbs then falls (1
turn), VALLEY falls then climbs (1 turn), WAVE zigzags (2+ turns) —
five shapes, all paying.

A word whose letters alternate vowel and consonant at every step —
CAT, DOG, BANANA, PAPER, TIGER — is a **WEAVE** (×1.5). Vowels are
AEIOU; Y is a consonant. A WEAVE is never a DOUBLE (a doubled letter
is two same-type letters side by side), but it stacks with everything
else: CAT is a VALLEY and a WEAVE at once (17 points before the WEAVE,
25 with it); MADAM is a LOOP, a MIRROR, a WAVE, a WEAVE, a TRIO and a TROUGH at once (88 points before the WEAVE, 132 with it — 197 with the BOOKEND, 296 with the SANDWICH, 444 with the TRIO on top, and 666 with the TROUGH on top).
Like the other slope words it needs no earlier word, so it can fire on
the very first forge of a round. 916 words in the dictionary weave —
the most common letter pattern in English, and the one the slope family
was missing: every word's letters now pay for their shape AND their
sound.

A word with two DIFFERENT vowels side by side — BEACH, RAIN, BOAT,
READ, TOAD, PIANO, AUDIO, COOKIE — is a **DUET** (×1.5). Vowels are
AEIOU; Y is a consonant, so AY, OY and EY do not count, and a doubled
vowel (OO in MOON, EE in SEED) is not a duet — the two vowels must be
different. A DUET never collides with a WEAVE (a WEAVE never puts two
vowels side by side), but it stacks with everything else: RAIN is a
VALLEY, a DUET and a LEAP at once (23 points); BOAT is a WAVE, a DUET, a STUMBLE and an EIGHTEEN at once; COOKIE
is a LINK, a DOUBLE, a PEAK, a DUET, a UNISON and a GAP at once (165 points). 903 words in the dictionary hold a duet
— the sound of a word now pays alongside its shape: vowel pairs are
the most singable sound in English, and spotting one in your rack is
a find.

A word with a **doubled vowel** — MOON, SEED, BOOK, COOKIE, GREEN —
is a **UNISON** (×1.5). The twin a DUET excludes: the same vowel
twice side by side, singing in unison, never two different vowels.
A UNISON is always a DOUBLE too (the doubled letter), and it is
never a WAVE or a WEAVE (a doubled vowel is a flat step, and two
vowels side by side break the alternation) — but it stacks with
everything else: NOON is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a
BOOKEND and a BRIDGE at once (131 points); DEED is a LOOP, a MIRROR, a DOUBLE, a
PEAK, a UNISON, a BOOKEND and a BRIDGE at once (196 points); COOKIE is a LINK,
a DOUBLE, a PEAK, a DUET, a UNISON and a GAP at once — six mechanics on
one word, 165 points. 292 words in the dictionary hold a unison, and
the doubled vowel is the most visible sound in English: two of the
same letter, side by side, is the first thing an eye catches on the
rack.

A word with **two different doubled letters** — BALLOON, COFFEE,
SUCCESS, COMMITTEE — is a **TWIN** (×1.5). The twin pair a DOUBLE
only hints at: two pairs in one word, a doubled vowel and a doubled
consonant, or two different doubled consonants, all in one forge.
A TWIN is always a DOUBLE too (the doubled letters), and it is
never a WAVE or a WEAVE (a doubled letter is a flat step, and two
same-type letters side by side break the alternation) — but it stacks
with everything else: COFFEE is a LINK, a DOUBLE, a PEAK, a UNISON,
a TWIN, a TAIL and a GAP at once (289 points); SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE at once (752 points);
COMMITTEE is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL and a GAP at
once (271 points); ACCESS is a LINK, a DOUBLE, a STAIR, a TWIN, a TAIL and an EIGHTEEN at once (138 points). The alley runs BALLOON (91) into
GOODNESS (122 — a DOUBLE, a UNISON, a TWIN, a TAIL and a DOZEN at once)
into SWEETNESS (1169 — a LOOP, a DOUBLE, a UNISON, a TWIN, a
BOOKEND, a TAIL, a BRIDGE and a GAP6 at once), 1382 points for three TWINs in one
round. Only 36 words in the dictionary hold a
twin, so spotting one is the rarest find on the rack — and the one
that pays for the whole round.

A word with **no vowels at all** — CRY, DRY, RHYTHM, SYZYGY — is a
**DRY** (×1.5). Vowels are AEIOU; Y is a consonant, so a word of
consonants and Ys is dry of vowels. A DRY never collides with a WEAVE,
a DUET, a UNISON, a MIRROR or a TWIN (all of those need a vowel) — but
it stacks with everything else: TRYST is a LOOP, a WAVE, a DRY, a CLUSTER, a BOOKEND, a TRIO and a TROUGH at once (355 points); GLYPH is a LINK, a PEAK,
a DRY, a CLUSTER and an EDGE at once (138 points); CRY is a LINK, a STAIR, a
DRY, a CLUSTER and a TWENTYTWO at once (61 points). The alley runs CRY (61) into TRYST (130) into PSST (52 — a DOUBLE, a STAIR, a DRY, a CLUSTER and a LEAP at once), 243 points for three DRYs in one round. Only 34 words in the
dictionary hold no vowels, so spotting one is a find — and the one
that pays for a word with no sound in it at all. Every DRY word is a
CLUSTER too — a word with no vowels is all consonants — so the
driest words on the rack pay twice.

A word with **three or more consonants in a row** — STREET, SPRING,
TRYST, STRENGTH — is a **CLUSTER** (×1.5). Vowels are AEIOU; Y is a
consonant, so a run of consonants and Ys counts — TRYST holds S-T-Y,
three in a row, and STRENGTH holds N-G-T-H, four. A CLUSTER never
collides with a WEAVE (a WEAVE never puts two consonants side by
side) — but it stacks with everything else: STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE and a TRIO at once (83 points); BRIGHT is a LINK, a CLUSTER and an EIGHTEEN at once (59 points); SPRING is a LINK, a WAVE, a CLUSTER, a RAVINE and a DOZEN at once (99 points). The alley runs STREET (83) into TRYST (430) into THREE (213 — a LINK, a DOUBLE, a UNISON, a CLUSTER, a TAIL, a DIP and a QUARTER at once), 726 points for three CLUSTERs in one round.
680 words in the dictionary hold a cluster — the most common letter
pattern after the WEAVE — and every DRY word is a CLUSTER too (a word
with no vowels is all consonants), so the driest words on the rack pay
twice: CRY is a LINK, a STAIR, a DRY, a CLUSTER and a TWENTYTWO at once (61
points), TRYST a LOOP, a WAVE, a DRY, a CLUSTER, a BOOKEND, a TRIO and a TROUGH at once (355).

A word holding **all five vowels** — SEQUOIA, FACETIOUS, EDUCATION —
is a **QUINTET** (×1.5). A, E, I, O, U all in one word: the rarest
sound on the rack. In this dictionary no QUINTET is a WEAVE, a UNISON, a
TWIN or a DRY — but it stacks with everything else: EDUCATION is a
LINK, a DUET, a QUINTET and a STRETCH at once (115 points); SEQUOIA is a LINK, a DUET, a QUINTET, a CHOIR and an EIGHTEEN at once (194 points); FACETIOUS is a LINK,
a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points); EULOGIA is a LINK,
a WAVE, a DUET, a QUINTET and a LEAP at once (97 points). The alley runs
EDUCATION (115) into EUNOIA (73) into FACETIOUS (242), 430 points for
three QUINTETs in one round. Only 17 words in the dictionary hold all
five vowels, so spotting one is the rarest find on the rack — and the
one that pays for the whole alphabet in a single word.

A word with **three or more vowels in a row** — BEAUTIFUL, PRECIOUS,
QUEUE — is a **CHOIR** (×1.5). Vowels are AEIOU; Y is a consonant, so
a run of vowels and Ys never counts — QUEUE holds U-E-U-E, four vowels
in a row, and BEAUTIFUL holds E-A-U, three. A CHOIR is always a DUET
too (a three-vowel run holds two different vowels side by side), and
it never collides with a WEAVE, a CLUSTER, a DRY or a TWIN (all of
those need consonants or a single vowel sound) — but it stacks with
everything else: BEAUTIFUL is a LINK, a DUET, a CHOIR, a TRIO and a DECADE at once (202 points); QUEUE is a LINK, a WAVE, a DUET, a CHOIR, a SANDWICH, a CREST and a DOZEN at once (311
points); GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST and a DOZEN at once (299 points).
The alley runs BEAUTIFUL (202) into LIAISON (103) into ANXIOUS (136), 441 points for three CHOIRs in one round. Only 47 words in the
dictionary hold a choir — three vowels singing together is a rare
sound on the rack — and the one that pays for the whole vowel run in
a single word.

A word that **starts and ends with the same letter** — TENANT, CLASSIC,
SUCCESS — is a **BOOKEND** (×1.5). The first and last letters match:
the word is bookended by the same letter, like a pair of bookends on
a shelf. A BOOKEND is always a LOOP too when the bookend letter is the
anchor (TENANT starts and ends with the anchor T), and every MIRROR
is a BOOKEND by definition (a palindrome starts and ends with the
same letter) — but the mechanic's value lives in its non-mirror
words: CLASSIC, SEAMLESS, RUMOR, ALFALFA are BOOKENDs without being
palindromes, and no word is BOOKEND-and-nothing-else — ECLIPSE and MIDTERM were the last two, and both left the bare list when RAVINE landed (each is a RAVINE too); a six-letter BOOKEND is a QUAD by construction, so the other nineteen left when QUAD landed. A BOOKEND never collides with a STAIR or a SLIDE (a
climbing or falling word that starts and ends on the same letter
can only be one letter repeated) — but it stacks with everything
else: LEVEL is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TROUGH at once (533 points); MADAM is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TROUGH at once (666 points); NOON is a LOOP, a MIRROR, a DOUBLE, a PEAK,
a UNISON, a BOOKEND and a BRIDGE at once (131 points); SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE at once (752 points). The alley runs
CLASSIC (149) into CLINIC (266) into CRITIC (317), 732 points for
three BOOKENDs in one round. 234 words in the dictionary hold a bookend — 43 of them palindromes, 190 not — and the first and last
letter matching is the most visible shape on the rack: two of the same
letter, at the two ends, is the first thing an eye catches.

A word that **ends in a doubled letter** — FULL, BELL, CLASS, FREE,
JAZZ — is a **TAIL** (×1.5). The doubled letter is the word's tail:
the very last two letters match. A TAIL is always a DOUBLE too (the
doubled letter), and it is never a WAVE or a WEAVE (a doubled letter
is a flat step, and two same-type letters side by side break the
alternation) — but it stacks with everything else: FULL is a LINK, a
DOUBLE, a PEAK, a TAIL and a STRIDE at once (51 points); LULL is a LOOP, a
DOUBLE, a LADDER, a PEAK, a BOOKEND, a TAIL and a SANDWICH at once
(159 points in the alley); FLUFF is a LOOP, a DOUBLE, a PEAK, a BOOKEND, a
TAIL and a BRIDGE at once (346 points on a fresh forge); JAZZ is a LINK, a DOUBLE,
a VALLEY, a TAIL and a SWEET at once (817 points as a level master — the two
Z tiles are worth more). The alley runs FULL (51) into LULL (159)
into LESS (42 — a LINK, a DOUBLE, a VALLEY, a TAIL and a BOUND at once),
252 points for three TAILs in one round. 195 words in the dictionary end in a doubled letter — 0 of them are TAIL-and-DOUBLE-and-nothing-else (BADNESS gained SEVENTEEN in v52 and is DOUBLE+TAIL+SEVENTEEN now; COMPASS has SWEET, GLADNESS has DOZEN) — and the breakdown runs by length 3:12, 4:61, 5:45, 6:15, 7:23, 8:29, 9:10, and by ending letter L:80, S:67, E:18, F:15, O:7, Z:5, D:2, G:1 — and the
mechanic's value lives in its positional distinction: DOUBLE is a
doubled letter anywhere, TAIL is one at the very end, so the last
two letters of the word now pay the way the first and last pay for
a BOOKEND. Every TAIL is a DOUBLE by definition (the same shape
as the CHOIR⊂DUET precedent — documented, not a problem), and
no TAIL is a WAVE, a WEAVE, a DRY, a QUINTET, a CHOIR or a
MIRROR.

A word with **a letter wrapped around another one** — MOM, BABY,
ALARM, AGAIN — is a **SANDWICH** (×1.5). One letter repeats with
exactly one letter between it: the same letter on both sides of one
letter, like the filling between two slices of bread. A SANDWICH
needs no earlier word, so it can fire on the very first forge of a
round, and it stacks with everything it can meet: POP is a LOOP, a
MIRROR, a VALLEY, a WAVE, a WEAVE, a BOOKEND and a SANDWICH at once
(239 points); TOT is a LOOP, a MIRROR, a VALLEY, a WAVE, a WEAVE, a
BOOKEND and a SANDWICH at once (103 points); MADAM is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TROUGH at once (666 points); DAD is a LOOP, a MIRROR, a VALLEY and a SANDWICH at once
(171 points). The alley runs POP (239) into PAPA (127) into ALARM (100) into MOM (404), 870 points for four SANDWICHes in one round.
446 words in the dictionary hold a sandwich — 0 of them are SANDWICH-and-nothing-else — and the
mechanic's value lives in its shape: it is the only mechanic that
looks inside the word for a repeat with a gap, so a word you have
forged a hundred times can turn out to have been a sandwich all
along. Every MIRROR with an odd length is a SANDWICH too (its
middle letter is wrapped by the same letter on both sides), and
every SANDWICH is a shape the eye reads at a glance: two of the
same letter, one letter apart, is the first thing an eye catches
on the rack.

A word whose **first and last letters sit next to each other in the
alphabet** — CAB, BANANA, CLOUD — is an **EDGE** (×1.5). The two ends
of the word are neighbours: C and B, B and A, C and D — one step apart
on the alphabet, no wrap from A to Z. An EDGE needs no earlier word,
so it can fire on the very first forge of a round, and it stacks with
everything it can meet: FORCE is an EDGE and a STUMBLE at once (29 points);
DEGREE is a LINK, a DOUBLE, a PEAK, a UNISON, a TAIL, an EDGE, a BRIDGE and a TRIPLE at
once (872 points as a level master); MISSPELL is a LINK, a DOUBLE, a
TWIN, a CLUSTER, a TAIL and an EDGE at once (699 points as a level
master). The alley runs START (33) into STILT (24) into SILENT (23), 80 points for three EDGEs in one round. 406 words in the dictionary hold an edge — 8 of them are EDGE-and-nothing-else (FABLE, FALSE, FROSTING, FURNACE, LIVESTOCK, ORGAN, PESTO, SWIFT)
— and the mechanic's value lives in its position: it is the only
mechanic that looks at the two ends together without asking them to
match, so a word you have forged a hundred times can turn out to have
been an edge all along. EDGE completes the positional family with
BOOKEND and TAIL and SANDWICH: the word's first and last letters pay
when they match (BOOKEND), its last two pay when they match (TAIL), a
letter wrapped around another one pays (SANDWICH), and now the two
ends pay when they sit next to each other — and GAP, SPAN, LEAP, VAULT, STRIDE, BOUND, REACH, STRETCH, DECADE, ELEVEN, DOZEN, BAKER, FORTNIGHT, QUARTER, SWEET, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO, TWENTYTHREE and TWENTYFOUR have since extended the family to two, three, four, five, six, seven, eight, nine, ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty, twenty-one, twenty-two, twenty-three and twenty-four steps apart, so all twenty-seven ways a word's edges can relate pay. An EDGE can never be a BOOKEND (first =
last can never be one apart), a MIRROR, a STAIR or a CHOIR — but it
stacks with everything else: STREET is a LINK, a DOUBLE, a UNISON, a CLUSTER, an EDGE and a TRIO at once (83 points); GLYPH is a LINK, a PEAK, a
DRY, a CLUSTER and an EDGE at once (138 points); MOON is a LINK, a
DOUBLE, a PEAK, a UNISON and an EDGE at once (44 points).

A word whose **first and last letters are two steps apart in the alphabet** — BED, ROCKET, LISTEN — is a **GAP** (×1.5). The two ends of the word are two steps apart: B and D, R and T, L and N — one letter sits between the two ends on the alphabet, no wrap from A to Z. A GAP needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: CABLE is a bare GAP at once (26 points); ROCKET is a LINK, a theme word and a GAP at once (588 points as a level master); LISTEN is a LINK and a GAP at once (29 points — and the ANAGRAM of SILENT, so the pair pays twice). The alley runs CABLE (26) into CHARGE (43) into ROCKET (47), 116 points for three GAPs in one round. 416 words in the dictionary hold a gap — 6 of them are GAP-and-nothing-else (CABLE, CAPSULE, CAPTURE, CARVE, GLIDE, PERSON) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A GAP can never be a BOOKEND (first = last can never be two apart), a MIRROR or an EDGE — but it stacks with everything else: COOKIE is a LINK, a DOUBLE, a PEAK, a DUET, a UNISON and a GAP at once (165 points); COFFEE is a LINK, a DOUBLE, a PEAK, a UNISON, a TWIN, a TAIL and a GAP at once (289 points); COMMITTEE is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL and a GAP at once (271 points).

A word with **a letter repeating with exactly two letters between it** — ALWAYS, CLOCK, CHECK — is a **BRIDGE** (×1.5). One letter repeats with two letters between it: the same letter on both sides of two letters, like a bridge spanning the two letters in between. A BRIDGE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ALWAYS is a LINK, a BRIDGE, a CREST and an EIGHTEEN at once (88 points); LETTER is a LINK, a DOUBLE, a BRIDGE and a STRIDE at once (37 points); NOON is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND and a BRIDGE at once (131 points); DEED is a LOOP, a MIRROR, a DOUBLE, a PEAK, a UNISON, a BOOKEND and a BRIDGE at once (196 points). The alley runs ALWAYS (88) into COSMOS (54) into DISTANT (52), 194 points for three BRIDGEs in one round. 504 words in the dictionary hold a bridge — 0 of them are BRIDGE-and-nothing-else — and the mechanic's value lives in its shape: it completes the repeat family with SANDWICH — a letter repeats with one letter between it (SANDWICH, X?X) and now with two letters between it (BRIDGE, X??X), the two ways a letter can repeat across a gap, both paying. A BRIDGE can never be a STAIR, a SLIDE, a WEAVE or a QUINTET — but it stacks with everything else: DEGREE is a LINK, a DOUBLE, a PEAK, a UNISON, a TAIL, an EDGE, a BRIDGE and a TRIPLE at once (872 points as a level master); GORGEOUS is a LINK, a DUET, a CHOIR, a BRIDGE, a TRIO, a CREST and a DOZEN at once (299 points); ALWAYS, CANVAS, CLOCK and CONCERT are the masters of the four new levels (588, 621, 628 and 589 points).

A word with **a letter repeating with exactly three letters between it** —
GLOBAL, GROCERY, HOMEWORK — is a **TRIO** (×1.5). One letter repeats with
three letters between it: the same letter on both sides of three letters, like
a trio spanning the three letters in between. A TRIO needs no earlier word, so
it can fire on the very first forge of a round, and it stacks with everything
it can meet: GLOBAL is a TRIO and a VAULT at once (44 points); GROCERY is a TRIO and an EIGHTEEN at once (70 points as a LINK value); HOMEWORK is a TRIO and a SPAN at once (177 points — a LINK, a
theme word, a TRIO and a SPAN at once in a School round; the 79 in earlier
versions was the no-theme value); MADAM is a
LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TROUGH at once (666
points). The alley runs GLOBAL (44) into LIKELY (115) into LIVELY (106), 265
points for three TRIOs in one round. 371 words in the dictionary hold a trio — 0 of them are TRIO-and-nothing-else — and the
mechanic's value lives in its shape: it completes the repeat family with
SANDWICH and BRIDGE — a letter repeats with one letter between it (SANDWICH,
X?X), with two letters between it (BRIDGE, X??X), and now with three letters
between it (TRIO, X???X), the three ways a letter can repeat across a gap, all
paying. A TRIO can never be a STAIR or a SLIDE — a climbing or falling word
that repeats a letter four apart would need five of the same letter in a row —
but it stacks with everything else: STREET is a LINK, a DOUBLE, a UNISON, a
CLUSTER, an EDGE and a TRIO at once (83 points); CIVIC is a LOOP, a MIRROR, a
PEAK, a WEAVE, a BOOKEND, a SANDWICH and a TRIO at once (1300 points as a
level master); GLOBAL, GROCERY, HOMEWORK and INTERNAL are the masters of the
four new levels (544, 547, 677 and 571 points).

A word whose **letters climb, dip once, then climb again** — BLACK, BLADE, BLOCK — is a **STUMBLE** (×1.5). One wrong step on the way up: the letters climb, dip once, then climb again — exactly one adjacent descent, with a climb on both sides of the dip. A STUMBLE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BLACK is a STUMBLE and a STRETCH at once (57 points); FLAKY is a STUMBLE and a NINETEEN at once (48 points in the alley); SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE at once (752 points); CLOCK is a BRIDGE and a STUMBLE at once (628 points as a level master). The alley runs BLACK (57) into FLAKY (48) into IVORY (39), 144 points for three STUMBLEs in one round. 500 words in the dictionary hold a stumble — 0 of them are STUMBLE-and-nothing-else — and the mechanic's value lives in its shape: it joins the slope family — a word can climb (STAIR), fall (SLIDE), climb then fall (PEAK), fall then climb (VALLEY), zigzag (WAVE), or climb with one wrong step (STUMBLE), seven ways a word's letters can move, all paying. A STUMBLE can never be a STAIR or a SLIDE — a word with a dip in it can never climb or fall all the way — but it stacks with everything else: FORCE is an EDGE and a STUMBLE at once (29 points); GREEN is a LINK, a DOUBLE, a UNISON, a STUMBLE and a BOUND at once (49 points); SWEET is a LINK, a DOUBLE, a UNISON, an EDGE and a STUMBLE at once (66 points); BLACK, CENTURY, HISTORY and DESTINY are the masters of the four new levels (586, 597, 605 and 589 points).

A word whose **letters fall, step up once, then fall again** — CAVE, PLANE,
WRITE — is a **DIP** (×1.5). One wrong step on the way down: the letters fall,
step up once, then fall again — exactly one adjacent ascent, with a strict
descent on both sides of the rise. A DIP needs no earlier word, so it can fire
on the very first forge of a round, and it stacks with everything it can meet:
CAVE is a LINK, a WAVE, a WEAVE, a GAP and a DIP at once (79 points); PLANE is
a DIP and an ELEVEN at once (31 points as a LINK value); SHAPE is a DIP and a FORTNIGHT at once (32 points); WRITE
is a DIP and a theme word at once (28 points). The alley runs PLANE (31) into
SHAPE (32) into WRITE (42), 105 points for three DIPs in one round. 405 words in the dictionary hold a dip — 1 of them is DIP-and-nothing-else (ZEBRA) — and the mechanic's value
lives in its shape: it completes the slope family with STAIR, SLIDE, PEAK,
VALLEY, WAVE and STUMBLE — a word can climb (STAIR), fall (SLIDE), climb then
fall (PEAK), fall then climb (VALLEY), zigzag (WAVE), climb with one wrong
step (STUMBLE), or fall with one wrong step (DIP), the seven ways a word's
letters can move, all paying. A DIP can never be a STAIR, a SLIDE, a PEAK, a
VALLEY or a STUMBLE — a word with one rise and a fall on each side of it can
never climb all the way, fall all the way, or turn only once — but it stacks
with everything else: LATE is a LINK, a WAVE, a WEAVE, a DIP and a BOUND at once (35
points); LAKE is a LADDER, a WAVE, a WEAVE, a DIP and a BOUND at once (84 points);
BATTLE is a LINK, a DOUBLE, a CLUSTER, a DIP and a SPAN at once (610 points as a level
master); PLANE, GARLIC, SHAPE and WRITE are the masters of the four new levels
(546, 566, 566 and 553 points).

A word with **a letter repeating with exactly four letters between it** —
ADVENTURE, VEHICLE, TORNADO — is a **QUAD** (×1.5). One letter repeats with
four letters between it: the same letter on both sides of four letters, like
a quad spanning the four letters in between. A QUAD needs no earlier word, so
it can fire on the very first forge of a round, and it stacks with everything
it can meet: ADVENTURE is a LINK, a QUAD, a LEAP and a CREST at once (125 points); VEHICLE is a
LINK, a QUAD, a RAVINE and a SEVENTEEN at once (122 points); TORNADO is a QUAD, a VAULT and a TROUGH at once (43
points); REPLACE is a QUAD, a TROUGH and a BAKER at once (59 points); LECTURE is a QUAD and a BOUND at
once (32 points). The alley runs ADVENTURE (125) into REPLACE (65) into VEHICLE (97), 287 points for three QUADs in one round. 213 words in the dictionary hold
a quad — 0 of them is QUAD-and-nothing-else — ACROBAT left the bare list when NINETEEN landed in v54 — and the mechanic's value lives in its shape: it
completes the repeat family with SANDWICH, BRIDGE and TRIO — a letter repeats
with one letter between it (SANDWICH, X?X), with two letters between it
(BRIDGE, X??X), with three letters between it (TRIO, X???X), and now with four
letters between it (QUAD, X????X), the four ways a letter can repeat across a
gap, all paying. A QUAD can never be a STAIR or a SLIDE — a climbing or
falling word that repeats a letter five apart would need six of the same
letter in a row — but it stacks with everything else: TENANT is a LOOP, a NEST, a FUSE, a BOOKEND, a SANDWICH, a QUAD and a TROUGH at once (565 points in the cover scene's chain); SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL,
a STUMBLE, a QUAD and a TRIPLE at once (752 points); THREAT is a LOOP, a NEST, a DUET, a CLUSTER, a BOOKEND, a QUAD and a TROUGH at once (693 points in the NEST chain);
VENTURE, VEHICLE, TORNADO and LECTURE are the masters of the four new levels
(581, 682, 597 and 573 points).

A word where **a letter repeats with exactly five letters between it** — ROSEMARY, COMEBACK, STARFISH — is a **PENTA** (×1.5). One letter repeats with five letters between it: the same letter on both sides of five letters, like a penta spanning the five letters in between. A PENTA needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ROSEMARY is a LINK, a PENTA and a BOUND at once (77 points as a LINK value); COMEBACK is a LINK, a PENTA and a REACH at once (118 points as a LINK value); STARFISH is a LINK, a PENTA and an ELEVEN at once (83 points as a LINK value); UNDERCUT is a LINK, an EDGE, a PENTA and a RAVINE at once (97 points as a LINK value); UPPERCUT is a LINK, a DOUBLE, an EDGE and a PENTA at once (103 points as a LINK value); OVERFLOW is a LINK, a CLUSTER, a PENTA, a RANGE and a REACH at once (226 points as a LINK value); HEADACHE is a LINK, a DUET, a SANDWICH, a PENTA, a SPAN and a RAVINE at once (339 points as a LINK value). The alley runs STARFISH (83) into HEADACHE (410) into ECLIPSE (257), 750 points for three PENTAs in one round. 89 words in the dictionary hold a penta — 0 of them is PENTA-and-nothing-else — and the mechanic's value lives in its shape: it completes the repeat family with SANDWICH, BRIDGE, TRIO and QUAD — a letter repeats with one letter between it (SANDWICH, X?X), with two letters between it (BRIDGE, X??X), with three letters between it (TRIO, X???X), with four letters between it (QUAD, X????X), and now with five letters between it (PENTA, X?????X), the five ways a letter can repeat across a gap, all paying. A PENTA can never be a STAIR or a SLIDE — a climbing or falling word that repeats a letter six apart would need seven of the same letter in a row — but it stacks with everything else: EPISODE is a LOOP, a WEAVE, a BOOKEND, a PENTA and a RANGE at once (243 points as a LINK value); NECKLACE is a CLUSTER, a TRIO, a PENTA, a TROUGH and a STRETCH at once (213 points); CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA and a QUARTER at once (133 points as a LINK value); STARFISH, SEAHORSE, OREGANO and LIGHTNING are the masters of the four new levels (624, 646, 792 and 1182 points).
A word where **a letter repeats with exactly six letters between it** — ESTIMATE, EXCHANGE, PROFESSOR — is a **GAP6** (×1.5). One letter repeats with six letters between it: the same letter on both sides of six letters, like a gap spanning the six letters in between. A GAP6 needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ESTIMATE is a LINK, a LOOP, a BOOKEND, a TRIO and a GAP6 at once (177 points as a LINK value); EXCHANGE is a LINK, a LOOP, a CLUSTER, a BOOKEND and a GAP6 at once (372 points as a LINK value); PROFESSOR is a LINK, a DOUBLE, a GAP, a QUAD and a GAP6 at once (168 points as a LINK value); HEADLIGHT is a LINK, a DUET, a CLUSTER, a GAP6, a TROUGH and a DOZEN at once (368 points as a LINK value); STEAMBOAT is a LINK, a DUET, an EDGE, a TRIO and a GAP6 at once (188 points as a LINK value); PENTHOUSE is a LINK, a DUET, a CLUSTER, a GAP6, a RAVINE and an ELEVEN at once (303 points as a LINK value); ENTANGLE is a LINK, a LOOP, a CLUSTER, a BOOKEND, a BRIDGE and a GAP6 at once (239 points as a LINK value). The alley runs PENTHOUSE (303) into ESTIMATE (517) into EXCHANGE (1053), 1053 points for three GAP6s in one round. 30 words in the dictionary hold a gap6 — 0 of them is GAP6-and-nothing-else — and the mechanic's value lives in its shape: it completes the repeat family with SANDWICH, BRIDGE, TRIO, QUAD and PENTA — a letter repeats with one letter between it (SANDWICH, X?X), with two letters between it (BRIDGE, X??X), with three letters between it (TRIO, X???X), with four letters between it (QUAD, X????X), with five letters between it (PENTA, X?????X), and now with six letters between it (GAP6, X??????X), the six ways a letter can repeat across a gap, all paying. A GAP6 can never be a STAIR or a SLIDE — a climbing or falling word that repeats a letter seven apart would need eight of the same letter in a row — but it stacks with everything else: MOONBEAM is a LINK, a LOOP, a DOUBLE, a DUET, a UNISON, a BOOKEND and a GAP6 at once (465 points as a LINK value); STARLIGHT is a LINK, a CLUSTER, an EDGE, a GAP6 and a RANGE at once (188 points as a LINK value); HARMONICA is a LINK, a GAP6, a RAVINE and a BOUND at once (154 points as a LINK value); STARLIGHT, MOONBEAM, HARMONICA and PROFESSOR are the masters of the four new levels (781, 1198, 731 and 752 points).

A word where **a letter repeats with exactly seven letters between it** — SOMETIMES, ANDROMEDA, EVAPORATE — is a **GAP7** (×1.5). One letter repeats with seven letters between it: the same letter on both sides of seven letters, like a gap spanning the seven letters in between. A GAP7 needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: SOMETIMES is a LINK, a WEAVE, a BOOKEND, a TRIO and a GAP7 at once (375 points as a LINK value); ANDROMEDA is a LINK, a CLUSTER, a BOOKEND, a QUAD, a GAP7 and a CREST at once (563 points as a LINK value); EVAPORATE is a LINK, a WAVE, a WEAVE, a BOOKEND, a TRIO and a GAP7 at once (606 points as a LINK value); ENCOURAGE is a LINK, a DUET, a BOOKEND and a GAP7 at once (231 points as a LINK value); DEVELOPED is a LINK, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a GAP7 and a CREST at once (1039 points as a LINK value); ELABORATE is a LINK, a WEAVE, a BOOKEND, a TRIO and a GAP7 at once (317 points as a LINK value); TRANSPORT is a LINK, a CLUSTER, a BOOKEND, a PENTA, a GAP7 and a TROUGH at once (476 points as a LINK value); YESTERDAY is a LINK, a BOOKEND, a BRIDGE and a GAP7 at once (308 points as a LINK value). The alley runs EVAPORATE (606) into ENCOURAGE (885) into ELABORATE (1342), 1342 points for three GAP7s in one round. 10 words in the dictionary hold a gap7 — 0 of them is GAP7-and-nothing-else — and the mechanic's value lives in its shape: it completes the repeat family with SANDWICH, BRIDGE, TRIO, QUAD, PENTA and GAP6 — a letter repeats with one letter between it (SANDWICH, X?X), with two letters between it (BRIDGE, X??X), with three letters between it (TRIO, X???X), with four letters between it (QUAD, X????X), with five letters between it (PENTA, X?????X), with six letters between it (GAP6, X??????X), and now with seven letters between it (GAP7, X???????X), the seven ways a letter can repeat across a gap, all paying. A GAP7 can never be a STAIR or a SLIDE — a climbing or falling word that repeats a letter eight apart would need nine of the same letter in a row — but it stacks with everything else: REDIVIDER is a LINK, a LOOP, a MIRROR, a WEAVE, a BOOKEND, a SANDWICH, a TRIO, a PENTA, a GAP7 and a TROUGH at once (2045 points as a LINK value); TREBUCHET is a LINK, a LOOP, a BOOKEND, a QUAD and a GAP7 at once (308 points as a LINK value); SOMETIMES, ANDROMEDA, EVAPORATE and ENCOURAGE are the masters of the four new levels (1063, 1344, 1409 and 846 points).

A word where **a letter appears exactly three times** — EERIE, CABANA, TATTOO — is a **TRIPLE** (×1.5). One letter shows up three times in the word, in any positions: EERIE has three E's, CABANA has three A's, TATTOO has three T's. A letter appearing four or more times is NOT a TRIPLE — that is a rarer shape still, and only six words in the dictionary hold one. A TRIPLE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: EERIE is a LOOP, a DOUBLE, a PEAK, a DUET, a UNISON, a BOOKEND, a BRIDGE and a TRIPLE at once (278 points as a LINK value); CABANA is a LINK, a WAVE, a WEAVE, a SANDWICH, a GAP, a RAVINE and a TRIPLE at once (248 points as a LINK value); TATTOO is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL, a SANDWICH, a DIP, a VAULT and a TRIPLE at once (279 points as a LINK value); FRESHNESS is a LINK, a DOUBLE, a CLUSTER, a TAIL, a TRIO, a BAKER and a TRIPLE at once (406 points as a LINK value); CRANBERRY is a LINK, a DOUBLE, a CLUSTER, a QUAD, a TWENTYTWO and a TRIPLE at once (289 points as a LINK value); RASPBERRY is a LINK, a DOUBLE, a CLUSTER, a PENTA, a BOUND and a TRIPLE at once (289 points as a LINK value); SOCIOLOGY is a LINK, a DUET, a SANDWICH, a BRIDGE, a STRIDE and a TRIPLE at once (325 points as a LINK value); DETERGENT is a LINK, a SANDWICH, a BRIDGE, a PENTA, a RANGE, a SWEET and a TRIPLE at once (357 points as a LINK value). The alley runs CABANA (248) into AVALANCHE (693) into EERIE (1093), 1093 points for three TRIPLEs in one round. 143 words in the dictionary hold a triple — 0 of them is TRIPLE-and-nothing-else — and the mechanic's value lives in its count: it opens the count family — a letter appears exactly three times, the first mechanic that counts how many times a letter shows up instead of where it sits or how far apart its ends are. A TRIPLE can never be a STAIR or a SLIDE — a climbing or falling word with a letter three times would need three of the same letter in a row — and in this dictionary no TRIPLE is a MIRROR, a QUINTET or a CHOIR — but it stacks with everything else: AVALANCHE is a LINK, a WAVE, a CLUSTER, a SANDWICH, a LEAP and a TRIPLE at once (693 points in the alley); SUCCESS is a LOOP, a DOUBLE, a TWIN, a BOOKEND, a TAIL, a STUMBLE, a QUAD and a TRIPLE at once (752 points); SEAMLESS is a LOOP, a DOUBLE, a DUET, a BOOKEND, a TAIL, a TRIO, a PENTA and a TRIPLE at once (1621 points as the Seamless master); CRANBERRY, RASPBERRY, SOCIOLOGY and DETERGENT are the masters of the four new levels (933, 933, 987 and 1036 points).

A word whose **first and last letters are exactly three steps apart in the alphabet** — BADGE, BRIDGE, EPOCH — is a **SPAN** (×1.5). The two ends of the word are three steps apart: B and E, B and E, E and H — two letters sit between the two ends on the alphabet, no wrap from A to Z. A SPAN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BRIDGE is a SPAN, a LINK and a CREST at once (49 points); BADGE is a bare SPAN and a LINK at once (26 points); EPOCH is a bare SPAN and a LINK at once (42 points in the alley). The alley runs BADGE (26) into BRIDGE (36) into EPOCH (42), 104 points for three SPANs in one round. 290 words in the dictionary hold a span — 5 of them are SPAN-and-nothing-else (BADGE, EPOCH, OTHER, OWNER, WALNUT) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A SPAN can never be a BOOKEND (first = last can never be three apart), a MIRROR, an EDGE or a GAP — but it stacks with everything else: DOG is a LINK, a PEAK, a WAVE, a WEAVE and a SPAN at once (38 points); WET is a LINK, a VALLEY, a WAVE, a WEAVE and a SPAN at once (46 points); BATTLE is a LINK, a DOUBLE, a CLUSTER, a DIP and a SPAN at once (610 points as a level master); HOMEWORK is a LINK, a theme word, a TRIO and a SPAN at once (177 points in a School round); BADGE, BRIDGE, VICTORY and NETWORK are the masters of the four new levels (539, 573, 622 and 613 points).

A word whose **first and last letters are exactly four steps apart in the alphabet** — ACTIVE, PARENT, PLANET — is a **LEAP** (×1.5). The two ends of the word are four steps apart: A and E, P and T, P and T — three letters sit between the two ends on the alphabet, no wrap from A to Z. A LEAP needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ACTIVE is a LINK, a LEAP and a CREST at once (54 points); PARENT is a LINK, a LEAP and a TROUGH at once (39 points); ADVICE is a bare LEAP at once (39 points). The alley runs ADVICE (39) into EULOGIA (118) into ACTIVE (78), 235 points for three LEAPs in one round. 319 words in the dictionary hold a leap — 8 of them are LEAP-and-nothing-else (ADVICE, CHARMING, IGNORE, NUMBER, PROFIT, PROJECT, TURNIP, WALRUS) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A LEAP can never be a BOOKEND (first = last can never be four apart), a MIRROR, an EDGE, a GAP or a SPAN — but it stacks with everything else: RAIN is a LINK, a VALLEY, a DUET and a LEAP at once (23 points); TEARDROP is a NEST, a FUSE, a DUET, a CLUSTER, a SANDWICH and a LEAP at once (263 points — 789 while molten); EUNOIA is a LINK, a DUET, a QUINTET, a CHOIR, a LEAP and a CREST at once (99 points); GARLIC is a LINK, a DIP and a LEAP at once (566 points as a level master); ADVENTURE is a LINK, a QUAD, a LEAP and a CREST at once (688 points as the Travel master); ACTIVE, HOSPITAL, PLANET and VENDOR are the masters of the four new levels (581, 615, 559 and 573 points).

A word whose **first and last letters are exactly five steps apart in the alphabet** — BOXING, MASTER, WINTER — is a **VAULT** (×1.5). The two ends of the word are five steps apart: B and G, M and R, W and R — four letters sit between the two ends on the alphabet, no wrap from A to Z. A VAULT needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BOXING is a LINK, a VAULT and a CREST at once (78 points); MASTER is a LINK, a VAULT and a TROUGH at once (39 points); RAINBOW is a LINK, a DUET, a VAULT and a TROUGH at once (118 points in the alley). The alley runs MASTER (39) into RAINBOW (118) into WINTER (63), 220 points for three VAULTs in one round. 273 words in the dictionary hold a vault — 7 of them are VAULT-and-nothing-else (BROWSING, GRATEFUL, MOTHER, SALMON, SATURN, TEMPO, TURKEY) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A VAULT can never be a BOOKEND (first = last can never be five apart), a MIRROR, an EDGE, a GAP, a SPAN or a LEAP — but it stacks with everything else: SUN is a LINK, a PEAK, a WAVE, a WEAVE and a VAULT at once (23 points); KEEP is a LINK, a DOUBLE, a VALLEY, a UNISON and a VAULT at once (73 points); GLOBAL is a LINK, a TRIO and a VAULT at once (44 points); TORNADO is a LINK, a QUAD, a VAULT and a TROUGH at once (597 points as a level master); WARRIOR, MENTOR, SATURN and BOXING are the masters of the four new levels (728, 559, 529 and 617 points).

A word whose **letters fall, rise, fall, then rise again** — BASKET, MARKET, TRAVEL, HARVEST — is a **TROUGH** (×1.5). The letters change direction exactly three times, the first change a descent, with no flat step: BASKET falls B-A, rises A-S, falls S-K-E, rises E-T — two valleys in one word. A TROUGH needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BASKET is a TROUGH and an EIGHTEEN at once (59 points); MELODY is a TROUGH and a DOZEN at once (59 points); JACKET is a LINK, a theme word and a TROUGH at once (639 points as a level master). The alley runs BASKET (59) into TROPICAL (86) into LAWYER (85), 230 points for three TROUGHs in one round. 542 words in the dictionary hold a trough — 0 of them are TROUGH-and-nothing-else — and the mechanic's value lives in its shape: it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE and STUMBLE — a word's letters can climb (STAIR), fall (SLIDE), rise then fall (PEAK), fall then rise (VALLEY), zigzag (WAVE), climb with one dip (STUMBLE), and now fall, rise, fall, then rise again (TROUGH), the two-valley word. A TROUGH can never be a STAIR, a SLIDE, a PEAK or a VALLEY (three direction changes is none of those shapes) — but it stacks with everything else: TENANT is a LOOP, a NEST, a FUSE, a BOOKEND, a SANDWICH, a QUAD and a TROUGH at once (565 points in the cover scene's chain); MADAM is a LOOP, a MIRROR, a WAVE, a WEAVE, a BOOKEND, a SANDWICH, a TRIO and a TROUGH at once (666 points); TRYST is a LOOP, a WAVE, a DRY, a CLUSTER, a BOOKEND, a TRIO and a TROUGH at once (355 points); RAINBOW is a LINK, a theme word, a DUET, a VAULT and a TROUGH at once (646 points as the Summit master); RHYTHM is a LINK, a theme word, a DRY, a CLUSTER, a BRIDGE, a VAULT and a TROUGH at once (921 points as the Rhythm master); BASKET, CARPET, JACKET and MELODY are the masters of the four new levels (588, 573, 639 and 588 points).

A word whose **letters rise, fall, rise, then fall again** — CUSTOM, EMBARK, ORANGE, DRAGON — is a **CREST** (×1.5). The letters change direction exactly three times, the first change an ascent, with no flat step: CUSTOM rises C-U, falls U-S, rises S-T, falls T-O-M — two peaks in one word. A CREST needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: CUSTOM is a CREST and a DECADE at once (49 points); ORANGE is a CREST and a DECADE at once (34 points); DRAGON is a LINK, a theme word, a CREST and a DECADE at once (559 points as a level master). The alley runs INLETS (29) into STABLE (47) into EMBARK (99), 175 points for three CRESTs in one round. 387 words in the dictionary hold a crest — 0 of them are CREST-and-nothing-else — and the mechanic's value lives in its shape: it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE and TROUGH — a word's letters can climb (STAIR), fall (SLIDE), rise then fall (PEAK), fall then rise (VALLEY), zigzag (WAVE), climb with one dip (STUMBLE), fall, rise, fall, then rise again (TROUGH), and now rise, fall, rise, then fall again (CREST), the two-peaks word. A CREST can never be a STAIR, a SLIDE, a PEAK, a VALLEY, a STUMBLE, a DIP or a TROUGH (three direction changes is none of those shapes) — but it stacks with everything else: ACTIVE is a LINK, a LEAP and a CREST at once (54 points); QUEUE is a LINK, a WAVE, a DUET, a CHOIR, a SANDWICH, a CREST and a DOZEN at once (311 points); ADVENTURE is a LINK, a QUAD, a LEAP and a CREST at once (688 points as the Travel master); DRAGON, CHIPMUNK, SURFING and ORANGE are the masters of the four new levels (559, 686, 589 and 551 points).

A word whose **letters fall, rise, fall, rise, then fall again** — LEXIFORGE, MISTAKE, TSUNAMI, VINTAGE — is a **RAVINE** (×1.5). The letters change direction exactly four times, the first change a descent, with no flat step: MISTAKE falls M-I, rises I-S-T, falls T-A, rises A-K, falls K-E — two valleys in one word. A RAVINE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: MISTAKE is a RAVINE and a REACH at once (70 points); TSUNAMI is a RAVINE and an ELEVEN at once (49 points as a LINK value); LEXIFORGE is a RAVINE, a BOUND and a GAP6 at once (231 points in the alley). The alley runs MISTAKE (70) into WONDERFUL (75) into LEXIFORGE (231), 376 points for three RAVINEs in one round. 224 words in the dictionary hold a ravine — 0 of them are RAVINE-and-nothing-else — and the mechanic's value lives in its shape: it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH and CREST — a word's letters can climb (STAIR), fall (SLIDE), rise then fall (PEAK), fall then rise (VALLEY), zigzag (WAVE), climb with one dip (STUMBLE), fall, rise, fall, then rise again (TROUGH), rise, fall, rise, then fall again (CREST), and now fall, rise, fall, rise, then fall again (RAVINE), the two-valleys word — and its rise-first twin RANGE, the two-peaks word. A RAVINE can never be a STAIR, a SLIDE, a PEAK, a VALLEY, a STUMBLE, a DIP, a TROUGH or a CREST (four direction changes is none of those shapes) — but it stacks with everything else: FACETIOUS is a LINK, a DUET, a QUINTET, a CHOIR, a RAVINE and a BAKER at once (303 points); SPRING is a LINK, a WAVE, a CLUSTER, a RAVINE and a DOZEN at once (99 points); VEHICLE is a LINK, a QUAD, a RAVINE and a SEVENTEEN at once (122 points); TSUNAMI, SKATING, SIDEWALK and VINTAGE are the masters of the four new levels (573, 597, 642 and 589 points).

A word whose **letters rise, fall, rise, fall, then rise again** — ANCIENT, ANIMAL, APOLOGY, AUGUST — is a **RANGE** (×1.5). The letters change direction exactly four times, the first change an ascent, with no flat step: CHAPTER rises C-H, falls H-A, rises A-P-T, falls T-E, rises E-R — two peaks in one word. A RANGE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ADVISOR is a RANGE and a SEVENTEEN at once (59 points); CHAPTER is a RANGE and a QUARTER at once (76 points as a LINK value); EPISODE is a LOOP, a WEAVE, a BOOKEND, a PENTA and a RANGE at once (243 points as a LINK value). The alley runs ADVISOR (59) into DISCOVERY (85) into BLUSTERY (61), 205 points for three RANGEs in one round. 231 words in the dictionary hold a range — 0 of them are RANGE-and-nothing-else — and the mechanic's value lives in its shape: it completes the slope family with STAIR, SLIDE, PEAK, VALLEY, WAVE, STUMBLE, TROUGH, CREST and RAVINE — a word's letters can climb (STAIR), fall (SLIDE), rise then fall (PEAK), fall then rise (VALLEY), zigzag (WAVE), climb with one dip (STUMBLE), fall, rise, fall, then rise again (TROUGH), rise, fall, rise, then fall again (CREST), fall, rise, fall, rise, then fall again (RAVINE), and now rise, fall, rise, fall, then rise again (RANGE), the two-peaks word — the four-change pair, RAVINE falls first, RANGE rises first. A RANGE can never be a STAIR, a SLIDE, a PEAK, a VALLEY, a STUMBLE, a DIP, a TROUGH, a CREST or a RAVINE (four direction changes is none of those shapes) — but it stacks with everything else: OVERLAP is an EDGE and a RANGE at once (43 points); EQUATOR is a DUET, a RANGE and a BAKER at once (86 points); INTERNAL is a LINK, a TRIO, a SPAN and a RANGE at once (571 points as a level master); HOSPITAL is a LINK, a theme word, a LEAP and a RANGE at once (615 points as a level master); CHAPTER, GRAVITY, DISCOVER and PRODUCE are the masters of the four new levels (613, 576, 624 and 597 points).

A word whose **first and last letters are exactly six steps apart in the alphabet** — FESTIVAL, THORN, LUMBER, FORMAL, FRUGAL — is a **STRIDE** (×1.5). The two ends of the word are six steps apart: F and L, T and N, L and R, F and L, F and L — five letters sit between the two ends on the alphabet, no wrap from A to Z. A STRIDE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: THORN is a bare STRIDE at once (23 points); LUMBER is a bare STRIDE at once (33 points); TOUCAN is a DUET, a TROUGH and a STRIDE at once (588 points as a level master). The alley runs THORN (23) into NIGHT (72) into TOUCAN (85), 180 points for three STRIDEs in one round. 235 words in the dictionary hold a stride — 6 of them are STRIDE-and-nothing-else (FESTIVAL, FORMAL, FRUGAL, LUMBER, THORN, TURBAN) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A STRIDE can never be a BOOKEND (first = last can never be six apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP or a VAULT — but it stacks with everything else: FOOTBALL is a LINK, a DOUBLE, a UNISON, a TWIN, a TAIL and a STRIDE at once (216 points); FULL is a LINK, a DOUBLE, a PEAK, a TAIL and a STRIDE at once (51 points); TEN is a LINK, a VALLEY, a WAVE, a WEAVE and a STRIDE at once (23 points); THORN, LUMBER, KINDLE and TOUCAN are the masters of the four new levels (535, 549, 682 and 588 points).

A word whose **first and last letters are exactly seven steps apart in the alphabet** — NUTMEG, ROSEMARY, ANGELFISH, GOLDEN — is a **BOUND** (×1.5). The two ends of the word are seven steps apart: N and G, R and Y, A and H, G and N — six letters sit between the two ends on the alphabet, no wrap from A to Z. A BOUND needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: NUTMEG is a bare BOUND and a LINK at once (29 points); ROSEMARY is a PENTA, a BOUND and a LINK at once (77 points); ANGELFISH is a bare BOUND and a LINK at once (68 points); GOLDEN is a bare BOUND and a LINK at once (26 points). The alley runs ANGELFISH (68) into HYDRA (143) into AFTERMATH (235), 446 points for three BOUNDs in one round. 216 words in the dictionary hold a bound — 3 of them are BOUND-and-nothing-else (NUTMEG, ANGELFISH, GOLDEN) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A BOUND can never be a BOOKEND (first = last can never be seven apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT or a STRIDE — but it stacks with everything else: HYDRA is a LINK, a WAVE, a CLUSTER, a CREST and a BOUND at once (143 points in the alley); AFTERMATH is a LINK, a QUAD, a PENTA and a BOUND at once (235 points in the alley); NUTMEG, ROSEMARY, ANGELFISH and GOLDEN are the masters of the four new levels (544, 615, 603 and 539 points).

A word whose **first and last letters are exactly eight steps apart in the alphabet** — MACHINE, STICK, STOCK — is a **REACH** (×1.5). The two ends of the word are eight steps apart: M and E, S and K, S and K — seven letters sit between the two ends on the alphabet, no wrap from A to Z. A REACH needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: MACHINE is a bare REACH and a LINK at once (50 points); UNIFORM is a bare REACH and a LINK at once (43 points); COMEBACK is a PENTA, a REACH and a LINK at once (118 points); MEGAPHONE is a LINK, a REACH and a GAP6 at once (109 points); STICK is a bare REACH and a LINK at once (32 points); STOCK is a bare REACH and a LINK at once (32 points). The alley runs MACHINE (50) into ELM (20) into MEGAPHONE (157), 227 points for three REACHs in one round. 220 words in the dictionary hold a reach — 4 of them are REACH-and-nothing-else (MACHINE, STICK, STOCK, UNIFORM) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A REACH can never be a BOOKEND (first = last can never be eight apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE or a BOUND — but it stacks with everything else: ELM is a LINK, a STAIR and a REACH at once (20 points in the alley); MACHINE, UNIFORM, COMEBACK and MEGAPHONE are the masters of the four new levels (576, 565, 677 and 664 points).

A word whose **first and last letters are exactly nine steps apart in the alphabet** — BRICK, THINK, PRICEY — is a **STRETCH** (×1.5). The two ends of the word are nine steps apart: B and K, T and K, P and Y — eight letters sit between the two ends on the alphabet, no wrap from A to Z. A STRETCH needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BRICK is a bare STRETCH and a LINK at once (38 points); THINK is a bare STRETCH and a LINK at once (35 points); PRICEY is a bare STRETCH and a LINK at once (42 points); BOOKMARK is a STRETCH, a DOUBLE, a UNISON and a TRIO at once (221 points). The alley runs BRICK (38) into KNOB (47) into BOOKMARK (319), 404 points for three STRETCHs in one round. 180 words in the dictionary hold a stretch — 3 of them are STRETCH-and-nothing-else (BRICK, THINK, PRICEY) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A STRETCH can never be a BOOKEND (first = last can never be nine apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND or a REACH — but it stacks with everything else: KNOB is a LINK, a PEAK and a STRETCH at once (47 points in the alley); NECKLACE is a CLUSTER, a TRIO, a PENTA, a TROUGH and a STRETCH at once (213 points); LOGIC is a WAVE, a WEAVE, a CREST and a STRETCH at once (53 points); BRICK, THINK, PRICEY and BOOKMARK are the masters of the four new levels (557, 553, 564 and 832 points).

A word whose **first and last letters are exactly ten steps apart in the alphabet** — DESIGN, RADISH, BENGAL — is a **DECADE** (×1.5). The two ends of the word are ten steps apart: D and N, R and H, B and L — nine letters sit between the two ends on the alphabet, no wrap from A to Z. A DECADE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: DESIGN is a bare DECADE and a LINK at once (26 points); RADISH is a bare DECADE and a LINK at once (33 points); BENGAL is a bare DECADE and a LINK at once (29 points); DANDELION is a LINK, a DECADE, a DUET, a BRIDGE and a PENTA at once (159 points). The alley runs DESIGN (26) into NOMAD (42) into DANDELION (229), 297 points for three DECADEs in one round. 140 words in the dictionary hold a decade — 3 of them are DECADE-and-nothing-else (DESIGN, RADISH, BENGAL) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A DECADE can never be a BOOKEND (first = last can never be ten apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH or a STRETCH — but it stacks with everything else: NOMAD is a LINK, a WEAVE and a DECADE at once (42 points in the alley); DECAGON is a LINK, a WEAVE, a CREST and a DECADE at once (89 points as a LINK value); DROWN is a LINK, a WAVE, a CREST and a DECADE at once (59 points as a LINK value); AARDVARK is a LINK, a DOUBLE, a UNISON, a CLUSTER, a TRIO and a DECADE at once (266 points as a LINK value); DESIGN, RADISH, BENGAL and DANDELION are the masters of the four new levels (539, 549, 544 and 738 points).

A word whose **first and last letters are exactly eleven steps apart in the alphabet** — PRICE, PRIDE, PICTURE, ANGEL — is an **ELEVEN** (×1.5). The two ends of the word are eleven steps apart: P and E, P and E, P and E, A and L — ten letters sit between the two ends on the alphabet, no wrap from A to Z. An ELEVEN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: PRICE is a bare ELEVEN and a LINK at once (26 points); PRIDE is a bare ELEVEN and a LINK at once (23 points); PICTURE is a bare ELEVEN and a LINK at once (40 points); ANGEL is a bare ELEVEN and a LINK at once (18 points). The alley runs PRICE (26) into EQUIP (127) into PICTURE (57), 210 points for three ELEVENs in one round. 232 words in the dictionary hold an eleven — 9 of them are ELEVEN-and-nothing-else (INFECT, INSECT, PICTURE, PRICE, PRIDE, STOMACH, SLOTH, PASTURE, ANGEL) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. An ELEVEN can never be a BOOKEND (first = last can never be eleven apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH or a DECADE — but it stacks with everything else: EQUIP is a LINK, a DUET, a STUMBLE and an ELEVEN at once (127 points in the alley); CAUTION is a LINK, a DUET, a RAVINE and an ELEVEN at once (73 points as a LINK value); DOMINO is a LINK, a WEAVE, a TRIO and an ELEVEN at once (66 points as a LINK value); INHERIT is a LINK, a QUAD, a RANGE and an ELEVEN at once (81 points as a LINK value); MATRIX is a LINK, a TROUGH and an ELEVEN at once (73 points as a LINK value); PRICE, PRIDE, PICTURE and ANGEL are the masters of the four new levels (539, 535, 559 and 526 points).

## The furnace

Every forged word adds heat. At full heat the forge goes **MOLTEN** for
20 seconds: all points double and tiles glow gold. Forging while molten
adds +5 seconds.

## Scoring

Letters pay their value (rare letters pay more); longer words pay more;
a streak of good forges raises your multiplier up to ×2.0; a theme word
pays +50%; a LINK pays +50%; a LOOP pays ×2; a DOUBLE pays +25%; a MIRROR
pays ×1.5; an ECHO pays ×1.5; an ANAGRAM pays ×1.5; a LADDER pays ×1.5; a NEST pays ×1.5; a FUSE pays ×1.5 (and always pays the NEST bonus too); a STAIR pays ×1.5; a SLIDE pays ×1.5; a PEAK pays ×1.5; a VALLEY pays ×1.5; a WAVE pays ×1.5; a WEAVE pays ×1.5; a DUET pays ×1.5; a UNISON pays ×1.5; a TWIN pays ×1.5; a DRY pays ×1.5; a QUINTET pays ×1.5; a CLUSTER pays ×1.5; a CHOIR pays ×1.5; a BOOKEND pays ×1.5; a TAIL pays ×1.5; a SANDWICH pays ×1.5; an EDGE pays ×1.5; a GAP pays ×1.5; a BRIDGE pays ×1.5; a TRIO pays ×1.5; a STUMBLE pays ×1.5; a DIP pays ×1.5; a QUAD pays ×1.5; a PENTA pays ×1.5; a GAP6 pays ×1.5; a GAP7 pays ×1.5; a SPAN pays ×1.5; a LEAP pays ×1.5; a VAULT pays ×1.5; a TROUGH pays ×1.5; a CREST pays ×1.5; a RAVINE pays ×1.5; a RANGE pays ×1.5; a STRIDE pays ×1.5; a BOUND pays ×1.5; a REACH pays ×1.5; a STRETCH pays ×1.5; a DECADE pays ×1.5; an ELEVEN pays ×1.5; a DOZEN pays ×1.5; a BAKER pays ×1.5; a FORTNIGHT pays ×1.5; a QUARTER pays ×1.5; a SWEET pays ×1.5; a SEVENTEEN pays ×1.5; an EIGHTEEN pays ×1.5; a NINETEEN pays ×1.5; a TWENTY pays ×1.5; a TWENTYONE pays ×1.5; a TWENTYTWO pays ×1.5; a TWENTYTHREE pays ×1.5; a TWENTYFOUR pays ×1.5; a TRIPLE pays ×1.5; LINKs in a row build a chain (+10% each, up to +50%); the level's
**Master Word** pays +500 and finishes the level at once.

A word whose **first and last letters are exactly twelve steps apart in the alphabet** — BROKEN, FINGER, HONEST — is a **DOZEN** (×1.5). The two ends of the word are twelve steps apart: B and N, F and R, H and T — eleven letters sit between the two ends on the alphabet, no wrap from A to Z. A DOZEN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BROKEN is a bare DOZEN and a LINK at once (39 points); FINGER is a bare DOZEN and a LINK at once (33 points); HONEST is a bare DOZEN and a LINK at once (29 points); MONKEY is a bare DOZEN and a LINK at once (49 points). The alley runs FINGER (33) into ROOF (62) into FOSTER (63), 158 points for three DOZENs in one round. 209 words in the dictionary hold a dozen — 9 of them are DOZEN-and-nothing-else (BROKEN, BURDEN, FINGER, HONEST, MONKEY, WHISK, FISHER, STARLING, PACKED) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A DOZEN can never be a BOOKEND (first = last can never be twelve apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE or an ELEVEN — but it stacks with everything else: ROOF is a LINK, a DOUBLE, a SLIDE, a UNISON and a DOZEN at once (62 points in the alley); BECKON is a LINK, a CREST and a DOZEN at once (69 points as a LINK value); LATEX is a LINK, a WAVE, a WEAVE, a TROUGH and a DOZEN at once (118 points as a LINK value); SOMETHING is a LINK, a RAVINE and a DOZEN at once (96 points as a LINK value); BROKEN, FINGER, HONEST and MONKEY are the masters of the four new levels (559, 549, 544 and 573 points).

A word whose **first and last letters are exactly thirteen steps apart in the alphabet** — BINGO, JIGSAW, HAIKU — is a **BAKER** (×1.5). The two ends of the word are thirteen steps apart: B and O, J and W, H and U — twelve letters sit between the two ends on the alphabet, no wrap from A to Z. A BAKER needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: PLASTIC is a bare BAKER and a LINK at once (40 points); ASPEN is a bare BAKER and a LINK at once (20 points); ABDOMEN is a bare BAKER and a LINK at once (43 points); RINSE is a bare BAKER and a LINK at once (15 points). The alley runs ASPEN (20) into NEBULA (71) into ALIEN (32), 123 points for three BAKERs in one round. 170 words in the dictionary hold a baker — 5 of them are BAKER-and-nothing-else (PLASTIC, THING, ASPEN, ABDOMEN, RINSE) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A BAKER can never be a BOOKEND (first = last can never be thirteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN or a DOZEN — but it stacks with everything else: BINGO is a LINK, a STUMBLE and a BAKER at once (35 points as a LINK value); JIGSAW is a LINK, a TROUGH and a BAKER at once (83 points as a LINK value); HAIKU is a LINK, a VALLEY, a DUET and a BAKER at once (79 points as a LINK value); ALIEN is a LINK, a DUET and a BAKER at once (22 points as a LINK value); PLASTIC, ASPEN, ABDOMEN and RINSE are the masters of the four new levels (559, 531, 565 and 522 points).

A word whose **first and last letters are exactly fourteen steps apart in the alphabet** — FORECAST, SHORE, SLOPE — is a **FORTNIGHT** (×1.5). The two ends of the word are fourteen steps apart: F and T, S and E, S and E — thirteen letters sit between the two ends on the alphabet, no wrap from A to Z. A FORTNIGHT needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: FORECAST is a bare FORTNIGHT and a LINK at once (51 points); SHORE is a bare FORTNIGHT and a LINK at once (23 points); SLOPE is a bare FORTNIGHT and a LINK at once (20 points); SHINE is a bare FORTNIGHT and a LINK at once (23 points). The alley runs FORECAST (51) into THIEF (131) into FAULT (114), 296 points for three FORTNIGHTs in one round. 225 words in the dictionary hold a fortnight — 11 of them are FORTNIGHT-and-nothing-else (FORECAST, FORGET, FRONT, SCORE, SHINE, SHORE, SLOPE, SURFACE, SABLE, SNORE, SCOPE) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A FORTNIGHT can never be a BOOKEND (first = last can never be fourteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN or a BAKER — but it stacks with everything else: THIEF is a LINK, a WAVE, a DUET, a TROUGH and a FORTNIGHT at once (131 points in the alley); FAULT is a LINK, a WAVE, a DUET, a TROUGH and a FORTNIGHT at once (114 points in the alley); ALTO is a LINK, a PEAK and a FORTNIGHT at once (16 points as a LINK value); DREAR is a LINK, a DUET, a BRIDGE and a FORTNIGHT at once (39 points as a LINK value); KINDLY is a LINK, a TROUGH, a CLUSTER and a FORTNIGHT at once (103 points as a LINK value); PLUMB is a LINK, a DIP and a FORTNIGHT at once (48 points as a LINK value); FORECAST, SHORE, SLOPE and SHINE are the masters of the four new levels (577, 535, 531 and 535 points).

A word whose **first and last letters are exactly fifteen steps apart in the alphabet** — EXPORT, TABLE, TWICE — is a **QUARTER** (×1.5). The two ends of the word are fifteen steps apart: E and T, T and E, T and E — fourteen letters sit between the two ends on the alphabet, no wrap from A to Z. A QUARTER needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: EXPORT is a bare QUARTER and a LINK at once (49 points); TABLE is a bare QUARTER and a LINK at once (20 points); TWICE is a bare QUARTER and a LINK at once (29 points); ENLIST is a bare QUARTER and a LINK at once (20 points). The alley runs EXPORT (49) into TELESCOPE (151) into ELEPHANT (166), 366 points for three QUARTERs in one round. 211 words in the dictionary hold a quarter — 6 of them are QUARTER-and-nothing-else (ENLIST, EXPORT, SLOPED, TABLE, THOSE, TWICE) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A QUARTER can never be a BOOKEND (first = last can never be fifteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER or a FORTNIGHT — but it stacks with everything else: TELESCOPE is a LINK, a SANDWICH, a QUAD and a QUARTER at once (151 points in the alley); ELEPHANT is a LINK, a SANDWICH, a RANGE and a QUARTER at once (166 points in the alley); COSTAR is a LINK, a STUMBLE and a QUARTER at once (39 points as a LINK value); CROSSBAR is a LINK, a DOUBLE, a CLUSTER, a PENTA and a QUARTER at once (133 points as a LINK value); INBOX is a LINK, a STUMBLE and a QUARTER at once (61 points as a LINK value); INFLUX is a LINK, a CLUSTER, a STUMBLE and a QUARTER at once (117 points as a LINK value); EXPORT, TABLE, TWICE and ENLIST are the masters of the four new levels (573, 531, 544 and 529 points).

A word whose **first and last letters are exactly sixteen steps apart in the alphabet** — BOTHER, DIRECT, DRIFT — is a **SWEET** (×1.5). The two ends of the word are sixteen steps apart: B and R, D and T, D and T — fifteen letters sit between the two ends on the alphabet, no wrap from A to Z. A SWEET needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BOTHER is a bare SWEET and a LINK at once (36 points); DIRECT is a bare SWEET and a LINK at once (29 points); DRIFT is a bare SWEET and a LINK at once (26 points); CAMPUS is a bare SWEET and a LINK at once (39 points). The alley runs CURIOUS (164) into SEISMIC (108) into CHAOS (95), 367 points for three SWEETs in one round. 140 words in the dictionary hold a sweet — 8 of them are SWEET-and-nothing-else (BLUNDER, BOTHER, BUTLER, CAMPUS, DIRECT, DRIFT, THIRD, UNABLE) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A SWEET can never be a BOOKEND (first = last can never be sixteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT or a QUARTER — but it stacks with everything else: CURIOUS is a LINK, a DUET, a CHOIR, a TRIO, a CREST and a SWEET at once (164 points in the alley); SEISMIC is a LINK, a DUET, a BRIDGE and a SWEET at once (108 points in the alley); CHAOS is a LINK, a DUET, a STUMBLE and a SWEET at once (95 points in the alley); HEX is a LINK, a VALLEY, a WAVE, a WEAVE and a SWEET at once (99 points as a LINK value); HOAX is a LINK, a WAVE, a DUET, a STUMBLE and a SWEET at once (122 points as a LINK value); QUOTA is a LINK, a WAVE, a DUET, a CREST and a SWEET at once (138 points as a LINK value); STATIC is a LINK, a SANDWICH, a CREST and a SWEET at once (59 points as a LINK value); BOTHER, DIRECT, DRIFT and CAMPUS are the masters of the four new levels (554, 544, 539 and 559 points).

A word whose **first and last letters are exactly seventeen steps apart in the alphabet** — ANGER, CREDIT, TRAGIC — is a **SEVENTEEN** (×1.5). The two ends of the word are seventeen steps apart: A and R, C and T, T and C — sixteen letters sit between the two ends on the alphabet, no wrap from A to Z. A SEVENTEEN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ANGER is a bare SEVENTEEN and a LINK at once (18 points); CREDIT is a bare SEVENTEEN and a LINK at once (29 points); TRAGIC is a bare SEVENTEEN and a LINK at once (29 points); COBALT is a bare SEVENTEEN and a LINK at once (33 points). The alley runs ARCHER (182) into RIVIERA (221) into ARMCHAIR (646), 1049 points for three SEVENTEENs in one round. 165 words in the dictionary hold a seventeen — 5 of them are SEVENTEEN-and-nothing-else (ANGER, CREDIT, TRAGIC, COBALT, COMBAT) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A SEVENTEEN can never be a BOOKEND (first = last can never be seventeen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER or a SWEET — but it stacks with everything else: ARCHER is a LINK, a WAVE, a CLUSTER, a TRIO, a RANGE and a SEVENTEEN at once (182 points in the alley); RIVIERA is a LINK, a DUET, a SANDWICH, a QUAD, a RAVINE and a SEVENTEEN at once (221 points in the alley); ARMCHAIR is a LINK, a DUET, a CLUSTER, a QUAD, a PENTA, a RANGE and a SEVENTEEN at once (646 points in the alley); RIVIERA is a LINK, a DUET, a SANDWICH, a QUAD, a RAVINE and a SEVENTEEN at once (182 points as a LINK value); AVIATOR is a LINK, a DUET, a BRIDGE, a RANGE and a SEVENTEEN at once (122 points as a LINK value); UNWIND is a LINK, a WAVE, a BRIDGE, a RAVINE and a SEVENTEEN at once (110 points as a LINK value); VIRTUE is a LINK, a DUET and a SEVENTEEN at once (44 points as a LINK value); ANGER, CREDIT, TRAGIC and COBALT are the masters of the four new levels (526, 544, 544 and 549 points).
A word whose **first and last letters are exactly eighteen steps apart in the alphabet** — WASTE, WHILE, WHITE — is an **EIGHTEEN** (×1.5). The two ends of the word are eighteen steps apart: W and E, W and E, W and E — seventeen letters sit between the two ends on the alphabet, no wrap from A to Z. An EIGHTEEN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: WASTE is a bare EIGHTEEN and a LINK at once (23 points); WHILE is a bare EIGHTEEN and a LINK at once (32 points); WHITE is a bare EIGHTEEN and a LINK at once (32 points); SUPERNOVA is a bare EIGHTEEN and a LINK at once (60 points). The alley runs WHILE (32) into ELBOW (53) into WHITE (69), 154 points for three EIGHTEENs in one round. 133 words in the dictionary hold an eighteen — 5 of them are EIGHTEEN-and-nothing-else (WASTE, WHILE, WHITE, WHOSE, SUPERNOVA) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. An EIGHTEEN can never be a BOOKEND (first = last can never be eighteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET or a SEVENTEEN — but it stacks with everything else: WHILE is a LINK and an EIGHTEEN at once (32 points in the alley); ELBOW is a LINK, a STUMBLE and an EIGHTEEN at once (53 points in the alley); WHITE is a LINK, a LADDER and an EIGHTEEN at once (69 points in the alley); FLUX is a LINK, a STAIR and an EIGHTEEN at once (54 points as a LINK value); HERTZ is a LINK, a VALLEY, a CLUSTER and an EIGHTEEN at once (112 points as a LINK value); VEXED is a LINK, a WEAVE, a SANDWICH, a DIP and an EIGHTEEN at once (158 points as a LINK value); FAX is a LINK, a VALLEY, a WAVE, a WEAVE and an EIGHTEEN at once (99 points as a LINK value); WASTE, WHILE, WHITE and SUPERNOVA are the masters of the four new levels (535, 548, 548 and 590 points).

A word whose **first and last letters are exactly nineteen steps apart in the alphabet** — ASPECT, APRICOT, TEMPURA — is a **NINETEEN** (×1.5). The two ends of the word are nineteen steps apart: A and T, A and T, T and A — eighteen letters sit between the two ends on the alphabet, no wrap from A to Z. A NINETEEN needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ASPECT is a bare NINETEEN and a LINK at once (33 points); APRICOT is a bare NINETEEN and a LINK at once (40 points); TEMPURA is a bare NINETEEN and a LINK at once (40 points); WEIRD is a LINK, a DUET and a NINETEEN at once (39 points as a LINK value). The alley runs ASPECT (33) into TEMPURA (48) into APRICOT (57), 138 points for three NINETEENs in one round. 96 words in the dictionary hold a nineteen — 3 of them are NINETEEN-and-nothing-else (ASPECT, APRICOT, TEMPURA) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A NINETEEN can never be a BOOKEND (first = last can never be nineteen apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN or an EIGHTEEN — but it stacks with everything else: ASPECT is a LINK and a NINETEEN at once (33 points in the alley); TEMPURA is a LINK and a NINETEEN at once (48 points in the alley); APRICOT is a LINK and a NINETEEN at once (57 points in the alley); ADROIT is a LINK, a DUET and a NINETEEN at once (34 points as a LINK value); WICKED is a LINK, a DIP and a NINETEEN at once (78 points as a LINK value); FIERY is a LINK, a DUET, a STUMBLE and a NINETEEN at once (72 points as a LINK value); VOLCANIC is a LINK, a TRIO, a DIP and a NINETEEN at once (133 points as a LINK value); ASPECT, APRICOT, TEMPURA and WEIRD are the masters of the four new levels (549, 559, 559 and 559 points).

A word whose **first and last letters are exactly twenty steps apart in the alphabet** — ENJOY, CASHEW, ENMITY — is a **TWENTY** (×1.5). The two ends of the word are twenty steps apart: E and Y, C and W, E and Y — nineteen letters sit between the two ends on the alphabet, no wrap from A to Z. A TWENTY needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ENJOY is a LINK, a STUMBLE and a TWENTY at once (66 points); CASHEW is a LINK, a TROUGH and a TWENTY at once (69 points); ENMITY is a bare TWENTY and a LINK at once (36 points); ENVOY is a LINK, a STUMBLE and a TWENTY at once (48 points as a LINK value). The alley runs ENJOY (66) into YORE (74) into EASY (59), 199 points for three TWENTYs in one round. 32 words in the dictionary hold a twenty — 1 of them is TWENTY-and-nothing-else (ENMITY) — and the mechanic's value lives in its position: it completes the positional family — the twenty-five ways a word's ends can relate, named in full under TWENTYFOUR below, all paying. A TWENTY can never be a BOOKEND (first = last can never be twenty apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN, an EIGHTEEN or a NINETEEN — but it stacks with everything else: ENJOY is a LINK and a TWENTY at once (66 points in the alley); YORE is a LINK, a WAVE, a WEAVE, a DIP and a TWENTY at once (74 points in the alley); EASY is a LINK, a VALLEY, a DUET and a TWENTY at once (59 points in the alley); ENMITY is a LINK and a TWENTY at once (36 points as a LINK value); ENVOY is a LINK, a STUMBLE and a TWENTY at once (48 points as a LINK value); UMBRA is a LINK, a CLUSTER, a DIP and a TWENTY at once (59 points as a LINK value); EBONY is a LINK, a WAVE, a TROUGH and a TWENTY at once (66 points as a LINK value); ENJOY, CASHEW, UMBRELLA and ESTUARY are the masters of the four new levels (599, 603, 633 and 622 points).

A word whose **first and last letters are exactly twenty-one steps apart in the alphabet** — DONKEY, COMPLEX, VANILLA — is a **TWENTYONE** (×1.5). The two ends of the word are twenty-one steps apart: D and Y, C and X, V and A — twenty letters sit between the two ends on the alphabet, no wrap from A to Z. A TWENTYONE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: DONKEY is a LINK and a TWENTYONE at once (46 points); COMPLEX is a LINK, a CLUSTER, a RANGE and a TWENTYONE at once (162 points as a LINK value); VANILLA is a LINK, a DOUBLE, a QUAD and a TWENTYONE at once (68 points as a LINK value); VISA is a LINK, a WAVE, a WEAVE, a DIP and a TWENTYONE at once (61 points as a LINK value); DROWSY is a LINK, a WAVE, a CLUSTER, a RANGE and a TWENTYONE at once (143 points as a LINK value); BELLOW is a LINK, a DOUBLE, a STAIR and a TWENTYONE at once (67 points as a LINK value); ZOMBIE is a LINK, a DUET, a DIP and a TWENTYONE at once (139 points as a LINK value). The alley runs DONKEY (46) into YIELD (72) into DAILY (85), 203 points for three TWENTYONEs in one round. 45 words in the dictionary hold a twentyone — 1 of them is TWENTYONE-and-nothing-else (DONKEY) — and the mechanic's value lives in its position: it completes the positional family with BOOKEND, EDGE, GAP, SPAN, LEAP, VAULT, STRIDE, BOUND, REACH, STRETCH, DECADE, ELEVEN, DOZEN, BAKER, FORTNIGHT, QUARTER, SWEET, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY and TWENTYONE — the word's first and last letters pay when they match (BOOKEND, no gap), when they sit next to each other (EDGE, one step), when they sit two steps apart (GAP), when they sit three steps apart (SPAN), when they sit four steps apart (LEAP), when they sit five steps apart (VAULT), when they sit six steps apart (STRIDE), when they sit seven steps apart (BOUND), when they sit eight steps apart (REACH), when they sit nine steps apart (STRETCH), when they sit ten steps apart (DECADE), when they sit eleven steps apart (ELEVEN), when they sit twelve steps apart (DOZEN), when they sit thirteen steps apart (BAKER), when they sit fourteen steps apart (FORTNIGHT), when they sit fifteen steps apart (QUARTER), when they sit sixteen steps apart (SWEET), when they sit seventeen steps apart (SEVENTEEN), when they sit eighteen steps apart (EIGHTEEN), when they sit nineteen steps apart (NINETEEN), when they sit twenty steps apart (TWENTY), when they sit twenty-one steps apart (TWENTYONE), when they sit twenty-two steps apart (TWENTYTWO), when they sit twenty-three steps apart (TWENTYTHREE), and now when they sit twenty-four steps apart (TWENTYFOUR) — the twenty-five ways a word's ends can relate, all paying. A TWENTYONE can never be a BOOKEND (first = last can never be twenty-one apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN, an EIGHTEEN, a NINETEEN or a TWENTY — but it stacks with everything else: YIELD is a LINK, a DUET, a DIP and a TWENTYONE at once (72 points in the alley); DAILY is a LINK, a VALLEY, a DUET and a TWENTYONE at once (85 points in the alley); DISCOVERY is a LINK, a RANGE and a TWENTYONE at once (115 points as a LINK value); DESTINY is a LINK, a STUMBLE and a TWENTYONE at once (59 points as a LINK value); DONKEY, COMPLEX, DISCOVERY and VANILLA are the masters of the four new levels (569, 743, 673 and 601 points).

A word whose **first and last letters are exactly twenty-two steps apart in the alphabet** — COMEDY, CHEMISTRY, COMMUNITY — is a **TWENTYTWO** (×1.5). The two ends of the word are twenty-two steps apart: C and Y, C and Y, C and Y — twenty-one letters sit between the two ends on the alphabet, no wrap from A to Z. A TWENTYTWO needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: COMEDY is a LINK and a TWENTYTWO at once (46 points); CHEMISTRY is a LINK, a CLUSTER and a TWENTYTWO at once (122 points as a LINK value); COMMUNITY is a LINK, a DOUBLE and a TWENTYTWO at once (96 points as a LINK value); CHIMNEY is a LINK, a STUMBLE and a TWENTYTWO at once (92 points as a LINK value); ASKEW is a LINK and a TWENTYTWO at once (35 points as a LINK value); CHUTNEY is a LINK and a TWENTYTWO at once (54 points as a LINK value); BORAX is a LINK, a WEAVE, a STUMBLE and a TWENTYTWO at once (92 points as a LINK value); WISTERIA is a LINK, a DUET, a QUAD, a RAVINE and a TWENTYTWO at once (146 points as a LINK value). The alley runs ALLOW (44) into WISTERIA (177) into ARROW (63), 284 points for three TWENTYTWOs in one round. 39 words in the dictionary hold a twentytwo — 3 of them are TWENTYTWO-and-nothing-else (COMEDY, ASKEW, CHUTNEY) — and the mechanic's value lives in its position: it completes the positional family with BOOKEND, EDGE, GAP, SPAN, LEAP, VAULT, STRIDE, BOUND, REACH, STRETCH, DECADE, ELEVEN, DOZEN, BAKER, FORTNIGHT, QUARTER, SWEET, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY and TWENTYONE — the word's first and last letters pay when they match (BOOKEND, no gap), when they sit next to each other (EDGE, one step), when they sit two steps apart (GAP), when they sit three steps apart (SPAN), when they sit four steps apart (LEAP), when they sit five steps apart (VAULT), when they sit six steps apart (STRIDE), when they sit seven steps apart (BOUND), when they sit eight steps apart (REACH), when they sit nine steps apart (STRETCH), when they sit ten steps apart (DECADE), when they sit eleven steps apart (ELEVEN), when they sit twelve steps apart (DOZEN), when they sit thirteen steps apart (BAKER), when they sit fourteen steps apart (FORTNIGHT), when they sit fifteen steps apart (QUARTER), when they sit sixteen steps apart (SWEET), when they sit seventeen steps apart (SEVENTEEN), when they sit eighteen steps apart (EIGHTEEN), when they sit nineteen steps apart (NINETEEN), when they sit twenty steps apart (TWENTY), when they sit twenty-one steps apart (TWENTYONE), when they sit twenty-two steps apart (TWENTYTWO), when they sit twenty-three steps apart (TWENTYTHREE), and now when they sit twenty-four steps apart (TWENTYFOUR) — the twenty-five ways a word's ends can relate, all paying. A TWENTYTWO can never be a BOOKEND (first = last can never be twenty-two apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN, an EIGHTEEN, a NINETEEN, a TWENTY or a TWENTYONE — but it stacks with everything else: ALLOW is a LINK, a DOUBLE, a STAIR and a TWENTYTWO at once (44 points in the alley); WISTERIA is a LINK, a DUET, a QUAD, a RAVINE and a TWENTYTWO at once (177 points in the alley); ARROW is a LINK, a DOUBLE, a STUMBLE and a TWENTYTWO at once (63 points in the alley); COMEDY, CHEMISTRY, COMMUNITY and CHIMNEY are the masters of the four new levels (569, 683, 644 and 638 points).
A word whose **first and last letters are exactly twenty-three steps apart in the alphabet** — BIRTHDAY, BALCONY, BOTANY — is a **TWENTYTHREE** (×1.5). The two ends of the word are twenty-three steps apart: B and Y, B and Y, B and Y — twenty-two letters sit between the two ends on the alphabet, no wrap from A to Z. A TWENTYTHREE needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: BIRTHDAY is a LINK, a CLUSTER and a TWENTYTHREE at once (100 points); BALCONY is a LINK, a WAVE and a TWENTYTHREE at once (76 points as a LINK value); BOTANY is a LINK, a STUMBLE and a TWENTYTHREE at once (54 points as a LINK value); BATTERY is a LINK, a DOUBLE and a TWENTYTHREE at once (54 points as a LINK value); BRAY is a LINK, a WAVE, a STUMBLE and a TWENTYTHREE at once (52 points as a LINK value); ZODIAC is a LINK, a DUET, a TROUGH and a TWENTYTHREE at once (132 points as a LINK value); AFFIX is a LINK, a DOUBLE, a STAIR and a TWENTYTHREE at once (99 points as a LINK value); BRAVERY is a LINK, a TRIO, a RANGE and a TWENTYTHREE at once (122 points as a LINK value). The alley runs ZODIAC (132) into CHINTZ (178) into ZINC (126), 436 points for three TWENTYTHREEs in one round. 34 words in the dictionary hold a twentythree — 0 of them are TWENTYTHREE-and-nothing-else — and the mechanic's value lives in its position: it completes the positional family with BOOKEND, EDGE, GAP, SPAN, LEAP, VAULT, STRIDE, BOUND, REACH, STRETCH, DECADE, ELEVEN, DOZEN, BAKER, FORTNIGHT, QUARTER, SWEET, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO and TWENTYTHREE — the word's first and last letters pay when they match (BOOKEND, no gap), when they sit next to each other (EDGE, one step), when they sit two steps apart (GAP), when they sit three steps apart (SPAN), when they sit four steps apart (LEAP), when they sit five steps apart (VAULT), when they sit six steps apart (STRIDE), when they sit seven steps apart (BOUND), when they sit eight steps apart (REACH), when they sit nine steps apart (STRETCH), when they sit ten steps apart (DECADE), when they sit eleven steps apart (ELEVEN), when they sit twelve steps apart (DOZEN), when they sit thirteen steps apart (BAKER), when they sit fourteen steps apart (FORTNIGHT), when they sit fifteen steps apart (QUARTER), when they sit sixteen steps apart (SWEET), when they sit seventeen steps apart (SEVENTEEN), when they sit eighteen steps apart (EIGHTEEN), when they sit nineteen steps apart (NINETEEN), when they sit twenty steps apart (TWENTY), when they sit twenty-one steps apart (TWENTYONE), when they sit twenty-two steps apart (TWENTYTWO), when they sit twenty-three steps apart (TWENTYTHREE), and now when they sit twenty-four steps apart (TWENTYFOUR) — the twenty-five ways a word's ends can relate, all paying. A TWENTYTHREE can never be a BOOKEND (first = last can never be twenty-three apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN, an EIGHTEEN, a NINETEEN, a TWENTY, a TWENTYONE or a TWENTYTWO — but it stacks with everything else: ZODIAC is a LINK, a DUET, a TROUGH and a TWENTYTHREE at once (132 points in the alley); CHINTZ is a LINK, a STAIR, a CLUSTER and a TWENTYTHREE at once (178 points in the alley); ZINC is a LINK, a WAVE, a DIP and a TWENTYTHREE at once (126 points in the alley); BIRTHDAY, BALCONY, BOTANY and BATTERY are the masters of the four new levels (651, 613, 581 and 581 points).
A word whose **first and last letters are exactly twenty-four steps apart in the alphabet** — ALLEY, ALREADY, ANGRY — is a **TWENTYFOUR** (×1.5). The two ends of the word are twenty-four steps apart: A and Y, A and Y, A and Y — twenty-three letters sit between the two ends on the alphabet, no wrap from A to Z. A TWENTYFOUR needs no earlier word, so it can fire on the very first forge of a round, and it stacks with everything it can meet: ALLEY is a LINK, a DOUBLE, a STUMBLE and a TWENTYFOUR at once (44 points); ALREADY is a LINK, a DUET, a TRIO and a TWENTYFOUR at once (89 points as a LINK value); ANGRY is a LINK, a CLUSTER, a STUMBLE and a TWENTYFOUR at once (59 points as a LINK value); ANXIETY is a LINK, a DUET and a TWENTYFOUR at once (92 points as a LINK value); APOLOGY is a LINK, a RANGE, a SANDWICH and a TWENTYFOUR at once (105 points as a LINK value); ASTRONOMY is a LINK, a CLUSTER, a RANGE, a SANDWICH and a TWENTYFOUR at once (202 points as a LINK value); YOGA is a LINK, a SLIDE, a WEAVE and a TWENTYFOUR at once (47 points as a LINK value); ANATOMY is a LINK, a RANGE, a SANDWICH and a TWENTYFOUR at once (97 points as a LINK value). The alley runs ALLEY (44) into YOGA (56) into APOLOGY (152), 252 points for three TWENTYFOURs in one round. 23 words in the dictionary hold a twentyfour — 0 of them are TWENTYFOUR-and-nothing-else — and the mechanic's value lives in its position: it completes the positional family with BOOKEND, EDGE, GAP, SPAN, LEAP, VAULT, STRIDE, BOUND, REACH, STRETCH, DECADE, ELEVEN, DOZEN, BAKER, FORTNIGHT, QUARTER, SWEET, SEVENTEEN, EIGHTEEN, NINETEEN, TWENTY, TWENTYONE, TWENTYTWO and TWENTYTHREE — the word's first and last letters pay when they match (BOOKEND, no gap), when they sit next to each other (EDGE, one step), when they sit two steps apart (GAP), when they sit three steps apart (SPAN), when they sit four steps apart (LEAP), when they sit five steps apart (VAULT), when they sit six steps apart (STRIDE), when they sit seven steps apart (BOUND), when they sit eight steps apart (REACH), when they sit nine steps apart (STRETCH), when they sit ten steps apart (DECADE), when they sit eleven steps apart (ELEVEN), when they sit twelve steps apart (DOZEN), when they sit thirteen steps apart (BAKER), when they sit fourteen steps apart (FORTNIGHT), when they sit fifteen steps apart (QUARTER), when they sit sixteen steps apart (SWEET), when they sit seventeen steps apart (SEVENTEEN), when they sit eighteen steps apart (EIGHTEEN), when they sit nineteen steps apart (NINETEEN), when they sit twenty steps apart (TWENTY), when they sit twenty-one steps apart (TWENTYONE), when they sit twenty-two steps apart (TWENTYTWO), when they sit twenty-three steps apart (TWENTYTHREE), and now when they sit twenty-four steps apart (TWENTYFOUR) — the twenty-five ways a word's ends can relate, all paying. A TWENTYFOUR can never be a BOOKEND (first = last can never be twenty-four apart), a MIRROR, an EDGE, a GAP, a SPAN, a LEAP, a VAULT, a STRIDE, a BOUND, a REACH, a STRETCH, a DECADE, an ELEVEN, a DOZEN, a BAKER, a FORTNIGHT, a QUARTER, a SWEET, a SEVENTEEN, an EIGHTEEN, a NINETEEN, a TWENTY, a TWENTYONE, a TWENTYTWO or a TWENTYTHREE — but it stacks with everything else: ALLEY is a LINK, a DOUBLE, a STUMBLE and a TWENTYFOUR at once (44 points in the alley); YOGA is a LINK, a SLIDE, a WEAVE and a TWENTYFOUR at once (56 points in the alley); APOLOGY is a LINK, a RANGE, a SANDWICH and a TWENTYFOUR at once (152 points in the alley); ALLEY, ANATOMY, APOLOGY and ASTRONOMY are the masters of the four new levels (566, 646, 658 and 803 points).

## Modes

- **Campaign** — 260 themed levels (First Light, Kitchen, Animals, Space,
  Sports, Music, Ocean, School, Weather, Garden, Travel, Master Forge,
  Forest, Winter, Castle, Desert, Jungle, Volcano, Summit, Farm, Circus,
  Market, Harbor, Workshop, Bakery, Theater, Mountain, Library, River,
  Island, Village, Meadow, Observatory, Vineyard, Lighthouse, Foundry,
  Orchard, Museum, Aurora, Canyon, Safari, Glacier, Comet, Beach,
  Rainforest, Arctic, Spaceport, Zoo, Cavern, Prairie, Lagoon, Festival,
  Swamp, Tundra, Reef, Grove, Bookshop, Sweetshop, Blossom, Willow,
  Warren, Cabin, Outback, Surf, Gale, Playground, Dunes, Paper, Tiger,
  Banana, Palace, Rain, Boat, Audio, Dream, Moon, Green, Seed,
  Coffee, Balloon, Success, Committee, Football, Rhythm, Glyph, Crypt,
  Myth, Sequoia, Facetious, Education, Eunoia, Street, Spring, Battle,
  Bright, Beauty, Curious, Precious, Gorgeous, Classic, Elevate,
  Seamless, Memory, Full, Bell, Class, Jazz, Mom, Alarm, Civic,
  Radar, Degree, Misspell, Damage, Potato, Rocket, Listen, Together,
  Cupcake, Always, Canvas, Clock, Concert, Global, Grocery, Homework, Internal, Black, Century, History, Destiny, Plane, Garlic, Shape, Write, Adventure, Vehicle, Tornado, Lecture, Badge, Bridge, Victory, Network, Active, Hospital, Planet, Vendor, Warrior, Mentor, Saturn, Boxing, Basket, Carpet, Jacket, Melody, Dragon, Chipmunk, Surfing, Orange, Tsunami, Skating, Sidewalk, Vintage, Chapter, Gravity, Discover, Produce, Thorn, Lumber, Kindle, Toucan, Nutmeg, Rosemary, Angelfish, Golden, Machine, Uniform, Comeback, Megaphone, Brick, Think, Pricey, Bookmark, Design, Radish, Bengal, Dandelion, Price, Pride, Picture, Angel, Broken, Finger, Honest, Monkey, Plastic, Aspen, Abdomen, Rinse, Forecast, Shore, Slope, Shine, Export, Table, Twice, Enlist, Bother, Direct, Drift, Campus, Anger, Credit, Tragic, Cobalt, Waste, While, White, Supernova, Aspect, Apricot, Tempura, Weird, Starfish, Seahorse, Oregano, Lightning, Enjoy, Cashew, Umbrella, Estuary, Donkey, Complex, Discovery, Vanilla, Comedy, Chemistry, Community, Chimney, Birthday, Balcony, Botany, Battery, Starlight, Moonbeam, Harmonica, Professor, Alley, Anatomy, Apology, Astronomy, Sometimes, Andromeda, Evaporate, Encourage, Cranberry, Raspberry, Sociology, Detergent, Grand Forge).
  Forge the goal words before time runs out, or forge the Master Word.
- **Blitz** — 90 seconds, endless rack, score attack.
- **Zen** — no timer, forge 15 words at your own pace.
- **Daily Forge** — one puzzle a day: the same master word for everyone,
  a fresh rack seeded by the date, rotating through 440 forge words.
  Come back tomorrow for a new one.

142 badges to earn, best scores and unlocked levels saved in the browser.

## Controls

- Type letters or click tiles to build a word
- **Enter** forge · **Backspace** undo a letter
- **Ctrl+S** shuffle (free) · **Ctrl+N** new letters (−15 pts, breaks streak)
- **Ctrl+H** hint (−10 pts, 3 per round) · **Esc** pause · **Ctrl+M** mute

## How to run

```
node serve.ts        # serves game/ on http://localhost:8081
```

Or serve `game/` with any static file server and open `index.html`.
All sounds are synthesised with the Web Audio API; all art is drawn in
code. Nothing is fetched from the network.

## Entry

Built for the make.fun bounty "Build a Word Game People Want to Play"
($100 pool, 10 places paid). The hand-in program is `main.ts` (Node 22,
standard library only): it copies `game/` and `screenshots/` to the
output directory and writes `dossier.json` with the vendored library in
`vendor/makefun-game.ts`.

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed. Original game, words and art — no copy of any commercial game.

See [the bounty page](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).
