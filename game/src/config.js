// Balance numbers.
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
export const MOLTEN_MULTIPLIER = 2;


export const STREAK_STEP = 0.1;
export const STREAK_CAP = 2.0;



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
export const UNISON_MULTIPLIER = 1.5;
export const TWIN_MULTIPLIER = 1.5;
export const DRY_MULTIPLIER = 1.5;
export const QUINTET_MULTIPLIER = 1.5;
export const CLUSTER_MULTIPLIER = 1.5;
export const CHOIR_MULTIPLIER = 1.5;
export const BOOKEND_MULTIPLIER = 1.5;
export const TAIL_MULTIPLIER = 1.5;
export const SANDWICH_MULTIPLIER = 1.5;
export const EDGE_MULTIPLIER = 1.5;
export const GAP_MULTIPLIER = 1.5;
export const BRIDGE_MULTIPLIER = 1.5;
export const TRIO_MULTIPLIER = 1.5;
export const STUMBLE_MULTIPLIER = 1.5;
export const DIP_MULTIPLIER = 1.5;
export const QUAD_MULTIPLIER = 1.5;
export const SPAN_MULTIPLIER = 1.5;
export const LEAP_MULTIPLIER = 1.5;
export const VAULT_MULTIPLIER = 1.5;
export const TROUGH_MULTIPLIER = 1.5;
export const CREST_MULTIPLIER = 1.5;
export const RAVINE_MULTIPLIER = 1.5;
export const RANGE_MULTIPLIER = 1.5;
export const STRIDE_MULTIPLIER = 1.5;
export const BOUND_MULTIPLIER = 1.5;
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


// Badges as compact rows: [id, name, desc] — mapped to objects below so the
// rest of the game reads badge.id / .name / .desc unchanged. (Dossier lever:
// the object keys repeated 70 times cost ~1.7 KB of dossier text.)
const BADGES_RAW = [
  ['first-forge', 'Forge your first word'],
  ['chain-5', 'Forge 5 words in one round'],
  ['chain-10', 'Forge 10 words in one round'],
  ['molten-master', 'Forge 5 words during one molten'],
  ['theme-hunter', 'Forge 3 theme words in one level'],
  ['master-smith', 'Forge a Master Word'],
  ['big-word', 'Forge a 9-letter word'],
  ['high-roller', 'One word worth 120+ points'],
  ['speedy', 'Forge 3 words within 20 seconds'],
  ['comeback', 'Forge right after 2 misses'],
  ['perfect', 'Finish a level with no misses'],
  ['link-smith', 'Forge 3 linked words in one round'],
  ['molten-keeper', 'Go molten twice in one round'],
  ['hoarder', 'Forge 12 words in one round'],
  ['grand-smith', 'Forge the WORDSMITH Master Word'],
  ['legend', 'Finish level 176, Grand Forge'],
  ['loop-smith'],
  ['chain-reaction', 'Forge 5 LINKs in a row'],
  ['molten-loop', 'Forge a LOOP while molten'],
  ['marathon', 'Forge 15 words in one round'],
  ['double-smith'],
  ['double-trouble', 'Forge 3 DOUBLE words in one round'],
  ['mirror-smith', 'Forge a palindrome word'],
  ['hall-of-mirrors', 'Forge 3 palindrome words in one round'],
  ['echo-smith'],
  ['echo-chamber', 'Forge 3 ECHO words in one round'],
  ['anagram-smith'],
  ['anagram-alley'],
  ['ladder-smith'],
  ['ladder-alley'],
  ['nest-smith'],
  ['nest-alley'],
  ['fuse-smith'],
  ['fuse-alley'],
  ['stair-smith'],
  ['stair-alley'],
  ['slide-smith'],
  ['slide-alley'],
  ['peak-smith'],
  ['peak-alley'],
  ['valley-smith'],
  ['valley-alley'],
  ['wave-smith'],
  ['wave-alley'],
  ['weave-smith'],
  ['weave-alley'],
  ['duet-smith'],
  ['duet-alley'],
  ['unison-smith'],
  ['unison-alley'],
  ['twin-smith'],
  ['twin-alley'],
  ['dry-smith'],
  ['dry-alley'],
  ['quintet-smith'],
  ['quintet-alley'],
  ['cluster-smith'],
  ['cluster-alley'],
  ['choir-smith'],
  ['choir-alley'],
  ['bookend-smith'],
  ['bookend-alley'],
  ['tail-smith'],
  ['tail-alley'],
  ['sandwich-smith'],
  ['sandwich-alley'],
  ['edge-smith'],
  ['edge-alley'],
  ['gap-smith'],
  ['gap-alley'],
  ['bridge-smith'],
  ['bridge-alley'],
  ['trio-smith'],
  ['trio-alley'],
  ['stumble-smith'],
  ['stumble-alley'],
  ['dip-smith'],
  ['dip-alley'],
  ['quad-smith'],
  ['quad-alley'],
  ['span-smith'],
  ['span-alley'],
  ['leap-smith'],
  ['leap-alley'],
  ['vault-smith'],
  ['vault-alley'],
  ['trough-smith'],
  ['trough-alley'],
  ['crest-smith'],
  ['crest-alley'],
  ['ravine-smith'],
  ['ravine-alley'],
  ['range-smith'],
  ['range-alley'],
  ['stride-smith'],
  ['stride-alley'],
  ['bound-smith'],
  ['bound-alley'],
  ['chain-master', 'Reach a link chain of 8 in one round'],
  ['collector', 'Forge 5 theme words in one round'],
];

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


