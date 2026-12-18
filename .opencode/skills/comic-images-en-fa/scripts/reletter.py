#!/usr/bin/env python3
"""Re-letter speech bubbles in a comic page PNG using a slanted hand-lettered comic font.

usage: reletter.py <in.png> <out.png> <line1> <line2> ...
Lines must match the visible bubbles in reading order (top-to-bottom rows, left-to-right).
"""
import sys, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from collections import deque

FONT = str(Path(__file__).resolve().parent.parent / "assets" / "ComicNeue-Bold.ttf")
SHEAR = 0.16
CONDENSE = 0.90
STROKE = 1
JITTER_Y_FRAC = 0.07
ADV_JITTER = 0.03
random.seed(7)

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
            minx = maxx = int(x); miny = maxy = y
            while q:
                cy, cx = q.popleft()
                pix.append((cy, cx))
                if cx < minx: minx = cx
                if cx > maxx: maxx = cx
                if cy < miny: miny = cy
                if cy > maxy: maxy = cy
                for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
                    if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not seen[ny, nx]:
                        seen[ny, nx] = True
                        q.append((ny, nx))
            comps.append({"pix": pix, "bbox": (minx, miny, maxx, maxy), "size": len(pix)})
    return comps

def fill_holes(comp, h, w):
    minx, miny, maxx, maxy = comp["bbox"]
    pad = 2
    x0 = max(0, minx-pad); y0 = max(0, miny-pad); x1 = min(w-1, maxx+pad); y1 = min(h-1, maxy+pad)
    bw = x1-x0+1; bh = y1-y0+1
    m = np.zeros((bh, bw), dtype=bool)
    for (py, px) in comp["pix"]:
        m[py-y0, px-x0] = True
    out = np.zeros((bh, bw), dtype=bool)
    q = deque()
    for x in range(bw):
        for y in (0, bh-1):
            if not m[y, x] and not out[y, x]:
                out[y, x] = True; q.append((y, x))
    for y in range(bh):
        for x in (0, bw-1):
            if not m[y, x] and not out[y, x]:
                out[y, x] = True; q.append((y, x))
    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
            if 0 <= ny < bh and 0 <= nx < bw and not m[ny, nx] and not out[ny, nx]:
                out[ny, nx] = True; q.append((ny, nx))
    filled = ~out
    return (x0, y0, x1, y1), filled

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
    """If erosion breaks the filled shape into multiple big cores, split by nearest-core BFS."""
    cores_mask = erode(filled, 4)
    cores = [c for c in components(cores_mask)
             if c["size"] >= 400 and (c["bbox"][2]-c["bbox"][0]) >= 30 and (c["bbox"][3]-c["bbox"][1]) >= 20]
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
        for ny, nx in ((cy-1,cx),(cy+1,cx),(cy,cx-1),(cy,cx+1)):
            if 0 <= ny < h and 0 <= nx < w and filled[ny, nx] and label[ny, nx] < 0:
                label[ny, nx] = label[cy, cx]
                q.append((ny, nx))
    regions = []
    for i in range(len(cores)):
        reg = filled & (label == i)
        if reg.sum() >= 400:
            regions.append(reg)
    return regions if regions else [filled]

def measure(draw, text, font):
    l, t, r, b = draw.textbbox((0, 0), text, font=font, stroke_width=STROKE)
    return r - l, b - t, l, t

def wrap(draw, words, font, maxw):
    lines = []
    cur = ""
    for wd in words:
        trial = (cur + " " + wd).strip()
        tw = measure(draw, trial, font)[0] * CONDENSE
        if tw <= maxw or not cur:
            cur = trial
        else:
            lines.append(cur); cur = wd
    if cur: lines.append(cur)
    return lines

