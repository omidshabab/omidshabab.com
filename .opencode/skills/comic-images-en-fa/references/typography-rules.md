# Typography rules — English italic lettering and Persian text

Two separate typography systems meet in this skill: **English comic lettering** (italic, slanted, all caps) inside the generated pages, and **Persian text** (Estedad 7, RTL, connected letters, tighter tracking) in the `.fa.webp` overlays and on the sites. Each has exact rules and exact failure modes. Check this file at Stage 2 (prompt docs), Stage 4 (English re-letter), Stage 5 (Persian overlays) and Stage 6 (site wiring).

---

## Part A — English comic lettering (exact italic rules)

### The exact font

- **Comic Neue Bold** — `assets/ComicNeue-Bold.ttf` (family `Comic Neue`, style `Bold`). It is the only font used for English bubble lettering.
- `assets/ComicNeue-BoldItalic.ttf` is the true italic sibling, bundled for reference. The renderer does **not** switch fonts: it takes Comic Neue Bold and applies a synthetic right shear of **0.16** (≈9°) so the slant matches the italic face while keeping the heavier comic weight.
- Everything is rendered **UPPERCASE** at draw time.

### Exact `reletter.py` constants (do not tweak without the user)

| Constant | Value | Meaning |
|---|---|---|
| `FONT` | `assets/ComicNeue-Bold.ttf` | Comic Neue Bold |
| `SHEAR` | `0.16` | rightward italic slant (affine transform on the whole text block) |
| `CONDENSE` | `0.90` | horizontal condensation |
| `STROKE` | `1` | ink outline in the same ink colour |
| `JITTER_Y_FRAC` | `0.07` | per-letter baseline bounce (±0.07 em) |
| `ADV_JITTER` | `0.03` | per-letter advance wobble (±3%) |
| `random.seed` | `7` | deterministic layout |
| ink | `(10, 8, 8)` | near-black lettering on the erased cream bubble |

`reletter.py` erases each detected bubble to the paper cream, wraps the line inside the eroded interior mask, finds the largest font size that fits (max 7 lines, starting at 64 px), then draws letters one by one with jitter, condenses the block and shears it right. Output is written to the path you pass; `crop-edges.py` comes after it.

### Two layers of defence — both are mandatory

1. **Prompt layer (Stage 2).** Every prompt block must contain, verbatim:
   - the base sentence `Bold, chunky Marvel-style comic typography for speech bubbles.`,
   - the full `LETTERING (mandatory, most important):` italic clause from `references/comic-prompt-system.md` (15–20° right lean, chunky uneven brush strokes, bouncing baselines, "The italic slant must be obvious on EVERY word in EVERY bubble. If any word stands upright or vertical, the image is wrong. Never upright text, never a clean digital sans-serif (no Helvetica, Arial, Oswald, Roboto or Futura), never thin uniform type, never tall architectural caps."),
   - the `(FINAL CHECK before drawing: every letter italic-slanted to the right, leaning forward — no upright words anywhere)` tail on the numbered speech-bubble list.
2. **Code layer (Stage 4).** Never trust Gemini's lettering, even when the clause is present. Run `reletter.py` on **every** generated English image before `crop-edges.py`, and only then show the image for Gate 2.

### Mistakes made before — do not repeat them

- Shipping or approving a raw Gemini image whose bubbles are upright, half-upright, or mixed italic/upright.
- Accepting Gemini's clean sans-serif, thin uniform, glassy tall-caps or non-Marvel lettering because the rest of the picture looked good. If any bubble's lettering is wrong, the image is not approved — re-letter (and regenerate if the bubbles themselves are broken).
- Writing a prompt without the `LETTERING` clause, with a shortened version of it, or omitting the Marvel typography sentence. Every slot in every prompt doc carries the full clause; the review pass checks it.
- Rendering English bubbles in Pally, a UI sans, or Pillow's default bitmap font — English comic lettering is always Comic Neue Bold, sheared, condensed, uppercase, jittered, per `reletter.py`.
- Lowercase or title-case bubble text (it is UPPERCASE), or clean aligned baselines (the baseline jitter is part of the look).
- Adding or fixing bubble text by hand in an image editor or by overlaying HTML/SVG text on the comic; all lettering comes from `reletter.py` (or, for Persian, `fa-bubbles.py`).
- Cropping/resizing before re-lettering (re-letter the full raw Gemini PNG, then crop).
- Swapping the font, shear, condense or stroke values "to look better" without asking.