// Levels as compact rows: [name, theme?, master, goal?, seconds?] — the theme
// is omitted when it is the lowercase level name. Mapped to objects below so
// the rest of the game reads level.name / .theme / .master / .goal / .seconds
// unchanged. (Dossier lever: the object keys repeated 112 times cost ~4 KB
// of dossier text.)
const LEVELS_RAW = [
  ['First Light', 'everyday', 'SUNRISE', 6, 150],
  ['Kitchen', 'SAUCEPAN', 7, 150],
  ['Animals', 'ELEPHANT', 7, 150],
  ['Space', 'TELESCOPE', 7, 150],
  ['Sports', 'CHAMPION', 8, 150],
  ['Music', 'HARMONY', 8, 150],
  ['Ocean', 'DOLPHIN', 8, 150],
  ['School', 'LIBRARY', 8, 150],
  ['Weather', 'THUNDER', 9, 150],
  ['Garden', 'BUTTERFLY', 9, 150],
  ['Travel', 'ADVENTURE', 9, 150],
  ['Master Forge', 'mixed', 'LEXIFORGE', 10, 180],
  ['Forest', 'REDWOOD', 10, 180],
  ['Winter', 'SNOWFLAKE', 10, 180],
  ['Castle', 'TREASURE', 11, 180],
  ['Desert', 'MIRAGE', 11, 180],
  ['Jungle', 'JAGUAR', 11, 180],
  ['Volcano', 'ERUPTION', 12, 210],
  ['Summit', 'sky', 'RAINBOW', 12, 210],
  ['Farm', 'HARVEST', 12, 210],
  ['Circus', 'ACROBAT', 12, 210],
  ['Market', 'MERCHANT', 12, 210],
  ['Harbor', 'ANCHOR', 12, 210],
  ['Workshop', 'HAMMER', 12, 210],
  ['Bakery', 'CROISSANT', 12, 210],
  ['Theater', 'SPOTLIGHT', 12, 210],
  ['Mountain', 'AVALANCHE', 12, 210],
  ['Library', 'BOOKWORM', 12, 210],
  ['River', 'WATERFALL', 12, 210],
  ['Island', 'PARADISE', 12, 210],
  ['Village', 'COTTAGE', 12, 210],
  ['Meadow', 'BUTTERCUP', 13, 240],
  ['Observatory', 'STARGAZER', 13, 240],
  ['Vineyard', 'GRAPEVINE', 13, 240],
  ['Lighthouse', 'LANTERN', 13, 240],
  ['Foundry', 'FOUNDRY', 13, 240],
  ['Orchard', 'ORCHARD', 13, 240],
  ['Museum', 'MUSEUM', 13, 240],
  ['Aurora', 'AURORA', 13, 240],
  ['Canyon', 'CANYON', 13, 240],
  ['Safari', 'SAFARI', 13, 240],
  ['Glacier', 'GLACIER', 13, 240],
  ['Comet', 'COMET'],
  ['Beach', 'SEASHELL'],
  ['Rainforest', 'PARROT'],
  ['Arctic', 'PENGUIN'],
  ['Spaceport', 'STARSHIP'],
  ['Zoo', 'GIRAFFE'],
  ['Cavern', 'CRYSTAL'],
  ['Prairie', 'SUNFLOWER'],
  ['Lagoon', 'MERMAID'],
  ['Festival', 'FIREWORK'],
  ['Swamp', 'CROCODILE'],
  ['Tundra', 'WALRUS'],
  ['Reef', 'OCTOPUS'],
  ['Grove', 'APPLE'],
  ['Bookshop', 'BOOK'],
  ['Sweetshop', 'sweets', 'COOKIE'],
  ['Blossom', 'BLOOM'],
  ['Willow', 'WILLOW'],
  ['Warren', 'RABBIT'],
  ['Cabin', 'CABIN'],
  ['Outback', 'WOMBAT'],
  ['Surf', 'WAVE'],
  ['Gale', 'WIND'],
  ['Playground', 'play', 'JUMP'],
  ['Dunes', 'SAND'],
  ['Paper', 'PAPER'],
  ['Tiger', 'TIGER'],
  ['Banana', 'BANANA'],
  ['Palace', 'PALACE'],
  ['Rain', 'RAIN'],
  ['Boat', 'BOAT'],
  ['Audio', 'AUDIO'],
  ['Dream', 'DREAM'],
  ['Moon', 'MOON'],
  ['Green', 'GREEN'],
  ['Seed', 'SEED'],
  ['Coffee', 'COFFEE'],
  ['Balloon', 'BALLOON'],
  ['Success', 'SUCCESS'],
  ['Committee', 'COMMITTEE'],
  ['Football', 'FOOTBALL'],
  ['Rhythm', 'RHYTHM'],
  ['Glyph', 'GLYPH'],
  ['Crypt', 'CRYPT'],
  ['Myth', 'MYTH'],
  ['Sequoia', 'SEQUOIA'],
  ['Facetious', 'FACETIOUS'],
  ['Education', 'EDUCATION'],
  ['Eunoia', 'EUNOIA'],
  ['Street', 'STREET'],
  ['Spring', 'SPRING'],
  ['Battle', 'BATTLE'],
  ['Bright', 'BRIGHT'],
  ['Beauty', 'BEAUTIFUL'],
  ['Curious', 'CURIOUS'],
  ['Precious', 'PRECIOUS'],
  ['Gorgeous', 'GORGEOUS'],
  ['Classic', 'CLASSIC'],
  ['Elevate', 'ELEVATE'],
  ['Seamless', 'SEAMLESS'],
  ['Memory', 'REMEMBER'],
  ['Full', 'FULL'],
  ['Bell', 'BELL'],
  ['Class', 'CLASS'],
  ['Jazz', 'JAZZ'],
  ['Mom', 'MOM'],
  ['Alarm', 'ALARM'],
  ['Civic', 'CIVIC'],
  ['Radar', 'RADAR'],
  ['Degree', 'DEGREE'],
  ['Misspell', 'spell', 'MISSPELL'],
  ['Damage', 'DAMAGE'],
  ['Potato', 'POTATO'],
  ['Rocket', 'ROCKET'],
  ['Listen', 'LISTEN'],
  ['Together', 'TOGETHER'],
  ['Cupcake', 'CUPCAKE'],
  ['Always', 'ALWAYS'],
  ['Canvas', 'CANVAS'],
  ['Clock', 'CLOCK'],
  ['Concert', 'CONCERT'],
  ['Global', 'GLOBAL'],
  ['Grocery', 'GROCERY'],
  ['Homework', 'HOMEWORK'],
  ['Internal', 'INTERNAL'],
  ['Black', 'BLACK'],
  ['Century', 'CENTURY'],
  ['History', 'HISTORY'],
  ['Destiny', 'DESTINY'],
  ['Plane', 'PLANE'],
  ['Garlic', 'GARLIC'],
  ['Shape', 'SHAPE'],
  ['Write', 'WRITE'],
  ['Adventure', 'VENTURE'],
  ['Vehicle', 'VEHICLE'],
  ['Tornado', 'TORNADO'],
  ['Lecture', 'LECTURE'],
  ['Badge', 'BADGE'],
  ['Bridge', 'BRIDGE'],
  ['Victory', 'VICTORY'],
  ['Network', 'NETWORK'],
  ['Active', 'ACTIVE'],
  ['Hospital', 'HOSPITAL'],
  ['Planet', 'PLANET'],
  ['Vendor', 'VENDOR'],
  ['Warrior', 'WARRIOR'],
  ['Mentor', 'MENTOR'],
  ['Saturn', 'SATURN'],
  ['Boxing', 'BOXING'],
  ['Basket', 'BASKET'],
  ['Carpet', 'CARPET'],
  ['Jacket', 'JACKET'],
  ['Melody', 'MELODY'],
  ['Dragon', 'DRAGON'],
  ['Chipmunk', 'CHIPMUNK'],
  ['Surfing', 'SURFING'],
  ['Orange', 'ORANGE'],
  ['Tsunami', 'TSUNAMI'],
  ['Skating', 'SKATING'],
  ['Sidewalk', 'SIDEWALK'],
  ['Vintage', 'VINTAGE'],
  ['Chapter', 'CHAPTER'],
  ['Gravity', 'GRAVITY'],
  ['Discover', 'DISCOVER'],
  ['Produce', 'PRODUCE'],
  ['Thorn', 'THORN'],
  ['Lumber', 'LUMBER'],
  ['Kindle', 'KINDLE'],
  ['Toucan', 'TOUCAN'],
  ['Nutmeg', 'NUTMEG'],
  ['Rosemary', 'ROSEMARY'],
  ['Angelfish', 'ANGELFISH'],
  ['Golden', 'GOLDEN'],
  ['Grand Forge', 'mixed', 'WORDSMITH', 12, 210],
];

