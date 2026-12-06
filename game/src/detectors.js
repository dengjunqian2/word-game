// Word-shape detectors, shared by engine.js and render.js (pure functions of the word, uppercase; no round state).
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

// PEAK/VALLEY share one scan: a single interior extremum, approached and left monotonically, strict step both sides.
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

// PEAK — letters rise to a high point then fall; VALLEY — fall to a low point then rise.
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

// TRIPLE — one letter appears exactly three times; a letter ×4+ is NOT a TRIPLE.
export function isTripleWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).some((n) => n === 3);
}

// TWO-PAIR — at least two DISTINCT letters each appear exactly twice; a letter ×4+ does NOT count.
export function isTwoPairWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).filter((n) => n === 2).length >= 2;
}

// THREE-PAIR — at least three DISTINCT letters each appear exactly twice; every THREE-PAIR is a TWO-PAIR.
export function isThreePairWord(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  return Object.values(counts).filter((n) => n === 2).length >= 3;
}

export function isBookendWord(word) {
  return word.length >= 3 && word[0] === word[word.length - 1];
}

export function isTailWord(word) {
  return word.length >= 3 && /(.)\1$/.test(word);
}

// Repeat family — a letter repeats with exactly N letters between it, all differing from it: SANDWICH 1 / BRIDGE 2 / TRIO 3 / QUAD 4 / PENTA 5 / GAP6 6 / GAP7 7.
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

// Positional family — first and last letters exactly N apart, no A/Z wrap: BOOKEND 0 / EDGE 1 / GAP 2 / SPAN 3 / LEAP 4 / VAULT 5 / STRIDE 6 / BOUND 7 / REACH 8 / STRETCH 9 / DECADE 10 / ELEVEN 11 / DOZEN 12 / BAKER 13 / FORTNIGHT 14 / QUARTER 15 / SWEET 16 / SEVENTEEN 17 / EIGHTEEN 18 / NINETEEN 19 / TWENTY 20 / TWENTYONE 21 / TWENTYTWO 22 / TWENTYTHREE 23 / TWENTYFOUR 24.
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

// STUMBLE/DIP share one scan: exactly one wrong step, with a strict step the other way on both sides.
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

// STUMBLE — climb, dip once, climb again; DIP — fall, step up once, fall again.
export const isStumbleWord = (w) => oneWrongStep(w, -1);
export const isDipWord = (w) => oneWrongStep(w, 1);

// Shared slope scan: [first direction, direction-change count], or null on a flat step.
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

// RAVINE — exactly four direction changes, first a descent, no flat step; the fall-first twin of RANGE.
export function isRavineWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 4;
}

// RANGE — exactly four direction changes, first an ascent, no flat step; the rise-first twin of RAVINE.
export function isRangeWord(word) {
  if (word.length < 6) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 4;
}

// TROUGH/CREST — exactly three direction changes, no flat step: TROUGH falls first, CREST rises first.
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

// DALE — exactly two direction changes, first an ascent, no flat step.
export function isDaleWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 2;
}

// KNOLL — exactly two direction changes, first a descent, no flat step; the fall-first twin of DALE.
export function isKnollWord(word) {
  if (word.length < 5) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 2;
}

// ZIGZAG — exactly five direction changes, first a rise, no flat step.
export function isZigzagWord(word) {
  if (word.length < 7) return false;
  const s = slopeScan(word);
  return !!s && s[0] === 1 && s[1] === 5;
}

// SLALOM — exactly five direction changes, first a fall, no flat step; the fall-first twin of ZIGZAG.
export function isSlalomWord(word) {
  if (word.length < 7) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 5;
}

// SWITCHBACK — exactly six direction changes, first a fall, no flat step.
export function isSwitchbackWord(word) {
  if (word.length < 8) return false;
  const s = slopeScan(word);
  return !!s && s[0] === -1 && s[1] === 6;
}