def render_line(lines, font):
    ascent, descent = font.getmetrics()
    pad = 20
    layers = []
    for ln in lines:
        advs = [font.getlength(ch) for ch in ln]
        Wc = int(sum(advs)) + pad * 2 + 12
        Hc = ascent + descent + pad * 2
        layer = Image.new("RGBA", (Wc, Hc), (0, 0, 0, 0))
        d = ImageDraw.Draw(layer)
        x = float(pad)
        baseline = pad + ascent
        jy = JITTER_Y_FRAC * font.size
        for ch, a in zip(ln, advs):
            if ch != " ":
                yj = random.uniform(-jy, jy)
                d.text((x, baseline + yj), ch, font=font, fill=(10, 8, 8, 255),
                       stroke_width=STROKE, stroke_fill=(10, 8, 8, 255), anchor="ls")
                x += a * random.uniform(1 - ADV_JITTER, 1 + ADV_JITTER)
            else:
                x += a
        alpha = np.array(layer.split()[3])
        ys, xs = np.nonzero(alpha > 30)
        if len(xs):
            layer = layer.crop((max(0, int(xs.min()) - 2), max(0, int(ys.min()) - 2),
                                min(layer.width, int(xs.max()) + 3), min(layer.height, int(ys.max()) + 3)))
        layers.append(layer)
    line_h = int(max(l.height for l in layers) * 1.18)
    blockw = max(l.width for l in layers)
    W = blockw + pad * 2 + int(line_h * SHEAR * len(lines)) + 20
    H = line_h * len(lines) + pad * 2
    base = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    for i, layer in enumerate(layers):
        x = pad + (blockw - layer.width) // 2 + 10
        y = pad + i * line_h + (line_h - layer.height) // 2
        base.alpha_composite(layer, (x, y))
    # actually condense glyphs so ink width matches the wrap measurements
    base = base.resize((max(1, int(base.width * CONDENSE)), base.height), Image.Resampling.BICUBIC)
    base = base.transform(base.size, Image.Transform.AFFINE,
                          (1, SHEAR, -SHEAR * H / 2, 0, 1, 0), resample=Image.Resampling.BICUBIC)
    return base

