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

export function isPeakWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const max = Math.max(...letters.map((c) => c.charCodeAt(0)));
  const p = letters.findIndex((c) => c.charCodeAt(0) === max);
  if (p === 0 || p === letters.length - 1) return false;
  for (let i = 1; i <= p; i += 1) if (letters[i] < letters[i - 1]) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (letters[i] > letters[i - 1]) return false;
  const rose = letters.slice(1, p + 1).some((c, i) => c > letters[i]);
  const fell = letters.slice(p + 1).some((c, i) => c < letters[p + i]);
  return rose && fell;
}

export function isValleyWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  const min = Math.min(...letters.map((c) => c.charCodeAt(0)));
  const p = letters.findIndex((c) => c.charCodeAt(0) === min);
  if (p === 0 || p === letters.length - 1) return false;
  for (let i = 1; i <= p; i += 1) if (letters[i] > letters[i - 1]) return false;
  for (let i = p + 1; i < letters.length; i += 1) if (letters[i] < letters[i - 1]) return false;
  const fell = letters.slice(1, p + 1).some((c, i) => c < letters[i]);
  const rose = letters.slice(p + 1).some((c, i) => c > letters[p + i]);
  return fell && rose;
}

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

export function isBookendWord(word) {
  return word.length >= 3 && word[0] === word[word.length - 1];
}

export function isTailWord(word) {
  return word.length >= 3 && /(.)\1$/.test(word);
}

export function isSandwichWord(word) {
  return [...word].some((c, i) => i >= 2 && c === word[i - 2] && c !== word[i - 1]);
}

export function isEdgeWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 1;
}

export function isGapWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 2;
}

export function isBridgeWord(word) {
  if (word.length < 4) return false;
  for (let i = 3; i < word.length; i += 1) {
    if (word[i] === word[i - 3] && word[i - 1] !== word[i - 3] && word[i - 2] !== word[i - 3]) return true;
  }
  return false;
}

export function isTrioWord(word) {
  if (word.length < 5) return false;
  for (let i = 4; i < word.length; i += 1) {
    if (word[i] === word[i - 4] && word[i - 1] !== word[i - 4] && word[i - 2] !== word[i - 4] && word[i - 3] !== word[i - 4]) return true;
  }
  return false;
}

// STUMBLE — exactly one adjacent descent, with a strict ascent on both
// sides of the dip: the letters climb, dip once, then climb again
// (BLACK, BLADE, BLOCK). Pairs with STAIR as the climb with one wrong step.
export function isStumbleWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  let dip = -1;
  for (let i = 0; i + 1 < letters.length; i += 1) {
    if (letters[i] > letters[i + 1]) {
      if (dip !== -1) return false;
      dip = i;
    }
  }
  if (dip === -1) return false;
  let before = false;
  for (let i = 0; i < dip; i += 1) if (letters[i] < letters[i + 1]) before = true;
  let after = false;
  for (let i = dip + 1; i + 1 < letters.length; i += 1) if (letters[i] < letters[i + 1]) after = true;
  return before && after;
}

// DIP — exactly one adjacent ascent, with a strict descent on both sides
// of the rise: the letters fall, step up once, then fall again (CAVE,
// PLANE, WRITE). Pairs with STUMBLE as the fall with one wrong step; the
// slope family is now complete: climb (STAIR), fall (SLIDE), climb-then-
// fall (PEAK), fall-then-climb (VALLEY), zigzag (WAVE), climb with one
// wrong step (STUMBLE), fall with one wrong step (DIP).
export function isDipWord(word) {
  if (word.length < 3) return false;
  const letters = [...word];
  let rise = -1;
  for (let i = 0; i + 1 < letters.length; i += 1) {
    if (letters[i] < letters[i + 1]) {
      if (rise !== -1) return false;
      rise = i;
    }
  }
  if (rise === -1) return false;
  let before = false;
  for (let i = 0; i < rise; i += 1) if (letters[i] > letters[i + 1]) before = true;
  let after = false;
  for (let i = rise + 1; i + 1 < letters.length; i += 1) if (letters[i] > letters[i + 1]) after = true;
  return before && after;
}

// QUAD — a letter repeats with exactly four letters between it (X????X),
// the same guard as TRIO: the four letters between must differ from the
// repeated one (ADVENTURE, VEHICLE, TORNADO). Completes the repeat family
// with SANDWICH (1), BRIDGE (2) and TRIO (3): the four ways a letter can
// repeat across a gap, all paying.
export function isQuadWord(word) {
  if (word.length < 6) return false;
  for (let i = 5; i < word.length; i += 1) {
    if (word[i] === word[i - 5] && word[i - 1] !== word[i - 5] && word[i - 2] !== word[i - 5] && word[i - 3] !== word[i - 5] && word[i - 4] !== word[i - 5]) return true;
  }
  return false;
}

// SPAN — first and last letters exactly three apart in the alphabet
// (BADGE, BRIDGE, EPOCH), no A/Z wrap. Completes the positional family
// with BOOKEND (0 apart), EDGE (1) and GAP (2): the four ways a word's
// ends can relate, all paying.
export function isSpanWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 3;
}

