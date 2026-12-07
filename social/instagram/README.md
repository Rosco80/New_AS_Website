# Autoflow Solutions Instagram Workspace

Everything the Instagram Agent Skill produces, and everything you capture to feed it, lives here. The skills themselves live globally at `C:\Users\Andrea\.claude\skills\ig-*`. The voice file lives globally at `C:\Users\Andrea\.claude\instagram\voice.md`. This folder is the per-brand workspace.

## Layout

```
social/instagram/
  brand-link.md        # pointer: voice, design system, logos, pillars, phrases
  production/          # broll-shotlist.md, the record-once clip library spec
  broll/               # the recorded clips, graded and cropped to 1080x1920
  drafts/
    reels/             # /ig-reel output (hooks + script + beat sheet)
    captions/          # /ig-caption output (feed-cut preview + body + 5 hashtags)
    carousels/         # /ig-carousel output. Parked, see below.
  posted/              # drafts move here after publishing. Append URL + 72-hr metrics.
  swipe/               # TSV captures for /ig-viral. Parked, see below.
  weekly-plans/        # /ig-plan output. Parked, see below.
```

## The loop (two commands)

Writing is solved. Production is the bottleneck, so the loop is deliberately two commands and nothing else.

1. **`/ig-reel`** on a raw idea. Returns scored hooks, the spoken script, on-screen text and a timed beat sheet.
2. **`/ig-caption`** on the result. Returns the caption with the feed-cut preview and the 5-hashtag cap.

Then shoot, cut, post. Move the draft to `posted/` with the URL appended, and add reach, saves, shares and keyword DMs at 72 hours.

That is the whole ritual. There is no weekly planning step and no daily checklist, on purpose. Both were tried and both are what stalled this account before.

### Before every publish (2 minutes)

Confirm no em dashes crept in. Confirm the ALL-CAPS signature slogans are intact, terminal period included. Confirm a specific number is in the first line. `/ig-human` already runs inside the other skills, so you do not need to call it separately.

## Production

A Reel currently costs 45 to 90 minutes, almost all of it capture and editing. That is the real constraint on this account, not ideas.

- **`production/broll-shotlist.md`** is the fix in progress: 30 reusable clips you record once and then reuse in every Reel. Recording the library is a one-time 60 to 75 minute session and should take a Reel to about 15 minutes.
- **Next after that:** wire `beats.py` output into a renderer so the text-card layer generates itself from the beat sheet. Scaffold at `C:\Users\Andrea\autoflow-social-engine\remotion-studio\`. The `hyperframes` skill is the alternative being evaluated against it.

## Parked skills

The full system is 13 skills. Eleven are deliberately switched off until the problem each one solves actually shows up. Do not reintroduce one early.

| Skill | What it does | Unlock condition |
|---|---|---|
| `/ig-viral`, `/ig-audit` | Outlier ranking on competitors and on your own posts | Needs data that does not exist yet. About 50 captured competitor Reels, about 10 of your own posted. |
| `/ig-plan` | A week of content against one Engine pillar | Only once the real per-post time cost is known. Premature until production is solved. |
| `/ig-comment`, `/ig-reply`, `/ig-dm` | Engagement in a peer voice | Only once there is an audience. |
| `/ig-story`, `/ig-carousel`, `/ig-repurpose` | Format expansion beyond Reels | After Reels feel routine. |
| `/ig-profile` | Scores and rewrites the bio against a 12-part rubric | Worth 10 minutes once, after about 3 posts. |
| `/ig-human` | Strips AI tells, honours the `voice.md` keep-list | Already runs inside the others. |

## Conventions

- **File naming:** `YYYY-MM-DD--<slug>.md` inside `drafts/*`. Example: `drafts/reels/2026-11-18--engagement-engine-9pm-inbox.md`.
- **B-roll naming:** `broll/<pillar>/<ID>--<slug>.mp4`, ID first. A clip that is not graded and cropped is not done.
- **After posting:** add a `## Posted` section with the Instagram URL and the metrics at 24h / 72h. Move the file to `posted/`.
- **Confidential:** if a caption needs a number you cannot say publicly, mark `{{confidential}}`. Never let a draft invent a number.
- **Design system updates:** if you edit the brand (colours, phrases, logos) update `brand-link.md` here, not every skill output. The skills read this file.
- **New SaaS product launches:** add a section to `brand-link.md` under the SaaS override, naming the product, its public URL and its pricing register. That keeps SaaS captions from leaking done-for-you ownership framing.

## What this workspace is NOT

- Not a publishing tool. Nothing here posts to Instagram. You post manually.
- Not a video editor. `/ig-reel` outputs the script and beat sheet. Editing is in your tool of choice (CapCut, Premiere, or later a renderer).
- Not a client folder. This is for the Autoflow Solutions account only. Multi-account would need a per-brand voice.md convention we have not built yet.
