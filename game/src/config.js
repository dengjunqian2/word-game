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
  ['first-forge', 'First Forge', 'Forge your first word'],
  ['chain-5', 'Chain of 5', 'Forge 5 words in one round'],
  ['chain-10', 'Chain of 10', 'Forge 10 words in one round'],
  ['molten-master', 'Molten Master', 'Forge 5 words during one molten'],
  ['theme-hunter', 'Theme Hunter', 'Forge 3 theme words in one level'],
  ['master-smith', 'Master Smith', 'Forge a Master Word'],
  ['big-word', 'Big Word', 'Forge a 9-letter word'],
  ['high-roller', 'High Roller', 'One word worth 120+ points'],
  ['speedy', 'Speedy', 'Forge 3 words within 20 seconds'],
  ['comeback', 'Comeback', 'Forge right after 2 misses'],
  ['perfect', 'Perfect', 'Finish a level with no misses'],
  ['link-smith', 'Link Smith', 'Forge 3 linked words in one round'],
  ['molten-keeper', 'Molten Keeper', 'Go molten twice in one round'],
  ['hoarder', 'Hoarder', 'Forge 12 words in one round'],
  ['grand-smith', 'Grand Smith', 'Forge the WORDSMITH Master Word'],
  ['legend', 'Legend', 'Finish level 160, Grand Forge'],
  ['loop-smith', 'Loop Smith'],
  ['chain-reaction', 'Chain Reaction', 'Forge 5 LINKs in a row'],
  ['molten-loop', 'Molten Loop', 'Forge a LOOP while molten'],
  ['marathon', 'Marathon', 'Forge 15 words in one round'],
  ['double-smith', 'Double Smith'],
  ['double-trouble', 'Double Trouble', 'Forge 3 DOUBLE words in one round'],
  ['mirror-smith', 'Mirror Smith', 'Forge a palindrome word'],
  ['hall-of-mirrors', 'Hall of Mirrors', 'Forge 3 palindrome words in one round'],
  ['echo-smith', 'Echo Smith'],
  ['echo-chamber', 'Echo Chamber', 'Forge 3 ECHO words in one round'],
  ['anagram-smith', 'Anagram Smith'],
  ['anagram-alley', 'Anagram Alley'],
  ['ladder-smith', 'Ladder Smith'],
  ['ladder-alley', 'Ladder Alley'],
  ['nest-smith', 'Nest Smith'],
  ['nest-alley', 'Nest Alley'],
  ['fuse-smith', 'Fuse Smith'],
  ['fuse-alley', 'Fuse Alley'],
  ['stair-smith', 'Stair Smith'],
  ['stair-alley', 'Stair Alley'],
  ['slide-smith', 'Slide Smith'],
  ['slide-alley', 'Slide Alley'],
  ['peak-smith', 'Peak Smith'],
  ['peak-alley', 'Peak Alley'],
  ['valley-smith', 'Valley Smith'],
  ['valley-alley', 'Valley Alley'],
  ['wave-smith', 'Wave Smith'],
  ['wave-alley', 'Wave Alley'],
  ['weave-smith', 'Weave Smith'],
  ['weave-alley', 'Weave Alley'],
  ['duet-smith', 'Duet Smith'],
  ['duet-alley', 'Duet Alley'],
  ['unison-smith', 'Unison Smith'],
  ['unison-alley', 'Unison Alley'],
  ['twin-smith', 'Twin Smith'],
  ['twin-alley', 'Twin Alley'],
  ['dry-smith', 'Dry Smith'],
  ['dry-alley', 'Dry Alley'],
  ['quintet-smith', 'Quintet Smith'],
  ['quintet-alley', 'Quintet Alley'],
  ['cluster-smith', 'Cluster Smith'],
  ['cluster-alley', 'Cluster Alley'],
  ['choir-smith', 'Choir Smith'],
  ['choir-alley', 'Choir Alley'],
  ['bookend-smith', 'Bookend Smith'],
  ['bookend-alley', 'Bookend Alley'],
  ['tail-smith', 'Tail Smith'],
  ['tail-alley', 'Tail Alley'],
  ['sandwich-smith', 'Sandwich Smith'],
  ['sandwich-alley', 'Sandwich Alley'],
  ['edge-smith', 'Edge Smith'],
  ['edge-alley', 'Edge Alley'],
  ['gap-smith', 'Gap Smith'],
  ['gap-alley', 'Gap Alley'],
  ['bridge-smith', 'Bridge Smith'],
  ['bridge-alley', 'Bridge Alley'],
  ['trio-smith', 'Trio Smith'],
  ['trio-alley', 'Trio Alley'],
  ['stumble-smith', 'Stumble Smith'],
  ['stumble-alley', 'Stumble Alley'],
  ['dip-smith', 'Dip Smith'],
  ['dip-alley', 'Dip Alley'],
  ['quad-smith', 'Quad Smith'],
  ['quad-alley', 'Quad Alley'],
  ['span-smith', 'Span Smith'],
  ['span-alley', 'Span Alley'],
  ['leap-smith', 'Leap Smith'],
  ['leap-alley', 'Leap Alley'],
  ['vault-smith', 'Vault Smith'],
  ['vault-alley', 'Vault Alley'],
  ['trough-smith', 'Trough Smith'],
  ['trough-alley', 'Trough Alley'],
  ['crest-smith', 'Crest Smith'],
  ['crest-alley', 'Crest Alley'],
  ['chain-master', 'Chain Master', 'Reach a link chain of 8 in one round'],
  ['collector', 'Collector', 'Forge 5 theme words in one round'],
];

