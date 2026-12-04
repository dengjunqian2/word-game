// LEXIFORGE tuning: every number the game balances on lives here.
export const VIEW = { width: 1280, height: 800 };

export const RACK_SIZE = 9;
export const MIN_WORD = 3;
export const MAX_WORD = 9;

// Letter values, Scrabble-like: common letters are cheap, rare ones pay.
export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};

// How often each letter is drawn when filling a rack (roughly English frequency).
export const LETTER_FREQ =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';

// Furnace: each forged word adds this much heat; 100 heat goes molten.
export const HEAT_PER_WORD = 20;
export const MOLTEN_SECONDS = 20;
export const MOLTEN_MAX_SECONDS = 30;
export const MOLTEN_BONUS_SECONDS = 5;
export const MOLTEN_MULTIPLIER = 2;

// Streak: +0.1 per consecutive valid forge, capped here.
export const STREAK_STEP = 0.1;
export const STREAK_CAP = 2.0;

// A theme word pays 50% extra; a linked word (starts with the anchor)
// pays 50% extra too — playing the chain deliberately beats playing safe.
// A LOOP word starts AND ends with the anchor: it pays double, counts as a
// LINK, and keeps the anchor for the next word. A DOUBLE word carries a
// doubled letter (LETTER, COFFEE, APPLE): twin letters pay 25% extra.
// A MIRROR word reads the same forwards and backwards (LEVEL, NOON,
// MADAM): a palindrome pays 50% extra, on top of anything else it is.
// An ECHO word is the reverse of a word already forged this round (LIVE,
// then EVIL): the mirror's twin, it pays 50% extra too, on top of anything
// else it is — an ECHO that is also a LINK and a DOUBLE is a rich word.
// An ANAGRAM word is a rearrangement of a word already forged this round
// (LISTEN, then SILENT; DUSTY, then STUDY): the same letters in a new
// order, it pays 50% extra too, on top of anything else it is — an
// ANAGRAM that is also a LINK is a rich word. A word that is the reverse
// of a forged word counts as an ECHO, not an ANAGRAM, and a palindrome is
// never an ANAGRAM of itself: ECHO takes precedence over ANAGRAM. A LADDER
// word differs from a word already forged this round by exactly one letter
// (CAT, then COT, then CUT — a word ladder, Lewis Carroll's classic): it
// pays 50% extra too, on top of anything else it is — a LADDER that is
// also a LINK is a rich word. A LADDER can never be an ECHO (a reverse
// differs in an even number of letters) or an ANAGRAM (changing one letter
// changes the letter set), so the three never collide. A NEST word contains
// a word already forged this round inside itself (EAT, then BEAT, GREAT or
// TREAT — a word swallowed whole by a longer word): it pays 50% extra too,
// on top of anything else it is — a NEST that is also a LINK is a rich
// word. A NEST can never be a LADDER (it is strictly longer than the word
// it swallows), an ANAGRAM (different letter sets) or an ECHO (different
// lengths), so it never collides with those either — it stacks with all of
// them, and with MIRROR too (TENET swallows TEN and reads the same both
// ways). A FUSE word is exactly two words already forged this round joined
// together (SUN, then SHINE, then SUNSHINE; HORSE, then SEA, then SEAHORSE):
// the forge fuses two pieces into one. It pays 50% extra too, on top of
// anything else it is — a FUSE always also counts as a NEST (it swallows
// both parts whole), the way a LOOP always counts as a LINK. A FUSE can
// never be a LADDER, an ANAGRAM or an ECHO (those are same-length relations;
// a FUSE is strictly longer than each of its parts), so it never collides
// with those either — it stacks with all of them, and with MIRROR too.
// A STAIR word's letters climb in alphabetical order, each letter at least
// as high as the one before it (BELL, BEST, FIRST, GHOST, ALMOST — a word
// that climbs the alphabet like a staircase): it pays 50% extra too, on
// top of anything else it is — a STAIR that is also a LINK and a DOUBLE is
// a rich word. A STAIR can never be a LOOP or a MIRROR (a word that starts
// and ends on the same letter and climbs can only be one letter repeated),
// so it never collides with those — but it stacks with everything else:
// LINK, DOUBLE, ECHO, ANAGRAM, LADDER, NEST and FUSE all climb with it.
// A STAIR is intrinsic, like MIRROR and DOUBLE: it needs no earlier word,
// so it can fire on the very first forge of a round.
// A SLIDE word's letters fall in alphabetical order, each letter at most
// as high as the one before it (WON, POND, ROOF, WOLF — a word that slides
// down the alphabet): it pays 50% extra too, on top of anything else it
// is — a SLIDE that is also a LINK and a LADDER is a rich word. A SLIDE
// can never be a LOOP or a MIRROR (a word that starts and ends on the same
// letter and falls can only be one letter repeated), and it can never be a
// STAIR (a word cannot climb and fall at once, unless every letter is the
// same), so it never collides with those — but it stacks with everything
// else: LINK, DOUBLE, ECHO, ANAGRAM, LADDER, NEST and FUSE all slide with
// it. A SLIDE is intrinsic, like MIRROR, DOUBLE and STAIR: it needs no
// earlier word, so it can fire on the very first forge of a round.
// A PEAK word's letters rise to a single high point, then fall (BOOK,
// MOON, APPLE, COOKIE, BLOOM — a word that climbs the alphabet and comes
// back down): it pays 50% extra too, on top of anything else it is — a
// PEAK that is also a LINK and a DOUBLE is a rich word. A PEAK can never
// be a STAIR (a STAIR never falls) or a SLIDE (a SLIDE never rises), so
// it never collides with those — but it stacks with everything else:
// LINK, LOOP, DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER, NEST and FUSE all
// peak with it (DEED is a LOOP, a MIRROR, a DOUBLE and a PEAK at once).
// A PEAK is intrinsic, like MIRROR, DOUBLE, STAIR and SLIDE: it needs no
// earlier word, so it can fire on the very first forge of a round.
// A VALLEY word's letters fall to a single low point, then rise (CAT,
// BAG, WET, SAW — a word that dips down the alphabet and comes back up):
// it pays 50% extra too, on top of anything else it is — a VALLEY that
// is also a LINK and a LADDER is a rich word. A VALLEY can never be a
// STAIR (a STAIR never falls) or a SLIDE (a SLIDE never rises), so it
// never collides with those — but it stacks with everything else: LINK,
// LOOP, DOUBLE, MIRROR, ECHO, ANAGRAM, LADDER, NEST, FUSE and PEAK all
// valley with it (DAD is a LOOP, a MIRROR and a VALLEY at once). A
// VALLEY is intrinsic, like MIRROR, DOUBLE, STAIR, SLIDE and PEAK: it
// needs no earlier word, so it can fire on the very first forge of a
// round. A VALLEY is the PEAK's mirror image: where a PEAK climbs then
// falls, a VALLEY falls then climbs — and the two can never meet in one
// word (a word cannot rise-then-fall and fall-then-rise at once, unless
// every letter is the same).
// LINKs in a row build a chain: each one in a row adds 10%, up to +50%.
// The master word pays a flat bonus and ends the level.
export const THEME_MULTIPLIER = 1.5;
export const LINK_MULTIPLIER = 1.5;
export const LOOP_MULTIPLIER = 2;
export const DOUBLE_MULTIPLIER = 1.25;
export const MIRROR_MULTIPLIER = 1.5;
export const ECHO_MULTIPLIER = 1.5;
export const ANAGRAM_MULTIPLIER = 1.5;
export const LADDER_MULTIPLIER = 1.5;
export const NEST_MULTIPLIER = 1.5;
export const FUSE_MULTIPLIER = 1.5;
export const STAIR_MULTIPLIER = 1.5;
export const SLIDE_MULTIPLIER = 1.5;
export const PEAK_MULTIPLIER = 1.5;
export const VALLEY_MULTIPLIER = 1.5;
export const WAVE_MULTIPLIER = 1.5;
export const WEAVE_MULTIPLIER = 1.5;
export const DUET_MULTIPLIER = 1.5;
export const CHAIN_STEP = 0.1;
export const CHAIN_CAP = 1.5;
export const MASTER_BONUS = 500;