### Check after re-lettering

- Every bubble is UPPERCASE, slanted to the right, chunky and legible; no upright word anywhere in a bubble.
- No leftover fragments of Gemini's original lettering inside any bubble (erased cleanly).
- Text is centred inside the balloon body (tail excluded), not touching the outline or tail.
- Line order matches the prompt doc order (top-to-bottom rows, left-to-right).

---

## Part B — Persian `.fa.webp` bubbles (exact font and text rules)

### The exact font

- **Estedad 7 (FD build) Regular** — `<repo>/src/assets/fonts/fa/Estedad/Estedad-Regular.ttf` (family `Estedad`, style `Regular`; every one of the five repos has the same file).
- `fa-bubbles.py` defaults to the current repo's copy (`Path(__file__).resolve().parents[4] / "src/assets/fonts/fa/Estedad/Estedad-Regular.ttf"`); `--font` is only for an explicit override.
- Never Pally, never a system/Arial fallback, never another Estedad weight or another Arabic/Persian font.

### Shaping and layout — exact constants (handled by `fa-bubbles.py`)

- Each line is reshaped with `arabic_reshaper` (`delete_harakat: False`, `support_ligatures: True`) and reordered with `bidi.algorithm.get_display` before drawing. Raw unshaped Persian draws disconnected, left-to-right letters — never draw Persian without this pass.
- Direction RTL; text block **centred** inside the balloon body (tail excluded), measured against the eroded interior mask so it never crosses the outline.
- Ink `rgb(28, 20, 16, 255)`; `PAD_FRAC 0.09` (minimum 5 px gap to the outline); `LEADING 1.12` (tight line advance); `TRACK 0.975` (slightly condensed, tighter tracking — the "negative tracking" Persian look); `MAX_LINES 9`.
- Size fit is two-pass with a **1.35× cap** on the smallest fitting size, so a short line does not balloon out to fill the whole bubble.
- Output: `<name>.fa.webp` beside the English `<name>.webp`, WEBP quality 92.

### Persian text rules

- **Approved lines verbatim.** The `lines` in the manifest come straight from `comic-dialogues-fa.md` (and the `fa-dialogues.json` map). No rewording, no re-translation, no "cleaning up". If a line cannot fit, split it at a natural phrase boundary into an extra bubble (extra entry in `lines` + matching `bubbles` override).
- **Colloquial Persian only** (محاوره), never کتابی. Cast is **زن** = Founder (the woman in the scene), **مرد** = Builder (the man); keep the bubble order of the manifest equal to the English page's order — don't reorder speakers.
- **Persian digits** `۰۱۲۳۴۵۶۷۸۹` for every number in FA text — never Latin `0-9` inside a Persian sentence; Jalali month names for dates (فروردین …), no Gregorian.
- **ZWNJ (نیم‌فاصله, U+200C) preserved.** «می‌سازم», «بنویس», «همین‌جا», «تایپ‌اسکریپت» keep their half-space; never replace it with a normal space, never delete it, and never fake it with a space inside a word. Estedad draws ZWNJ correctly.
- **No extra letter-spacing on Persian.** Keep `TRACK 0.975`; positive tracking visually breaks Persian letter joins. Never apply `text-transform: uppercase` or Latinisation to Persian, never write Persian in Finglish.
- **Banned characters/terms** — see `references/fa-dialogue-rules.md`: no `:` `·` `-` `؛` in bubble lines (em dash `—` only, and only where approved), no invented price/date/duration/capacity/page-count, no `omidshabab.com`, email only `omidshabab.founder@gmail.com`, no standalone «تایپ», no Dastyare Social, no «خودآموخته»/«ایجنت اصلی»; «لیزا ای آی» and «هوش بزرگ». Latin only for accepted technical terms (e.g. `AI`).
- **OG share cards never get Persian bubbles.** They stay English-only (Part A) and are shared by both locales; never create a `.fa` OG file.