const badgeDesc = (id) => {
  const m = id.split('-')[0].toUpperCase();
  return id.endsWith('-smith') ? `Forge a${'AEIO'.includes(m[0]) ? 'n' : ''} ${m} word` : `Forge 3 ${m} words in one round`;
};
export const BADGES = BADGES_RAW.map(([id, name, desc]) => ({ id, name, desc: desc || badgeDesc(id) }));


// Levels as compact rows: [name, theme, master, goal, seconds] — mapped to
// objects below so the rest of the game reads level.name / .theme / .master /
// .goal / .seconds unchanged. (Dossier lever: the object keys repeated 112
// times cost ~4 KB of dossier text.)
const LEVELS_RAW = [
  ['First Light', 'everyday', 'SUNRISE', 6, 150],
  ['Kitchen', 'kitchen', 'SAUCEPAN', 7, 150],
  ['Animals', 'animals', 'ELEPHANT', 7, 150],
  ['Space', 'space', 'TELESCOPE', 7, 150],
  ['Sports', 'sports', 'CHAMPION', 8, 150],
  ['Music', 'music', 'HARMONY', 8, 150],
  ['Ocean', 'ocean', 'DOLPHIN', 8, 150],
  ['School', 'school', 'LIBRARY', 8, 150],
  ['Weather', 'weather', 'THUNDER', 9, 150],
  ['Garden', 'garden', 'BUTTERFLY', 9, 150],
  ['Travel', 'travel', 'ADVENTURE', 9, 150],
  ['Master Forge', 'mixed', 'LEXIFORGE', 10, 180],
  ['Forest', 'forest', 'REDWOOD', 10, 180],
  ['Winter', 'winter', 'SNOWFLAKE', 10, 180],
  ['Castle', 'castle', 'TREASURE', 11, 180],
  ['Desert', 'desert', 'MIRAGE', 11, 180],
  ['Jungle', 'jungle', 'JAGUAR', 11, 180],
  ['Volcano', 'volcano', 'ERUPTION', 12, 210],
  ['Summit', 'sky', 'RAINBOW', 12, 210],
  ['Farm', 'farm', 'HARVEST', 12, 210],
  ['Circus', 'circus', 'ACROBAT', 12, 210],
  ['Market', 'market', 'MERCHANT', 12, 210],
  ['Harbor', 'harbor', 'ANCHOR', 12, 210],
  ['Workshop', 'workshop', 'HAMMER', 12, 210],
  ['Bakery', 'bakery', 'CROISSANT', 12, 210],
  ['Theater', 'theater', 'SPOTLIGHT', 12, 210],
  ['Mountain', 'mountain', 'AVALANCHE', 12, 210],
  ['Library', 'library', 'BOOKWORM', 12, 210],
  ['River', 'river', 'WATERFALL', 12, 210],
  ['Island', 'island', 'PARADISE', 12, 210],
  ['Village', 'village', 'COTTAGE', 12, 210],
  ['Meadow', 'meadow', 'BUTTERCUP', 13, 240],
  ['Observatory', 'observatory', 'STARGAZER', 13, 240],
  ['Vineyard', 'vineyard', 'GRAPEVINE', 13, 240],
  ['Lighthouse', 'lighthouse', 'LANTERN', 13, 240],
  ['Foundry', 'foundry', 'FOUNDRY', 13, 240],
  ['Orchard', 'orchard', 'ORCHARD', 13, 240],
  ['Museum', 'museum', 'MUSEUM', 13, 240],
  ['Aurora', 'aurora', 'AURORA', 13, 240],
  ['Canyon', 'canyon', 'CANYON', 13, 240],
  ['Safari', 'safari', 'SAFARI', 13, 240],
  ['Glacier', 'glacier', 'GLACIER', 13, 240],
  ['Comet', 'comet', 'COMET'],
  ['Beach', 'beach', 'SEASHELL'],
  ['Rainforest', 'rainforest', 'PARROT'],
  ['Arctic', 'arctic', 'PENGUIN'],
  ['Spaceport', 'spaceport', 'STARSHIP'],
  ['Zoo', 'zoo', 'GIRAFFE'],
  ['Cavern', 'cavern', 'CRYSTAL'],
  ['Prairie', 'prairie', 'SUNFLOWER'],
  ['Lagoon', 'lagoon', 'MERMAID'],
  ['Festival', 'festival', 'FIREWORK'],
  ['Swamp', 'swamp', 'CROCODILE'],
  ['Tundra', 'tundra', 'WALRUS'],
  ['Reef', 'reef', 'OCTOPUS'],
  ['Grove', 'grove', 'APPLE'],
  ['Bookshop', 'bookshop', 'BOOK'],
  ['Sweetshop', 'sweets', 'COOKIE'],
  ['Blossom', 'blossom', 'BLOOM'],
  ['Willow', 'willow', 'WILLOW'],
  ['Warren', 'warren', 'RABBIT'],
  ['Cabin', 'cabin', 'CABIN'],
  ['Outback', 'outback', 'WOMBAT'],
  ['Surf', 'surf', 'WAVE'],
  ['Gale', 'gale', 'WIND'],
  ['Playground', 'play', 'JUMP'],
  ['Dunes', 'dunes', 'SAND'],
  ['Paper', 'paper', 'PAPER'],
  ['Tiger', 'tiger', 'TIGER'],
  ['Banana', 'banana', 'BANANA'],
  ['Palace', 'palace', 'PALACE'],
  ['Rain', 'rain', 'RAIN'],
  ['Boat', 'boat', 'BOAT'],
  ['Audio', 'audio', 'AUDIO'],
  ['Dream', 'dream', 'DREAM'],
  ['Moon', 'moon', 'MOON'],
  ['Green', 'green', 'GREEN'],
  ['Seed', 'seed', 'SEED'],
  ['Coffee', 'coffee', 'COFFEE'],
  ['Balloon', 'balloon', 'BALLOON'],
  ['Success', 'success', 'SUCCESS'],
  ['Committee', 'committee', 'COMMITTEE'],
  ['Football', 'football', 'FOOTBALL'],
  ['Rhythm', 'rhythm', 'RHYTHM'],
  ['Glyph', 'glyph', 'GLYPH'],
  ['Crypt', 'crypt', 'CRYPT'],
  ['Myth', 'myth', 'MYTH'],
  ['Sequoia', 'sequoia', 'SEQUOIA'],
  ['Facetious', 'facetious', 'FACETIOUS'],
  ['Education', 'education', 'EDUCATION'],
  ['Eunoia', 'eunoia', 'EUNOIA'],
  ['Street', 'street', 'STREET'],
  ['Spring', 'spring', 'SPRING'],
  ['Battle', 'battle', 'BATTLE'],
  ['Bright', 'bright', 'BRIGHT'],
  ['Beauty', 'beauty', 'BEAUTIFUL'],
  ['Curious', 'curious', 'CURIOUS'],
  ['Precious', 'precious', 'PRECIOUS'],
  ['Gorgeous', 'gorgeous', 'GORGEOUS'],
  ['Classic', 'classic', 'CLASSIC'],
  ['Elevate', 'elevate', 'ELEVATE'],
  ['Seamless', 'seamless', 'SEAMLESS'],
  ['Memory', 'memory', 'REMEMBER'],
  ['Full', 'full', 'FULL'],
  ['Bell', 'bell', 'BELL'],
  ['Class', 'class', 'CLASS'],
  ['Jazz', 'jazz', 'JAZZ'],
  ['Mom', 'mom', 'MOM'],
  ['Alarm', 'alarm', 'ALARM'],
  ['Civic', 'civic', 'CIVIC'],
  ['Radar', 'radar', 'RADAR'],
  ['Degree', 'degree', 'DEGREE'],
  ['Misspell', 'spell', 'MISSPELL'],
  ['Damage', 'damage', 'DAMAGE'],
  ['Potato', 'potato', 'POTATO'],
  ['Rocket', 'rocket', 'ROCKET'],
  ['Listen', 'listen', 'LISTEN'],
  ['Together', 'together', 'TOGETHER'],
  ['Cupcake', 'cupcake', 'CUPCAKE'],
  ['Always', 'always', 'ALWAYS'],
  ['Canvas', 'canvas', 'CANVAS'],
  ['Clock', 'clock', 'CLOCK'],
  ['Concert', 'concert', 'CONCERT'],
  ['Global', 'global', 'GLOBAL'],
  ['Grocery', 'grocery', 'GROCERY'],
  ['Homework', 'homework', 'HOMEWORK'],
  ['Internal', 'internal', 'INTERNAL'],
  ['Black', 'black', 'BLACK'],
  ['Century', 'century', 'CENTURY'],
  ['History', 'history', 'HISTORY'],
  ['Destiny', 'destiny', 'DESTINY'],
  ['Plane', 'plane', 'PLANE'],
  ['Garlic', 'garlic', 'GARLIC'],
  ['Shape', 'shape', 'SHAPE'],
  ['Write', 'write', 'WRITE'],
  ['Adventure', 'adventure', 'VENTURE'],
  ['Vehicle', 'vehicle', 'VEHICLE'],
  ['Tornado', 'tornado', 'TORNADO'],
  ['Lecture', 'lecture', 'LECTURE'],
  ['Badge', 'badge', 'BADGE'],
  ['Bridge', 'bridge', 'BRIDGE'],
  ['Victory', 'victory', 'VICTORY'],
  ['Network', 'network', 'NETWORK'],
  ['Active', 'active', 'ACTIVE'],
  ['Hospital', 'hospital', 'HOSPITAL'],
  ['Planet', 'planet', 'PLANET'],
  ['Vendor', 'vendor', 'VENDOR'],
  ['Warrior', 'warrior', 'WARRIOR'],
  ['Mentor', 'mentor', 'MENTOR'],
  ['Saturn', 'saturn', 'SATURN'],
  ['Boxing', 'boxing', 'BOXING'],
  ['Basket', 'basket', 'BASKET'],
  ['Carpet', 'carpet', 'CARPET'],
  ['Jacket', 'jacket', 'JACKET'],
  ['Melody', 'melody', 'MELODY'],
  ['Dragon', 'dragon', 'DRAGON'],
  ['Chipmunk', 'chipmunk', 'CHIPMUNK'],
  ['Surfing', 'surfing', 'SURFING'],
  ['Orange', 'orange', 'ORANGE'],
  ['Grand Forge', 'mixed', 'WORDSMITH', 12, 210],
];

