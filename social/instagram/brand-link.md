# brand-link.md

Single reference every Instagram skill should open before generating. Keeps the voice, visuals, and signature phrases consistent across `/ig-reel`, `/ig-caption`, `/ig-carousel`, `/ig-story`, `/ig-dm`, `/ig-comment`, `/ig-reply`, `/ig-profile`, `/ig-plan`, `/ig-repurpose`, `/ig-audit`, `/ig-viral`, `/ig-human`.

## Voice + rules

- **Voice file (always load):** `C:\Users\Andrea\.claude\instagram\voice.md`
- **Hard rules the voice file encodes:** no em dashes, ALL CAPS on signature slogans is intentional, pronouns are "you" (operator) and "we" (Autoflow), house bullet is `→`, lead with outcomes not features, numbers beat adjectives.

## Design system (visual + brand reference)

- **Root:** `c:\Users\Andrea\Documents\Autoflow-Solutions-Design-System\Autoflow-Solutions-Design-System\`
- **Tokens (CSS vars for any HTML or SVG carousel exports later):** `tokens.css`
- **Tokens (raw):** `tokens.json`
- **Full brand guide:** `README.md`

### Palette (brutalist discipline, no gradients)
- `neon` = `#C4EF17` (Electric Chartreuse). Emphasis only. Hero blocks, primary CTA text on black, marquee, stat callouts, dividers, offset shadows on featured cards. Never as large text on white.
- `black` = `#050505` (Pure Black). Signature dark background, CTA fill, structural borders, 12px offset shadows.
- `white` = `#FFFFFF`. Light sections, card fill, text on black.
- `glow` = `#6EE86E`. Decorative only. Soft glow blobs behind hero imagery. Never text or UI state.
- `gray-100` = `#F4F4F4`. Light-gray block in the rhythm. Alternates with neon, black, white across slides.

### Typography
- Display headlines: **Inter Black (900)**, UPPERCASE, leading 0.9 to 1.05, letter-spacing about `-0.03em`.
- Editorial display (case studies, long captions): **Barlow Condensed Black**, UPPERCASE.
- Body: Inter 400 to 500, sentence case, line-height 1.5 to 1.6.
- Labels and eyebrows: Inter 800, UPPERCASE, letter-spacing 0.1em, 0.65 to 0.7rem.
- Tags / IDs / stat chips: **JetBrains Mono** (`SYS_STATUS: OPTIMAL`, `CAP.01`, `API_REQ`). Flagged substitution per the design system. Keep unless Andrea swaps.

