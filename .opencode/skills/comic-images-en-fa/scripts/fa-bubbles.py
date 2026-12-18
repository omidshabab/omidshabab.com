#!/usr/bin/env python3
"""Replace speech-bubble text with Persian, using Estedad 7 (FD) Regular.

usage:
  fa-bubbles.py --image IN --out OUT --lines '["fa line 1", "fa line 2", ...]'
  fa-bubbles.py --manifest manifest.json        # {"items":[{"image","out","lines"}]}

Bubbles are detected as bright, enclosed regions, ordered top-to-bottom then
left-to-right. Each line goes into one bubble. Text is shaped for RTL, centered
inside the balloon body (tail excluded), with generous padding, tight leading
and slightly condensed tracking.
"""
import argparse
import json
import sys
from functools import lru_cache
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from collections import deque

import arabic_reshaper
from bidi.algorithm import get_display


def _default_font():
    candidates = [
        Path(__file__).resolve().parents[4] / "src/assets/fonts/fa/Estedad/Estedad-Regular.ttf",
        Path.home() / "Documents/omidshabab.com/website/src/assets/fonts/fa/Estedad/Estedad-Regular.ttf",
    ]
    for p in candidates:
        if p.exists():
            return str(p)
    raise SystemExit("Estedad-Regular.ttf not found; pass --font")


FONT = _default_font()
INK = (28, 20, 16, 255)
PAD_FRAC = 0.09       # gap between the ink and the balloon outline
PAD_MIN = 5
LEADING = 1.12        # line advance relative to the tallest line's ink height
TRACK = 0.975         # horizontal condensation = slightly tighter tracking
MAX_LINES = 9

_reshaper = arabic_reshaper.ArabicReshaper(
    configuration={"delete_harakat": False, "support_ligatures": True}
)


@lru_cache(maxsize=8192)
def shape(text):
    return get_display(_reshaper.reshape(text))


def components(mask):
    h, w = mask.shape
    seen = np.zeros_like(mask, dtype=bool)
    comps = []
    for y in range(h):
        xs = np.flatnonzero(mask[y] & ~seen[y])
        for x in xs:
            if seen[y, x]:
                continue
            q = deque([(y, x)])
            seen[y, x] = True
            pix = []
            minx = maxx = int(x)
            miny = maxy = y
            while q:
                cy, cx = q.popleft()
                pix.append((cy, cx))
                if cx < minx: minx = cx
                if cx > maxx: maxx = cx
                if cy < miny: miny = cy
                if cy > maxy: maxy = cy
                for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((ny, nx))
            comps.append({"pix": pix, "bbox": (minx, miny, maxx, maxy), "size": len(pix)})
    return comps


def fill_holes(comp, h, w):
    minx, miny, maxx, maxy = comp["bbox"]
    pad = 2
    x0 = max(0, minx - pad); y0 = max(0, miny - pad)
    x1 = min(w - 1, maxx + pad); y1 = min(h - 1, maxy + pad)
    bw = x1 - x0 + 1; bh = y1 - y0 + 1
    m = np.zeros((bh, bw), dtype=bool)
    for (py, px) in comp["pix"]:
        m[py - y0, px - x0] = True
    out = np.zeros((bh, bw), dtype=bool)
    q = deque()
    for x in range(bw):
        for y in (0, bh - 1):
            if not m[y, x] and not out[y, x]:
                out[y, x] = True; q.append((y, x))
    for y in range(bh):
        for x in (0, bw - 1):
            if not m[y, x] and not out[y, x]:
                out[y, x] = True; q.append((y, x))
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < bh and 0 <= nx < bw and not m[ny, nx] and not out[ny, nx]:
                out[ny, nx] = True; q.append((ny, nx))
    return (x0, y0, x1, y1), ~out


def erode(mask, r=2):
    out = mask.copy()
    for _ in range(r):
        m = out
        n = m.copy()
        n[1:, :] &= m[:-1, :]
        n[:-1, :] &= m[1:, :]
        n[:, 1:] &= m[:, :-1]
        n[:, :-1] &= m[:, 1:]
        out = n
    return out