// Length bonus: 1 + 0.15 per letter past 3.
export const LENGTH_BONUS_PER_LETTER = 0.15;

// Buttons: redrawing tiles and asking for a hint cost points and break the streak.
export const REDRAW_COST = 15;
export const REDRAW_TILES = 3;
export const HINT_COST = 10;
export const HINTS_PER_ROUND = 3;

// Zen mode: forge this many words to finish (no timer).
export const ZEN_GOAL = 15;
// Blitz mode: this many seconds, score attack.
export const BLITZ_SECONDS = 90;

// Badge ids, in the order the badge wall shows them.
export const BADGES = [
  { id: 'first-forge', name: 'First Forge', desc: 'Forge your first word' },
  { id: 'chain-5', name: 'Chain of 5', desc: 'Forge 5 words in one round' },
  { id: 'chain-10', name: 'Chain of 10', desc: 'Forge 10 words in one round' },
  { id: 'molten-master', name: 'Molten Master', desc: 'Forge 5 words during one molten' },
  { id: 'theme-hunter', name: 'Theme Hunter', desc: 'Forge 3 theme words in one level' },
  { id: 'master-smith', name: 'Master Smith', desc: 'Forge a Master Word' },
  { id: 'big-word', name: 'Big Word', desc: 'Forge a 9-letter word' },
  { id: 'high-roller', name: 'High Roller', desc: 'One word worth 120+ points' },
  { id: 'speedy', name: 'Speedy', desc: 'Forge 3 words within 20 seconds' },
  { id: 'comeback', name: 'Comeback', desc: 'Forge right after 2 misses' },
  { id: 'perfect', name: 'Perfect', desc: 'Finish a level with no misses' },
  { id: 'link-smith', name: 'Link Smith', desc: 'Forge 3 linked words in one round' },
  { id: 'molten-keeper', name: 'Molten Keeper', desc: 'Go molten twice in one round' },
  { id: 'hoarder', name: 'Hoarder', desc: 'Forge 12 words in one round' },
  { id: 'grand-smith', name: 'Grand Smith', desc: 'Forge the WORDSMITH Master Word' },
  { id: 'legend', name: 'Legend', desc: 'Finish level 76, Grand Forge' },
  { id: 'loop-smith', name: 'Loop Smith', desc: 'Forge a LOOP word' },
  { id: 'chain-reaction', name: 'Chain Reaction', desc: 'Forge 5 LINKs in a row' },
  { id: 'molten-loop', name: 'Molten Loop', desc: 'Forge a LOOP while molten' },
  { id: 'marathon', name: 'Marathon', desc: 'Forge 15 words in one round' },
  { id: 'twin-smith', name: 'Twin Smith', desc: 'Forge a DOUBLE word' },
  { id: 'double-trouble', name: 'Double Trouble', desc: 'Forge 3 DOUBLE words in one round' },
  { id: 'mirror-smith', name: 'Mirror Smith', desc: 'Forge a palindrome word' },
  { id: 'hall-of-mirrors', name: 'Hall of Mirrors', desc: 'Forge 3 palindrome words in one round' },
  { id: 'echo-smith', name: 'Echo Smith', desc: 'Forge an ECHO word' },
  { id: 'echo-chamber', name: 'Echo Chamber', desc: 'Forge 3 ECHO words in one round' },
  { id: 'anagram-smith', name: 'Anagram Smith', desc: 'Forge an ANAGRAM word' },
  { id: 'anagram-alley', name: 'Anagram Alley', desc: 'Forge 3 ANAGRAM words in one round' },
  { id: 'ladder-smith', name: 'Ladder Smith', desc: 'Forge a LADDER word' },
  { id: 'ladder-alley', name: 'Ladder Alley', desc: 'Forge 3 LADDER words in one round' },
  { id: 'nest-smith', name: 'Nest Smith', desc: 'Forge a NEST word' },
  { id: 'nest-alley', name: 'Nest Alley', desc: 'Forge 3 NEST words in one round' },
  { id: 'fuse-smith', name: 'Fuse Smith', desc: 'Forge a FUSE word' },
  { id: 'fuse-alley', name: 'Fuse Alley', desc: 'Forge 3 FUSE words in one round' },
  { id: 'stair-smith', name: 'Stair Smith', desc: 'Forge a STAIR word' },
  { id: 'stair-alley', name: 'Stair Alley', desc: 'Forge 3 STAIR words in one round' },
  { id: 'slide-smith', name: 'Slide Smith', desc: 'Forge a SLIDE word' },
  { id: 'slide-alley', name: 'Slide Alley', desc: 'Forge 3 SLIDE words in one round' },
  { id: 'peak-smith', name: 'Peak Smith', desc: 'Forge a PEAK word' },
  { id: 'peak-alley', name: 'Peak Alley', desc: 'Forge 3 PEAK words in one round' },
  { id: 'valley-smith', name: 'Valley Smith', desc: 'Forge a VALLEY word' },
  { id: 'valley-alley', name: 'Valley Alley', desc: 'Forge 3 VALLEY words in one round' },
  { id: 'wave-smith', name: 'Wave Smith', desc: 'Forge a WAVE word' },
  { id: 'wave-alley', name: 'Wave Alley', desc: 'Forge 3 WAVE words in one round' },
  { id: 'weave-smith', name: 'Weave Smith', desc: 'Forge a WEAVE word' },
  { id: 'weave-alley', name: 'Weave Alley', desc: 'Forge 3 WEAVE words in one round' },
  { id: 'duet-smith', name: 'Duet Smith', desc: 'Forge a DUET word' },
  { id: 'duet-alley', name: 'Duet Alley', desc: 'Forge 3 DUET words in one round' },
  { id: 'chain-master', name: 'Chain Master', desc: 'Reach a link chain of 8 in one round' },
  { id: 'collector', name: 'Collector', desc: 'Forge 5 theme words in one round' },
];

