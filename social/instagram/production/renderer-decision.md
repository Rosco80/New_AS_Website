# Renderer decision: Remotion, not HyperFrames

**Date:** 2026-11-18
**Question:** wire `beats.py` output into a renderer so the text-card layer generates itself. Remotion or HyperFrames?
**Answer:** Remotion. The scaffold is much further along than the handoff recorded, and HyperFrames would mean rebuilding the Autoflow brand layer from zero.

---

## What the scaffold actually contains

The handoff said `remotion-studio/` had `node_modules`, one `Composition.tsx` and some tokens, and "was never connected to anything that produces scripts". The first half of that is wrong. It holds a working, brand-correct Autoflow video system:

| Asset | State |
|---|---|
| `src/theme/brandTokens.ts` | Full palette as typed tokens. Exact hex values, `#c4ef17` / `#050505` / `#6ee86e`, plus the gray ramp and light/dark mode switching. Inter and JetBrains Mono wired. |
| `src/components/AutoflowBrandFrame.tsx` | Reusable brand frame, resolution-aware via `useVideoConfig()`. |
| `src/components/StudioAudio.tsx` | Music bed plus SFX with volume ducking, mounted through Remotion `<Audio>`. Voiceover mounting is a one-line reuse. |
| `src/KineticPunchVideo.tsx` and 4 more | Five finished compositions. 1080x1920 verticals at 30fps and 1080x1350 stills, all fully props-driven with `defaultProps`. |
| `public/` | `tokens.json`, `tokens.css`, logos, music bed, `cta-drop.wav`, `ui-tick.wav`. |
| `node_modules` | Installed. Remotion 4.0.538, React 19.2.3, pinned. |

`beats.py --json` already emits exactly what a renderer needs. Verified against the draft Reel's script:

```json
{ "n": 1, "start": 0.0, "dur": 3.0, "words": 8,
  "text": "60% of your booking inquiries never get read.",
  "concrete": 1, "label": "HOOK", "flags": [] }
```

Start, duration, text and section label, per beat. Remotion renders accept a props JSON on the CLI, so the join is a data handoff and not a code-generation problem.

So the position is not "pick a renderer and build". It is "add one composition to a system that already matches the brand".

---

## The comparison

| | Remotion | HyperFrames |
|---|---|---|
| Autoflow brand layer | Exists, typed, exact hex | None. Rebuild in HTML plus GSAP |
| Vertical 1080x1920 | Five compositions shooting it already | Supported, nothing built |
| Beat-sheet input | Props JSON on the CLI, native fit | Needs `data-start` and `data-duration` per element, also a clean fit |
| Audio and voiceover | `StudioAudio.tsx` solved | Supported, separate `<audio>` per the contract |
| Install state | `node_modules` present, versions pinned | `npx`, fresh project needed |
| Render location | Local, no account | CLI reports remaining plan usage. Account-linked telemetry |
| Constraints to learn | React and TypeScript, already in use here | A 12-rule render contract, checked by `hyperframes check` |
| Visual editing by you | Remotion Studio preview, code is the source of truth | Desktop app plus Framey, the stronger story if you want to edit without code |

**HyperFrames is a good tool and would be the right call from zero.** It is not zero. Choosing it spends the day the handoff was worried about on re-creating `brandTokens.ts`, the frame, the audio layer and five vertical compositions in a different technology, to arrive at the same place. Its genuine advantage, visual editing in a desktop app, does not apply to the layer being automated here: text cards whose copy and timing are already machine-generated and should never be hand-placed.

**Revisit HyperFrames if** you later want to edit Reels yourself in a visual tool rather than asking for a change, or if Remotion render times on this machine turn out to be unworkable.

---

## What actually needs building

Not a renderer. One composition plus one small adapter.

The five existing compositions are fixed 12-second narrative templates, hook then metric then old-versus-new then proof then CTA. The 9pm Reel is 34 seconds with 7 cards at arbitrary times. So none of them fit, but all of them supply the parts.

**Step 1. The card data contract.** `beats.py --json` gives the spoken beats. It does not give the on-screen cards, which are a separate 7-row table in the `/ig-reel` markdown with their own times. Decide one of:
- `/ig-reel` also emits `reel.json` holding `cards[]` and `clips[]`. Cleanest, touches the skill.
- A small parse script reads the markdown tables into `reel.json`. No skill change, one more moving part.

Recommend the parse script first, because it leaves the skill alone and can be thrown away if the shape turns out wrong.

**Step 2. `BeatCardOverlay.tsx`.** A new composition. Takes `reel.json`, mounts each card as a Remotion `<Sequence>` at its exact frame, styled from `brandTokens.ts`, Inter Black 900 uppercase, neon on black, inside the safe zone the draft Reel specifies: nothing above y=230 or below y=1440, right 230px clear. Duration from the beat sheet total rather than hardcoded 360 frames.

**Step 3. Mount footage and voiceover.** B-roll clips from `social/instagram/broll/` per the shot list, voiceover through the existing `<Audio>` pattern. This is the step that turns it from an overlay into a finished Reel.

Land these as three separate changes, not one. The handoff's suggestion of `agent-skills:incremental-implementation` is right for this.

**Read `remotion-best-practices` before Step 2.** Not optional.

---

## Two things to flag

1. **Pillar taxonomy mismatch.** `brandTokens.ts` defines seven content pillars (`WORKFLOW_SURGERY`, `CFO_ECONOMICS`, `STACK_ARCHITECTURE`, `ANTI_HYPE_DIAGNOSIS`, `BREAKING_NEWS_&_TOOL_SHOWDOWNS`, `CUSTOM_SAAS_VS_BLOAT`, `AI_REALITY_CHECK_&_TRENDS`). `brand-link.md` defines four Engines (Engagement, Operations, Voice, Execution). The Remotion scaffold predates the Engine taxonomy. Nothing breaks, but the new composition needs to know which one is canonical. The Engines are, on the evidence of every later decision. Worth reconciling before Step 2 rather than carrying both.

2. **The scaffold lives outside this repo.** `C:\Users\Andrea\autoflow-social-engine\` is a separate tree from `autoflow-solutions`, and it reads brand tokens that are duplicated in three places now: the design system folder, `social/instagram/brand-link.md`, and `brandTokens.ts`. Three copies of a palette drift. No action needed today, but it is the reason a future colour change will quietly break one of them.