def split_region(filled):
    cores_mask = erode(filled, 4)
    cores = [c for c in components(cores_mask)
             if c["size"] >= 400
             and (c["bbox"][2] - c["bbox"][0]) >= 30
             and (c["bbox"][3] - c["bbox"][1]) >= 20]
    if len(cores) <= 1:
        return [filled]
    h, w = filled.shape
    label = np.full((h, w), -1, dtype=np.int32)
    q = deque()
    for i, c in enumerate(cores):
        for (py, px) in c["pix"]:
            label[py, px] = i
            q.append((py, px))
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and filled[ny, nx] and label[ny, nx] < 0:
                label[ny, nx] = label[cy, cx]
                q.append((ny, nx))
    regions = []
    for i in range(len(cores)):
        reg = filled & (label == i)
        if reg.sum() >= 400:
            regions.append(reg)
    return regions if regions else [filled]


def max_rect(mask):
    """Largest all-True axis-aligned rectangle: (x, y, w, h)."""
    h, w = mask.shape
    heights = np.zeros(w, dtype=np.int32)
    best = (0, 0, 0, 0, 0)  # area, x, y, w, h
    for y in range(h):
        heights = np.where(mask[y], heights + 1, 0)
        stack = []
        for x in range(w + 1):
            cur = int(heights[x]) if x < w else 0
            start = x
            while stack and stack[-1][1] >= cur:
                sx, sh = stack.pop()
                area = sh * (x - sx)
                if area > best[0]:
                    best = (area, sx, y - sh + 1, x - sx, sh)
                start = sx
            stack.append((start, cur))
    return best[1], best[2], best[3], best[4]


def text_size(draw, txt, font):
    l, t, r, b = draw.textbbox((0, 0), txt, font=font)
    return r - l, b - t


def integral(mask):
    ii = np.zeros((mask.shape[0] + 1, mask.shape[1] + 1), dtype=np.int32)
    ii[1:, 1:] = mask.cumsum(0).cumsum(1)
    return ii


def corr_valid(allowed, ink):
    """Boolean map of top-left offsets where every ink pixel is inside allowed."""
    h, w = allowed.shape
    kh, kw = ink.shape
    H, W = h + kh - 1, w + kw - 1
    fa = np.fft.rfft2(allowed.astype(np.float64), (H, W))
    fk = np.fft.rfft2(ink[::-1, ::-1].astype(np.float64), (H, W))
    conv = np.fft.irfft2(fa * fk, (H, W))
    c = conv[kh - 1:kh - 1 + h - kh + 1, kw - 1:kw - 1 + w - kw + 1]
    return c >= ink.sum() - ink.sum() * 1e-4 - 0.5


def find_place(allowed, block, cx, cy):
    """Top-left of the rendered text ink fully inside allowed, nearest (cx, cy)."""
    a = np.array(block)[:, :, 3]
    ys, xs = np.nonzero(a > 40)
    if len(xs) == 0:
        return None
    iy0, iy1, ix0, ix1 = ys.min(), ys.max(), xs.min(), xs.max()
    ink = a[iy0:iy1 + 1, ix0:ix1 + 1] > 40
    kh, kw = ink.shape
    if kh > allowed.shape[0] or kw > allowed.shape[1]:
        return None
    valid = corr_valid(allowed, ink)
    ys2, xs2 = np.nonzero(valid)
    if len(xs2) == 0:
        return None
    d = (xs2 + kw / 2.0 - cx) ** 2 + (ys2 + kh / 2.0 - cy) ** 2
    k = int(np.argmin(d))
    return int(xs2[k]) - int(ix0), int(ys2[k]) - int(iy0)


def wrap_fa(draw, words, font, maxw):
    lines, cur = [], []
    for wd in words:
        trial = cur + [wd]
        disp = shape(" ".join(trial))
        if text_size(draw, disp, font)[0] <= maxw or not cur:
            cur = trial
        else:
            lines.append(cur); cur = [wd]
    if cur:
        lines.append(cur)
    return [" ".join(l) for l in lines]


def render_block(lines, font):
    draw = ImageDraw.Draw(Image.new("RGBA", (8, 8)))
    disp = [shape(l) for l in lines]
    boxes = [draw.textbbox((0, 0), d, font=font) for d in disp]
    sizes = [(b[2] - b[0], b[3] - b[1]) for b in boxes]
    line_h = max(1, int(round(max(s[1] for s in sizes) * LEADING)))
    W = max(1, max(s[0] for s in sizes))
    H = max(1, line_h * len(lines))
    img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    for i, (dl, (tw, th), bb) in enumerate(zip(disp, sizes, boxes)):
        x = (W - tw) // 2 - bb[0]
        y = i * line_h + (line_h - th) // 2 - bb[1]
        d.text((x, y), dl, font=font, fill=INK)
    if TRACK != 1.0:
        nw = max(1, int(round(W * TRACK)))
        img = img.resize((nw, H), Image.LANCZOS)
    return img


