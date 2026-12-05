// The intrinsic (no-earlier-word) word-shape detectors, shared by engine.js
// and render.js so the two can never drift apart. Pure functions of the
// word (uppercase); no round state. (Dossier lever: engine.js duplicated
// them as inline IIFEs and render.js as top-level copies.)
export function isDoubleWord(word) {
  return /(.)\1/.test(word);
}

export function isMirrorWord(word) {
  return word === word.split('').reverse().join('');
}

export function isStairWord(word) {
  return word === [...word].sort().join('');
}

export function isSlideWord(word) {
  return word === [...word].sort().reverse().join('');
}

// PEAK/VALLEY share one scan: a single interior extremum (a max for
// PEAK, a min for VALLEY), approached and left monotonically, with a
// strict step on both sides. (Dossier lever: the two near-identical
// loops.)
function extremum(word, high) {
  if (word.length < 3) return false;
  const letters = [...word];
  const codes = letters.map((c) => c.charCodeAt(0));
  const ext = high ? Math.max(...codes) : Math.min(...codes);
  const p = codes.findIndex((c) => c === ext);
  if (p === 0 || p === letters.length - 1) return false;
  const up = high ? 1 : -1;
  for (let i = 1; i <= p; i += 1) if (Math.sign(codes[i] - codes[i - 1]) === -up) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (Math.sign(codes[i] - codes[i - 1]) === up) return false;
  const toward = codes.slice(1, p + 1).some((c, i) => Math.sign(c - codes[i]) === up);
  const away = codes.slice(p + 1).some((c, i) => Math.sign(c - codes[p + i]) === -up);
  return toward && away;
}

// PEAK — the letters rise to a high point, then fall (BOOK, MOON, APPLE,
// COOKIE). VALLEY — the letters fall to a low point, then rise (CAT, BAG,
// WET, SAW).
export const isPeakWord = (w) => extremum(w, true);
export const isValleyWord = (w) => extremum(w, false);

export function isWaveWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  let prevDir = 0;
  for (let i = 1; i < letters.length; i += 1) {
    const d = Math.sign(letters[i].charCodeAt(0) - letters[i - 1].charCodeAt(0));
    if (d === 0) return false;
    if (prevDir !== 0 && d === prevDir) return false;
    prevDir = d;
  }
  return true;
}

export function isWeaveWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) === isVowel(letters[i - 1])) return false;
  }
  return true;
}

export function isDuetWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const isVowel = (c) => 'AEIOU'.includes(c);
  for (let i = 1; i < letters.length; i += 1) {
    if (isVowel(letters[i]) && isVowel(letters[i - 1]) && letters[i] !== letters[i - 1]) return true;
  }
  return false;
}

export function isUnisonWord(word) {
  return /(AA|EE|II|OO|UU)/.test(word);
}

export function isTwinWord(word) {
  const seen = new Set();
  for (let i = 1; i < word.length; i += 1) if (word[i] === word[i - 1]) seen.add(word[i]);
  return seen.size >= 2;
}

export function isDryWord(word) {
  return ![...word].some((c) => 'AEIOU'.includes(c));
}

export function isQuintetWord(word) {
  return ['A', 'E', 'I', 'O', 'U'].every((v) => word.includes(v));
}

export function isClusterWord(word) {
  return /[^AEIOU]{3,}/.test(word);
}

export function isChoirWord(word) {
  return /[AEIOU]{3,}/.test(word);
}

// Count family — a letter appears exactly three times in the word
// (EERIE, CABANA, TATTOO, FRESHNESS), ×1.5. The first member of a new
// count-based family: not a distance (positional) and not a gap
// (repeat) — a letter ×4+ is NOT a TRIPLE (ASSESS, EVERGREEN,
// SUCCESSES are the thin QUADRUPLE follow-up, 6 words). The name must
// not collide with TRIO (repeat with 3 between).
export function isTripleWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).some((n) => n === 3);
}

