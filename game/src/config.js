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

// A theme word pays 50% extra; the master word pays a flat bonus and ends the level.
export const THEME_MULTIPLIER = 1.5;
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
  { id: 'legend', name: 'Legend', desc: 'Finish level 12, Master Forge' },
];

// The 12 campaign levels: theme, goal, time, master word and its hint.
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
];

export const MODES = {
  campaign: { name: 'Campaign', desc: '12 themed levels — forge the goal words before time runs out' },
  blitz: { name: 'Blitz', desc: '90 seconds, endless rack — how much can you forge?' },
  zen: { name: 'Zen', desc: 'No timer — forge 15 words at your own pace' },
};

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
