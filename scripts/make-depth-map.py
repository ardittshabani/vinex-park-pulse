"""
Builds a depth map (e.g. src/assets/hero/facade-depth.webp) that the home hero uses to turn a
render into a 3D scene (camera projection). Works for landscape and portrait images.

Depth is estimated with MiDaS v2.1 small (MIT licence):
  https://github.com/isl-org/MiDaS/releases/download/v2_1/model-small.onnx
The image is processed in overlapping square tiles aligned to a whole-image pass, so tree
trunks and foreground benches separate from the background.

Usage (keep the model outside the repository):
  pip install onnxruntime numpy pillow
  python scripts/make-depth-map.py model-small.onnx src/assets/photo-sources/facade.webp \
      src/assets/hero/facade-depth.webp depth-preview.png

Output: greyscale, white = near, black = far (inverse depth), lightly blurred so the mesh
stretches smoothly at depth edges instead of tearing.
"""
import sys, numpy as np, onnxruntime as ort
from PIL import Image, ImageFilter
model, src, out, preview = sys.argv[1:5]
sess = ort.InferenceSession(model, providers=["CPUExecutionProvider"])
name = sess.get_inputs()[0].name
def run(im):
    x = np.asarray(im.resize((256, 256), Image.BICUBIC), dtype=np.float32) / 255.0
    x = ((x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]).transpose(2, 0, 1)[None].astype(np.float32)
    return sess.run(None, {name: x})[0].squeeze()
img = Image.open(src).convert("RGB")
# Work at 1024 px on the long side; tile along the long axis with square tiles.
scale = 1024 / max(img.size)
W, H = round(img.size[0] * scale), round(img.size[1] * scale)
img = img.resize((W, H), Image.LANCZOS)
up = lambda a, w, h: np.asarray(Image.fromarray(a.astype(np.float32), mode="F").resize((w, h), Image.BICUBIC))
glob = up(run(img), W, H)
acc = np.zeros((H, W)); wsum = np.zeros((H, W))
side = min(W, H)
offsets = np.linspace(0, max(W, H) - side, 4).round().astype(int)
for o in offsets:
    box = (o, 0, o + side, side) if W >= H else (0, o, side, o + side)
    t = up(run(img.crop(box)), side, side)
    sl = (slice(0, side), slice(o, o + side)) if W >= H else (slice(o, o + side), slice(0, side))
    g = glob[sl]
    A = np.stack([t.ravel(), np.ones(t.size)], 1)
    s_, b = np.linalg.lstsq(A, g.ravel(), rcond=None)[0]          # align tile to the global depth
    t = t * s_ + b
    ramp = np.minimum(np.arange(side) + 1, side - np.arange(side)).astype(float)  # feather tile edges
    w = np.tile(ramp, (side, 1)) if W >= H else np.tile(ramp[:, None], (1, side))
    acc[sl] += t * w; wsum[sl] += w
d = acc / wsum
d = 0.75 * d + 0.25 * glob                                         # keep the global structure
d = (d - np.percentile(d, 1)) / (np.percentile(d, 99.5) - np.percentile(d, 1))
d = np.clip(d, 0, 1)
size = (768, round(768 * H / W)) if W >= H else (round(768 * W / H), 768)
im = Image.fromarray((d * 255).astype(np.uint8)).resize(size, Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.6))
im.save(out, quality=88)
Image.fromarray(np.hstack([np.asarray(img.resize(im.size)), np.stack([np.asarray(im)] * 3, -1)])).save(preview)
print("saved", im.size)
