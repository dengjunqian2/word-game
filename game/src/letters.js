// Letter tiles.
import { LETTER_FREQ, LETTER_VALUES, MAX_WORD, RACK_SIZE } from './config.js';
import { DICTIONARY_WORDS } from './words.js';

export const DICTIONARY = new Set(DICTIONARY_WORDS.split(/\s+/).filter(Boolean));
export const WORD_LIST = [...DICTIONARY].filter((w) => w.length >= 4 && w.length <= MAX_WORD);

export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

/** Letter score, pre-bonus. */
export function baseScore(word) {
  let sum = 0;
  for (const ch of word) sum += letterValue(ch);
  return sum;
}

/** One random letter, by frequency. */
function randomLetter(rng) {
  return LETTER_FREQ[rng.int(LETTER_FREQ.length)];
}

/** Deal a rack from a random word, fill randomly. */
export function dealRack(rng, anchor) {
  const seed = rng.pick(WORD_LIST);
  const letters = seed.toUpperCase().split('');
  while (letters.length < RACK_SIZE) letters.push(randomLetter(rng));
  const rack = rng.shuffle(letters.slice(0, RACK_SIZE)).map((letter) => ({ letter, used: false }));
  ensureAnchor(rack, anchor, rng);
  ensureForgeable(rack, anchor, rng);
  return rack;
}

/** First rack: master word's letters, shuffled. */
export function dealMasterRack(rng, master) {
  const letters = master.split('');
  while (letters.length < RACK_SIZE) letters.push(randomLetter(rng));
  return rng.shuffle(letters.slice(0, RACK_SIZE)).map((letter) => ({ letter, used: false }));
}

/** Swap one tile in for a missing anchor. */
export function ensureAnchor(rack, anchor, rng) {
  if (!anchor) return;
  if (rack.some((t) => t.letter === anchor && !t.used)) return;
  const free = rack.map((t, i) => i).filter((i) => !rack[i].used);
  if (free.length === 0) return;
  rack[rng.pick(free)].letter = anchor;
}

/** Refill used tiles, keeping the anchor. */
export function refillRack(rack, rng, anchor) {
  for (const tile of rack) {
    if (tile.used) {
      tile.letter = randomLetter(rng);
      tile.used = false;
    }
  }
  ensureAnchor(rack, anchor, rng);
  ensureForgeable(rack, anchor, rng);
}

/** Spellable from unused tiles? */
export function canSpell(rack, word) {
  const counts = {};
  for (const tile of rack) {
    if (!tile.used) counts[tile.letter] = (counts[tile.letter] || 0) + 1;
  }
  for (const ch of word) {
    if (!counts[ch]) return false;
    counts[ch] -= 1;
  }
  return true;
}

/** Longest forgeable word with anchor. */
export function findHint(rack, anchor, rng) {
  const letters = rack.filter((t) => !t.used).map((t) => t.letter).join('');
  let best = '';
  for (const word of WORD_LIST) {
    const upper = word.toUpperCase();
    if (upper.length < 3 || upper.length > letters.length) continue;
    if (anchor && !upper.includes(anchor)) continue;
    if (upper.length <= best.length) continue;
    if (canSpell(rack, upper)) best = upper;
  }
  return best;
}

/** Guarantee forgeable; plant one if needed. */
export function ensureForgeable(rack, anchor, rng) {
  if (!anchor) return;
  if (findHint(rack, anchor, rng)) return;
  const candidates = WORD_LIST.filter((w) => w.toUpperCase().includes(anchor));
  if (candidates.length === 0) return;
  const word = rng.pick(candidates).toUpperCase();
  const free = rack.map((t, i) => i).filter((i) => !rack[i].used);
  const letters = word.split('');
  for (let k = 0; k < letters.length && k < free.length; k += 1) {
    rack[free[k]].letter = letters[k];
  }
  ensureAnchor(rack, anchor, rng);
}
