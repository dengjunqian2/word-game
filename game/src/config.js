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
  { id: 'legend', name: 'Legend', desc: 'Finish level 116, Grand Forge' },
  { id: 'loop-smith', name: 'Loop Smith', desc: 'Forge a LOOP word' },
  { id: 'chain-reaction', name: 'Chain Reaction', desc: 'Forge 5 LINKs in a row' },
  { id: 'molten-loop', name: 'Molten Loop', desc: 'Forge a LOOP while molten' },
  { id: 'marathon', name: 'Marathon', desc: 'Forge 15 words in one round' },
  { id: 'double-smith', name: 'Double Smith', desc: 'Forge a DOUBLE word' },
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
  { id: 'unison-smith', name: 'Unison Smith', desc: 'Forge a UNISON word' },
  { id: 'unison-alley', name: 'Unison Alley', desc: 'Forge 3 UNISON words in one round' },
  { id: 'twin-smith', name: 'Twin Smith', desc: 'Forge a TWIN word' },
  { id: 'twin-alley', name: 'Twin Alley', desc: 'Forge 3 TWIN words in one round' },
  { id: 'dry-smith', name: 'Dry Smith', desc: 'Forge a DRY word' },
  { id: 'dry-alley', name: 'Dry Alley', desc: 'Forge 3 DRY words in one round' },
  { id: 'quintet-smith', name: 'Quintet Smith', desc: 'Forge a QUINTET word' },
  { id: 'quintet-alley', name: 'Quintet Alley', desc: 'Forge 3 QUINTET words in one round' },
  { id: 'cluster-smith', name: 'Cluster Smith', desc: 'Forge a CLUSTER word' },
  { id: 'cluster-alley', name: 'Cluster Alley', desc: 'Forge 3 CLUSTER words in one round' },
  { id: 'choir-smith', name: 'Choir Smith', desc: 'Forge a CHOIR word' },
  { id: 'choir-alley', name: 'Choir Alley', desc: 'Forge 3 CHOIR words in one round' },
  { id: 'bookend-smith', name: 'Bookend Smith', desc: 'Forge a BOOKEND word' },
  { id: 'bookend-alley', name: 'Bookend Alley', desc: 'Forge 3 BOOKEND words in one round' },
  { id: 'tail-smith', name: 'Tail Smith', desc: 'Forge a TAIL word' },
  { id: 'tail-alley', name: 'Tail Alley', desc: 'Forge 3 TAIL words in one round' },
  { id: 'sandwich-smith', name: 'Sandwich Smith', desc: 'Forge a SANDWICH word' },
  { id: 'sandwich-alley', name: 'Sandwich Alley', desc: 'Forge 3 SANDWICH words in one round' },
  { id: 'edge-smith', name: 'Edge Smith', desc: 'Forge an EDGE word' },
  { id: 'edge-alley', name: 'Edge Alley', desc: 'Forge 3 EDGE words in one round' },
  { id: 'chain-master', name: 'Chain Master', desc: 'Reach a link chain of 8 in one round' },
  { id: 'collector', name: 'Collector', desc: 'Forge 5 theme words in one round' },
];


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
  ['Comet', 'comet', 'COMET', 14, 240],
  ['Beach', 'beach', 'SEASHELL', 14, 240],
  ['Rainforest', 'rainforest', 'PARROT', 14, 240],
  ['Arctic', 'arctic', 'PENGUIN', 14, 240],
  ['Spaceport', 'spaceport', 'STARSHIP', 14, 240],
  ['Zoo', 'zoo', 'GIRAFFE', 14, 240],
  ['Cavern', 'cavern', 'CRYSTAL', 14, 240],
  ['Prairie', 'prairie', 'SUNFLOWER', 14, 240],
  ['Lagoon', 'lagoon', 'MERMAID', 14, 240],
  ['Festival', 'festival', 'FIREWORK', 14, 240],
  ['Swamp', 'swamp', 'CROCODILE', 14, 240],
  ['Tundra', 'tundra', 'WALRUS', 14, 240],
  ['Reef', 'reef', 'OCTOPUS', 14, 240],
  ['Grove', 'grove', 'APPLE', 14, 240],
  ['Bookshop', 'bookshop', 'BOOK', 14, 240],
  ['Sweetshop', 'sweets', 'COOKIE', 14, 240],
  ['Blossom', 'blossom', 'BLOOM', 14, 240],
  ['Willow', 'willow', 'WILLOW', 14, 240],
  ['Warren', 'warren', 'RABBIT', 14, 240],
  ['Cabin', 'cabin', 'CABIN', 14, 240],
  ['Outback', 'outback', 'WOMBAT', 14, 240],
  ['Surf', 'surf', 'WAVE', 14, 240],
  ['Gale', 'gale', 'WIND', 14, 240],
  ['Playground', 'play', 'JUMP', 14, 240],
  ['Dunes', 'dunes', 'SAND', 14, 240],
  ['Paper', 'paper', 'PAPER', 14, 240],
  ['Tiger', 'tiger', 'TIGER', 14, 240],
  ['Banana', 'banana', 'BANANA', 14, 240],
  ['Palace', 'palace', 'PALACE', 14, 240],
  ['Rain', 'rain', 'RAIN', 14, 240],
  ['Boat', 'boat', 'BOAT', 14, 240],
  ['Audio', 'audio', 'AUDIO', 14, 240],
  ['Dream', 'dream', 'DREAM', 14, 240],
  ['Moon', 'moon', 'MOON', 14, 240],
  ['Green', 'green', 'GREEN', 14, 240],
  ['Seed', 'seed', 'SEED', 14, 240],
  ['Coffee', 'coffee', 'COFFEE', 14, 240],
  ['Balloon', 'balloon', 'BALLOON', 14, 240],
  ['Success', 'success', 'SUCCESS', 14, 240],
  ['Committee', 'committee', 'COMMITTEE', 14, 240],
  ['Football', 'football', 'FOOTBALL', 14, 240],
  ['Rhythm', 'rhythm', 'RHYTHM', 14, 240],
  ['Glyph', 'glyph', 'GLYPH', 14, 240],
  ['Crypt', 'crypt', 'CRYPT', 14, 240],
  ['Myth', 'myth', 'MYTH', 14, 240],
  ['Sequoia', 'sequoia', 'SEQUOIA', 14, 240],
  ['Facetious', 'facetious', 'FACETIOUS', 14, 240],
  ['Education', 'education', 'EDUCATION', 14, 240],
  ['Eunoia', 'eunoia', 'EUNOIA', 14, 240],
  ['Street', 'street', 'STREET', 14, 240],
  ['Spring', 'spring', 'SPRING', 14, 240],
  ['Battle', 'battle', 'BATTLE', 14, 240],
  ['Bright', 'bright', 'BRIGHT', 14, 240],
  ['Beauty', 'beauty', 'BEAUTIFUL', 14, 240],
  ['Curious', 'curious', 'CURIOUS', 14, 240],
  ['Precious', 'precious', 'PRECIOUS', 14, 240],
  ['Gorgeous', 'gorgeous', 'GORGEOUS', 14, 240],
  ['Classic', 'classic', 'CLASSIC', 14, 240],
  ['Elevate', 'elevate', 'ELEVATE', 14, 240],
  ['Seamless', 'seamless', 'SEAMLESS', 14, 240],
  ['Memory', 'memory', 'REMEMBER', 14, 240],
  ['Full', 'full', 'FULL', 14, 240],
  ['Bell', 'bell', 'BELL', 14, 240],
  ['Class', 'class', 'CLASS', 14, 240],
  ['Jazz', 'jazz', 'JAZZ', 14, 240],
  ['Mom', 'mom', 'MOM', 14, 240],
  ['Alarm', 'alarm', 'ALARM', 14, 240],
  ['Civic', 'civic', 'CIVIC', 14, 240],
  ['Radar', 'radar', 'RADAR', 14, 240],
  ['Degree', 'degree', 'DEGREE', 14, 240],
  ['Misspell', 'spell', 'MISSPELL', 14, 240],
  ['Damage', 'damage', 'DAMAGE', 14, 240],
  ['Potato', 'potato', 'POTATO', 14, 240],
  ['Grand Forge', 'mixed', 'WORDSMITH', 12, 210],
];