// Count family, second member — at least two DISTINCT letters each appear
// exactly twice in the word (ATHLETE, AVERAGE, CHURCH, CLINIC, CONSTANT,
// CONTACT, CONTENT, COSMOS, CRISIS, CRITIC, DECADE, DECIDE, DEFEND,
// DEPEND, DETECT, DISEASE, DISTINCT, DIVIDE, ENGAGE, ENGINE), ×1.5.
// 403 words on the v63 dict, 0 bare. Def B (exactly twice) — validated
// against the known counts first (QUAD 213 / TRIO 371 / PENTA 89 / GAP6 30
// / GAP7 10 / TRIPLE 143 all reproduce exactly). A letter ×4+ does NOT
// count (SUCCESSES has S×4 and C×2, E×2 — it IS a TWO-PAIR via C and E,
// but the ×4 letter itself never counts). 176/403 are also DOUBLE; 227/403
// are NOT — the README states the overlap honestly: a TWO-PAIR word is a
// DOUBLE only when one of its doubled letters sits adjacent (LETTER,
// COFFEE), and most TWO-PAIR words have no adjacent double at all
// (ATHLETE, AVERAGE, CHURCH). 30/403 are also TWIN, 6/403 also TRIPLE.
export function isTwoPairWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).filter((n) => n === 2).length >= 2;
}

export function isBookendWord(word) {
  return word.length >= 3 && word[0] === word[word.length - 1];
}

export function isTailWord(word) {
  return word.length >= 3 && /(.)\1$/.test(word);
}

// Repeat family — a letter repeats with exactly N letters between it,
// all N between letters differing from the repeated one: SANDWICH 1 (MOM,
// BABY, ALARM) / BRIDGE 2 (ALWAYS, CLOCK, CHECK) / TRIO 3 (GLOBAL,
// GROCERY, HOMEWORK) / QUAD 4 (ADVENTURE, VEHICLE, TORNADO) / PENTA 5
// (ROSEMARY, COMEBACK, STARFISH) / GAP6 6 (ESTIMATE, EXCHANGE, PROFESSOR)
// / GAP7 7 (SOMETIMES, ANDROMEDA, EVAPORATE) — the seven ways a letter
// can repeat across a gap, all paying.
// (Dossier lever: six near-identical loops share one.)
function repeatGap(word, gap) {
  if (word.length < gap + 2) return false;
  for (let i = gap + 1; i < word.length; i += 1) {
    if (word[i] !== word[i - gap - 1]) continue;
    let clean = true;
    for (let j = 1; j <= gap; j += 1) if (word[i - j] === word[i - gap - 1]) clean = false;
    if (clean) return true;
  }
  return false;
}
export const isSandwichWord = (w) => repeatGap(w, 1);
export const isBridgeWord = (w) => repeatGap(w, 2);
export const isTrioWord = (w) => repeatGap(w, 3);
export const isQuadWord = (w) => repeatGap(w, 4);
export const isPentaWord = (w) => repeatGap(w, 5);
export const isGapSixWord = (w) => repeatGap(w, 6);
export const isGapSevenWord = (w) => repeatGap(w, 7);