def main():
    inp, outp = sys.argv[1], sys.argv[2]
    lines_txt = sys.argv[3:]
    im = Image.open(inp).convert("RGB")
    arr = np.array(im).astype(np.uint8)
    h, w, _ = arr.shape
    white = (arr[:, :, 0] > 222) & (arr[:, :, 1] > 215) & (arr[:, :, 2] > 205)
    comps = components(white)
    regions = []  # each: dict(mask, x0, y0, bbox absolute)
    for c in comps:
        minx, miny, maxx, maxy = c["bbox"]
        if c["size"] < 1200: continue
        if minx <= 2 or miny <= 2 or maxx >= w-3 or maxy >= h-3:
            continue
        bw = maxx-minx; bh = maxy-miny
        if bw < 60 or bh < 40: continue
        if bw > w*0.8 or bh > h*0.5: continue
        (x0, y0, x1, y1), filled = fill_holes(c, h, w)
        for reg in split_region(filled):
            ys, xs = np.nonzero(reg)
            if len(xs) == 0: continue
            bbox = (x0 + int(xs.min()), y0 + int(ys.min()), x0 + int(xs.max()), y0 + int(ys.max()))
            regions.append({"mask": reg, "x0": x0, "y0": y0, "bbox": bbox})
    # reading order: rows by y center, then x
    regions.sort(key=lambda r: ((r["bbox"][1]+r["bbox"][3])//2, r["bbox"][0]))
    rows = []
    for r in regions:
        yc = (r["bbox"][1]+r["bbox"][3])/2
        if rows and abs(rows[-1][0] - yc) < 70:
            rows[-1][1].append(r)
        else:
            rows.append([yc, [r]])
    ordered = []
    for _, rowc in rows:
        rowc.sort(key=lambda r: r["bbox"][0])
        ordered.extend(rowc)
    print(f"detected {len(ordered)} bubble regions, {len(lines_txt)} lines")
    for i, r in enumerate(ordered):
        b = r["bbox"]; print(" ", i, b, "center", ((b[0]+b[2])//2, (b[1]+b[3])//2))
    if len(ordered) != len(lines_txt):
        print("MISMATCH — aborting"); sys.exit(2)

    out = arr.copy()
    tmpdraw = ImageDraw.Draw(Image.new("RGBA", (10, 10)))
    for reg, text in zip(ordered, lines_txt):
        x0, y0 = reg["x0"], reg["y0"]
        filled = reg["mask"]
        bh, bw = filled.shape
        region_out = out[y0:y0+bh, x0:x0+bw]
        region_out[filled] = (250, 247, 242)
        out[y0:y0+bh, x0:x0+bw] = region_out
        safe = erode(filled, 2)
        ys, xs = np.nonzero(safe)
        if len(xs) == 0:
            safe = erode(filled, 1); ys, xs = np.nonzero(safe)
        words = text.upper().split()
        chosen = None
        for fs in range(64, 8, -1):
            font = ImageFont.truetype(FONT, fs)
            maxroww = 0
            for yy in range(0, safe.shape[0], 4):
                rr = np.nonzero(safe[yy])[0]
                if len(rr) > 0:
                    maxroww = max(maxroww, int(rr.max()-rr.min()))
            availw = int(maxroww * 0.95) if maxroww else int(bw*0.7)
            wrapped = wrap(tmpdraw, words, font, availw)
            if len(wrapped) > 7: continue
            img_txt = render_line(wrapped, font)
            alpha0 = np.array(img_txt.split()[3])
            ays, axs = np.nonzero(alpha0 > 40)
            if len(axs) == 0: continue
            img_txt = img_txt.crop((int(axs.min()), int(ays.min()), int(axs.max()) + 1, int(ays.max()) + 1))
            if img_txt.height > int(bh * 0.95) or img_txt.width > bw:
                continue
            alpha = np.array(img_txt.split()[3]) > 60
            ay, ax = np.nonzero(alpha)
            if len(ax) == 0: continue
            tw = ax.max() - ax.min() + 1; th = ay.max() - ay.min() + 1
            step = max(1, len(ax) // 400)
            sample_y = ay[::step]; sample_x = ax[::step]
            minbx, minby, maxbx, maxby = reg["bbox"]
            base_centers = [(float(xs.mean()), float(ys.mean())),
                            (((minbx - x0) + (maxbx - x0)) / 2.0, ((minby - y0) + (maxby - y0)) / 2.0)]
            offsets = [(0, 0), (0, -12), (0, 12), (0, -24), (0, 24), (-10, 0), (10, 0), (-10, -12), (10, -12), (0, -36), (0, 36)]
            found = None
            for (bcx, bcy) in base_centers:
                for (dx, dy) in offsets:
                    px = int(round(bcx + dx - tw / 2 - ax.min()))
                    py = int(round(bcy + dy - th / 2 - ay.min()))
                    ok = True
                    for k in range(len(sample_x)):
                        tx = px + sample_x[k]; ty = py + sample_y[k]
                        if ty < 0 or ty >= safe.shape[0] or tx < 0 or tx >= safe.shape[1] or not safe[ty, tx]:
                            ok = False; break
                    if ok:
                        found = (px, py); break
                if found: break
            if not found:
                continue
            chosen = (img_txt, found[0], found[1])
            break
        if chosen is None:
            print("could not fit:", text); sys.exit(3)
        img_txt, px, py = chosen
        patch = np.array(img_txt)
        px0 = max(0, px); py0 = max(0, py)
        px1 = min(x0+bw, px + patch.shape[1]); py1 = min(y0+bh, py + patch.shape[0])
        sub = patch[py0-py:py1-py, px0-px:px1-px]
        a = sub[:, :, 3:4].astype(np.float32) / 255.0
        dst = out[y0+py0:y0+py1, x0+px0:x0+px1].astype(np.float32)
        out[y0+py0:y0+py1, x0+px0:x0+px1] = (sub[:, :, :3]*a + dst*(1-a)).astype(np.uint8)
        print("placed:", text[:50])
    Image.fromarray(out).save(outp)
    print("saved", outp)

if __name__ == "__main__":
    main()