// LEAP — first and last letters exactly four apart in the alphabet
// (ACTIVE, PARENT, PLANET, PROFIT), no A/Z wrap. Completes the
// positional family with BOOKEND (0 apart), EDGE (1), GAP (2) and
// SPAN (3): the five ways a word's ends can relate, all paying.
export function isLeapWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 4;
}

// VAULT — first and last letters exactly five apart in the alphabet
// (BOXING, MASTER, WINTER, TEMPO), no A/Z wrap. Extends the
// positional family with BOOKEND (0 apart), EDGE (1), GAP (2), SPAN
// (3) and LEAP (4): the six ways a word's ends can relate, all paying.
export function isVaultWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 5;
}

// STRIDE — first and last letters exactly six apart in the alphabet
// (FESTIVAL, THORN, LUMBER, FORMAL, FRUGAL), no A/Z wrap. Extends the
// positional family with BOOKEND (0 apart), EDGE (1), GAP (2), SPAN (3),
// LEAP (4) and VAULT (5): the seven ways a word's ends can relate, all
// paying. 231 words in the dictionary stride, 5 of them bare.
export function isStrideWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 6;
}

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

// BOUND — first and last letters exactly seven apart in the alphabet
// (NUTMEG, ROSEMARY, ANGELFISH, GOLDEN), no A/Z wrap. Extends the
// positional family with BOOKEND (0 apart), EDGE (1), GAP (2), SPAN (3),
// LEAP (4), VAULT (5) and STRIDE (6): the eight ways a word's ends can
// relate, all paying.
export function isBoundWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 7;
}

// REACH — first and last letters exactly eight apart in the alphabet
// (MACHINE, STICK, STOCK, UNIFORM, COMEBACK, MEGAPHONE), no A/Z wrap.
// Extends the positional family with BOOKEND (0 apart), EDGE (1), GAP (2),
// SPAN (3), LEAP (4), VAULT (5), STRIDE (6) and BOUND (7): the nine ways
// a word's ends can relate, all paying.
export function isReachWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 8;
}

// STRETCH — first and last letters exactly nine apart in the alphabet
// (BRICK, THINK, PRICEY), no A/Z wrap. The tenth positional member:
// BOOKEND 0, EDGE 1, GAP 2, SPAN 3, LEAP 4, VAULT 5, STRIDE 6, BOUND 7,
// REACH 8, STRETCH 9.
export function isStretchWord(word) {
  return word.length >= 3 && Math.abs(word.charCodeAt(0) - word.charCodeAt(word.length - 1)) === 9;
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
export function intrinsicTags(word) {
  const tags = [];
  if (isDoubleWord(word)) tags.push('DOUBLE');
  if (isMirrorWord(word)) tags.push('MIRROR');
  if (isStairWord(word)) tags.push('STAIR');
  if (isSlideWord(word)) tags.push('SLIDE');
  if (isPeakWord(word)) tags.push('PEAK');
  if (isValleyWord(word)) tags.push('VALLEY');
  if (isWaveWord(word)) tags.push('WAVE');
  if (isWeaveWord(word)) tags.push('WEAVE');
  if (isDuetWord(word)) tags.push('DUET');
  if (isUnisonWord(word)) tags.push('UNISON');
  if (isTwinWord(word)) tags.push('TWIN');
  if (isDryWord(word)) tags.push('DRY');
  if (isQuintetWord(word)) tags.push('QUINTET');
  if (isClusterWord(word)) tags.push('CLUSTER');
  if (isChoirWord(word)) tags.push('CHOIR');
  if (isBookendWord(word)) tags.push('BOOKEND');
  if (isTailWord(word)) tags.push('TAIL');
  if (isSandwichWord(word)) tags.push('SANDWICH');
  if (isEdgeWord(word)) tags.push('EDGE');
  if (isGapWord(word)) tags.push('GAP');
  if (isBridgeWord(word)) tags.push('BRIDGE');
  if (isTrioWord(word)) tags.push('TRIO');
  if (isStumbleWord(word)) tags.push('STUMBLE');
  if (isDipWord(word)) tags.push('DIP');
  if (isQuadWord(word)) tags.push('QUAD');
  if (isSpanWord(word)) tags.push('SPAN');
  if (isLeapWord(word)) tags.push('LEAP');
  if (isVaultWord(word)) tags.push('VAULT');
  if (isTroughWord(word)) tags.push('TROUGH');
  if (isCrestWord(word)) tags.push('CREST');
  if (isRavineWord(word)) tags.push('RAVINE');
  if (isRangeWord(word)) tags.push('RANGE');
  if (isStrideWord(word)) tags.push('STRIDE');
  if (isBoundWord(word)) tags.push('BOUND');
  if (isReachWord(word)) tags.push('REACH');
  if (isStretchWord(word)) tags.push('STRETCH');
  return tags;
}
