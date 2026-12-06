#!/usr/bin/env python3
"""Adapt v82 devtools scripts -> v83 (OR -> AR). Every replacement asserted.
Run from the version dir: python3 devtools/adapt-v83.py
Writes: extract-sentences-v83.mjs, forge-arith-v83.mjs, meets-v83.mjs,
census-v83.mjs, crosscheck-ar-sentences-v83.mjs, measure-dossier-v83.mjs,
measure-shots-v83.py.
"""
import sys


def adapt(src, dst, reps):
    with open(src, encoding='utf-8') as f:
        text = f.read()
    for old, new, expected in reps:
        n = text.count(old)
        if n != expected:
            print(f'FAIL {src}: expected {expected}x, found {n}x: {old[:100]!r}')
            sys.exit(1)
        text = text.replace(old, new)
    with open(dst, 'w', encoding='utf-8') as f:
        f.write(text)
    print(f'{dst}: {len(reps)} replacements OK')


# --- 1. extract-sentences ---
adapt('devtools/extract-sentences-v82.mjs', 'devtools/extract-sentences-v83.mjs', [
    ("// v82 extraction: newline-tolerant. Finds ALL tag sentences, alleys and\n// masters lists touching an OR word (v81 dict — the README still\n// carries v81 values; forge-v82.mjs re-forges them on v81 AND v82).",
     "// v83 extraction: newline-tolerant. Finds ALL tag sentences, alleys and\n// masters lists touching an AR word (v82 dict — the README still\n// carries v82 values; forge-v83.mjs re-forges them on v82 AND v83).", 1),
    ("// Adapted from extract-sentences-v81.mjs (INE -> OR).",
     "// Adapted from extract-sentences-v82.mjs (OR -> AR).", 1),
    ("det.isOrWord(w.toUpperCase())", "det.isArWord(w.toUpperCase())", 1),
    ("const ageSet = new Set(", "const arSet = new Set(", 1),
    ("if (!ageSet.has(word)) continue;", "if (!arSet.has(word)) continue;", 1),
    ("if (!words.some((w) => ageSet.has(w))) continue;", "if (!words.some((w) => arSet.has(w))) continue;", 2),
    ("console.log('OR words in tag sentences:', found.length);",
     "console.log('AR words in tag sentences:', found.length);", 1),
    ("console.log('alleys touching an OR word:', alleys.length);",
     "console.log('alleys touching an AR word:', alleys.length);", 1),
    ("console.log('masters lists touching an OR word:', masts.length);",
     "console.log('masters lists touching an AR word:', masts.length);", 1),
    ("fs.writeFileSync('./devtools/v82-sentence-forges.json'",
     "fs.writeFileSync('./devtools/v83-sentence-forges.json'", 1),
])

# --- 2. forge-arith ---
adapt('devtools/forge-arith-v82.mjs', 'devtools/forge-arith-v83.mjs', [
    ("// Fast OR alley search: replicate forgeWord's float arithmetic EXACTLY\n// (same operation order, same constants) and enumerate all ordered triples\n// of distinct OR words.",
     "// Fast AR alley search: replicate forgeWord's float arithmetic EXACTLY\n// (same operation order, same constants) and enumerate all ordered triples\n// of distinct AR words.", 1),
    ("//   and STUDY are School theme words — THEME x1.5 is modelled in\n//   getPartial (first, engine order). No OR word is the School master",
     "//   and STUDY are School theme words — THEME x1.5 is modelled in\n//   getPartial (first, engine order). No AR word is the School master", 1),
    ("det.isOrWord(w)", "det.isArWord(w)", 1),
    ("console.log('OR words:', asc.length);", "console.log('AR words:', asc.length);", 1),
    ("console.log('OR words in School theme:', asc.filter((w) => SCHOOL_THEME.has(w)).join(',') || 'none');",
     "console.log('AR words in School theme:', asc.filter((w) => SCHOOL_THEME.has(w)).join(',') || 'none');", 1),
    ("// ---- Full search: ordered triples of distinct OR words ----",
     "// ---- Full search: ordered triples of distinct AR words ----", 1),
])

# --- 3. meets ---
adapt('devtools/meets-v82.mjs', 'devtools/meets-v83.mjs', [
    ("// v82 meets: engine meets/never for ALL mechanics on the v81 dict.\n// Run: node devtools/meets-v82.mjs",
     "// v83 meets: engine meets/never for ALL mechanics on the v82 dict.\n// Run: node devtools/meets-v83.mjs", 1),
])

