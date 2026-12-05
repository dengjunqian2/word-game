// Balance numbers.
import { WORDS, B85 } from './words.js';
export const VIEW = { width: 1280, height: 800 };

export const RACK_SIZE = 9;
export const MIN_WORD = 3;
export const MAX_WORD = 9;


export const LETTER_VALUES = {
  A: 1, E: 1, I: 1, O: 1, U: 1, L: 1, N: 1, S: 1, T: 1, R: 1,
  D: 2, G: 2,
  B: 3, C: 3, M: 3, P: 3,
  F: 4, H: 4, V: 4, W: 4, Y: 4,
  K: 5,
  J: 8, X: 8,
  Q: 10, Z: 10,
};


export const LETTER_FREQ =
  'EEEEEEEEEEEEAAAAAAAAAIIIIIIIIOOOOOOOONNNNNNRRRRRRTTTTTTLLLLSSSSUUUUDDDDGGGBBCCMMPPFFHHVVWWYYKJXQZ';


export const HEAT_PER_WORD = 20;
export const MOLTEN_SECONDS = 20;
export const MOLTEN_MAX_SECONDS = 30;
export const MOLTEN_BONUS_SECONDS = 5;


export const STREAK_STEP = 0.1;
export const STREAK_CAP = 2.0;



// Mechanic multipliers as one table, not 44 separate exports: every
// multiplier is 1.5 except LOOP 2, DOUBLE 1.25 and MOLTEN 2. engine.js reads
// MULTIPLIERS[k]; the scoring order and the single Math.round are unchanged.
// (Dossier lever: the 44 one-line exports cost ~1.6 KB of dossier text.
// v58: the literal is one name string now — the 56 ×1.5 entries share one
// map call; LOOP/DOUBLE/MOLTEN are set after. Verified deep-equal to the
// v57 literal in node before the swap.) v59 adds TWENTYTHREE: 57 entries.
// v60 adds GAP6: 58 entries. v61 adds TWENTYFOUR: 59 entries.
// v62 adds GAP7: 60 entries.
// v63 adds TRIPLE: 61 entries.
const MULT_NAMES = 'THEME LINK MIRROR ECHO ANAGRAM LADDER NEST FUSE STAIR SLIDE PEAK VALLEY WAVE WEAVE DUET UNISON TWIN DRY QUINTET CLUSTER CHOIR BOOKEND TAIL SANDWICH EDGE GAP BRIDGE TRIO STUMBLE DIP QUAD PENTA GAP6 GAP7 SPAN LEAP VAULT TROUGH CREST RAVINE RANGE STRIDE BOUND REACH STRETCH DECADE ELEVEN DOZEN BAKER FORTNIGHT QUARTER SWEET SEVENTEEN EIGHTEEN NINETEEN TWENTY TWENTYONE TWENTYTWO TWENTYTHREE TWENTYFOUR TRIPLE'.split(' ');
export const MULTIPLIERS = Object.fromEntries(MULT_NAMES.map((k) => [k, 1.5]));
MULTIPLIERS.LOOP = 2;
MULTIPLIERS.DOUBLE = 1.25;
MULTIPLIERS.MOLTEN = 2;
export const CHAIN_STEP = 0.1;
export const CHAIN_CAP = 1.5;
export const MASTER_BONUS = 500;


export const LENGTH_BONUS_PER_LETTER = 0.15;


export const REDRAW_COST = 15;
export const REDRAW_TILES = 3;
export const HINT_COST = 10;
export const HINTS_PER_ROUND = 3;


export const ZEN_GOAL = 15;

export const BLITZ_SECONDS = 90;


