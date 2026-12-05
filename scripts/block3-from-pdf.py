"""
Extract the Block 3 apartment types from the architect's PDF (Vinex_PARK_BLLOKU_3.pdf, one A1
page per type) into the site's floor plan images and the Block 3 floor plate.

For each type N (page N):
  src/assets/floorplans/block-3-tipi-N-furnished.webp  the embedded render, on white
  src/assets/floorplans/block-3-tipi-N-technical.webp  the dimensioned plan, background removed
  src/assets/floorplans/block-3-tipi-N-position.webp   the type's place in Block 3, redrawn
and src/lib/block3-plate.ts with one polygon per type, traced from the position diagrams.

The PDF draws Block 3 upright with north at the top. The site's other plans put north to the
left, so the plate is turned a quarter turn anticlockwise to match the site plan (Block 3 at
the bottom, Block 2 to its left).

Usage: pip install pymupdf opencv-python-headless numpy pillow
  python scripts/block3-from-pdf.py Vinex_PARK_BLLOKU_3.pdf
"""
import sys, io
import numpy as np, cv2, pymupdf
from PIL import Image

PDF = sys.argv[1]
OUT = "src/assets/floorplans"
doc = pymupdf.open(PDF)
assert len(doc) == 7, "expected one page per type"


def save_webp(img: Image.Image, path: str, max_w=920):
    if img.width > max_w:
        img = img.resize((max_w, round(img.height * max_w / img.width)), Image.LANCZOS)
    img.save(path, "WEBP", quality=80, method=6)


def furnished(page, n):
    """The render is a raster with a soft mask: composite it on white and trim."""
    # The render is the image placed largest on the page (the logo is the other one).
    def placed(im):
        rects = page.get_image_rects(im[0])
        return max((r.width * r.height for r in rects), default=0)
    xref, smask = max(((im[0], im[1]) for im in page.get_images(full=True) if im[1]), key=lambda x: placed(x))
    rgb = Image.open(io.BytesIO(doc.extract_image(xref)["image"])).convert("RGB")
    alpha = Image.open(io.BytesIO(doc.extract_image(smask)["image"])).convert("L").resize(rgb.size)
    out = Image.new("RGB", rgb.size, "white")
    out.paste(rgb, mask=alpha)
    box = alpha.point(lambda v: 255 if v > 8 else 0).getbbox()
    pad = 12
    out = out.crop((box[0] - pad, box[1] - pad, box[2] + pad, box[3] + pad))
    save_webp(out, f"{OUT}/block-3-tipi-{n}-furnished.webp")


def technical(page, n):
    """Vector plan drawn over a green gradient: paint every pixel that matches its row's
    background white, then trim to the drawing."""
    W, H = page.rect.width, page.rect.height
    clip = pymupdf.Rect(0.01 * W, 0.18 * H, 0.48 * W, 0.72 * H)
    pix = page.get_pixmap(clip=clip, matrix=pymupdf.Matrix(1.6, 1.6))
    a = np.frombuffer(pix.samples, np.uint8).reshape(pix.h, pix.w, pix.n)[..., :3].astype(int)
    bg = a[:, 2:3, :]
    is_bg = np.abs(a - bg).max(2) <= 14
    a = a.copy()
    a[is_bg] = 255
    ys, xs = np.where(~is_bg)
    pad = 16
    crop = a[max(0, ys.min() - pad): ys.max() + pad, max(0, xs.min() - pad): xs.max() + pad]
    save_webp(Image.fromarray(crop.astype(np.uint8)), f"{OUT}/block-3-tipi-{n}-technical.webp")


# --- Position diagrams -------------------------------------------------------------------------
CLIP = pymupdf.Rect(800, 1230, 1110, 1675)  # Block 3 in the key plan at the bottom of each page
ZOOM = 4


def diagram(page):
    pix = page.get_pixmap(clip=CLIP, matrix=pymupdf.Matrix(ZOOM, ZOOM))
    return np.frombuffer(pix.samples, np.uint8).reshape(pix.h, pix.w, pix.n)[..., :3].astype(int)


