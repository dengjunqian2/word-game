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
  { id: 'legend', name: 'Legend', desc: 'Finish level 112, Grand Forge' },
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
  { id: 'chain-master', name: 'Chain Master', desc: 'Reach a link chain of 8 in one round' },
  { id: 'collector', name: 'Collector', desc: 'Forge 5 theme words in one round' },
];


export const LEVELS = [
  { name: 'First Light', theme: 'everyday', goal: 6, seconds: 150, master: 'SUNRISE' },
  { name: 'Kitchen', theme: 'kitchen', goal: 7, seconds: 150, master: 'SAUCEPAN' },
  { name: 'Animals', theme: 'animals', goal: 7, seconds: 150, master: 'ELEPHANT' },
  { name: 'Space', theme: 'space', goal: 7, seconds: 150, master: 'TELESCOPE' },
  { name: 'Sports', theme: 'sports', goal: 8, seconds: 150, master: 'CHAMPION' },
  { name: 'Music', theme: 'music', goal: 8, seconds: 150, master: 'HARMONY' },
  { name: 'Ocean', theme: 'ocean', goal: 8, seconds: 150, master: 'DOLPHIN' },
  { name: 'School', theme: 'school', goal: 8, seconds: 150, master: 'LIBRARY' },
  { name: 'Weather', theme: 'weather', goal: 9, seconds: 150, master: 'THUNDER' },
  { name: 'Garden', theme: 'garden', goal: 9, seconds: 150, master: 'BUTTERFLY' },
  { name: 'Travel', theme: 'travel', goal: 9, seconds: 150, master: 'ADVENTURE' },
  { name: 'Master Forge', theme: 'mixed', goal: 10, seconds: 180, master: 'LEXIFORGE' },
  { name: 'Forest', theme: 'forest', goal: 10, seconds: 180, master: 'REDWOOD' },
  { name: 'Winter', theme: 'winter', goal: 10, seconds: 180, master: 'SNOWFLAKE' },
  { name: 'Castle', theme: 'castle', goal: 11, seconds: 180, master: 'TREASURE' },
  { name: 'Desert', theme: 'desert', goal: 11, seconds: 180, master: 'MIRAGE' },
  { name: 'Jungle', theme: 'jungle', goal: 11, seconds: 180, master: 'JAGUAR' },
  { name: 'Volcano', theme: 'volcano', goal: 12, seconds: 210, master: 'ERUPTION' },
  { name: 'Summit', theme: 'sky', goal: 12, seconds: 210, master: 'RAINBOW' },
  { name: 'Farm', theme: 'farm', goal: 12, seconds: 210, master: 'HARVEST' },
  { name: 'Circus', theme: 'circus', goal: 12, seconds: 210, master: 'ACROBAT' },
  { name: 'Market', theme: 'market', goal: 12, seconds: 210, master: 'MERCHANT' },
  { name: 'Harbor', theme: 'harbor', goal: 12, seconds: 210, master: 'ANCHOR' },
  { name: 'Workshop', theme: 'workshop', goal: 12, seconds: 210, master: 'HAMMER' },
  { name: 'Bakery', theme: 'bakery', goal: 12, seconds: 210, master: 'CROISSANT' },
  { name: 'Theater', theme: 'theater', goal: 12, seconds: 210, master: 'SPOTLIGHT' },
  { name: 'Mountain', theme: 'mountain', goal: 12, seconds: 210, master: 'AVALANCHE' },
  { name: 'Library', theme: 'library', goal: 12, seconds: 210, master: 'BOOKWORM' },
  { name: 'River', theme: 'river', goal: 12, seconds: 210, master: 'WATERFALL' },
  { name: 'Island', theme: 'island', goal: 12, seconds: 210, master: 'PARADISE' },
  { name: 'Village', theme: 'village', goal: 12, seconds: 210, master: 'COTTAGE' },
  { name: 'Meadow', theme: 'meadow', goal: 13, seconds: 240, master: 'BUTTERCUP' },
  { name: 'Observatory', theme: 'observatory', goal: 13, seconds: 240, master: 'STARGAZER' },
  { name: 'Vineyard', theme: 'vineyard', goal: 13, seconds: 240, master: 'GRAPEVINE' },
  { name: 'Lighthouse', theme: 'lighthouse', goal: 13, seconds: 240, master: 'LANTERN' },
  { name: 'Foundry', theme: 'foundry', goal: 13, seconds: 240, master: 'FOUNDRY' },
  { name: 'Orchard', theme: 'orchard', goal: 13, seconds: 240, master: 'ORCHARD' },
  { name: 'Museum', theme: 'museum', goal: 13, seconds: 240, master: 'MUSEUM' },
  { name: 'Aurora', theme: 'aurora', goal: 13, seconds: 240, master: 'AURORA' },
  { name: 'Canyon', theme: 'canyon', goal: 13, seconds: 240, master: 'CANYON' },
  { name: 'Safari', theme: 'safari', goal: 13, seconds: 240, master: 'SAFARI' },
  { name: 'Glacier', theme: 'glacier', goal: 13, seconds: 240, master: 'GLACIER' },
  { name: 'Comet', theme: 'comet', goal: 14, seconds: 240, master: 'COMET' },
  { name: 'Beach', theme: 'beach', goal: 14, seconds: 240, master: 'SEASHELL' },
  { name: 'Rainforest', theme: 'rainforest', goal: 14, seconds: 240, master: 'PARROT' },
  { name: 'Arctic', theme: 'arctic', goal: 14, seconds: 240, master: 'PENGUIN' },
  { name: 'Spaceport', theme: 'spaceport', goal: 14, seconds: 240, master: 'STARSHIP' },
  { name: 'Zoo', theme: 'zoo', goal: 14, seconds: 240, master: 'GIRAFFE' },
  { name: 'Cavern', theme: 'cavern', goal: 14, seconds: 240, master: 'CRYSTAL' },
  { name: 'Prairie', theme: 'prairie', goal: 14, seconds: 240, master: 'SUNFLOWER' },
  { name: 'Lagoon', theme: 'lagoon', goal: 14, seconds: 240, master: 'MERMAID' },
  { name: 'Festival', theme: 'festival', goal: 14, seconds: 240, master: 'FIREWORK' },
  { name: 'Swamp', theme: 'swamp', goal: 14, seconds: 240, master: 'CROCODILE' },
  { name: 'Tundra', theme: 'tundra', goal: 14, seconds: 240, master: 'WALRUS' },
  { name: 'Reef', theme: 'reef', goal: 14, seconds: 240, master: 'OCTOPUS' },
  { name: 'Grove', theme: 'grove', goal: 14, seconds: 240, master: 'APPLE' },
  { name: 'Bookshop', theme: 'bookshop', goal: 14, seconds: 240, master: 'BOOK' },
  { name: 'Sweetshop', theme: 'sweets', goal: 14, seconds: 240, master: 'COOKIE' },
  { name: 'Blossom', theme: 'blossom', goal: 14, seconds: 240, master: 'BLOOM' },
  { name: 'Willow', theme: 'willow', goal: 14, seconds: 240, master: 'WILLOW' },
  { name: 'Warren', theme: 'warren', goal: 14, seconds: 240, master: 'RABBIT' },
  { name: 'Cabin', theme: 'cabin', goal: 14, seconds: 240, master: 'CABIN' },
  { name: 'Outback', theme: 'outback', goal: 14, seconds: 240, master: 'WOMBAT' },
  { name: 'Surf', theme: 'surf', goal: 14, seconds: 240, master: 'WAVE' },
  { name: 'Gale', theme: 'gale', goal: 14, seconds: 240, master: 'WIND' },
  { name: 'Playground', theme: 'play', goal: 14, seconds: 240, master: 'JUMP' },
  { name: 'Dunes', theme: 'dunes', goal: 14, seconds: 240, master: 'SAND' },
  { name: 'Paper', theme: 'paper', goal: 14, seconds: 240, master: 'PAPER' },
  { name: 'Tiger', theme: 'tiger', goal: 14, seconds: 240, master: 'TIGER' },
  { name: 'Banana', theme: 'banana', goal: 14, seconds: 240, master: 'BANANA' },
  { name: 'Palace', theme: 'palace', goal: 14, seconds: 240, master: 'PALACE' },
  { name: 'Rain', theme: 'rain', goal: 14, seconds: 240, master: 'RAIN' },
  { name: 'Boat', theme: 'boat', goal: 14, seconds: 240, master: 'BOAT' },
  { name: 'Audio', theme: 'audio', goal: 14, seconds: 240, master: 'AUDIO' },
  { name: 'Dream', theme: 'dream', goal: 14, seconds: 240, master: 'DREAM' },
  { name: 'Moon', theme: 'moon', goal: 14, seconds: 240, master: 'MOON' },
  { name: 'Green', theme: 'green', goal: 14, seconds: 240, master: 'GREEN' },
  { name: 'Seed', theme: 'seed', goal: 14, seconds: 240, master: 'SEED' },
  { name: 'Coffee', theme: 'coffee', goal: 14, seconds: 240, master: 'COFFEE' },
  { name: 'Balloon', theme: 'balloon', goal: 14, seconds: 240, master: 'BALLOON' },
  { name: 'Success', theme: 'success', goal: 14, seconds: 240, master: 'SUCCESS' },
  { name: 'Committee', theme: 'committee', goal: 14, seconds: 240, master: 'COMMITTEE' },
  { name: 'Football', theme: 'football', goal: 14, seconds: 240, master: 'FOOTBALL' },
  { name: 'Rhythm', theme: 'rhythm', goal: 14, seconds: 240, master: 'RHYTHM' },
  { name: 'Glyph', theme: 'glyph', goal: 14, seconds: 240, master: 'GLYPH' },
  { name: 'Crypt', theme: 'crypt', goal: 14, seconds: 240, master: 'CRYPT' },
  { name: 'Myth', theme: 'myth', goal: 14, seconds: 240, master: 'MYTH' },
  { name: 'Sequoia', theme: 'sequoia', goal: 14, seconds: 240, master: 'SEQUOIA' },
  { name: 'Facetious', theme: 'facetious', goal: 14, seconds: 240, master: 'FACETIOUS' },
  { name: 'Education', theme: 'education', goal: 14, seconds: 240, master: 'EDUCATION' },
  { name: 'Eunoia', theme: 'eunoia', goal: 14, seconds: 240, master: 'EUNOIA' },
  { name: 'Street', theme: 'street', goal: 14, seconds: 240, master: 'STREET' },
  { name: 'Spring', theme: 'spring', goal: 14, seconds: 240, master: 'SPRING' },
  { name: 'Battle', theme: 'battle', goal: 14, seconds: 240, master: 'BATTLE' },
  { name: 'Bright', theme: 'bright', goal: 14, seconds: 240, master: 'BRIGHT' },
  { name: 'Beauty', theme: 'beauty', goal: 14, seconds: 240, master: 'BEAUTIFUL' },
  { name: 'Curious', theme: 'curious', goal: 14, seconds: 240, master: 'CURIOUS' },
  { name: 'Precious', theme: 'precious', goal: 14, seconds: 240, master: 'PRECIOUS' },
  { name: 'Gorgeous', theme: 'gorgeous', goal: 14, seconds: 240, master: 'GORGEOUS' },
  { name: 'Classic', theme: 'classic', goal: 14, seconds: 240, master: 'CLASSIC' },
  { name: 'Elevate', theme: 'elevate', goal: 14, seconds: 240, master: 'ELEVATE' },
  { name: 'Seamless', theme: 'seamless', goal: 14, seconds: 240, master: 'SEAMLESS' },
  { name: 'Memory', theme: 'memory', goal: 14, seconds: 240, master: 'REMEMBER' },
  { name: 'Full', theme: 'full', goal: 14, seconds: 240, master: 'FULL' },
  { name: 'Bell', theme: 'bell', goal: 14, seconds: 240, master: 'BELL' },
  { name: 'Class', theme: 'class', goal: 14, seconds: 240, master: 'CLASS' },
  { name: 'Jazz', theme: 'jazz', goal: 14, seconds: 240, master: 'JAZZ' },
  { name: 'Mom', theme: 'mom', goal: 14, seconds: 240, master: 'MOM' },
  { name: 'Alarm', theme: 'alarm', goal: 14, seconds: 240, master: 'ALARM' },
  { name: 'Civic', theme: 'civic', goal: 14, seconds: 240, master: 'CIVIC' },
  { name: 'Radar', theme: 'radar', goal: 14, seconds: 240, master: 'RADAR' },
  { name: 'Grand Forge', theme: 'mixed', goal: 12, seconds: 210, master: 'WORDSMITH' },
];