// Rows carry the theme only when it differs from the lowercase level name;
// otherwise the theme defaults to it ('Kitchen' -> 'kitchen'). A row's
// second element is the master when it is all-uppercase, the theme when it
// is lowercase — masters are always uppercase, themes always lowercase.
// (Dossier lever: the repeated themes cost ~1.3 KB of dossier text.)
export const LEVELS = LEVELS_RAW.map((row) => {
  const name = row[0];
  let i = 1;
  let theme = name.toLowerCase();
  if (!/^[A-Z]+$/.test(row[i])) { theme = row[i]; i += 1; }
  const master = row[i]; i += 1;
  const goal = row[i] ?? 14; i += 1;
  const seconds = row[i] ?? 240;
  return { name, theme, goal, seconds, master };
});

export const MODES = {
  campaign: { name: 'Campaign', desc: '176 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


export const DAILY_MASTERS = 'EMBER FORGE ANVIL FLAME STEEL CROWN SILVER GOLD PEARL RUBY COPPER BRONZE CRYSTAL MARBLE OPAL JADE IVORY AMBER CORAL ONYX TOPAZ SAPPHIRE EMERALD QUARTZ GARNET PLATINUM TITANIUM ZIRCON AMETHYST OBSIDIAN MOONSTONE SUNSTONE TURQUOISE MALACHITE LAPIS DIAMOND AGATE JASPER PERIDOT BERYL CITRINE FLINT SPINEL HEMATITE MAGNETITE BISMUTH COBALT NICKEL ZINC SLATE GRANITE BASALT PUMICE SULFUR PEBBLE BOULDER ALLOY INGOT HAMMER SPARK WELD GRIND MOLD APPLE BOOK COOKIE BLOOM MOON DEED NOON CAT RAIN TEAL TIGER NIGHT WET SAW WAVE WIND JUMP SAND LIVE RIVER WATER PAPER BANANA PALACE LEVEL MUSIC TOMATO VENUS BEACH QUEEN CLOUD HOUSE BREAD TOAST OCEAN AGREE BREEZE CHEESE FLOOR PROOF SLEEP SWEET BALLOON COFFEE SUCCESS COMMITTEE FOOTBALL OCCASION ACCESS RHYTHM SYZYGY GLYPH NYMPH CRYPT MYTH LYNX SEQUOIA FACETIOUS EDUCATION EUNOIA EQUATION DIALOGUE AUDIOTAPE STREET SCHOOL SPRING THREE BATTLE BRIGHT WATCH QUEUE BEAUTIFUL CURIOUS PRECIOUS GORGEOUS DELICIOUS SERIOUS CLASSIC ELEVATE SEAMLESS REMEMBER RUMOR ALFALFA DEIFIED FULL BELL CLASS FREE JAZZ GRASS STRESS MOM DAD POP BABY ALARM CIVIC RADAR DEGREE MISSPELL DAMAGE POTATO FLEECE QUASAR SIMILAR CABLE CHARGE FORWARD GRACE GRADE PERSON PLAYER ARMOR BORDER CENTER CHECK CHICKEN CLICK COMFORT MULTIPLE PRECISE RECORD REFORM RETURN TANGERINE MAHOGANY BLADE BLOCK CHART CHEST CRAFT DEPART DRAFT LARGE PHASE PHONE RANGE SCARE SHAME SHARK BROTHER CONDUCT NOTHING PERHAPS REPLACE RESOLVE VENTURE EPOCH OTHER OWNER PROBLEM WALNUT ORBITAL DIPLOMA ADVICE HUSBAND IGNORE INCOME INTAKE NUMBER PENCIL MASTER WINTER TURKEY YOGURT TEMPO JUSTICE GRACEFUL FORMULA DANGER FACTOR FAMILY FATHER GATHER MARKET SPIRAL TRAVEL CUSTOM EMBARK GOVERN PROFILE PROMISE PUBLIC STABLE SUPERB LEXIFORGE MISTAKE HAZELNUT WONDERFUL HARMONICA VIBRATO MELTING SAPLING CHARITY COMPANY CONSIDER PROVIDE DISCOVERY BLUSTERY BLANKET CUSTOMER FESTIVAL THORN LUMBER FORMAL FRUGAL STREAM TOUCAN KINDLE NUTMEG ROSEMARY ANGELFISH GOLDEN LOTUS VIREO SERVAL MUSKRAT'.split(' ');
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