// AURORA — starts AND ends with a vowel.
export function isAuroraWord(word) {
  return /^[AEIOU]/.test(word) && /[AEIOU]$/.test(word);
}

// ARIA — more vowels than consonants.
export function isAriaWord(word) {
  let v = 0;
  for (const ch of word) if ('AEIOU'.includes(ch)) v++;
  return v * 2 > word.length;
}

// ING — ends in -ING; the first suffix-family member (×1.5).
export function isIngWord(word) {
  return word.length >= 4 && word.endsWith('ING');
}

// Intrinsic mechanic tags, in display order, shared by the preview line and the chain panel. ASCENT — three alphabet-consecutive letters in a row.
export function isAscentWord(word) {
  for (let i = 0; i + 2 < word.length; i++) if (word.charCodeAt(i + 1) === word.charCodeAt(i) + 1 && word.charCodeAt(i + 2) === word.charCodeAt(i) + 2) return true;
  return false;
}

// ER — ends in -ER; the richest suffix candidate (top LINK REDIVIDER 4602).
export function isErWord(word) {
  return word.endsWith('ER');
}

// ED — ends in -ED; 57 words, 0 bare; never meets ING or ER.
export function isEdWord(word) {
  return word.length > 2 && word.endsWith('ED');
}

// LY — ends in -LY; 41 words, 0 bare; never meets ING, ER or ED; no all-LINK LY alley exists.
export function isLyWord(word) {
  return word.length > 2 && word.endsWith('LY');
}

// AGE — ends in -AGE (AGE itself excluded by the length floor). 30 words,
// 0 bare, meets 30 of the other 69 mechanics; top LINKs AVERAGE 677, LANGUAGE 449, ENGAGE 396.
export function isAgeWord(word) {
  return word.length > 3 && word.endsWith('AGE');
}

// IC — ends in -IC (IC itself excluded by the length floor). 32 words,
// 0 bare, meets 30 of the other 70 mechanics; top LINKs TECTONIC 359, CLINIC 330, CRITIC 330.
export function isIcWord(word) {
  return word.length > 3 && word.endsWith('IC');
}

// EST — ends in -EST (EST itself excluded by the length floor). 25 words,
// 0 bare, meets 27 of the other 71 mechanics; top LINKs TEMPEST 401, GREATEST 179, CONQUEST 168.
export function isEstWord(word) {
  return word.length > 3 && word.endsWith('EST');
}

// INE — ends in -INE (INE itself excluded by the length floor). 31 words,
// 0 bare, meets 35 of the other 72 mechanics; top LINKs EXAMINE 1312, MAGAZINE 399, MEDICINE 389.
export function isIneWord(word) {
  return word.length > 3 && word.endsWith('INE');
}

// OR — ends in -OR (OR itself excluded by the length floor). 65 words,
// 0 bare, meets 40 of the other 73 mechanics; top LINKs ROTATOR 1938, PHOSPHOR 538, ROTOR 500.
export function isOrWord(word) {
  return word.length > 3 && word.endsWith('OR');
}

// AR — ends in -AR (AR itself excluded by the length floor). 55 words,
// 0 bare, meets 35 of the other 74 mechanics; top LINKs RACECAR 2030, STREETCAR 670, GRAMMAR 273.
export function isArWord(word) {
  return word.length > 3 && word.endsWith('AR');
}

// AL — ends in -AL (AL itself excluded by the length floor). 95 words,
// 0 bare, meets 33 of the other 75 mechanics; top LINKs REHEARSAL 877, CELESTIAL 357, SEASONAL 239.
export function isAlWord(word) {
  return word.length > 3 && word.endsWith('AL');
}

// ET — ends in -ET (ET itself excluded by the length floor). 66 words,
// 0 bare, meets 41 of the other 76 mechanics; top LINKs TREBUCHET 1039, TENET 750, TRUMPET 401.
export function isEtWord(word) {
  return word.length > 3 && word.endsWith('ET');
}

