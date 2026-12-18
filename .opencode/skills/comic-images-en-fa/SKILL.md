---
name: comic-images-en-fa
description: Build English and Persian (fa) comic-style section images and share cards for the omidshabab.com sites (website, workshop, waitlist, scorecard, magnet): approved Persian dialogues, self-contained English prompt docs, Gemini generation via ego-browser, bubble re-lettering and edge cropping, Persian .fa.webp overlays in Estedad, locale-aware image wiring, English-only OG share cards, verification and commit. Use whenever the user asks to create or update comic images, comic prompts, Persian comic versions (.fa.webp), re-letter or crop generated comic pages, make a comic OG card, or wire locale-aware section images in any of these repos.
---

# Comic images — English + Persian

Every image slot on these sites carries one standalone multi-panel comic page in which the Builder (Omid, with his real face) and the Founder (the locked dark-bob reference woman) talk. The English page is generated first, cleaned up in code, approved by the user, and only then gets a Persian sibling (`.fa.webp`) with Persian bubbles set in Estedad. OG share cards stay English-only and are shared by both locales.

Everything here was learned building the sets in `website`, `workshop`, `waitlist`, `scorecard` and `magnet`. Follow the stages in order.

## Pipeline (never reorder)

1. Persian dialogues in `comic-dialogues-fa.md` → **Gate 1: user approves the Persian lines**
2. English prompt docs in `<repo>/docs/comic-prompts/`
3. English images generated in Gemini (via ego-browser)
4. **Re-letter bubbles (`reletter.py`) + crop edges and size (`crop-edges.py`)** → final English `.webp` (OG stays `.png`) → **Gate 2: user approves the English images**
5. Persian `.fa.webp` overlays with the approved lines (`fa-bubbles.py`)
6. Locale wiring (`locale-images-codemod.py`) + English-only OG metadata
7. Verification (`tsc`, browser FA + EN, OG meta, copy greps, `TASKS.md`)
8. **Gate 3: explicit user confirmation → commit and push**

If the user approves the dialogues and images, that approval covers only those outputs; never push without Gate 3.

## Non-negotiable rules

- **No new translation.** Approved lines from `comic-dialogues-fa.md` are used verbatim. If a line does not fit, split it across extra bubbles, never reword it.
- **OG cards are English only**, shared by both locales. Never create a `.fa` OG; delete any `.fa` OG found. OG `openGraph.images`/`twitter.images` point at the same static English PNG for FA and EN.
- **`crop-edges.py` is mandatory after Gemini.** Raw Gemini pages are never shipped and never approved as final; re-letter, then crop edges + resize to the final size, then show the result to the user.
- **Route ownership.** `waitlist` `/ai-agent-course/*` and `/confirmation/*` are the course waitlist — never overwrite them. The paid workshop lives only under `/paid-workshop/*`. Free workshop copy never mentions paid; paid never mentions free; magnet never mentions the course. Never repurpose an existing route for new copy; add a route or namespace.
- **Never ship a half-translated set.** Either every slot has a `.fa.webp` or the section keeps the English one.
- **Do not touch** webhooks, `~/Documents/dastyare.social` originals, or Docker. Commit and push only the approved files, as `Omid Shabab <100057185+omidshabab@users.noreply.github.com>`, to `main` (Vercel auto-deploys).
- **No numbers invented:** no price, date, duration, capacity or page count in dialogues or prompts unless the settled copy of that page says so.
- Two references only on every Gemini prompt: Omid's profile photo (`~/Documents/profile_images/profile_image.png`) and the Founder crop (`~/Documents/Default Project/shots/web/gen/founder-ref-a.png`). Attach nothing else; fresh chat per image; switch Google account inside the same profile on daily limit.

## Bundled files

- `references/comic-prompt-system.md` — exact base text, character blocks, LETTERING clause, slot document template, OG template, review pass.
- `references/fa-dialogue-rules.md` — `comic-dialogues-fa.md` format, colloquial Persian rules, banned characters/terms, count rules.
- `references/site-map.md` — per-repo pages, slots, filenames, sizes, OG wiring, dev ports, namespaces.
- `scripts/gen-slot.sh` — generate one English page in Gemini from a prompt doc.
- `scripts/reletter.py` — erase Gemini bubbles and re-render English lines in Comic Neue Bold italic-sheared at `assets/ComicNeue-Bold.ttf`.
- `scripts/crop-edges.py` — edge crop (10px paper margin) + final resize → WEBP q90 (and PNG for OG with `--png`).
- `scripts/fa-bubbles.py` — erase English bubbles and render Persian lines in Estedad Regular, via manifest or single image.
- `scripts/locale-images-codemod.py` — add `useLocale()` and `locale === "fa" ? "*.fa.webp" : "*.webp"` sources under `<repo>/src`.
- `assets/ComicNeue-Bold.ttf`, `assets/ComicNeue-BoldItalic.ttf` — re-lettering fonts.

