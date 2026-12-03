// Letter tiles: values, rack dealing and the hint finder.
import { LETTER_FREQ, LETTER_VALUES, MAX_WORD, RACK_SIZE } from './config.js';
import { DICTIONARY_WORDS } from './words.js';

// The dictionary as a Set for validation, and as a list for dealing racks.
export const DICTIONARY = new Set(DICTIONARY_WORDS.split(' ').filter(Boolean));
export const WORD_LIST = [...DICTIONARY].filter((w) => w.length >= 4 && w.length <= MAX_WORD);

export function letterValue(letter) {
  return LETTER_VALUES[letter] ?? 1;
}

/** Score of a word's letters, before bonuses. */
export function baseScore(word) {
  let sum = 0;
  for (const ch of word) sum += letterValue(ch);
  return sum;
}

/** One random letter, weighted by English frequency. */
function randomLetter(rng) {
  return LETTER_FREQ[rng.int(LETTER_FREQ.length)];
}

/**
 * Deal a fresh rack: start from a random dictionary word's letters (so the
 * rack can always form at least one word), fill the rest with random
 * letters, then make sure the anchor letter is in the rack.
 */
export function dealRack(rng, anchor) {
  const seed = rng.pick(WORD_LIST);
  const letters = seed.toUpperCase().split('');
  while (letters.length < RACK_SIZE) letters.push(randomLetter(rng));
  const rack = rng.shuffle(letters.slice(0, RACK_SIZE)).map((letter) => ({ letter, used: false }));
  ensureAnchor(rack, anchor, rng);
  ensureForgeable(rack, anchor, rng);
  return rack;
}

/**
 * Deal the first rack of a level: the master word's letters, shuffled, so
 * the master word is always forgeable at the start of its level.
 */
export function dealMasterRack(rng, master) {
  const letters = master.split('');
  while (letters.length < RACK_SIZE) letters.push(randomLetter(rng));
  return rng.shuffle(letters.slice(0, RACK_SIZE)).map((letter) => ({ letter, used: false }));
}

/** If the anchor is missing from the rack, swap one tile for it. */
export function ensureAnchor(rack, anchor, rng) {
  if (!anchor) return;
  if (rack.some((t) => t.letter === anchor && !t.used)) return;
  const free = rack.map((t, i) => i).filter((i) => !rack[i].used);
  if (free.length === 0) return;
  rack[rng.pick(free)].letter = anchor;
}

/** Refill the used tiles of a rack with fresh letters, keeping the anchor. */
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

/** Can `word` be spelled from the rack's unused tiles? */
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

/**
 * Find one valid word the rack can forge that contains the anchor:
 * the longest one, so the hint is worth taking. Returns '' when none —
 * no fallback to a word without the anchor, since forging that always fails.
 */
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

/**
 * Make sure the rack can forge at least one word containing the anchor.
 * When it cannot, plant a random dictionary word that contains the anchor
 * into the rack's unused tiles, so the player is never stuck with an
 * anchor they cannot use.
 */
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