# --- 4. census ---
adapt('devtools/census-v82.mjs', 'devtools/census-v83.mjs', [
    ("// v82 census: full totals + bare lists on the v82 dict (4,724 words —\n// UNCHANGED from v81, no new words), OR count/by-length/overlap/meets,\n// and validation against the v81 census (all counts identical except the\n// new OR tag).",
     "// v83 census: full totals + bare lists on the v83 dict (4,724 words —\n// UNCHANGED from v82, no new words), AR count/by-length/overlap/meets,\n// and validation against the v82 census (all counts identical except the\n// new AR tag).", 1),
    ("// Run: node devtools/census-v82.mjs",
     "// Run: node devtools/census-v83.mjs", 1),
    ("console.log('CENSUS (v82, dict', WORDS.length + '):');",
     "console.log('CENSUS (v83, dict', WORDS.length + '):');", 1),
    ("// OR detail.\nconst ers = WORDS.filter((w) => det.isOrWord(w.toUpperCase())).map((w) => w.toUpperCase());",
     "// AR detail.\nconst ars = WORDS.filter((w) => det.isArWord(w.toUpperCase())).map((w) => w.toUpperCase());", 1),
    ("console.log('OR total:', ers.length, '| by length:', JSON.stringify(byLen), '| bare:', bare['OR'].length);",
     "console.log('AR total:', ars.length, '| by length:', JSON.stringify(byLen), '| bare:', bare['AR'].length);", 1),
    ("overlaps.push([name, ers.filter((w) => s.has(w)).length]);",
     "overlaps.push([name, ars.filter((w) => s.has(w)).length]);", 1),
    ("console.log('OR overlaps:', overlaps.filter(([, n]) => n > 0).map(([n, c]) => n + ' ' + c).join(', '));",
     "console.log('AR overlaps:', overlaps.filter(([, n]) => n > 0).map(([n, c]) => n + ' ' + c).join(', '));", 1),
    ("const others = tags.filter((t) => t !== 'OR');",
     "const others = tags.filter((t) => t !== 'AR');", 1),
    ("const meets = others.filter((t) => ers.some((w) => intrinsic(w).includes(t)));",
     "const meets = others.filter((t) => ars.some((w) => intrinsic(w).includes(t)));", 1),
    ("console.log('OR meets', meets.length, 'of', others.length, 'other mechanics');",
     "console.log('AR meets', meets.length, 'of', others.length, 'other mechanics');", 1),
    ("// Validation: v81 census (census-v81.mjs V74 + LY 41 + AGE 30 + IC 32 + EST 25 + INE 31) — every count\n// identical, the dict did not change; OR = 65 new.",
     "// Validation: v82 census (census-v82.mjs V74 + LY 41 + AGE 30 + IC 32 + EST 25 + INE 31 + OR 65) — every count\n// identical, the dict did not change; AR = 55 new.", 1),
    ("const want = { ...V74, LY: 41, AGE: 30, IC: 32, EST: 25, INE: 31, OR: 65 };",
     "const want = { ...V74, LY: 41, AGE: 30, IC: 32, EST: 25, INE: 31, OR: 65, AR: 55 };", 1),
    ("console.log('CENSUS VALIDATED: all v81 counts identical, AGE 30, IC 32, EST 25, INE 31, OR 65, all bare 0');",
     "console.log('CENSUS VALIDATED: all v82 counts identical, AGE 30, IC 32, EST 25, INE 31, OR 65, AR 55, all bare 0');", 1),
])

# --- 5. crosscheck ---
adapt('devtools/crosscheck-or-sentences-v82.mjs', 'devtools/crosscheck-ar-sentences-v83.mjs', [
    ("// Focused cross-check (v82): every README sentence naming an OR word must match\n// the engine (LINK or neutral form) in both value and tag list. Master/alley/\n// molten sentences are context-dependent and are checked by forge-v79.mjs.",
     "// Focused cross-check (v83): every README sentence naming an AR word must match\n// the engine (LINK or neutral form) in both value and tag list. Master/alley/\n// molten sentences are context-dependent and are checked by forge-v83.mjs.", 1),
    ("if (!det.isOrWord(word)) return;", "if (!det.isArWord(word)) return;", 1),
    ("console.log(`or sentences checked=${checked} skipped(master/alley/molten/theme)=${skipped} mismatches=${bad}`);",
     "console.log(`ar sentences checked=${checked} skipped(master/alley/molten/theme)=${skipped} mismatches=${bad}`);", 1),
])

# --- 6. measure-dossier ---
adapt('devtools/measure-dossier-v82.mjs', 'devtools/measure-dossier-v83.mjs', [
    ("// Usage: node devtools/measure-dossier-v82.mjs <tag>",
     "// Usage: node devtools/measure-dossier-v83.mjs <tag>", 1),
])

# --- 7. measure-shots ---
adapt('devtools/measure-shots.py', 'devtools/measure-shots-v83.py', [
    ("# v82 shot measurements (run after shots.cjs regenerates the JPEGs):",
     "# v83 shot measurements (run after shots.cjs regenerates the JPEGs):", 1),
    ("for i in range(323):", "for i in range(326):", 1),
    ("print(f'level-select cards verified: {cards}/323 in {len(rows_seen)} rows (rows {min(rows_seen)}-{max(rows_seen)})')",
     "print(f'level-select cards verified: {cards}/326 in {len(rows_seen)} rows (rows {min(rows_seen)}-{max(rows_seen)})')", 1),
    ("last_row = max(rows_seen)  # v78 fix kept: was hardcoded row 30 (v77's last row); v82 has 33 rows, last row 32 (3 cards)",
     "last_row = max(rows_seen)  # v78 fix kept: was hardcoded row 30 (v77's last row); v83 has 33 rows, last row 32 (6 cards: 321-326)", 1),
    ("else:\n    print('level-select BACK top edge not found in 745-779')  # v82: BACK moved to y=770 (top ~769), h 28 — band widened from 745-764",
     "else:\n    print('level-select BACK top edge not found in 745-779')  # v82/v83: BACK at y=770 (top ~769), h 28 — band widened from 745-764; NO reflow needed in v83 (33 rows hold up to 330 levels; the v82 '324th level needs a reflow' warning was a miscount)", 1),
])

print('adapt-v83: all files written')