export const MODES = {
  campaign: { name: 'Campaign', desc: '112 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
  daily: { name: 'Daily Forge', desc: "Today's puzzle — one master word, same for everyone" },
};


export const DAILY_MASTERS = ['EMBER', 'FORGE', 'ANVIL', 'FLAME', 'STEEL', 'CROWN', 'SILVER', 'GOLD', 'PEARL', 'RUBY', 'COPPER', 'BRONZE', 'CRYSTAL', 'MARBLE', 'OPAL', 'JADE', 'IVORY', 'AMBER', 'CORAL', 'ONYX', 'TOPAZ', 'SAPPHIRE', 'EMERALD', 'QUARTZ', 'GARNET', 'PLATINUM', 'TITANIUM', 'ZIRCON', 'AMETHYST', 'OBSIDIAN', 'MOONSTONE', 'SUNSTONE', 'TURQUOISE', 'MALACHITE', 'LAPIS', 'DIAMOND', 'AGATE', 'JASPER', 'PERIDOT', 'BERYL', 'CITRINE', 'FLINT', 'SPINEL', 'HEMATITE', 'MAGNETITE', 'BISMUTH', 'COBALT', 'NICKEL', 'ZINC', 'SLATE', 'GRANITE', 'BASALT', 'PUMICE', 'SULFUR', 'PEBBLE', 'BOULDER', 'ALLOY', 'INGOT', 'HAMMER', 'SPARK', 'WELD', 'GRIND', 'MOLD', 'APPLE', 'BOOK', 'COOKIE', 'BLOOM', 'MOON', 'DEED', 'NOON', 'CAT', 'RAIN', 'TEAL', 'TIGER', 'NIGHT', 'WET', 'SAW', 'WAVE', 'WIND', 'JUMP', 'SAND', 'LIVE', 'RIVER', 'WATER', 'PAPER', 'BANANA', 'PALACE', 'LEVEL', 'MUSIC', 'TOMATO', 'VENUS', 'BEACH', 'QUEEN', 'CLOUD', 'HOUSE', 'BREAD', 'TOAST', 'OCEAN', 'AGREE', 'BREEZE', 'CHEESE', 'FLOOR', 'PROOF', 'SLEEP', 'SWEET', 'BALLOON', 'COFFEE', 'SUCCESS', 'COMMITTEE', 'FOOTBALL', 'OCCASION', 'ACCESS', 'RHYTHM', 'SYZYGY', 'GLYPH', 'NYMPH', 'CRYPT', 'MYTH', 'LYNX', 'SEQUOIA', 'FACETIOUS', 'EDUCATION', 'EUNOIA', 'EQUATION', 'DIALOGUE', 'AUDIOTAPE', 'STREET', 'SCHOOL', 'SPRING', 'THREE', 'BATTLE', 'BRIGHT', 'WATCH', 'QUEUE', 'BEAUTIFUL', 'CURIOUS', 'PRECIOUS', 'GORGEOUS', 'DELICIOUS', 'SERIOUS', 'CLASSIC', 'ELEVATE', 'SEAMLESS', 'REMEMBER', 'RUMOR', 'ALFALFA', 'DEIFIED', 'FULL', 'BELL', 'CLASS', 'FREE', 'JAZZ', 'GRASS', 'STRESS', 'MOM', 'DAD', 'POP', 'BABY', 'ALARM', 'CIVIC', 'RADAR'];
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