// Positional family — first and last letters exactly N apart, no A/Z wrap:
// BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 /
// BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 /
// BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 /
// EIGHTEEN 18 / NINETEEN 19 / TWENTY 20 / TWENTYONE 21 / TWENTYTWO 22 /
// TWENTYTHREE 23 / TWENTYFOUR 24 — the twenty-five ways a word's ends can relate, all paying.
// (Dossier lever: twenty near-identical one-liners share one; member examples
// live in the README and the play-test, not here.)
function posDiff(word, n) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === n;
}
export const isEdgeWord = (w) => posDiff(w, 1);
export const isGapWord = (w) => posDiff(w, 2);
export const isSpanWord = (w) => posDiff(w, 3);
export const isLeapWord = (w) => posDiff(w, 4);
export const isVaultWord = (w) => posDiff(w, 5);
export const isStrideWord = (w) => posDiff(w, 6);
export const isBoundWord = (w) => posDiff(w, 7);
export const isReachWord = (w) => posDiff(w, 8);
export const isStretchWord = (w) => posDiff(w, 9);
export const isDecadeWord = (w) => posDiff(w, 10);
export const isElevenWord = (w) => posDiff(w, 11);
export const isDozenWord = (w) => posDiff(w, 12);
export const isBakerWord = (w) => posDiff(w, 13);
export const isFortnightWord = (w) => posDiff(w, 14);
export const isQuarterWord = (w) => posDiff(w, 15);
export const isSweetWord = (w) => posDiff(w, 16);
export const isSeventeenWord = (w) => posDiff(w, 17);
export const isEighteenWord = (w) => posDiff(w, 18);
export const isNineteenWord = (w) => posDiff(w, 19);
export const isTwentyWord = (w) => posDiff(w, 20);
export const isTwentyoneWord = (w) => posDiff(w, 21);
export const isTwentytwoWord = (w) => posDiff(w, 22);
export const isTwentythreeWord = (w) => posDiff(w, 23);
export const isTwentyfourWord = (w) => posDiff(w, 24);



// STUMBLE/DIP share one scan: exactly one wrong step (a descent for
// STUMBLE, an ascent for DIP) with a strict step the other way on both
// sides of it. (Dossier lever: the two near-identical loops.)
function oneWrongStep(word, wrong) {
  if (word.length < 3) return false;
  const letters = [...word];
  let bad = -1;
  for (let i = 0; i + 1 < letters.length; i += 1) {
    const d = Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0));
    if (d === wrong) {
      if (bad !== -1) return false;
      bad = i;
    }
  }
  if (bad === -1) return false;
  let before = false;
  for (let i = 0; i < bad; i += 1) if (Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0)) === -wrong) before = true;
  let after = false;
  for (let i = bad + 1; i + 1 < letters.length; i += 1) if (Math.sign(letters[i + 1].charCodeAt(0) - letters[i].charCodeAt(0)) === -wrong) after = true;
  return before && after;
}

// STUMBLE — the letters climb, dip once, then climb again (BLACK, BLADE,
// BLOCK). Pairs with STAIR as the climb with one wrong step.
// DIP — the letters fall, step up once, then fall again (CAVE, PLANE,
// WRITE). Pairs with STUMBLE as the fall with one wrong step.
export const isStumbleWord = (w) => oneWrongStep(w, -1);
export const isDipWord = (w) => oneWrongStep(w, 1);






// Shared slope scan for the four multi-change slope detectors: [first
// direction, direction-change count], or null on a flat step. (Dossier
// lever: RAVINE/RANGE/CREST/TROUGH duplicated this loop, ~1.6 KB.)
function slopeScan(word) {
  const letters = [...word];
  let prevDir = 0;
  let firstDir = 0;
  let changes = 0;
  for (let i = 1; i < letters.length; i += 1) {
    const d = Math.sign(letters[i].charCodeAt(0) - letters[i - 1].charCodeAt(0));
    if (d === 0) return null;
    if (firstDir === 0) firstDir = d;
    else if (d !== prevDir) changes += 1;
    prevDir = d;
  }
  return [firstDir, changes];
}




// RAVINE — letters fall, rise, fall, rise, then fall again: exactly four
// direction changes, the first a descent, with no flat step (LEXIFORGE,
// MISTAKE, TSUNAMI). The fall-first twin of RANGE (rise-first, v40); the
// slope family gains its two-valleys member. Every 6-letter WAVE is also
// a RAVINE (four changes on five steps is forced alternation).
export function isRavineWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 4;
}