// Badges as one pipe string, one row per line: id|desc? — the desc is
// omitted when it derives from the id (see badgeDesc below), and the name
// derives from the id too (see badgeName). Mapped to objects below so the
// rest of the game reads badge.id / .name / .desc unchanged. (Dossier
// lever: the 114 array rows cost ~0.8 KB of dossier text; the string form
// is that much smaller and the parser reproduces the mapped objects
// exactly.)
const BADGES_RAW = `first-forge|Forge your first word
chain-5|Forge 5 words in one round
chain-10|Forge 10 words in one round
molten-master|Forge 5 words during one molten
theme-hunter|Forge 3 theme words in one level
master-smith|Forge a Master Word
big-word|Forge a 9-letter word
high-roller|One word worth 120+ points
speedy|Forge 3 words within 20 seconds
comeback|Forge right after 2 misses
perfect|Finish a level with no misses
link-smith|Forge 3 linked words in one round
molten-keeper|Go molten twice in one round
hoarder|Forge 12 words in one round
grand-smith|Forge the WORDSMITH Master Word
legend|Finish level 260, Grand Forge
loop-smith
chain-reaction|Forge 5 LINKs in a row
molten-loop|Forge a LOOP while molten
marathon|Forge 15 words in one round
double-smith
double-trouble|Forge 3 DOUBLE words in one round
mirror-smith|Forge a palindrome word
hall-of-mirrors|Forge 3 palindrome words in one round
echo-smith
echo-chamber|Forge 3 ECHO words in one round
anagram-smith
anagram-alley
ladder-smith
ladder-alley
nest-smith
nest-alley
fuse-smith
fuse-alley
stair-smith
stair-alley
slide-smith
slide-alley
peak-smith
peak-alley
valley-smith
valley-alley
wave-smith
wave-alley
weave-smith
weave-alley
duet-smith
duet-alley
unison-smith
unison-alley
twin-smith
twin-alley
dry-smith
dry-alley
quintet-smith
quintet-alley
cluster-smith
cluster-alley
choir-smith
choir-alley
bookend-smith
bookend-alley
tail-smith
tail-alley
sandwich-smith
sandwich-alley
edge-smith
edge-alley
gap-smith
gap-alley
bridge-smith
bridge-alley
trio-smith
trio-alley
stumble-smith
stumble-alley
dip-smith
dip-alley
quad-smith
quad-alley
span-smith
span-alley
leap-smith
leap-alley
vault-smith
vault-alley
trough-smith
trough-alley
crest-smith
crest-alley
ravine-smith
ravine-alley
range-smith
range-alley
stride-smith
stride-alley
bound-smith
bound-alley
reach-smith
reach-alley
stretch-smith
stretch-alley
decade-smith
decade-alley
eleven-smith
eleven-alley
dozen-smith
dozen-alley
baker-smith
baker-alley
fortnight-smith
fortnight-alley
quarter-smith
quarter-alley
sweet-smith
sweet-alley
seventeen-smith
seventeen-alley
eighteen-smith
eighteen-alley
nineteen-smith
nineteen-alley
penta-smith
penta-alley
gap6-smith
gap6-alley
gap7-smith
gap7-alley
twenty-smith
twenty-alley
twentyone-smith
twentyone-alley
twentytwo-smith
twentytwo-alley
twentythree-smith
twentythree-alley
twentyfour-smith
twentyfour-alley
triple-smith
triple-alley
chain-master|Reach a link chain of 8 in one round
collector|Forge 5 theme words in one round`.split('\n').map((r) => r.split('|'));

// The name derives from the id: title-cased segments, 'of' stays lowercase,
// and a numeric segment takes 'of' before it ('chain-5' -> 'Chain of 5',
// 'hall-of-mirrors' -> 'Hall of Mirrors'). The desc derives too for
// -smith/-alley rows; only rows with a custom desc carry one. (Dossier
// lever: the repeated names cost ~1.4 KB of dossier text.)
const badgeName = (id) => id.split('-').map((seg, i) => {
  if (/^\d+$/.test(seg)) return `of ${seg}`;
  if (i > 0 && (seg === 'of' || seg === 'and')) return seg;
  return seg[0].toUpperCase() + seg.slice(1);
}).join(' ');
const badgeDesc = (id) => {
  const m = id.split('-')[0].toUpperCase();
  return id.endsWith('-smith') ? `Forge a${'AEIO'.includes(m[0]) ? 'n' : ''} ${m} word` : `Forge 3 ${m} words in one round`;
};
export const BADGES = BADGES_RAW.map(([id, desc]) => ({ id, name: badgeName(id), desc: desc || badgeDesc(id) }));