export const LEVELS = LEVELS_RAW.map(([name, theme, master, goal = 14, seconds = 240]) => ({ name, theme, goal, seconds, master }));

export const MODES = {
  campaign: { name: 'Campaign', desc: '160 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


export const DAILY_MASTERS = 'EMBER FORGE ANVIL FLAME STEEL CROWN SILVER GOLD PEARL RUBY COPPER BRONZE CRYSTAL MARBLE OPAL JADE IVORY AMBER CORAL ONYX TOPAZ SAPPHIRE EMERALD QUARTZ GARNET PLATINUM TITANIUM ZIRCON AMETHYST OBSIDIAN MOONSTONE SUNSTONE TURQUOISE MALACHITE LAPIS DIAMOND AGATE JASPER PERIDOT BERYL CITRINE FLINT SPINEL HEMATITE MAGNETITE BISMUTH COBALT NICKEL ZINC SLATE GRANITE BASALT PUMICE SULFUR PEBBLE BOULDER ALLOY INGOT HAMMER SPARK WELD GRIND MOLD APPLE BOOK COOKIE BLOOM MOON DEED NOON CAT RAIN TEAL TIGER NIGHT WET SAW WAVE WIND JUMP SAND LIVE RIVER WATER PAPER BANANA PALACE LEVEL MUSIC TOMATO VENUS BEACH QUEEN CLOUD HOUSE BREAD TOAST OCEAN AGREE BREEZE CHEESE FLOOR PROOF SLEEP SWEET BALLOON COFFEE SUCCESS COMMITTEE FOOTBALL OCCASION ACCESS RHYTHM SYZYGY GLYPH NYMPH CRYPT MYTH LYNX SEQUOIA FACETIOUS EDUCATION EUNOIA EQUATION DIALOGUE AUDIOTAPE STREET SCHOOL SPRING THREE BATTLE BRIGHT WATCH QUEUE BEAUTIFUL CURIOUS PRECIOUS GORGEOUS DELICIOUS SERIOUS CLASSIC ELEVATE SEAMLESS REMEMBER RUMOR ALFALFA DEIFIED FULL BELL CLASS FREE JAZZ GRASS STRESS MOM DAD POP BABY ALARM CIVIC RADAR DEGREE MISSPELL DAMAGE POTATO FLEECE QUASAR SIMILAR CABLE CHARGE FORWARD GRACE GRADE PERSON PLAYER ARMOR BORDER CENTER CHECK CHICKEN CLICK COMFORT MULTIPLE PRECISE RECORD REFORM RETURN TANGERINE MAHOGANY BLADE BLOCK CHART CHEST CRAFT DEPART DRAFT LARGE PHASE PHONE RANGE SCARE SHAME SHARK BROTHER CONDUCT NOTHING PERHAPS REPLACE RESOLVE VENTURE EPOCH OTHER OWNER PROBLEM WALNUT ORBITAL DIPLOMA ADVICE HUSBAND IGNORE INCOME INTAKE NUMBER PENCIL MASTER WINTER TURKEY YOGURT TEMPO JUSTICE GRACEFUL FORMULA DANGER FACTOR FAMILY FATHER GATHER MARKET SPIRAL TRAVEL CUSTOM EMBARK GOVERN PROFILE PROMISE PUBLIC STABLE SUPERB'.split(' ');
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