### Layout + texture
- Dot-grid texture on dark sections at 16px pitch.
- Blueprint grid on light hero panels at 40×40px. Signals "engineered system."
- No gradients as backgrounds. Glow blobs are the one exception.
- No stock office imagery. Case-study photos: grayscale, contrast boost, neon multiply overlay at about 25%.
- `border-default` = 2px black. `border-heavy` = 3px. Section dividers are heavy borders, not fades.
- Brutalist offset shadow: `shadow-featured-neon` (12px 12px 0 #c4ef17) or `shadow-featured-black` (12px 12px 0 #050505). No blurred shadows. No Material elevation.

## Logos (use correctly, never recolour or stretch)

- **Root:** `c:\Users\Andrea\Documents\Autoflow-Solutions-Design-System\Autoflow-Solutions-Design-System\logos\`
- **On black / dark photo backgrounds:** `wordmark-dark.png` (full wordmark) or `initials-dark.png` (AS monogram for avatar / tight slide).
- **On white / `gray-100` / light backgrounds:** `wordmark-light.png` or `initials-light.png`.
- **On headers, slide covers, worksheet mastheads:** the trimmed variants `wordmark-dark-trim.png` / `wordmark-light-trim.png` (light version has transparent background).
- **Never place the wordmark on `neon`.** "Autoflow" is neon-coloured in the wordmark and vanishes. On neon, use black text only, or a black block holding the dark logo.
- Monogram rule: in the "AS" mark, the "A" is neon and the "S" is in the opposing light/dark.

## Content pillars (The Four Engines, weekly rotation)

The site customer-facing uses three services (Lead Handling / Workflow Automation / AI Task Execution). The internal taxonomy is four Engines. Use Engine names as the content-pillar rotation so a week always maps to one Engine, and in the caption translate to the customer-facing service name.

1. **Engagement Engine** (maps to Lead Handling). 24/7 lead capture, inbound inquiry response, qualification, CRM routing. Core proof: `<3s response`, `zero missed inquiries`, `40 to 60% of leads lost to slow response` (problem stat).
2. **Operations Engine** (maps to Workflow Automation). Back-office automation, CRM sync, onboarding sequences, document generation, internal alerts. Core proof: `20+ hrs/week back`, `0 manual steps`.
3. **Voice Engine** (folded into AI Task Execution). AI voice agents answering inbound calls in multiple languages (EN/MS/ZH for Yap Chan Kor, 5 languages for Raci Kenya). Core proof: `calls answered 24/7`, `audit trail per call`.
4. **Execution Engine** (also AI Task Execution). Autonomous multi-step workflows. Research, data entry, system updates, cross-system actions. Core proof: `100% hands-off`, `A chatbot responds to inputs. AI task execution proactively completes multi-step workflows without human initiation.`

## Signature phrases bank (lift, don't paraphrase)

- Simplify. Automate. Thrive.
- Born from friction. Built for SME operators.
- Human Leverage / Applied Leverage.
- Results > Hype.
- `NO JARGON. JUST ROI.`
- `STOP WONDERING. START AUTOMATING.`
- `TELL US WHAT'S BROKEN.`
- `20+ HOURS BACK PER WEEK.`
- `NEVER MISS A LEAD.`
- `SOLUTION ARCHITECTURE.`
- `HANDS-OFF EXECUTION.`
- We don't believe in replacing people. We believe in replacing repetitive motions.
- The AI assembles the report. It never invents the numbers.
- A full build you can open and read, not a slide.
- You own the code, the prompts, and the data. *(Done-for-you only. Not SaaS.)*
- If it doesn't save at least 10 hours a week or $2k in overhead, we won't build it.

## Instagram-specific specs

- **Carousel:** 1080×1350 portrait. Alternate block backgrounds (neon → black → white → gray-100). Inter Black 900 UPPERCASE for headline slides. Barlow Condensed Black for editorial covers. JetBrains Mono for stat chips (`CAP.01`, `SYS_STATUS: OPTIMAL`). Brutalist 12px offset shadow on featured slides. Dot-grid texture on dark slides. Blueprint 40×40 grid on light slides. Logo on first and last slide only.
- **Reel covers:** 1080×1920. Four words of text max on a cover; the grid must be readable at thumbnail size. Avatar in the corner uses `initials-dark.png` on dark covers.
- **Stories:** 1080×1920. Same alternating block rhythm. Polls, quizzes, and link stickers are in-bounds. One story per sequence drives into the DMs with the keyword CTA.
- **Captions:** first 125 characters survive the feed "... more" cut. Lead with the number or the pain. Single clear ask at the end. Max 5 hashtags (Instagram rule as of 2025).
- **Comments and DMs:** peer-voice. Never "Thanks for engaging!" Never "Great point!" If you can't add a number, a proof, or a real question, don't send it.

## SaaS-specific override

When the post is about an Autoflow SaaS product (not a done-for-you install):
- Do not use ownership framing ("you own the code, the prompts, and the data. Forever").
- Do not use "We install systems. We don't sell software." or "Replacing an off-the-shelf SaaS."
- Pricing is subscription-based. Customer-facing register is SaaS-normal (plans, seats, trial if applicable). Keep the terminal / engineering voice intact; just drop the done-for-you ownership refrain.

## Cross-references

- `C:\Users\Andrea\autoflow-solutions\PRODUCT.md`: persona and jobs-to-be-done.
- `C:\Users\Andrea\autoflow-solutions\.agents\product-marketing-context.md`: ICP, verticals, pricing tiers.
- Live site: `https://autoflow-solutions.com`. Single source of truth for production copy and CTAs.
