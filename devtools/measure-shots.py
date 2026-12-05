# v62 shot measurements (run after shots.cjs regenerates the JPEGs):
# - end-screen stat-line margins (baselines y=256/284/312, 11px, centered)
# - how-to DAILY clearance (DAILY baseline 733.5, BACK top edge 744)
# - level-select grid: card rows, last-row bottom, BACK top, clearance
# Usage: python3 measure-shots.py <shots-dir>
import sys
from PIL import Image

d = sys.argv[1] if len(sys.argv) > 1 else 'screenshots'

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
# DAILY line band: baseline 732, 13px bold -> glyphs ~719-735; scan y 700-744
rows = bright_rows(how, 700, 745)
if rows:
    print(f'howto lowest bright pixel y={rows[-1][1] and rows[-1][0]} (band 700-744)')
    print(f'howto bright rows in band: {[(y, lo, hi) for y, lo, hi in rows[-4:]]}')
else:
    print('howto: no bright pixels in band 700-744')
# BACK button top edge: button at y=745, fill ~40 luminance vs ~21 bg; find first
# row >= 740 with a wide run of pixels > 30 in the center region.
g = how.convert('L')
px = g.load()
for y in range(738, 760):
    run = sum(1 for x in range(510, 770) if px[x, y] > 30)
    print(f'howto row y={y}: center bright run {run}/260')
    if run > 200:
        print(f'howto BACK top edge y={y}')
        break