Paths are relative to the repo root containing `.opencode/skills/comic-images-en-fa/` unless noted. Shared working files (raw generations, manifests, `comic-dialogues-fa.md`) live in `~/Documents/Default Project/shots/`; `COMIC_GEN_DIR` overrides the generated-output folder (default `~/Documents/Default Project/shots/web/gen`).

---

## Stage 0 — Scope and slots

1. Decide which page and slots get an image; check the slot table in `references/site-map.md` and the page's existing prompt doc.
2. One image per slot, never merged. v1 and v2 share one image set. Sections with no image slot (social proof, FAQ, how it works, tables, footers, final CTA on some pages) are not generated.
3. Ratios: section images **3:4 (896×1200)**; scorecard results **1:1 (1024×1024)**; OG share cards **1200×626 PNG**. (Other ratios — 502:262 featured banners, 4:1 profile banner, 1:1 profile picture — only when explicitly requested, see `references/comic-prompt-system.md`.)
4. Confirm the route ownership above. New copy goes to a new route or a new translation namespace.

## Stage 1 — Persian dialogues (Gate 1: user approval)

Write or edit the page section in `~/Documents/Default Project/comic-dialogues-fa.md` following `references/fa-dialogue-rules.md`:

- `## page name`, slots `### ۱. نام — N پنل`, lines `**زن** — «…»` / `**مرد** — «…»` in bubble reading order.
- Written from scratch in colloquial Persian (not translated from English), short spoken lines, cast «زن» (Founder) / «مرد» (Builder); lines never repeat page copy or another slot.
- Bubble counts 3–6 per slot, panel counts 3–5 and never exceeding bubble count (one panel may carry two bubbles); counts vary across the page and match the heading; OG share cards 2–4 lines.
- Respect all banned characters/terms in `references/fa-dialogue-rules.md`.
- Website dialogues are timeless: never say «هنوز منتشر نشده» / «هنوز نه» inside bubbles.
- Update `~/Documents/Default Project/TASKS.md`.

**Gate 1:** show the new/edited dialogues to the user and wait for explicit approval. Do not write prompt docs or generate images from unapproved lines.

## Stage 2 — English prompt docs

Work from the approved Persian lines and write/rebuild `<repo>/docs/comic-prompts/<page>.md`. Use the template and exact base text in `references/comic-prompt-system.md`.

- Files: `landing.md`, `confirmation.md`, `results.md`, `og.md`; `waitlist` additionally has `course-landing.md` + `course-og.md`; `website` has `home.md`.
- Doc intro: image count, slot list, no-image slots; the exact-two-references rule; fresh chat per image; all bubble text model-generated, never added by hand; facts that must not be invented; the heading of the matching section in `comic-dialogues-fa.md`; the panel/bubble count list.
- Each slot: `## N. Slot — N panels — pattern: question-first|complaint-first|news-first` with `**Setting:**`, `**Layout:**`, `**Pattern:**`, `**Ratio:**`, `**Emotional turn:**`, `**Panels:**`, `**Dialogue:**` (English rendering of the approved FA lines, `Founder:` / `Builder:`), `**Prompt:**`.
- Every prompt self-contained: full base text + LETTERING italic clause + CHARACTER 1 Builder + CHARACTER 2 Founder + RENDERING NOTE + aspect/bleed/grounding/trapezoid-panel paragraph + `Attached references: Image 1 … Image 2 …` + layout + numbered `Panel n (shot): …` + numbered speech-bubble list with `Founder (woman) says:` / `Builder (man) says:` and exact English lines + FINAL CHECK clause.
- Rotate openers, vary settings and layouts across a page, never reuse a setting within a page, no in-scene text, no banned metaphor props (corkboards, sticky notes, tangled rope/cord), no story arc across images.
- OG doc: 1200×626, left comic block ~63%, right panel ~33% its own bordered rectangle left flat/plain/empty (headline, arrow, CTA added later), no date/price/duration.
- Review pass at the end of `references/comic-prompt-system.md` before generating.

