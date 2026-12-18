#!/usr/bin/env python3
"""Crop generated comic page edges like the existing set, then export final size.

Detects the non-paper content bbox from the corner paper colour, keeps a 10px
paper margin outside the outermost ink, saves the cropped PNG, resizes to the
final size as WEBP q90, and (with --png) also saves the final as PNG (for OG
cards, which ship as 1200x626 PNG).

usage:
  crop-edges.py <raw.png> <out-basename> [--final 896x1200] [--pad 10] [--png] [--out-dir DIR]

  <raw.png> may be absolute or relative to the working folder (default:
  ~/Documents/Default Project/shots/web/gen, override with COMIC_GEN_DIR).
  Writes <out-basename>-cropped.png, <out-basename>.webp and optionally
  <out-basename>.png in that folder.
"""
import argparse
import os
from pathlib import Path

import numpy as np
from PIL import Image

DEFAULT_GEN = Path(
    os.environ.get("COMIC_GEN_DIR", str(Path.home() / "Documents" / "Default Project" / "shots" / "web" / "gen"))
)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("raw")
    ap.add_argument("out")
    ap.add_argument("--final", default="896x1200")
    ap.add_argument("--pad", type=int, default=10)
    ap.add_argument("--threshold", type=int, default=40)
    ap.add_argument("--png", action="store_true", help="also save the final resized PNG (OG cards)")
    ap.add_argument("--out-dir", default=str(DEFAULT_GEN))
    a = ap.parse_args()

    gen = Path(a.out_dir)
    src = Path(a.raw)
    if not src.is_absolute():
        src = gen / src
    im = Image.open(src).convert("RGB")
    arr = np.asarray(im).astype(int)
    h, w, _ = arr.shape
    corners = np.concatenate([
        arr[:6, :6].reshape(-1, 3), arr[:6, -6:].reshape(-1, 3),
        arr[-6:, :6].reshape(-1, 3), arr[-6:, -6:].reshape(-1, 3),
    ])
    bg = np.median(corners, axis=0)
    mask = np.abs(arr - bg).max(axis=2) > a.threshold
    ys, xs = np.where(mask)
    x0 = max(0, int(xs.min()) - a.pad)
    y0 = max(0, int(ys.min()) - a.pad)
    x1 = min(w, int(xs.max()) + 1 + a.pad)
    y1 = min(h, int(ys.max()) + 1 + a.pad)
    crop = im.crop((x0, y0, x1, y1))
    out_crop = gen / f"{a.out}-cropped.png"
    crop.save(out_crop)
    fw, fh = (int(v) for v in a.final.split("x"))
    final = crop.resize((fw, fh), Image.LANCZOS)
    out_webp = gen / f"{a.out}.webp"
    final.save(out_webp, "WEBP", quality=90, method=6)
    files = [str(out_crop), str(out_webp)]
    if a.png:
        out_png = gen / f"{a.out}.png"
        final.save(out_png, "PNG")
        files.append(str(out_png))
    print({
        "raw": (w, h), "bg": bg.astype(int).tolist(),
        "content_margins": (int(xs.min()), int(ys.min()), w - int(xs.max()) - 1, h - int(ys.max()) - 1),
        "crop_box": (x0, y0, x1, y1), "cropped": crop.size, "final": final.size,
        "files": files,
    })


if __name__ == "__main__":
    main()
