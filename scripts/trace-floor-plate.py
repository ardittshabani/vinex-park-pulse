"""
Trace the catalogue's Block 1 position diagrams into normalised vector polygons, one per
apartment type, for the Residences page selector (src/lib/block1-plate.ts).

Usage: pip install opencv-python-headless numpy pillow
  python scripts/trace-floor-plate.py src/assets/floorplans plate.json preview.png src/lib/block1-plate.ts
"""
import json, sys
import numpy as np, cv2
from PIL import Image
src, out, preview = sys.argv[1:4]
out_ts = sys.argv[4] if len(sys.argv) > 4 else None

def load(n):
    return np.asarray(Image.open(f"{src}/block-1-tipi-{n}-position.webp").convert("RGB")).astype(int)

def masks(a):
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    orange = (r > 200) & (g > 120) & (g < 205) & (b < 175) & (r - b > 55)
    grey = (np.abs(r - g) < 12) & (np.abs(g - b) < 12)
    nonwhite = ~((r > 240) & (g > 240) & (b > 240))
    ring = nonwhite.copy()
    return orange, grey, ring

def frame(ring):
    """Bounding box of the largest connected shape (the ring of buildings), ignoring the compass."""
    m = cv2.morphologyEx(ring.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    n, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
    i = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
    x, y, w, h = stats[i, :4]
    return x, x + w - 1, y, y + h - 1

def contours(mask, eps):
    m = cv2.morphologyEx(mask.astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_SIMPLE)
    return [cv2.approxPolyDP(c, eps, True)[:, 0, :] for c in cs], hier

W = 1000.0
units, rings, block = {}, None, None
for n in range(1, 8):
    a = load(n)
    orange, grey, ring = masks(a)
    x0, x1, y0, y1 = frame(ring)
    sx = W / (x1 - x0)
    H = W * (y1 - y0) / (x1 - x0)
    norm = lambda p: [round(float((p[0] - x0) * sx), 1), round(float((p[1] - y0) * sx), 1)]
    cs, _ = contours(orange, 1.0)
    big = max(cs, key=cv2.contourArea)
    units[n] = [norm(p) for p in big]
    union_norm = units[n]
    if n == 1:
        m = cv2.morphologyEx(ring.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
        _, lab, stats, _ = cv2.connectedComponentsWithStats(m, 8)
        big = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        rcs, hier = contours(lab == big, 1.2)
        rings = [[norm(p) for p in c] for c in rcs if cv2.contourArea(c) > 400]
        size = (W, H)
        # Blocks 2 and 3 (positions given by the developer): cut the ring of buildings at the
        # dark division lines of the 640x390 diagram. Block 1 ends at y=107, Block 2 runs down
        # the left side to y=298 (and stops at the courtyard, 150 units in), Block 3 runs along the
        # bottom to x=254.
        ys, xs = np.mgrid[0 : lab.shape[0], 0 : lab.shape[1]]
        bldg = lab == big
        cuts = {2: bldg & (ys > 107) & (ys < 298) & ((xs - x0) * sx < 150), 3: bldg & (ys > 298) & (xs < 254)}
        blocks = {}
        for b, m in cuts.items():
            bc, _ = contours(m, 1.0)
            blocks[b] = [norm(p) for p in max(bc, key=cv2.contourArea)]
# Block 1 outline: the closed union of the seven unit polygons, in normalised space.
canvas_u = np.zeros((int(size[1]) + 2, int(W) + 2), np.uint8)
for poly in units.values():
    cv2.fillPoly(canvas_u, [np.array(poly, np.int32)], 255)
canvas_u = cv2.morphologyEx(canvas_u, cv2.MORPH_CLOSE, np.ones((15, 15), np.uint8))
bcs, _ = cv2.findContours(canvas_u, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
block = [[float(x), float(y)] for x, y in cv2.approxPolyDP(max(bcs, key=cv2.contourArea), 2.0, True)[:, 0, :]]
json.dump({"width": W, "height": round(size[1], 1), "ring": rings, "block": block, "blocks": blocks, "units": units}, open(out, "w"))
# preview
img = Image.new("RGB", (int(W), int(size[1])), "white")
d = np.asarray(img).copy()
canvas = d.copy()
for poly in rings:
    cv2.polylines(canvas, [np.array(poly, np.int32)], True, (170, 170, 170), 1)
cv2.polylines(canvas, [np.array(block, np.int32)], True, (40, 90, 60), 2)
for poly in blocks.values():
    cv2.fillPoly(canvas, [np.array(poly, np.int32)], (200, 220, 200))
    cv2.polylines(canvas, [np.array(poly, np.int32)], True, (40, 90, 60), 2)
cols = [(230, 120, 60), (60, 140, 220), (200, 60, 160), (90, 170, 70), (220, 180, 40), (120, 80, 200), (40, 180, 180)]
for i, (n, poly) in enumerate(units.items()):
    cv2.fillPoly(canvas, [np.array(poly, np.int32)], cols[i])
    c = np.array(poly).mean(0).astype(int)
    cv2.putText(canvas, str(n), (int(c[0]) - 5, int(c[1]) + 5), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (0, 0, 0), 2)
Image.fromarray(canvas).save(preview)
print("size", W, round(size[1], 1), "rings", len(rings), "block pts", len(block), {n: len(p) for n, p in units.items()})

if out_ts:
    pts = [p for poly in units.values() for p in poly]
    xs = [p[0] for p in pts]; ys = [p[1] for p in pts]
    pad = 18
    vb = [round(min(xs) - pad), round(min(ys) - pad), round(max(xs) - min(xs) + 2 * pad), round(max(ys) - min(ys) + 2 * pad)]
    fmt = lambda poly: " ".join(f"{x:g},{y:g}" for x, y in poly)
    unit_lines = "\n".join(f'  {n}: "{fmt(poly)}",' for n, poly in sorted(units.items()))
    block_lines = "\n".join(f'  {b}: "{fmt(poly)}",' for b, poly in sorted(blocks.items()))
    ring_lines = ",\n".join(f'  "{fmt(poly)}"' for poly in rings)
    open(out_ts, "w").write(f"""// Generated by scripts/trace-floor-plate.py from the catalogue's Block 1 position diagrams
// (src/assets/floorplans/block-1-tipi-N-position.webp). Coordinates are normalised to the
// width of the drawing (1000 units). Schematic: traced from small images, not to scale.

/** View onto the part of the plan that holds the seven Block 1 types. */
export const PLATE_VIEWBOX = "{' '.join(map(str, vb))}";

/** Outline of the building ring around the courtyard, as drawn in the diagrams (context only). */
export const PLATE_RING: string[] = [
{ring_lines},
];

/** Block 1 outline (closed union of the seven types). */
export const PLATE_BLOCK = "{fmt(block)}";

/** The whole site plan, for the key plan that shows where each block sits. */
export const SITE_VIEWBOX = "-4 -4 1008 {round(size[1] + 8)}";

/** Outlines of Blocks 2 and 3 (positions on the plan given by the developer). */
export const PLATE_BLOCKS: Record<number, string> = {{
{block_lines}
}};

/** One polygon per Block 1 apartment type, keyed by type number. */
export const PLATE_UNITS: Record<number, string> = {{
{unit_lines}
}};
""")