### Mistakes made before — Persian edition — do not repeat them

- Drawing Persian before reshaping/bidi (disconnected or reversed letters).
- Letting Pally or a system fallback render Persian (wrong shapes, Latin digits); Persian always comes from Estedad 7.
- Wide or default tracking on Persian (letters separate or spaces vanish) — keep `TRACK 0.975` and tight leading `1.12`.
- Losing ZWNJ or turning it into a space.
- Leaving Latin digits in FA text.
- Rewording a line to make it fit instead of splitting it across bubbles.
- Hand-editing `.fa.webp` pixels or adding Persian text outside `fa-bubbles.py`.
- Creating a Persian OG card.

### Check after rendering each `.fa.webp`

- Every bubble has its approved line, in the manifest order; counts match.
- Letters connected and correctly shaped, reading right-to-left; ZWNJ words look right.
- Text centred in the balloon, no overflow, no clipped descenders or tails.
- Persian digits; no banned characters.
- Run `--detect` if a count looks off; use the `bubbles` override, never guess.

---

## Part C — Site typography after wiring (all five repos)

`src/lib/fonts.ts` and `src/styles/globals.css` are the same in `website`, `workshop`, `waitlist`, `scorecard` and `magnet`. Do not regress these rules when editing pages:

- **English font:** Pally Regular, `src/assets/fonts/en/Pally/Pally-Regular.ttf` → CSS var `--font-english`; Unicode range limited to Latin and punctuation so it can never draw Persian.
- **Persian font:** Estedad 7 (FD build) Regular → `--font-persian`; its range includes `U+0020`, `U+00A0`, the Arabic-script blocks and ZWNJ/ZWJ **on purpose** — the Persian word space must come from Estedad (0.2em); Pally's space (0.13em) glues Persian words together.
- Both are loaded with `next/font/local` and `adjustFontFallback: false` (the automatic Arial fallback claims every codepoint and hijacks Persian before Estedad is reached).
- `<body>` gets `LangFont(locale)` = both font variables; `html[lang="fa"] body` puts `var(--font-persian)` first, then `var(--font-english)`. Latin words inside Persian copy still render in Pally because Estedad only claims Arabic-script ranges.
- `LangDir(locale)` sets `<html dir="rtl">` for `fa`.
- **Tracking:** body class `antialiased tracking-tighter` on every locale; `html[lang="fa"] body { letter-spacing: -0.02em; }` keeps negative letter-spacing on Persian; `word-spacing: 0.09em` on `html[lang="fa"] body, button, input, textarea, select` (wider Persian word space, repeated on form controls because the UA stylesheet resets `word-spacing` on them).
- **Copy:** FA strings use Persian digits and ZWNJ; EN strings use Latin. No language switcher — locale comes from `?lang=fa|en` (or `?locale=`), the `NEXT_LOCALE` cookie and auto-detection.
- Never add an `Arial`/system font before Estedad for Persian, never override the `word-spacing` rule, never drop the `html[lang="fa"]` selectors.

**Browser check (Stage 7):** on `?lang=fa` pages the computed `font-family` starts with the Estedad variable and `letter-spacing` is `-0.02em` with `word-spacing: 0.09em`; on `?lang=en` it starts with Pally; Persian letters are connected and digits are Persian.
