# Persian dialogue rules

Persian dialogues live in `~/Documents/Default Project/comic-dialogues-fa.md`. They are written from scratch in Persian — never translated from English. The English prompt docs are rendered from these approved lines, and the Persian `.fa.webp` overlays use them verbatim.

## File format

```markdown
## <page name — short label>

### ۱. <slot name> — <N> پنل
**زن** — «...»
**مرد** — «...»
**زن** — «...»
```

- One `##` section per page/slot group, e.g. `## ورکشاپ — صفحه اصلی (نسخهٔ رایگان)`, `## دورهٔ ساخت ایجنت (لیست انتظار) — صفحه اصلی`, `## اسکورکارت — نتیجه`, `## وب‌سایت — صفحه اصلی`, `## تصویر اشتراک‌گذاری — ورکشاپ`.
- One `###` per image slot in the order they appear on the page, with the panel count in the heading: `— ۴ پنل`.
- Lines in bubble reading order. Cast: **زن** = Founder, **مرد** = Builder.
- Share cards (OG) are `## تصویر اشتراک‌گذاری — <site>` with 2–4 lines (no panel heading needed in the share-card section).

## Voice

- Colloquial spoken Persian (محاوره), never کتابی or formal. Short natural lines; sentence fragments are fine — like real speech.
- Second-person in CTAs and direct address.
- Each image is standalone; lines never repeat the page's copy or another image's lines.
- Peers at eye level: the Builder (مرد) asks and teaches without lecturing; the Founder (زن) pushes back, asks sharp questions, and connects the dots herself.

## Hard bans (check with grep before Gate 1)

- Characters in dialogue text: `:` `·` `-` `؛` — none. Use the em dash `—` only (and it is not needed inside bubble lines; keep lines clean).
- No invented price, date, duration, capacity, customer count, page count or timeline.
- No `omidshabab.com` anywhere in dialogue copy; the only email allowed is `omidshabab.founder@gmail.com` (and only where the page's settled copy uses it).
- No standalone «تایپ» — the technical name «تایپ‌اسکریپت» is allowed.
- No «دستیار اجتماعی» / Dastyare Social.
- No «خودآموخته», no «ایجنت اصلی»; Lisa AI is «لیزا ای آی» and the Big Agent is «هوش بزرگ».
- No «هنوز منتشر نشده» / «هنوز نه» in website dialogues — website bubbles are timeless.
- Free workshop dialogues never mention the paid workshop; paid workshop dialogues never mention the free session; magnet never mentions the course.
- Do not claim or imply settled facts the page does not have: waitlist items say the date and price are not final yet and only a name and email are needed; the free workshop runs every week and costs nothing; the readiness check takes four minutes; the scorecard takes four minutes.

## Digits, ZWNJ and lettering

- Every number in Persian dialogue is written with Persian digits `۰۱۲۳۴۵۶۷۸۹` — never Latin `0-9` inside a Persian line. Dates use Jalali month names (فروردین …), never Gregorian.
- Keep ZWNJ (نیم‌فاصله, U+200C) inside words: «می‌سازم», «همین‌جا», «تایپ‌اسکریپت». Never replace it with a normal space and never delete it.
- Never write Persian in Finglish or transliterate it; Latin only for accepted technical terms.
- Bubbles draw the approved lines in **Estedad 7 (FD) Regular**, reshaped RTL; English bubbles draw in **Comic Neue Bold**, UPPERCASE and italic-sheared. Full rules and the mistakes to avoid: `references/typography-rules.md`.

## Counts (varied, never uniform across a page)

- Bubbles: 3–6 per slot.
- Panels: 3–5 per slot, never more than the bubble count (one panel can carry two bubbles).
- Both numbers vary across the page and are written into the `###` heading (`— N پنل`) and the prompt doc heading.
- OG share cards: 2–4 lines.

## After approval

- Approved lines are frozen. The English prompt doc renders them into English dialogue lines.
- The `.fa.webp` overlay uses the approved lines as-is. If a line does not fit its bubble, split it across extra bubbles (update manifest `lines` + `bubbles` override); never reword or re-translate it without the user's approval.
- Update `TASKS.md` when dialogues are written and when approved.