## Stage 3 — English generation (Gemini)

Generate one image per run:

```bash
cd <repo>
.opencode/skills/comic-images-en-fa/scripts/gen-slot.sh docs/comic-prompts/landing.md 1 hero
# -> $COMIC_GEN_DIR/hero.png  (raw Gemini output)
```

- Uses `ego-browser nodejs` (ego-lite Default profile → gemini.google.com), fresh chat per image, attaches only `BUILDER_REF` + `FOUNDER_REF`.
- On Gemini daily limit: switch Google account inside the same profile and rerun the failed slot. Retry only the failed slot.
- Inspect each raw image: Builder matches Omid's face, Founder matches the locked crop, panels/bubbles carry only the prompt's English text, no in-scene text.

## Stage 4 — Re-letter, crop edges, final English images (Gate 2: user approval)

1. **Re-letter** each raw page in bubble reading order (never trust Gemini's lettering):

```bash
python3 .opencode/skills/comic-images-en-fa/scripts/reletter.py \
  "$COMIC_GEN_DIR/hero.png" "$COMIC_GEN_DIR/hero-relettered.png" \
  "line 1" "line 2" "line 3" "line 4"
```

   Detection order is top-to-bottom rows, left-to-right. `reletter.py` erases each bubble and renders the line UPPERCASE in Comic Neue Bold with shear 0.16, condense 0.90, stroke and per-letter baseline jitter.

2. **Crop edges and size** (always, right after re-lettering):

```bash
# 3:4 section image -> $COMIC_GEN_DIR/<out>-cropped.png + <out>.webp (896x1200, WEBP q90)
python3 .opencode/skills/comic-images-en-fa/scripts/crop-edges.py hero-relettered.png hero

# 1:1 scorecard result -> 1024x1024
python3 .opencode/skills/comic-images-en-fa/scripts/crop-edges.py five-vitals-relettered.png five-vitals --final 1024x1024

# 1200x626 OG card -> PNG (also writes .webp; ship the .png)
python3 .opencode/skills/comic-images-en-fa/scripts/crop-edges.py og-relettered.png og-comic --final 1200x626 --png
```

   `crop-edges.py` samples the corner paper colour, finds the ink bbox, keeps a 10px paper margin, saves `<out>-cropped.png`, resizes to the final size and saves `<out>.webp` (q90) — plus `<out>.png` with `--png`.

3. Copy finals into `<repo>/public/images/sections/` with the names in `references/site-map.md` (e.g. `hero.webp`, `benefit-block-num-1.webp`; OG to `<repo>/public/og.png` / `course-og.png`).
4. If needed for review, build a contact sheet (`node ~/Documents/Default Project/shots/sheet.cjs <prefix> <count> <cols> <out.png>`).

**Gate 2:** show the user the cropped English images (or contact sheet / running page) and wait for explicit approval before Persian overlays and wiring. If the user asks for changes, regenerate the affected slot from Stage 3.

## Stage 5 — Persian images (`.fa.webp`)

Same scene and layout as the approved English page; only bubble text becomes Persian. Use the approved lines as-is.

1. Write/extend the manifest `~/Documents/Default Project/shots/fa-manifest-<repo>.json`:

```json
{"items": [
  {"image": "/abs/path/<repo>/public/images/sections/hero.webp",
   "out":   "/abs/path/<repo>/public/images/sections/hero.fa.webp",
   "lines": ["خط اول", "خط دوم", "…"]}
]}
```

   - One line per bubble in reading order. Item key `bubbles` (optional, `[[x0,y0,x1,y1], …]`, absolute pixels in the English image) overrides detection when the detector miscounts.
2. Check detection first if needed: `python3 .opencode/skills/comic-images-en-fa/scripts/fa-bubbles.py --image <en.webp> --detect` prints bubble bboxes. If the count does not match the lines, identify the correct balloons from the bboxes and add `bubbles` to the manifest item.
3. Render:

```bash
python3 .opencode/skills/comic-images-en-fa/scripts/fa-bubbles.py --manifest ~/Documents/Default\ Project/shots/fa-manifest-<repo>.json
```

   It detects bright enclosed bubbles, erases the English text, and renders Estedad Regular (shaped RTL, centered), with a two-pass size fit capped at 1.35× the smallest fitted size, `PAD_FRAC 0.09`, `LEADING 1.12`, `TRACK 0.975`, max 9 lines, ink `rgb(28,20,16)`, WEBP q92.
4. Output goes next to the English file as `<name>.fa.webp`. If a line is too long, split it across two bubbles (manifest `lines` + `bubbles` override) — never reword.
5. Re-check visually: every bubble legible, Persian shaped and right-aligned, text centered in the balloon, no clipped tails.
6. **OG: never** create `.fa` OG files. If any `og.fa.png` / `course-og.fa.png` / `*.fa.png` exists, delete it.

## Stage 6 — Locale wiring and OG metadata

Run the codemod from the repo root (idempotent; `--root` defaults to `~/Documents/omidshabab.com`, `--repo` is repeatable):

```bash
python3 .opencode/skills/comic-images-en-fa/scripts/locale-images-codemod.py --repo <repo>
```

It adds `useLocale` to the `next-intl` import, `const locale = useLocale();` after `const t = useTranslations(...);`, and rewrites section `src` to:

```tsx
src={locale === "fa" ? "/images/sections/<name>.fa.webp" : "/images/sections/<name>.webp"}
```

Then check every component that shows a section image (codemod only catches `/images/sections/...` literals and template literals):

- Keep `width`/`height` matching the real size (896×1200 for 3:4, 1024×1024 for scorecard results / 1:1 slots) and existing aspect classes.
- OG metadata (all set in the repo root layout or route layout):
  - `openGraph.images`: `{ url: "/og.png", width: 1200, height: 626, type: "image/png" }`; `twitter.images: ["/og.png"]` with `summary_large_image`.
  - `waitlist`: `/ai-agent-course/*` uses `/course-og.png` (separate route layout/metadata); `/paid-workshop/*` and paid confirmation use `/og.png` via root layout.
  - Never switch the OG image by locale.
  - `website` has no comic OG yet — it still uses `/profile-image.png` (1024×1024) unless the user asks for a website comic OG.
- No language switcher. Locale comes from `?lang=fa|en` (or `?locale=`), `NEXT_LOCALE` cookie, auto-detection.

## Stage 7 — Verification

1. `npx tsc --noEmit` in every touched repo.
2. Dev servers (start one per repo if not running; they may cache translations — restart if stale): scorecard **6102**, waitlist **6103**, website **6104**, workshop **6105**, magnet **6106**.
3. In the browser check **both FA and EN** on every touched route:
   - FA images resolve to `/images/sections/*.fa.webp` and load (`naturalWidth > 0`); EN resolves to `/images/sections/*.webp`.
   - Aspect ratio/layout unchanged, no horizontal overflow, no console errors.
   - `og:image` and `twitter:image` are the same English card on both locales and return HTTP 200.
4. Grep the touched copy/dialogues for banned characters and terms (`references/fa-dialogue-rules.md`), confirm panel/bubble counts match between `comic-dialogues-fa.md` and the prompt doc, and confirm every slot has both files.
5. Update `~/Documents/Default Project/TASKS.md` with what changed (tick only what is committed; nothing is done until committed and pushed).

## Stage 8 — Commit and push (Gate 3)

**Gate 3:** ask the user to confirm the commit before committing/pushing.

- Stage only the approved files. Do not sweep unrelated work.
- Commit message: short, imperative, matches the repo history (e.g. "Add Persian comic images with locale-aware sources", "Add comic image skill").
- Author/committer: `Omid Shabab <100057185+omidshabab@users.noreply.github.com>`.
- Push to `main`; Vercel auto-deploys.
- Report the commit hash per repo.

## Quick failure notes

- **Bubble count mismatch** (`detected N bubbles but got M lines`): inspect `--detect` bboxes, fix speaker/reading order or add `bubbles` override. Never hand-add bubbles to an image.
- **`fa-bubbles.py` could not fit**: the line is too long for that balloon — split the approved line at a natural phrase boundary into two bubbles.
- **`reletter.py` MISMATCH / could not fit**: same — count the visible bubbles in reading order and ensure line wrapping fits; shorten by splitting at a natural boundary only with user-approved text.
- **Gemini wraps the prompt or changes wording**: prompt docs carry the exact text; reject the generation and rerun the slot rather than patching the image by hand.
- **`next dev` on a fresh translation JSON shows raw keys**: restart the dev server for that repo.
- **`.fa` OG file exists**: delete it. OG is English only.