// The 76 campaign levels: theme, goal, time, master word and its hint.
export const LEVELS = [
  { name: 'First Light', theme: 'everyday', goal: 6, seconds: 150, master: 'SUNRISE', hint: 'S _ _ _ _ _ E' },
  { name: 'Kitchen', theme: 'kitchen', goal: 7, seconds: 150, master: 'SAUCEPAN', hint: 'S _ _ _ _ _ _ N' },
  { name: 'Animals', theme: 'animals', goal: 7, seconds: 150, master: 'ELEPHANT', hint: 'E _ _ _ _ _ _ T' },
  { name: 'Space', theme: 'space', goal: 7, seconds: 150, master: 'TELESCOPE', hint: 'T _ _ _ _ _ _ _ E' },
  { name: 'Sports', theme: 'sports', goal: 8, seconds: 150, master: 'CHAMPION', hint: 'C _ _ _ _ _ _ N' },
  { name: 'Music', theme: 'music', goal: 8, seconds: 150, master: 'HARMONY', hint: 'H _ _ _ _ _ Y' },
  { name: 'Ocean', theme: 'ocean', goal: 8, seconds: 150, master: 'DOLPHIN', hint: 'D _ _ _ _ _ N' },
  { name: 'School', theme: 'school', goal: 8, seconds: 150, master: 'LIBRARY', hint: 'L _ _ _ _ _ Y' },
  { name: 'Weather', theme: 'weather', goal: 9, seconds: 150, master: 'THUNDER', hint: 'T _ _ _ _ _ R' },
  { name: 'Garden', theme: 'garden', goal: 9, seconds: 150, master: 'BUTTERFLY', hint: 'B _ _ _ _ _ _ _ Y' },
  { name: 'Travel', theme: 'travel', goal: 9, seconds: 150, master: 'ADVENTURE', hint: 'A _ _ _ _ _ _ _ E' },
  { name: 'Master Forge', theme: 'mixed', goal: 10, seconds: 180, master: 'LEXIFORGE', hint: 'L _ _ _ _ _ _ _ E' },
  { name: 'Forest', theme: 'forest', goal: 10, seconds: 180, master: 'REDWOOD', hint: 'R _ _ _ _ _ D' },
  { name: 'Winter', theme: 'winter', goal: 10, seconds: 180, master: 'SNOWFLAKE', hint: 'S _ _ _ _ _ _ _ E' },
  { name: 'Castle', theme: 'castle', goal: 11, seconds: 180, master: 'TREASURE', hint: 'T _ _ _ _ _ _ E' },
  { name: 'Desert', theme: 'desert', goal: 11, seconds: 180, master: 'MIRAGE', hint: 'M _ _ _ _ E' },
  { name: 'Jungle', theme: 'jungle', goal: 11, seconds: 180, master: 'JAGUAR', hint: 'J _ _ _ _ R' },
  { name: 'Volcano', theme: 'volcano', goal: 12, seconds: 210, master: 'ERUPTION', hint: 'E _ _ _ _ _ _ N' },
  { name: 'Summit', theme: 'sky', goal: 12, seconds: 210, master: 'RAINBOW', hint: 'R _ _ _ _ _ W' },
  { name: 'Farm', theme: 'farm', goal: 12, seconds: 210, master: 'HARVEST', hint: 'H _ _ _ _ _ T' },
  { name: 'Circus', theme: 'circus', goal: 12, seconds: 210, master: 'ACROBAT', hint: 'A _ _ _ _ _ T' },
  { name: 'Market', theme: 'market', goal: 12, seconds: 210, master: 'MERCHANT', hint: 'M _ _ _ _ _ _ T' },
  { name: 'Harbor', theme: 'harbor', goal: 12, seconds: 210, master: 'ANCHOR', hint: 'A _ _ _ _ R' },
  { name: 'Workshop', theme: 'workshop', goal: 12, seconds: 210, master: 'HAMMER', hint: 'H _ _ _ _ R' },
  { name: 'Bakery', theme: 'bakery', goal: 12, seconds: 210, master: 'CROISSANT', hint: 'C _ _ _ _ _ _ _ T' },
  { name: 'Theater', theme: 'theater', goal: 12, seconds: 210, master: 'SPOTLIGHT', hint: 'S _ _ _ _ _ _ _ T' },
  { name: 'Mountain', theme: 'mountain', goal: 12, seconds: 210, master: 'AVALANCHE', hint: 'A _ _ _ _ _ _ _ E' },
  { name: 'Library', theme: 'library', goal: 12, seconds: 210, master: 'BOOKWORM', hint: 'B _ _ _ _ _ _ M' },
  { name: 'River', theme: 'river', goal: 12, seconds: 210, master: 'WATERFALL', hint: 'W _ _ _ _ _ _ _ L' },
  { name: 'Island', theme: 'island', goal: 12, seconds: 210, master: 'PARADISE', hint: 'P _ _ _ _ _ _ E' },
  { name: 'Village', theme: 'village', goal: 12, seconds: 210, master: 'COTTAGE', hint: 'C _ _ _ _ _ E' },
  { name: 'Meadow', theme: 'meadow', goal: 13, seconds: 240, master: 'BUTTERCUP', hint: 'B _ _ _ _ _ _ P' },
  { name: 'Observatory', theme: 'observatory', goal: 13, seconds: 240, master: 'STARGAZER', hint: 'S _ _ _ _ _ _ _ R' },
  { name: 'Vineyard', theme: 'vineyard', goal: 13, seconds: 240, master: 'GRAPEVINE', hint: 'G _ _ _ _ _ _ E' },
  { name: 'Lighthouse', theme: 'lighthouse', goal: 13, seconds: 240, master: 'LANTERN', hint: 'L _ _ _ _ _ N' },
  { name: 'Foundry', theme: 'foundry', goal: 13, seconds: 240, master: 'FOUNDRY', hint: 'F _ _ _ _ _ Y' },
  { name: 'Orchard', theme: 'orchard', goal: 13, seconds: 240, master: 'ORCHARD', hint: 'O _ _ _ _ _ D' },
  { name: 'Museum', theme: 'museum', goal: 13, seconds: 240, master: 'MUSEUM', hint: 'M _ _ _ _ M' },
  { name: 'Aurora', theme: 'aurora', goal: 13, seconds: 240, master: 'AURORA', hint: 'A _ _ _ _ A' },
  { name: 'Canyon', theme: 'canyon', goal: 13, seconds: 240, master: 'CANYON', hint: 'C _ _ _ _ N' },
  { name: 'Safari', theme: 'safari', goal: 13, seconds: 240, master: 'SAFARI', hint: 'S _ _ _ _ I' },
  { name: 'Glacier', theme: 'glacier', goal: 13, seconds: 240, master: 'GLACIER', hint: 'G _ _ _ _ _ R' },
  { name: 'Comet', theme: 'comet', goal: 14, seconds: 240, master: 'COMET', hint: 'C _ _ _ T' },
  { name: 'Beach', theme: 'beach', goal: 14, seconds: 240, master: 'SEASHELL', hint: 'S _ _ _ _ _ _ L' },
  { name: 'Rainforest', theme: 'rainforest', goal: 14, seconds: 240, master: 'PARROT', hint: 'P _ _ _ _ T' },
  { name: 'Arctic', theme: 'arctic', goal: 14, seconds: 240, master: 'PENGUIN', hint: 'P _ _ _ _ _ _ N' },
  { name: 'Spaceport', theme: 'spaceport', goal: 14, seconds: 240, master: 'STARSHIP', hint: 'S _ _ _ _ _ _ P' },
  { name: 'Zoo', theme: 'zoo', goal: 14, seconds: 240, master: 'GIRAFFE', hint: 'G _ _ _ _ _ E' },
  { name: 'Cavern', theme: 'cavern', goal: 14, seconds: 240, master: 'CRYSTAL', hint: 'C _ _ _ _ _ L' },
  { name: 'Prairie', theme: 'prairie', goal: 14, seconds: 240, master: 'SUNFLOWER', hint: 'S _ _ _ _ _ _ _ R' },
  { name: 'Lagoon', theme: 'lagoon', goal: 14, seconds: 240, master: 'MERMAID', hint: 'M _ _ _ _ _ D' },
  { name: 'Festival', theme: 'festival', goal: 14, seconds: 240, master: 'FIREWORK', hint: 'F _ _ _ _ _ _ K' },
  { name: 'Swamp', theme: 'swamp', goal: 14, seconds: 240, master: 'CROCODILE', hint: 'C _ _ _ _ _ _ _ E' },
  { name: 'Tundra', theme: 'tundra', goal: 14, seconds: 240, master: 'WALRUS', hint: 'W _ _ _ _ S' },
  { name: 'Reef', theme: 'reef', goal: 14, seconds: 240, master: 'OCTOPUS', hint: 'O _ _ _ _ _ S' },
  { name: 'Grove', theme: 'grove', goal: 14, seconds: 240, master: 'APPLE', hint: 'A _ _ _ E' },
  { name: 'Bookshop', theme: 'bookshop', goal: 14, seconds: 240, master: 'BOOK', hint: 'B _ _ K' },
  { name: 'Sweetshop', theme: 'sweets', goal: 14, seconds: 240, master: 'COOKIE', hint: 'C _ _ _ _ E' },
  { name: 'Blossom', theme: 'blossom', goal: 14, seconds: 240, master: 'BLOOM', hint: 'B _ _ _ M' },
  { name: 'Willow', theme: 'willow', goal: 14, seconds: 240, master: 'WILLOW', hint: 'W _ _ _ _ W' },
  { name: 'Warren', theme: 'warren', goal: 14, seconds: 240, master: 'RABBIT', hint: 'R _ _ _ _ T' },
  { name: 'Cabin', theme: 'cabin', goal: 14, seconds: 240, master: 'CABIN', hint: 'C _ _ _ N' },
  { name: 'Outback', theme: 'outback', goal: 14, seconds: 240, master: 'WOMBAT', hint: 'W _ _ _ _ T' },
  { name: 'Surf', theme: 'surf', goal: 14, seconds: 240, master: 'WAVE', hint: 'W _ _ E' },
  { name: 'Gale', theme: 'gale', goal: 14, seconds: 240, master: 'WIND', hint: 'W _ _ D' },
  { name: 'Playground', theme: 'play', goal: 14, seconds: 240, master: 'JUMP', hint: 'J _ _ P' },
  { name: 'Dunes', theme: 'dunes', goal: 14, seconds: 240, master: 'SAND', hint: 'S _ _ D' },
  { name: 'Paper', theme: 'paper', goal: 14, seconds: 240, master: 'PAPER', hint: 'P _ _ _ R' },
  { name: 'Tiger', theme: 'tiger', goal: 14, seconds: 240, master: 'TIGER', hint: 'T _ _ _ R' },
  { name: 'Banana', theme: 'banana', goal: 14, seconds: 240, master: 'BANANA', hint: 'B _ _ _ _ A' },
  { name: 'Palace', theme: 'palace', goal: 14, seconds: 240, master: 'PALACE', hint: 'P _ _ _ _ E' },
  { name: 'Rain', theme: 'rain', goal: 14, seconds: 240, master: 'RAIN', hint: 'R _ _ N' },
  { name: 'Boat', theme: 'boat', goal: 14, seconds: 240, master: 'BOAT', hint: 'B _ _ T' },
  { name: 'Audio', theme: 'audio', goal: 14, seconds: 240, master: 'AUDIO', hint: 'A _ _ _ O' },
  { name: 'Dream', theme: 'dream', goal: 14, seconds: 240, master: 'DREAM', hint: 'D _ _ _ M' },
  { name: 'Grand Forge', theme: 'mixed', goal: 12, seconds: 210, master: 'WORDSMITH', hint: 'W _ _ _ _ _ _ _ H' },
];