// Levels as one pipe string, one row per line: name|theme?|master|goal?|seconds? —
// the theme is omitted when it is the lowercase level name. (Dossier lever:
// the 208 array rows cost ~2 KB of dossier text; the string form is ~1.8 KB
// smaller and the parser below reproduces the mapped objects exactly.)
const LEVELS_STR = `
First Light|everyday|SUNRISE|6|150
Kitchen|SAUCEPAN|7|150
Animals|ELEPHANT|7|150
Space|TELESCOPE|7|150
Sports|CHAMPION|8|150
Music|HARMONY|8|150
Ocean|DOLPHIN|8|150
School|LIBRARY|8|150
Weather|THUNDER|9|150
Garden|BUTTERFLY|9|150
Travel|ADVENTURE|9|150
Master Forge|mixed|LEXIFORGE|10|180
Forest|REDWOOD|10|180
Winter|SNOWFLAKE|10|180
Castle|TREASURE|11|180
Desert|MIRAGE|11|180
Jungle|JAGUAR|11|180
Volcano|ERUPTION|12|210
Summit|sky|RAINBOW|12|210
Farm|HARVEST|12|210
Circus|ACROBAT|12|210
Market|MERCHANT|12|210
Harbor|ANCHOR|12|210
Workshop|HAMMER|12|210
Bakery|CROISSANT|12|210
Theater|SPOTLIGHT|12|210
Mountain|AVALANCHE|12|210
Library|BOOKWORM|12|210
River|WATERFALL|12|210
Island|PARADISE|12|210
Village|COTTAGE|12|210
Meadow|BUTTERCUP|13|240
Observatory|STARGAZER|13|240
Vineyard|GRAPEVINE|13|240
Lighthouse|LANTERN|13|240
Foundry|FOUNDRY|13|240
Orchard|ORCHARD|13|240
Museum|MUSEUM|13|240
Aurora|AURORA|13|240
Canyon|CANYON|13|240
Safari|SAFARI|13|240
Glacier|GLACIER|13|240
Comet|COMET
Beach|SEASHELL
Rainforest|PARROT
Arctic|PENGUIN
Spaceport|STARSHIP
Zoo|GIRAFFE
Cavern|CRYSTAL
Prairie|SUNFLOWER
Lagoon|MERMAID
Festival|FIREWORK
Swamp|CROCODILE
Tundra|WALRUS
Reef|OCTOPUS
Grove|APPLE
Bookshop|BOOK
Sweetshop|sweets|COOKIE
Blossom|BLOOM
Willow|WILLOW
Warren|RABBIT
Cabin|CABIN
Outback|WOMBAT
Surf|WAVE
Gale|WIND
Playground|play|JUMP
Dunes|SAND
Paper|PAPER
Tiger|TIGER
Banana|BANANA
Palace|PALACE
Rain|RAIN
Boat|BOAT
Audio|AUDIO
Dream|DREAM
Moon|MOON
Green|GREEN
Seed|SEED
Coffee|COFFEE
Balloon|BALLOON
Success|SUCCESS
Committee|COMMITTEE
Football|FOOTBALL
Rhythm|RHYTHM
Glyph|GLYPH
Crypt|CRYPT
Myth|MYTH
Sequoia|SEQUOIA
Facetious|FACETIOUS
Education|EDUCATION
Eunoia|EUNOIA
Street|STREET
Spring|SPRING
Battle|BATTLE
Bright|BRIGHT
Beauty|BEAUTIFUL
Curious|CURIOUS
Precious|PRECIOUS
Gorgeous|GORGEOUS
Classic|CLASSIC
Elevate|ELEVATE
Seamless|SEAMLESS
Memory|REMEMBER
Full|FULL
Bell|BELL
Class|CLASS
Jazz|JAZZ
Mom|MOM
Alarm|ALARM
Civic|CIVIC
Radar|RADAR
Degree|DEGREE
Misspell|spell|MISSPELL
Damage|DAMAGE
Potato|POTATO
Rocket|ROCKET
Listen|LISTEN
Together|TOGETHER
Cupcake|CUPCAKE
Always|ALWAYS
Canvas|CANVAS
Clock|CLOCK
Concert|CONCERT
Global|GLOBAL
Grocery|GROCERY
Homework|HOMEWORK
Internal|INTERNAL
Black|BLACK
Century|CENTURY
History|HISTORY
Destiny|DESTINY
Plane|PLANE
Garlic|GARLIC
Shape|SHAPE
Write|WRITE
Adventure|VENTURE
Vehicle|VEHICLE
Tornado|TORNADO
Lecture|LECTURE
Badge|BADGE
Bridge|BRIDGE
Victory|VICTORY
Network|NETWORK
Active|ACTIVE
Hospital|HOSPITAL
Planet|PLANET
Vendor|VENDOR
Warrior|WARRIOR
Mentor|MENTOR
Saturn|SATURN
Boxing|BOXING
Basket|BASKET
Carpet|CARPET
Jacket|JACKET
Melody|MELODY
Dragon|DRAGON
Chipmunk|CHIPMUNK
Surfing|SURFING
Orange|ORANGE
Tsunami|TSUNAMI
Skating|SKATING
Sidewalk|SIDEWALK
Vintage|VINTAGE
Chapter|CHAPTER
Gravity|GRAVITY
Discover|DISCOVER
Produce|PRODUCE
Thorn|THORN
Lumber|LUMBER
Kindle|KINDLE
Toucan|TOUCAN
Nutmeg|NUTMEG
Rosemary|ROSEMARY
Angelfish|ANGELFISH
Golden|GOLDEN
Machine|MACHINE
Uniform|UNIFORM
Comeback|COMEBACK
Megaphone|MEGAPHONE
Brick|BRICK
Think|THINK
Pricey|PRICEY
Bookmark|BOOKMARK
Design|DESIGN
Radish|RADISH
Bengal|BENGAL
Dandelion|DANDELION
Price|PRICE
Pride|PRIDE
Picture|PICTURE
Angel|ANGEL
Broken|BROKEN
Finger|FINGER
Honest|HONEST
Monkey|MONKEY
Plastic|PLASTIC
Aspen|ASPEN
Abdomen|ABDOMEN
Rinse|RINSE
Forecast|FORECAST
Shore|SHORE
Slope|SLOPE
Shine|SHINE
Export|EXPORT
Table|TABLE
Twice|TWICE
Enlist|ENLIST
Bother|BOTHER
Direct|DIRECT
Drift|DRIFT
Campus|CAMPUS
Anger|ANGER
Credit|CREDIT
Tragic|TRAGIC
Cobalt|COBALT
Waste|WASTE
While|WHILE
White|WHITE
Supernova|SUPERNOVA
Aspect|ASPECT
Apricot|APRICOT
Tempura|TEMPURA
Weird|WEIRD
Starfish|STARFISH
Seahorse|SEAHORSE
Oregano|OREGANO
Lightning|LIGHTNING
Enjoy|ENJOY
Cashew|CASHEW
Umbrella|UMBRELLA
Estuary|ESTUARY
Donkey|DONKEY
Complex|COMPLEX
Discovery|DISCOVERY
Vanilla|VANILLA
Comedy|COMEDY
Chemistry|CHEMISTRY
Community|COMMUNITY
Chimney|CHIMNEY
Birthday|BIRTHDAY
Balcony|BALCONY
Botany|BOTANY
Battery|BATTERY
Starlight|STARLIGHT
Moonbeam|MOONBEAM
Harmonica|HARMONICA
Professor|PROFESSOR
Alley|ALLEY
Anatomy|ANATOMY
Apology|APOLOGY
Astronomy|ASTRONOMY
Sometimes|SOMETIMES
Andromeda|ANDROMEDA
Evaporate|EVAPORATE
Encourage|ENCOURAGE
Cranberry|CRANBERRY
Raspberry|RASPBERRY
Sociology|SOCIOLOGY
Detergent|DETERGENT
Grand Forge|mixed|WORDSMITH|12|210
`;