def poly(mask, eps=3.0):
    m = cv2.morphologyEx(mask.astype(np.uint8) * 255, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    c = max(cs, key=cv2.contourArea)
    return cv2.approxPolyDP(c, eps, True)[:, 0, :].astype(float)


units = {}
for n in range(1, 8):
    a = diagram(doc[n - 1])
    grey = (np.abs(a[..., 0] - a[..., 1]) < 6) & (np.abs(a[..., 1] - a[..., 2]) < 6) & (a[..., 0] > 100) & (a[..., 0] < 140)
    units[n] = poly(grey)

# The block: everything the outline lines enclose (units, corridor, lobby), minus Block 2.
a = diagram(doc[0])
lines = a.max(2) < 70
outside = np.zeros((a.shape[0] + 2, a.shape[1] + 2), np.uint8)
free = (~lines).astype(np.uint8)
cv2.floodFill(free, outside, (2, 2), 2)
inner = free == 1
n_lab, lab, stats, cent = cv2.connectedComponentsWithStats(inner.astype(np.uint8), 8)
keep = np.zeros_like(inner)
for i in range(1, n_lab):
    x, y, w, h, area = stats[i]
    if area < 2000:
        continue  # letters
    if x > 1015 and y < 650:
        continue  # the part of Block 2 inside the clip
    keep |= lab == i
keep = cv2.morphologyEx(keep.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)) > 0
block = poly(keep, 3.0)

# Quarter turn anticlockwise (x, y) -> (y, Wc - x), then fit to a 1000-wide drawing.
Wc = a.shape[1]
rot = lambda p: np.stack([p[:, 1], Wc - p[:, 0]], 1)
units = {n: rot(p) for n, p in units.items()}
block = rot(block)
x0, y0 = block[:, 0].min(), block[:, 1].min()
s = 1000.0 / (block[:, 0].max() - x0)
fit = lambda p: np.round((p - [x0, y0]) * s, 1)
units = {n: fit(p) for n, p in units.items()}
block = fit(block)
H = float(block[:, 1].max())
pad = 12
fmt = lambda p: " ".join(f"{x:g},{y:g}" for x, y in p)
lines_ts = "\n".join(f'  {n}: "{fmt(p)}",' for n, p in sorted(units.items()))
open("src/lib/block3-plate.ts", "w").write(f"""// Generated by scripts/block3-from-pdf.py from the architect's Block 3 drawings
// (Vinex_PARK_BLLOKU_3.pdf, the position diagram on each type's page). Turned a quarter turn to
// match the site plan: Block 2 is to the left, the courtyard above. Schematic, not to scale.

export const B3_VIEWBOX = "{-pad} {-pad} {1000 + 2 * pad} {round(H) + 2 * pad}";

/** Block 3 outline: the seven types plus the shared corridor and lobby. */
export const B3_BLOCK = "{fmt(block)}";

/** One polygon per Block 3 apartment type, keyed by type number. */
export const B3_UNITS: Record<number, string> = {{
{lines_ts}
}};
""")


def position(n):
    """The type's place in Block 3, drawn like the catalogue's diagrams: grey block, orange type."""
    k = 2
    img = np.full((int(H * k) + 60, 1000 * k + 60, 3), 255, np.uint8)
    tr = lambda p: (np.array(p) * k + 30).astype(np.int32)
    cv2.fillPoly(img, [tr(block)], (232, 232, 232))
    for m, p in units.items():
        cv2.fillPoly(img, [tr(p)], (243, 168, 120)[::-1] if m == n else (214, 214, 214))
        cv2.polylines(img, [tr(p)], True, (90, 90, 90), 2, cv2.LINE_AA)
        c = tr(p).mean(0).astype(int)
        label = f"TIPI {m}"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 1.0, 2)
        col = (30, 60, 200)[::-1] if m == n else (110, 110, 110)
        cv2.putText(img, label, (c[0] - tw // 2, c[1] + th // 2), cv2.FONT_HERSHEY_SIMPLEX, 1.0, col, 2, cv2.LINE_AA)
    cv2.polylines(img, [tr(block)], True, (40, 40, 40), 3, cv2.LINE_AA)
    save_webp(Image.fromarray(img[..., ::-1]), f"{OUT}/block-3-tipi-{n}-position.webp", 640)


for n in range(1, 8):
    page = doc[n - 1]
    furnished(page, n)
    technical(page, n)
    position(n)
print("ok", {n: len(p) for n, p in units.items()}, "block", len(block), "H", H)