export const MODES = {
  campaign: { name: 'Campaign', desc: '76 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};

// Daily Forge: one master word a day (by day of the year), same for everyone.
export const DAILY_MASTERS = ['EMBER', 'FORGE', 'ANVIL', 'FLAME', 'STEEL', 'CROWN', 'SILVER', 'GOLD', 'PEARL', 'RUBY', 'COPPER', 'BRONZE', 'CRYSTAL', 'MARBLE', 'OPAL', 'JADE', 'IVORY', 'AMBER', 'CORAL', 'ONYX', 'TOPAZ', 'SAPPHIRE', 'EMERALD', 'QUARTZ', 'GARNET', 'PLATINUM', 'TITANIUM', 'ZIRCON', 'AMETHYST', 'OBSIDIAN', 'MOONSTONE', 'SUNSTONE', 'TURQUOISE', 'MALACHITE', 'LAPIS', 'DIAMOND', 'AGATE', 'JASPER', 'PERIDOT', 'BERYL', 'CITRINE', 'FLINT', 'SPINEL', 'HEMATITE', 'MAGNETITE', 'BISMUTH', 'COBALT', 'NICKEL', 'ZINC', 'SLATE', 'GRANITE', 'BASALT', 'PUMICE', 'SULFUR', 'PEBBLE', 'BOULDER', 'ALLOY', 'INGOT', 'HAMMER', 'SPARK', 'WELD', 'GRIND', 'MOLD', 'APPLE', 'BOOK', 'COOKIE', 'BLOOM', 'MOON', 'DEED', 'NOON', 'CAT', 'RAIN', 'TEAL', 'TIGER', 'NIGHT', 'WET', 'SAW', 'WAVE', 'WIND', 'JUMP', 'SAND', 'LIVE', 'RIVER', 'WATER', 'PAPER', 'BANANA', 'PALACE', 'LEVEL', 'MUSIC', 'TOMATO', 'VENUS', 'BEACH', 'QUEEN', 'CLOUD', 'HOUSE', 'BREAD', 'TOAST', 'OCEAN'];
export const DAILY_GOAL = 8;
export const DAILY_SECONDS = 150;

// Colours of the forge: charcoal, ember orange, gold.
export const COLORS = {
  bg: '#171310',
  bg2: '#211a15',
  panel: '#241d18',
  panelEdge: '#3a2d22',
  ink: '#f5ead9',
  dim: '#b8a58c',
  faint: '#7d6c58',
  ember: '#ff7a2f',
  emberDeep: '#c94f16',
  gold: '#ffc53d',
  goldDeep: '#d99a17',
  green: '#7fd08a',
  red: '#ff5d5d',
  tile: '#f2e3c6',
  tileEdge: '#c9ae7d',
  tileInk: '#2b2118',
  molten: '#ffd76a',
};