def detect_bubbles(im, boxes=None):
    arr = np.array(im.convert("RGB")).astype(np.uint8)
    h, w, _ = arr.shape
    white = (arr[:, :, 0] > 222) & (arr[:, :, 1] > 215) & (arr[:, :, 2] > 205)
    if boxes is not None:
        regions = []
        for (mx0, my0, mx1, my1) in boxes:
            m = np.zeros((h, w), dtype=bool)
            m[my0:my1, mx0:mx1] = white[my0:my1, mx0:mx1]
            c = max(components(m), key=lambda c: c["size"])
            (x0, y0, x1, y1), filled = fill_holes(c, h, w)
            bbox = (x0, y0, x0 + filled.shape[1] - 1, y0 + filled.shape[0] - 1)
            regions.append({"mask": filled, "x0": x0, "y0": y0, "bbox": bbox})
        return arr, regions
    regions = []
    for c in components(white):
        minx, miny, maxx, maxy = c["bbox"]
        if c["size"] < 1200:
            continue
        if minx <= 2 or miny <= 2 or maxx >= w - 3 or maxy >= h - 3:
            continue
        bw = maxx - minx; bh = maxy - miny
        if bw < 60 or bh < 40:
            continue
        if bw > w * 0.8 or bh > h * 0.5:
            continue
        (x0, y0, x1, y1), filled = fill_holes(c, h, w)
        for reg in split_region(filled):
            ys, xs = np.nonzero(reg)
            if len(xs) == 0:
                continue
            by0, by1 = y0 + int(ys.min()), y0 + int(ys.max())
            bx0, bx1 = x0 + int(xs.min()), x0 + int(xs.max())
            bbox = (bx0, by0, bx1, by1)
            # reject bright non-bubble art (screens, windows, paper): real
            # bubbles are compact balloons with dark lettering inside them
            mask = reg[by0 - y0:by1 - y0 + 1, bx0 - x0:bx1 - x0 + 1]
            if reg.sum() / float(mask.shape[0] * mask.shape[1]) < 0.5:
                continue
            pix = arr[by0:by1 + 1, bx0:bx1 + 1][mask]
            if pix.std() < 40:
                continue
            regions.append({"mask": reg, "x0": x0, "y0": y0, "bbox": bbox})
    regions.sort(key=lambda r: ((r["bbox"][1] + r["bbox"][3]) // 2, r["bbox"][0]))
    rows = []
    for r in regions:
        yc = (r["bbox"][1] + r["bbox"][3]) / 2
        if rows and abs(rows[-1][0] - yc) < 70:
            rows[-1][1].append(r)
        else:
            rows.append([yc, [r]])
    ordered = []
    for _, rowc in rows:
        rowc.sort(key=lambda r: r["bbox"][0])
        ordered.extend(rowc)
    return arr, ordered


def reletter(image_path, out_path, lines, boxes=None):
    im = Image.open(image_path)
    arr, bubbles = detect_bubbles(im, boxes)
    h, w, _ = arr.shape
    if len(bubbles) != len(lines):
        raise SystemExit(f"{image_path}: detected {len(bubbles)} bubbles but got {len(lines)} lines")
    out = arr.copy()
    meas = ImageDraw.Draw(Image.new("RGBA", (8, 8)))

    # pass 1: balloon geometry and largest usable font size per balloon
    metas = []
    for reg, text in zip(bubbles, lines):
        x0, y0 = reg["x0"], reg["y0"]
        filled = reg["mask"]
        bh, bw = filled.shape
        pad = max(PAD_MIN, int(round(min(bw, bh) * PAD_FRAC)))
        allowed = erode(filled, pad)
        if allowed.sum() < 0.25 * filled.sum():
            allowed = erode(filled, max(3, pad // 2))
        if allowed.sum() < 100:
            allowed = filled
        rx, ry, rw, rh = max_rect(allowed)
        if rw < 20 or rh < 20:
            raise SystemExit(f"{image_path}: no usable balloon body for {text[:30]!r}")
        cx, cy = rx + rw / 2.0, ry + rh / 2.0
        words = text.split()

        def try_fit(fs, words=words, rw=rw, allowed=allowed, cx=cx, cy=cy):
            font = ImageFont.truetype(FONT, fs)
            for frac in (1.36, 1.22, 1.10, 1.0, 0.92, 0.84, 0.75, 0.66, 0.56):
                wrapped = wrap_fa(meas, words, font, max(20, int(rw * frac)))
                if len(wrapped) > MAX_LINES:
                    continue
                block = render_block(wrapped, font)
                pos = find_place(allowed, block, cx, cy)
                if pos is not None:
                    return block, pos
            return None

        lo, hi, fs_max = 6, 160, None
        while lo <= hi:
            mid = (lo + hi) // 2
            if try_fit(mid) is not None:
                fs_max = mid
                lo = mid + 1
            else:
                hi = mid - 1
        if fs_max is None:
            raise SystemExit(f"{image_path}: could not fit {text[:40]!r}")
        metas.append({"x0": x0, "y0": y0, "filled": filled, "try_fit": try_fit,
                      "fs_max": fs_max, "text": text})

    # pass 2: keep lettering visually consistent; short phrases may not balloon
    base_fs = min(m["fs_max"] for m in metas)
    cap_fs = int(round(base_fs * 1.35))
    for m in metas:
        x0, y0 = m["x0"], m["y0"]
        filled = m["filled"]
        bh, bw = filled.shape
        region_pixels = out[y0:y0 + bh, x0:x0 + bw][filled]
        bright = region_pixels[region_pixels.mean(axis=1) > 200]
        fill = tuple(int(v) for v in np.median(bright, axis=0)) if len(bright) else (250, 247, 242)
        region_out = out[y0:y0 + bh, x0:x0 + bw]
        region_out[filled] = fill
        out[y0:y0 + bh, x0:x0 + bw] = region_out

        res = None
        fs = min(m["fs_max"], cap_fs)
        while res is None and fs >= 6:
            res = m["try_fit"](fs)
            if res is None:
                fs -= 1
        if res is None:
            raise SystemExit(f"{image_path}: could not fit {m['text'][:40]!r}")
        chosen, chosen_at = res
        gx = x0 + chosen_at[0]
        gy = y0 + chosen_at[1]
        patch = np.array(chosen)
        ph, pw = patch.shape[:2]
        gy1 = min(h, gy + ph); gx1 = min(w, gx + pw)
        sub = patch[:gy1 - gy, :gx1 - gx]
        a = sub[:, :, 3:4].astype(np.float32) / 255.0
        dst = out[gy:gy1, gx:gx1].astype(np.float32)
        out[gy:gy1, gx:gx1] = (sub[:, :, :3] * a + dst * (1 - a)).astype(np.uint8)

    Image.fromarray(out).save(out_path, "WEBP", quality=92, method=4)
    print(f"ok {out_path} ({len(lines)} bubbles, base fs {base_fs})")


def main():
    global FONT
    ap = argparse.ArgumentParser()
    ap.add_argument("--image")
    ap.add_argument("--out")
    ap.add_argument("--lines")
    ap.add_argument("--manifest")
    ap.add_argument("--font", help="path to Estedad-Regular.ttf (default: this repo's src/assets/fonts/fa/Estedad)")
    ap.add_argument("--detect", action="store_true", help="only report bubble count")
    a = ap.parse_args()
    if a.font:
        FONT = a.font
    if a.manifest:
        items = json.load(open(a.manifest, encoding="utf-8"))["items"]
        for it in items:
            if a.detect:
                _, bubbles = detect_bubbles(Image.open(it["image"]))
                print(f"{it['image']}: {len(bubbles)} bubbles, {len(it.get('lines', []))} lines")
            else:
                reletter(it["image"], it["out"], it["lines"], it.get("bubbles"))
        return
    if a.image and a.detect:
        _, bubbles = detect_bubbles(Image.open(a.image))
        print(f"{a.image}: {len(bubbles)} bubbles")
        for i, b in enumerate(bubbles):
            print(" ", i, b["bbox"])
        return
    if not (a.image and a.out):
        ap.error("--image and --out are required")
    lines = json.loads(a.lines) if a.lines else []
    reletter(a.image, a.out, lines)


if __name__ == "__main__":
    main()
