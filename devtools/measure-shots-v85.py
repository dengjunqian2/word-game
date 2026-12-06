# v85 shot measurements (run after shots.cjs regenerates the JPEGs):
# - end-screen stat-line margins (baselines y=256/284/312, 9px, centered)
# - how-to DAILY clearance (DAILY baseline 730.0, BACK top edge 745)
# - level-select grid: card rows, last-row bottom, BACK top, clearance
# v85 geometry (reflow): cols 11, cw 110, ch 20, gapX 6, gapY 0,
# x0 = (1280 - (11*110 + 10*6)) / 2 = 5, y0 = 94, BACK y=770 h=28.
# 332 levels = 31 rows (30 full + 2), last-row top 694, bottom 714,
# BACK top 769, clearance 55px. Capacity 34 rows = 374 levels.
# Usage: python3 measure-shots-v85.py <shots-dir> [level-select-path]
import sys
from PIL import Image

d = sys.argv[1] if len(sys.argv) > 1 else 'screenshots'
ls_path = sys.argv[2] if len(sys.argv) > 2 else 'devtools/level-select.jpg'

def bright_rows(img, y0, y1, thresh=80):
    g = img.convert('L')
    w, h = g.size
    px = g.load()
    rows = []
    for y in range(y0, min(y1, h)):
        xs = [x for x in range(w) if px[x, y] > thresh]
        if xs:
            rows.append((y, min(xs), max(xs)))
    return rows

# --- end screen ---
end = Image.open(f'{d}/4-end.jpg')
w, h = end.size
print(f'end.jpg {w}x{h}')
for name, yc in [('A', 256), ('B', 284), ('C', 312)]:
    rows = bright_rows(end, yc - 14, yc + 4)
    if not rows:
        print(f'line {name}: NO bright pixels near y={yc}')
        continue
    lo = min(r[1] for r in rows)
    hi = max(r[2] for r in rows)
    print(f'line {name}: y {rows[0][0]}-{rows[-1][0]} left margin {lo} right margin {w - 1 - hi} (text x {lo}-{hi})')

# --- how-to ---
how = Image.open(f'{d}/2-howto.jpg')
w, h = how.size
print(f'howto.jpg {w}x{h}')
# DAILY line band: baseline 730.0, 12.5px bold -> glyphs ~718-733; scan y 700-744
rows = bright_rows(how, 700, 745)
if rows:
    print(f'howto lowest bright pixel y={rows[-1][0]} (band 700-744)')
    print(f'howto bright rows in band: {[(y, lo, hi) for y, lo, hi in rows[-4:]]}')
else:
    print('howto: no bright pixels in band 700-744')
# BACK button top edge: button at y=745, fill ~40 luminance vs ~21 bg; find first
# row >= 740 with a wide run of pixels > 30 in the center region.
g = how.convert('L')
px = g.load()
for y in range(738, 760):
    run = sum(1 for x in range(510, 770) if px[x, y] > 30)
    if run > 200:
        print(f'howto BACK top edge y={y} (DAILY clearance {y - rows[-1][0] - 1}px)')
        break
else:
    print('howto BACK top edge not found in 738-759')

# --- level-select (v85 reflow: 11 cols, cw 110, x0 5) ---
ls = Image.open(ls_path)
w, h = ls.size
print(f'level-select.jpg {w}x{h}')
g = ls.convert('L')
px = g.load()
# Card geometry from render.js: cols 11, cw 110, ch 20, gapX 6, gapY 0,
# x0 = (1280 - (11*110 + 10*6)) / 2 = 5, y0 = 94. Card fill is dark
# (#1d1815 locked / #241d18 unlocked, ~25-30 luminance) on a lighter bg.
x0, y0, cw, ch, gapX = 5, 94, 110, 20, 6
cards = 0
rows_seen = set()
for i in range(332):
    col, row = i % 11, i // 11
    x = x0 + col * (cw + gapX)
    y = y0 + row * ch
    # Every card holds 5 text lines: count bright pixels inside the box.
    # (Card fill ~25-30 is nearly the bg ~26, so fill is NOT a discriminator;
    # measured on disk in v84: every card box holds 278+ bright pixels, the
    # empty band below the grid holds 54 across the whole width.)
    bright = sum(1 for yy in range(y + 2, y + ch - 2) for xx in range(x + 4, x + cw - 4) if px[xx, yy] > 80)
    if bright >= 100:
        cards += 1
        rows_seen.add(row)
print(f'level-select cards verified: {cards}/332 in {len(rows_seen)} rows (rows {min(rows_seen)}-{max(rows_seen)})')
last_row = max(rows_seen)  # v85 has 31 rows, last row 30 (2 cards: 331-332)
last_row_y = y0 + last_row * ch
bottom = None
for y in range(last_row_y + ch - 1, last_row_y - 1, -1):
    dark = sum(1 for x in range(x0, x0 + 11 * cw + 10 * gapX) if px[x, y] < 60)
    if dark > 100:
        bottom = y
        break
print(f'level-select last row bottom y={bottom} (card bottom edge {last_row_y + ch})')
for y in range(720, 790):
    run = sum(1 for x in range(510, 770) if px[x, y] > 30)
    if run > 200:
        print(f'level-select BACK top edge y={y} (clearance {y - bottom - 1}px)')
        break
else:
    print('level-select BACK top edge not found in 720-789')  # v85: scan starts at 720, BELOW the last card row (bottom 714) — the v82 band started at 745, which tripped on the last-row cards themselves; BACK at y=770 (top ~769), h 28