// US — ends in -US (US itself excluded by the length floor). 54 words,
// 0 bare, meets 41 of the other 77 mechanics; top LINKs CALCULUS 538, CAESIOUS 449, AQUEOUS 437.
export function isUsWord(word) {
  return word.length > 3 && word.endsWith('US');
}

export const TAGFNS = [[isDoubleWord, 'DOUBLE'], [isMirrorWord, 'MIRROR'], [isStairWord, 'STAIR'], [isSlideWord, 'SLIDE'], [isPeakWord, 'PEAK'], [isValleyWord, 'VALLEY'], [isWaveWord, 'WAVE'], [isWeaveWord, 'WEAVE'], [isDuetWord, 'DUET'], [isUnisonWord, 'UNISON'], [isTwinWord, 'TWIN'], [isDryWord, 'DRY'], [isQuintetWord, 'QUINTET'], [isClusterWord, 'CLUSTER'], [isChoirWord, 'CHOIR'], [isBookendWord, 'BOOKEND'], [isTailWord, 'TAIL'], [isSandwichWord, 'SANDWICH'], [isEdgeWord, 'EDGE'], [isGapWord, 'GAP'], [isBridgeWord, 'BRIDGE'], [isTrioWord, 'TRIO'], [isStumbleWord, 'STUMBLE'], [isDipWord, 'DIP'], [isQuadWord, 'QUAD'], [isPentaWord, 'PENTA'], [isGapSixWord, 'GAP6'], [isGapSevenWord, 'GAP7'], [isSpanWord, 'SPAN'], [isLeapWord, 'LEAP'], [isVaultWord, 'VAULT'], [isTroughWord, 'TROUGH'], [isCrestWord, 'CREST'], [isRavineWord, 'RAVINE'], [isRangeWord, 'RANGE'], [isStrideWord, 'STRIDE'], [isBoundWord, 'BOUND'], [isReachWord, 'REACH'], [isStretchWord, 'STRETCH'], [isDecadeWord, 'DECADE'], [isElevenWord, 'ELEVEN'], [isDozenWord, 'DOZEN'], [isBakerWord, 'BAKER'], [isFortnightWord, 'FORTNIGHT'], [isQuarterWord, 'QUARTER'], [isSweetWord, 'SWEET'], [isSeventeenWord, 'SEVENTEEN'], [isEighteenWord, 'EIGHTEEN'], [isNineteenWord, 'NINETEEN'], [isTwentyWord, 'TWENTY'], [isTwentyoneWord, 'TWENTYONE'], [isTwentytwoWord, 'TWENTYTWO'], [isTwentythreeWord, 'TWENTYTHREE'], [isTwentyfourWord, 'TWENTYFOUR'], [isTripleWord, 'TRIPLE'], [isTwoPairWord, 'TWO-PAIR'], [isThreePairWord, 'THREE-PAIR'], [isDaleWord, 'DALE'], [isKnollWord, 'KNOLL'], [isZigzagWord, 'ZIGZAG'], [isSlalomWord, 'SLALOM'], [isSwitchbackWord, 'SWITCHBACK'], [isAuroraWord, 'AURORA'], [isAriaWord, 'ARIA'], [isIngWord, 'ING'], [isAscentWord, 'ASCENT'], [isErWord, 'ER'], [isEdWord, 'ED'], [isLyWord, 'LY'], [isAgeWord, 'AGE'], [isIcWord, 'IC'], [isEstWord, 'EST'], [isIneWord, 'INE'], [isOrWord, 'OR'], [isArWord, 'AR'], [isAlWord, 'AL'], [isEtWord, 'ET'], [isUsWord, 'US']];
export function intrinsicTags(word) {
  const tags = [];
  for (const [fn, name] of TAGFNS) if (fn(word)) tags.push(name);
  return tags;
}