export const LEVELS = LEVELS_RAW.map(([name, theme, master, goal, seconds]) => ({ name, theme, goal, seconds, master }));

export const MODES = {
  campaign: { name: 'Campaign', desc: '116 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


export const DAILY_MASTERS = ['EMBER', 'FORGE', 'ANVIL', 'FLAME', 'STEEL', 'CROWN', 'SILVER', 'GOLD', 'PEARL', 'RUBY', 'COPPER', 'BRONZE', 'CRYSTAL', 'MARBLE', 'OPAL', 'JADE', 'IVORY', 'AMBER', 'CORAL', 'ONYX', 'TOPAZ', 'SAPPHIRE', 'EMERALD', 'QUARTZ', 'GARNET', 'PLATINUM', 'TITANIUM', 'ZIRCON', 'AMETHYST', 'OBSIDIAN', 'MOONSTONE', 'SUNSTONE', 'TURQUOISE', 'MALACHITE', 'LAPIS', 'DIAMOND', 'AGATE', 'JASPER', 'PERIDOT', 'BERYL', 'CITRINE', 'FLINT', 'SPINEL', 'HEMATITE', 'MAGNETITE', 'BISMUTH', 'COBALT', 'NICKEL', 'ZINC', 'SLATE', 'GRANITE', 'BASALT', 'PUMICE', 'SULFUR', 'PEBBLE', 'BOULDER', 'ALLOY', 'INGOT', 'HAMMER', 'SPARK', 'WELD', 'GRIND', 'MOLD', 'APPLE', 'BOOK', 'COOKIE', 'BLOOM', 'MOON', 'DEED', 'NOON', 'CAT', 'RAIN', 'TEAL', 'TIGER', 'NIGHT', 'WET', 'SAW', 'WAVE', 'WIND', 'JUMP', 'SAND', 'LIVE', 'RIVER', 'WATER', 'PAPER', 'BANANA', 'PALACE', 'LEVEL', 'MUSIC', 'TOMATO', 'VENUS', 'BEACH', 'QUEEN', 'CLOUD', 'HOUSE', 'BREAD', 'TOAST', 'OCEAN', 'AGREE', 'BREEZE', 'CHEESE', 'FLOOR', 'PROOF', 'SLEEP', 'SWEET', 'BALLOON', 'COFFEE', 'SUCCESS', 'COMMITTEE', 'FOOTBALL', 'OCCASION', 'ACCESS', 'RHYTHM', 'SYZYGY', 'GLYPH', 'NYMPH', 'CRYPT', 'MYTH', 'LYNX', 'SEQUOIA', 'FACETIOUS', 'EDUCATION', 'EUNOIA', 'EQUATION', 'DIALOGUE', 'AUDIOTAPE', 'STREET', 'SCHOOL', 'SPRING', 'THREE', 'BATTLE', 'BRIGHT', 'WATCH', 'QUEUE', 'BEAUTIFUL', 'CURIOUS', 'PRECIOUS', 'GORGEOUS', 'DELICIOUS', 'SERIOUS', 'CLASSIC', 'ELEVATE', 'SEAMLESS', 'REMEMBER', 'RUMOR', 'ALFALFA', 'DEIFIED', 'FULL', 'BELL', 'CLASS', 'FREE', 'JAZZ', 'GRASS', 'STRESS', 'MOM', 'DAD', 'POP', 'BABY', 'ALARM', 'CIVIC', 'RADAR', 'DEGREE', 'MISSPELL', 'DAMAGE', 'POTATO', 'FLEECE', 'QUASAR', 'SIMILAR'];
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
