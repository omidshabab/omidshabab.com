# Site map

Repos live in `~/Documents/omidshabab.com/`. All deploy to Vercel from `main`; push only after Gate 3.

| Repo | Domain | Dev port | OG card | OG file(s) |
|---|---|---|---|---|
| `website` | omidshabab.com/website | 6104 | no comic OG yet — `/profile-image.png` (1024×1024) | `public/profile-image.png` |
| `workshop` | workshop.omidshabab.com | 6105 | shared free + paid card | `public/og.png` |
| `waitlist` | waitlist.omidshabab.com | 6103 | waitlist card + course card | `public/og.png`, `public/course-og.png` (1200×626 PNG, English only) |
| `scorecard` | quiz.omidshabab.com | 6102 | scorecard card | `public/og.png` |
| `magnet` | magnet.omidshabab.com | 6106 | magnet card | `public/og.png` |

## Files and slots

Section images are `3:4` `896×1200` WEBP (scorecard results are `1:1` `1024×1024`), stored in `public/images/sections/` with the English name `<name>.webp` and the Persian sibling `<name>.fa.webp`.

### website — `docs/comic-prompts/home.md` (`/`)

5 slots. No image slot on the trust line, agents bench, audience, timeline, how it works, FAQ or final CTA.

| Slot | Section / filename | Panels / bubbles |
|---|---|---|
| Hero | `home-hero.webp` (hero.tsx) | 4 / 4 |
| What I'm Building | `home-problem.webp` (what-im-building.tsx) | 5 / 5 |
| Outcome 1 — Work, Not a Demo | `home-value-1.webp` (three-dream-outcome-blocks.tsx) | 3 / 4 |
| Outcome 2 — One Big Agent, Many Specialists | `home-value-2.webp` | 4 / 6 |
| Outcome 3 — Real Work, Not a Chat Reply | `home-value-3.webp` | 5 / 6 |

Dialogue section: «وب‌سایت — صفحه اصلی». Timeless bubbles (no launch status).

### workshop — `/` (free session)

`docs/comic-prompts/landing.md` — 7 slots: `hero`, `problem`, `benefit-block-num-1`, `benefit-block-num-2`, `benefit-block-num-3`, `meet-the-host`, `final-cta` (`.webp` + `.fa.webp`). Free-session copy only.
`docs/comic-prompts/confirmation.md` — 2 cross-promotes: `scorecard-cross-promote.webp` (3:4, 896×1200) and `magnet-cross-promote.webp` (1:1, 1024×1024) on `/confirmation/v1|v2`.
`docs/comic-prompts/og.md` — `public/og.png`, shared by free session and paid waitlist; carries no date, price or length.

### waitlist — `/paid-workshop/*` (paid workshop) and `/ai-agent-course/*` + `/confirmation/*` (course waitlist)

- `/paid-workshop/v1|v2` — `docs/comic-prompts/landing.md` (7 slots, same base names as workshop: `hero`, `problem`, `benefit-block-num-1..3`, `meet-the-host`, `final-cta`).
- paid confirmation — `docs/comic-prompts/confirmation.md` (2 slots: `scorecard-cross-promote` 3:4, `magnet-cross-promote` 1:1).
- `/ai-agent-course/v1|v2` — `docs/comic-prompts/course-landing.md` (6 slots: `course-hero`, `course-problem`, `course-outcome-1`, `course-outcome-2`, `course-outcome-3`, `course-host`), all 3:4; 4/5/3/4/5/3 panels, 4/5/4/6/6/4 bubbles. No slot on why this course, how it works, FAQ or final CTA.
- course share card — `docs/comic-prompts/course-og.md` → `public/course-og.png`, 1200×626, English only, wired in the `/ai-agent-course` layout for both locales.
- waitlist share card — `docs/comic-prompts/og.md` → `public/og.png` (waitlist page itself has no section images).

Route ownership: `/ai-agent-course/*` and `/confirmation/*` belong to the course waitlist — never overwrite them with paid-workshop copy. Paid workshop pages live only under `/paid-workshop/*`; their OG is `/og.png` via the root layout. Never mix free/paid/course/magnet copy across pages.

### scorecard — `/v1|/v2` (developer and founder pages share the same images)

- `docs/comic-prompts/landing.md` — 7 slots: `hero`, `problem`, `benefit-block-num-1..3` (both pages), `meet-the-host`, `final-cta` (founder page only). Shared 5 images are written at demo-vs-real-user level.
- `docs/comic-prompts/results.md` — 8 slots: `five-vitals` (1:1), `vitals-breakdown` (1:1), `overall-flatlining` (1:1), `overall-unstable` (1:1), `overall-stabilizing` (1:1), `overall-compounding` (1:1), `workshop-cross-promote` (3:4), `magnet-cross-promote` (3:4).
- `docs/comic-prompts/og.md` — `public/og.png` (1200×626, 3 panels, no numbers/gauge/result).

### magnet — `/v1|/v2` + `/confirmation/v1|v2`

- `docs/comic-prompts/landing.md` — 7 slots: `hero`, `problem`, `benefit-block-num-1..3`, `meet-the-host`, `final-cta`.
- `docs/comic-prompts/confirmation.md` — 2 slots: `workshop-cross-promote`, `scorecard-cross-promote`.
- `docs/comic-prompts/og.md` — `public/og.png`.
- Magnet copy never mentions the course.

## Locale wiring patterns

- Every section showing a section image: `const locale = useLocale();` then `src={locale === "fa" ? "/images/sections/<name>.fa.webp" : "/images/sections/<name>.webp"}`.
- `Image` `width`/`height`: 896/1200 for 3:4 pages, 1024/1024 for scorecard results, 1200/626 for OG metadata.
- Locale entry points: `?lang=fa|en` (or `?locale=`), cookie `NEXT_LOCALE`, auto-detect from timezone/country/device language. No language-switcher UI. `?lang=fa` on scorecard sets the cookie and redirects (test with a cookie jar or in the browser).
- OG metadata: `openGraph.images` + `twitter.images` point to the static English PNG; same for both locales.
- Persian typography: Estedad 7 (FD) Regular at `src/assets/fonts/fa/Estedad/Estedad-Regular.ttf`; English uses Pally. Persian digits; negative letter-spacing on FA.

## Manifests and working files (in `~/Documents/Default Project`)

- `comic-dialogues-fa.md` — approved Persian dialogues.
- `shots/fa-dialogues.json` — dialogue lines grouped by page/slot (reference copy).
- `shots/fa-manifest-<repo>.json` — items `{image, out, lines, bubbles?}` for `fa-bubbles.py`. (`fa-manifest-website-all.json` holds the 5 website pages; `fa-manifest-course.json` holds the 6 course pages in waitlist.)
- `shots/fa-bubbles.py`, `shots/reletter.py`, `shots/crop-edges.py`, `shots/gen-slot.sh`, `shots/gen-course.sh`, `shots/locale-images-codemod.py` — originals of the scripts bundled in this skill (the bundled copies use relative/repo paths and are the ones to run).
- `shots/web/gen/` — raw Gemini PNGs, `*-relettered.png`, `*-cropped.png`, finals.
- `shots/sheet.cjs`, `shots/site-shots.cjs`, `shots/cdp.cjs` — contact sheet / page screenshots through CDP.
- `TASKS.md` — task tracker; update after each stage and only tick when committed + pushed.