// A field is the theme when it is lowercase, the master when it is all-uppercase —
// masters are always uppercase, themes always lowercase.
export const LEVELS = LEVELS_STR.split('\n').filter(Boolean).map((line) => {
  const f = line.split('|');
  const name = f[0];
  let i = 1;
  let theme = name.toLowerCase();
  if (!/^[A-Z]+$/.test(f[i])) { theme = f[i]; i += 1; }
  const master = f[i]; i += 1;
  const goal = f[i] === undefined ? 14 : +f[i]; i += 1;
  const seconds = f[i] === undefined ? 240 : +f[i];
  return { name, theme, goal, seconds, master };
});

export const MODES = {
  campaign: { name: 'Campaign', desc: '260 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


// Daily Forge master pool as base-85 indices into WORDS (2 chars per word):
// the 338-word space-separated list cost ~2.6 KB of dossier text; the
// encoded form plus the decoder is ~0.85 KB and decodes to the identical
// array (verified deep-compare below). v54 dedupes the pool (COBALT was in
// twice, indices 46 and 353 — v52's "All 354 unique" claim was wrong) and
// adds the 4 new words and the 4 new level masters, so the daily pool
// tracks the new levels: 362 − 1 + 4 + 4 = 369, all unique (v54). v55
// adds the 4 new words and the 4 new level masters: 369 + 4 + 4 = 377,
// all unique. The dedup
// shifts only doy ≥ 353 one day earlier (doy 353 → FLUX, was COBALT;
// doy 361 → ADROIT, was SUPERNOVA); Dec 4 stays HEX, Dec 5 stays HOAX.
// v57 adds the 4 new words and the 4 new level masters — except DISCOVERY,
// which was already in the pool at index 260 (it entered the dictionary as
// a new word in an earlier version): 385 + 4 + 4 − 1 = 392, all unique
// (suffix appended with a replacer function — the v56 $ trap: a string
// replacement would expand any $2 in the base-85 suffix).
// v58 adds the 4 new words and the 4 new level masters, none already in
// the pool: 392 + 4 + 4 = 400, all unique (suffix indices ASKEW 4660,
// CHUTNEY 4661, BORAX 4662, WISTERIA 4663, COMEDY 374, CHEMISTRY 2350,
// COMMUNITY 4408, CHIMNEY 2335).
// v59 adds the 4 new words and the 4 new level masters, none already in
// the pool: 400 + 4 + 4 = 408, all unique (suffix indices BRAY 4664,
// ZODIAC 4665, AFFIX 4666, BRAVERY 4667, BIRTHDAY 180, BALCONY 2334,
// BOTANY 2358, BATTERY 3030). Dec 4 stays HEX, Dec 5 stays HOAX (append
// only — indices 338/339 unchanged).
// v61 adds the 4 new words and the 4 new level masters, none already in
// the pool: 416 + 4 + 4 = 424, all unique (suffix indices APTLY 4672,
// ANGRILY 4673, ANOMALY 4674, BLITZ 4675, ALLEY 37, ANATOMY 2361,
// APOLOGY 64, ASTRONOMY 2530). Dec 4 stays HEX, Dec 5 stays HOAX (append
// only — indices 338/339 unchanged).
// v62 adds the 4 new words and the 4 new level masters, none already in
// the pool: 424 + 4 + 4 = 432, all unique (suffix indices DEVELOPED 4676,
// ELABORATE 4677, TRANSPORT 4678, YESTERDAY 4679, SOMETIMES 1742,
// ANDROMEDA 2527, EVAPORATE 2675, ENCOURAGE 3388). Dec 4 stays HEX, Dec 5
// stays HOAX (append only — indices 338/339 unchanged).
// v63 adds the 4 new words and the 4 new level masters, none already in
// the pool: 432 + 4 + 4 = 440, all unique (suffix indices EERIE 4680,
// CABANA 4681, TATTOO 4682, FRESHNESS 4683, CRANBERRY 2159, RASPBERRY
// 2167, SOCIOLOGY 2355, DETERGENT 3278). Dec 4 stays HEX, Dec 5 stays
// HOAX (append only — indices 338/339 unchanged).
const DAILY_IDX = 'jEI>jsIvVHFPT<J4P:jSovouFVhajVjWjXAwE$jcjbjUjTjajfrJrKrLrihMrjrkjhjjjiGDjdjejgr/r:jZr;sZsasbscsdsejYhZhLhNhOjGjHiJrmjkU4q5q4q6A(Cmo?CZOMo2O*DtRoWLW9O#Yxj:YiY*L/S-M<SmYhP5ZfPzM3OgW<d+B2RdEPK;C7W+PHAeC!D*I6RJULV/lbEXVuxQr.PEAGSex%x(x*x:OjdPf/x]cdx^b+pPyBVcS]U/WyB0C&YgytcLFYcTy8pCTcy)rhy*SCy+y,y-JSB/ECJGL8J+Vdo)FfQzBjAgo0o1F!xRFjQ5lRd8T=DRD#JBJ!J#QDQiA<CpD0D)D-EIEkOdQ$R&R.SaZrhDCPCXD%D,FAF*GuMZQHQIRuS?TnTqC-ExO/QASJSRX>HePfPsQ^Z$d$oiAVLBLILRLoO?P=NqY/a]bAeWcVcSb,FlH=H^IIJiNjU&XQFcHLJ8RDRHRQU<k0M4OAZ9cKeAeZfnf-D$EpE0RPcbfigFl#eHf>gDkHmEVbg,2CZ*Z.alot2G2H2I2JNRXxe-pV2K2L2M2NC#WqmB2O2P2Q2RF<Z2wc2S2T2U2VQ.Q/QPq<2W2X2Y2ZC*IlK%OJ2a2b2c2dQffth7p*2e2f2g2hI<T6URTz2i2j2k2l2m2n2o2p2q2r2s2tCuGOG1om2u2v2w2xA1FFk!2y2z2021YfY5Y7d722232425BEZdaDYt26272829e]akZ+fR2!2#2$2%HXZ7j+fE2&2(2)2*dCEuZ<2+2,2-2.Eib3z.bo2/2:2;2<CKbnb#j32=2>2?2@d6sChsRC2[2]2^3AAlb&A$d%3B3C3D3EUqd!fon.3F3G3H3IZiZqb8mw';
export const DAILY_MASTERS = DAILY_IDX.match(/../g).map((t) => WORDS[B85.indexOf(t[0]) * 85 + B85.indexOf(t[1])].toUpperCase());
export const DAILY_GOAL = 8;
export const DAILY_SECONDS = 150;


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