// RANGE — letters rise, fall, rise, fall, then rise again: exactly four
// direction changes, the first an ascent, with no flat step (ANCIENT,
// ANIMAL, APOLOGY, AUGUST). The rise-first twin of RAVINE (four changes,
// first descent); the slope family gains its two-peaks member, completing
// the four-change pair: RAVINE falls first, RANGE rises first. Every
// 6-letter WAVE is also a RANGE or a RAVINE (four changes on five steps is
// forced alternation) — the rise-first half are RANGEs.
export function isRangeWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 4;
}

// TROUGH — letters fall, rise, fall, then rise again: exactly three
// direction changes, the first a descent, with no flat step (BASKET,
// MARKET, TRAVEL, HARVEST). The fall-first twin of CREST (two peaks);
// the slope family gains its two-valleys member.
// CREST — letters rise, fall, rise, then fall again: exactly three
// direction changes, the first an ascent, with no flat step (CUSTOM,
// EMBARK, ORANGE, DRAGON). The rise-first twin of TROUGH (two peaks);
// the slope family gains its two-peaks member, completing the
// three-change pair: TROUGH falls first, CREST rises first.
export function isCrestWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 3;
}

export function isTroughWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 3;
}

// The intrinsic (no-earlier-word) mechanic tags, in display order, shared by
// the preview line and the chain panel so the two can never drift apart.
// One table drives the tags, in the same display order as the old
// forty ifs (dossier lever: the repeated `if (isXWord(word))` lines).
export const TAGFNS = [[isDoubleWord, 'DOUBLE'], [isMirrorWord, 'MIRROR'], [isStairWord, 'STAIR'], [isSlideWord, 'SLIDE'], [isPeakWord, 'PEAK'], [isValleyWord, 'VALLEY'], [isWaveWord, 'WAVE'], [isWeaveWord, 'WEAVE'], [isDuetWord, 'DUET'], [isUnisonWord, 'UNISON'], [isTwinWord, 'TWIN'], [isDryWord, 'DRY'], [isQuintetWord, 'QUINTET'], [isClusterWord, 'CLUSTER'], [isChoirWord, 'CHOIR'], [isBookendWord, 'BOOKEND'], [isTailWord, 'TAIL'], [isSandwichWord, 'SANDWICH'], [isEdgeWord, 'EDGE'], [isGapWord, 'GAP'], [isBridgeWord, 'BRIDGE'], [isTrioWord, 'TRIO'], [isStumbleWord, 'STUMBLE'], [isDipWord, 'DIP'], [isQuadWord, 'QUAD'], [isPentaWord, 'PENTA'], [isGapSixWord, 'GAP6'], [isGapSevenWord, 'GAP7'], [isSpanWord, 'SPAN'], [isLeapWord, 'LEAP'], [isVaultWord, 'VAULT'], [isTroughWord, 'TROUGH'], [isCrestWord, 'CREST'], [isRavineWord, 'RAVINE'], [isRangeWord, 'RANGE'], [isStrideWord, 'STRIDE'], [isBoundWord, 'BOUND'], [isReachWord, 'REACH'], [isStretchWord, 'STRETCH'], [isDecadeWord, 'DECADE'], [isElevenWord, 'ELEVEN'], [isDozenWord, 'DOZEN'], [isBakerWord, 'BAKER'], [isFortnightWord, 'FORTNIGHT'], [isQuarterWord, 'QUARTER'], [isSweetWord, 'SWEET'], [isSeventeenWord, 'SEVENTEEN'], [isEighteenWord, 'EIGHTEEN'], [isNineteenWord, 'NINETEEN'], [isTwentyWord, 'TWENTY'], [isTwentyoneWord, 'TWENTYONE'], [isTwentytwoWord, 'TWENTYTWO'], [isTwentythreeWord, 'TWENTYTHREE'], [isTwentyfourWord, 'TWENTYFOUR'], [isTripleWord, 'TRIPLE'], [isTwoPairWord, 'TWO-PAIR']];
export function intrinsicTags(word) {
  const tags = [];
  for (const [fn, name] of TAGFNS) if (fn(word)) tags.push(name);
  return tags;
}
