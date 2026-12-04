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

// Repeat family — a letter repeats with exactly N letters between it,
// all N between letters differing from the repeated one: SANDWICH 1 (MOM,
// BABY, ALARM) / BRIDGE 2 (ALWAYS, CLOCK, CHECK) / TRIO 3 (GLOBAL,
// GROCERY, HOMEWORK) / QUAD 4 (ADVENTURE, VEHICLE, TORNADO) — the four
// ways a letter can repeat across a gap, all paying. (Dossier lever: four
// near-identical loops share one.)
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

// Positional family — first and last letters exactly N apart, no A/Z
// wrap: EDGE 1 (CAB, BANANA, CLOUD) / GAP 2 (BED, ROCKET, LISTEN) /
// SPAN 3 (BADGE, BRIDGE, EPOCH) / LEAP 4 (ADVICE, EULOGIA, ACTIVE) /
// VAULT 5 (BOXING, MASTER, WINTER) / STRIDE 6 (FESTIVAL, THORN, LUMBER) /
// BOUND 7 (NUTMEG, ROSEMARY, ANGELFISH) / REACH 8 (MACHINE, STICK,
// STOCK) / STRETCH 9 (BRICK, THINK, PRICEY) / DECADE 10 (DESIGN, RADISH,
// BENGAL) — with BOOKEND 0, the eleven ways a word's ends can relate,
// all paying. (Dossier lever: ten near-identical one-liners share one.)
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
  if (isDecadeWord(word)) tags.push('DECADE');
  return tags;
}
