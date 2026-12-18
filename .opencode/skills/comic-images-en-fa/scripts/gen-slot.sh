#!/bin/zsh
# Generate ONE English comic page in Gemini (through ego-browser) from a prompt doc.
#
# usage: gen-slot.sh <doc.md> <slot-number> <output-basename> [space] [page]
#   e.g. gen-slot.sh docs/comic-prompts/landing.md 1 hero
#        gen-slot.sh docs/comic-prompts/og.md 1 og-comic          (rename after)
#
# Reads the `## <n>. ...` slot, takes its `**Prompt:**` block, opens a FRESH chat
# on gemini.google.com, attaches exactly the two face references, sends the prompt
# and writes the raw PNG to $COMIC_GEN_DIR (default:
# ~/Documents/Default Project/shots/web/gen).
#
# Before running:
#   - ego-browser (ego-lite) Default profile is logged into gemini.google.com
#   - BUILDER_REF (default ~/Documents/profile_images/profile_image.png)
#   - FOUNDER_REF (default ~/Documents/Default Project/shots/web/gen/founder-ref-a.png)
#   - prompt doc follows references/comic-prompt-system.md
# If Gemini hits its daily limit, switch Google account inside the same profile
# (account switcher) and rerun; never attach more than these two references.
set -e
DOC="${1:?usage: gen-slot.sh <doc.md> <slot> <out-basename> [space] [page]}"
N="${2:?slot number}"
OUT="${3:?output basename}"
SPACE="${4:-comic images}"
PAGE="${5:-p1}"
BUILDER_REF="${BUILDER_REF:-$HOME/Documents/profile_images/profile_image.png}"
FOUNDER_REF="${FOUNDER_REF:-$HOME/Documents/Default Project/shots/web/gen/founder-ref-a.png}"
OUT_DIR="${COMIC_GEN_DIR:-$HOME/Documents/Default Project/shots/web/gen}"
JS="$(mktemp -t gen-slot).mjs"

python3 - "$JS" "$DOC" "$N" "$OUT" "$SPACE" "$PAGE" "$BUILDER_REF" "$FOUNDER_REF" "$OUT_DIR" <<'PY'
import json, sys
js, doc, n, out, space, page, builder, founder, outdir = sys.argv[1:10]
cfg = {"doc": doc, "n": n, "out": out, "space": space, "page": page,
       "builder": builder, "founder": founder, "outdir": outdir}
print("const args = " + json.dumps(cfg) + ";", file=open(js, "w"))
PY

cat >> "$JS" <<'EOF'
import fs from "node:fs";
const n = args.n;
const outName = args.out + ".png";
const md = fs.readFileSync(args.doc, "utf8");
const parts = md.split(new RegExp("\\n## " + n + "\\. "));
if (parts.length < 2) { console.log("slot " + n + " not found in " + args.doc); process.exit(1); }
const slot = parts[1].split(/\n---/)[0];
const prompt = slot.split("**Prompt:**")[1].trim().split("\n").map(l => l.replace(/^>\s?/, "")).join("\n").trim();
if (!prompt.includes('CHARACTER 1 — "Builder"') || prompt.length < 2000) { console.log("prompt extraction failed"); process.exit(1); }
console.log("prompt chars", prompt.length);
const entry = (await listTaskSpaces()).find((s) => s.name === args.space);
const task = !entry ? await createTaskSpace(args.space) : await useTaskSpace(args.space);
const page = task.page(args.page);
try { await page.click('loc=css:a[aria-label="New chat"]', { timeout: 3000 }); } catch (e) { const u = ((await page.url()).match(/\/u\/\d+\//) || [""])[0]; await page.goto("https://gemini.google.com" + u + "app"); }
await page.waitForTimeout(1500);
const chooserPromise = page.waitForFileChooser({ timeout: 10000 });
await page.click('loc=css:button[aria-label="Upload & tools"]');
await page.click('loc=role:menuitem[name*="Upload files"]');
const chooser = await chooserPromise;
await chooser.setFiles([args.builder, args.founder]);
await page.waitForFunction(() => document.querySelectorAll('button[aria-label="Remove attachment"]').length >= 2 && !document.querySelector('[aria-label="Loading image"]'), undefined, { timeout: 90000 });
await page.fill('loc=role:textbox[name="Enter a prompt for Gemini"]', prompt);
await page.click('loc=css:button[aria-label="Send message"]');
await page.waitForFunction(() => {
  const all = [...document.querySelectorAll('img')].filter(i => i.src.startsWith('blob:'));
  const gen = all.some(i => !(i.naturalWidth === 896 && i.naturalHeight === 896) && !(i.naturalWidth === 400 && i.naturalHeight === 400) && !(i.naturalWidth === 350 && i.naturalHeight === 205) && i.naturalWidth > 500);
  const t = document.body.innerText.toLowerCase();
  return gen || t.includes("limit reached") || t.includes("can't create images") || t.includes("try again later") || t.includes("daily limit");
}, undefined, { timeout: 240000 });
await page.waitForTimeout(1500);
const res = await page.evaluate(() => {
  const imgs = [...document.querySelectorAll('img')].filter(i => i.src.startsWith('blob:') && !(i.naturalWidth === 896 && i.naturalHeight === 896) && !(i.naturalWidth === 400 && i.naturalHeight === 400) && !(i.naturalWidth === 350 && i.naturalHeight === 205));
  const img = imgs[imgs.length - 1];
  if (!img) return { err: 'no generated image', text: document.body.innerText.slice(-500) };
  const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
  c.getContext('2d').drawImage(img, 0, 0);
  return { w: c.width, h: c.height, data: c.toDataURL('image/png') };
});
if (res.err) { console.log(JSON.stringify(res)); process.exit(1); }
const out = args.outdir + "/" + outName;
fs.writeFileSync(out, Buffer.from(res.data.split(',')[1], "base64"));
console.log(JSON.stringify({ out, w: res.w, h: res.h }));
EOF

ego-browser nodejs < "$JS"
rm -f "$JS"
