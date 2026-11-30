"""
Builds src/assets/hero/hero-park-depth.webp, the depth map the home hero uses to turn the
park render into a 3D scene (camera projection).

Depth is estimated with MiDaS v2.1 small (MIT licence):
  https://github.com/isl-org/MiDaS/releases/download/v2_1/model-small.onnx
The image is processed in overlapping square tiles aligned to a whole-image pass, so tree
trunks and foreground benches separate from the background.

Usage (keep the model outside the repository):
  pip install onnxruntime numpy pillow
  python scripts/make-depth-map.py model-small.onnx src/assets/photo-sources/hero-park.jpg \
      src/assets/hero/hero-park-depth.webp depth-preview.png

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
W, H = 1024, round(1024 * img.size[1] / img.size[0])
img = img.resize((W, H), Image.LANCZOS)
up = lambda a, w, h: np.asarray(Image.fromarray(a.astype(np.float32), mode="F").resize((w, h), Image.BICUBIC))
glob = up(run(img), W, H)
acc = np.zeros((H, W)); wsum = np.zeros((H, W))
n = 4; xs = np.linspace(0, W - H, n).round().astype(int)
for x0 in xs:
    t = up(run(img.crop((x0, 0, x0 + H, H))), H, H)
    g = glob[:, x0:x0 + H]
    A = np.stack([t.ravel(), np.ones(t.size)], 1)
    s, b = np.linalg.lstsq(A, g.ravel(), rcond=None)[0]          # align tile to the global depth
    t = t * s + b
    wx = np.minimum(np.arange(H) + 1, H - np.arange(H)).astype(float)  # feather towards tile edges
    w = np.tile(wx, (H, 1))
    acc[:, x0:x0 + H] += t * w; wsum[:, x0:x0 + H] += w
d = acc / wsum
d = 0.75 * d + 0.25 * glob                                         # keep the global structure
d = (d - np.percentile(d, 1)) / (np.percentile(d, 99.5) - np.percentile(d, 1))
d = np.clip(d, 0, 1)
im = Image.fromarray((d * 255).astype(np.uint8)).resize((768, round(768 * H / W)), Image.BICUBIC).filter(ImageFilter.GaussianBlur(1.6))
im.save(out, quality=88)
Image.fromarray(np.hstack([np.asarray(img.resize(im.size)), np.stack([np.asarray(im)] * 3, -1)])).save(preview)
print("saved", im.size)
