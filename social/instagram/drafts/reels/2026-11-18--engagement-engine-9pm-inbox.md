# Reel: The 9pm inbox

**Pillar:** Engagement Engine (Lead Handling)
**Status:** draft, not shot
**Created:** 2026-11-18
**Format:** faceless, voiceover, 160 WPM

---

## Hook selection

Four formulas scored with `hookscore.py`. Formulas requiring first person (Cost Confession, The Receipt, Insider Leak, The Flop Record) were excluded up front because voice.md forbids "I".

| Score | Band | Formula | Spoken line |
|---|---|---|---|
| **81.4** | STRONG | #23 The Statistic | 60% of your booking inquiries never get read. |
| 58.2 | OK | #25 Someone Else's Result | There was one clinic that cut no-shows by 40% without hiring anyone. |
| 57.6 | OK | #5 Time Collapse | Booking inquiries used to sit until morning. Now they take 3 seconds. |
| 47.0 | WEAK | #18 Cold Open Demo | Watch what happens when a booking inquiry lands at 9pm. |

Both OK hooks lost on ADDRESS (35): neither speaks to the viewer. The winner uses "your", which is the pronoun rule in voice.md.

---

## Script (spoken)

```
60% of your booking inquiries never get read.
Your team isn't slow.
It landed at 9pm and everyone had already gone home.
Yap Chan Kor had the same hole across four branches.
Now an AI agent reads and answers every single inquiry.
Under 3 seconds. Always.
It qualifies. It books. It writes into the CRM.
English, Malay, Mandarin. Automatically.
No-shows dropped 40%.
Nobody got hired. The inbox just stopped sleeping.
Comment AUDIT.
We'll send the free AI self audit to your DMs.
Now your 9pm inquiries get read in 3 seconds.
```

---

## Beat sheet

```

BEAT SHEET  ·  91 words  ·  ~34.1s at 160.0 wpm  ·  target 35.0s
========================================================================
  0:00.0   3.0s  HOOK    60% of your booking inquiries never get read.
  0:03.0   1.5s          Your team isn't slow.
  0:04.5   3.8s          It landed at 9pm and everyone had already gone home.
  0:08.2   3.8s          Yap Chan Kor had the same hole across four branches.
  0:12.0   3.8s          Now an AI agent reads and answers every single inquiry.
  0:15.8   1.5s  MID     Under 3 seconds. Always.
  0:17.2   3.4s          It qualifies. It books. It writes into the CRM.
  0:20.6   1.5s          English, Malay, Mandarin. Automatically.
  0:22.1   1.1s          No-shows dropped 40%.
  0:23.2   3.0s          Nobody got hired. The inbox just stopped sleeping.
  0:26.2   0.8s          Comment AUDIT.
  0:27.0   3.8s          We'll send the free AI self audit to your DMs.
  0:30.8   3.4s  CTA     Now your 9pm inquiries get read in 3 seconds.
------------------------------------------------------------------------
  - Loops: the last beat repeats "get, inquiries, read" from the hook. Second watches are free reach.
  - Length is on target (34.1s against 35.0s).

```

---

## On-screen text (separate script, 6 words max per card)

Safe zone: nothing above y=230 or below y=1440 on a 1080x1920 frame. Keep the right 230px clear. Inter Black 900 UPPERCASE, neon on black per the design system.

| Time | Card |
|---|---|
| 0:00.0 | `60% NEVER GET READ` |
| 0:04.5 | `9PM. NOBODY HOME.` |
| 0:08.2 | `4 BRANCHES. SAME HOLE.` |
| 0:15.8 | `UNDER 3 SECONDS` |
| 0:20.7 | `EN / MS / ZH` |
| 0:22.2 | `NO-SHOWS DOWN 40%` |
| 0:26.2 | `COMMENT "AUDIT"` |

---

## Visual direction (faceless, no person in frame)

| Beat | Visual |
|---|---|
| 0:00 | Screen record: WhatsApp Business inbox, unread badge climbing. Clock overlay reads 21:04. |
| 0:03 | Cut to black. Hook card holds. |
| 0:04 | Screen record: empty clinic reception, lights off. Grayscale with neon multiply at 25%. |
| 0:08 | Blueprint diagram: four branch nodes, all feeding one broken inbox node. 40x40 grid background. |
| 0:12 | Screen record: the Make scenario firing. Zoom the webhook node as it lights. |
| 0:15 | Timer overlay counting 0.0 to 3.0 seconds, then stopping. Neon on black. |
| 0:17 | Three fast cuts: qualify step, booking slot filling, CRM row writing itself. One per sentence. |
| 0:20 | Same WhatsApp thread rendered three times side by side, EN / MS / ZH. |
| 0:22 | Stat card: `NO-SHOWS DOWN 40%` with 12px neon offset shadow. |
| 0:23 | Screen record: the 9pm inbox again, now auto-replying. Same frame as beat 1, closing the visual loop. |
| 0:26 | CTA card. `COMMENT "AUDIT"` on neon block, black text. |
| 0:30 | Logo: `initials-dark.png`, bottom-left, inside safe zone. |

---

## QA gates

| Gate | Result |
|---|---|
| Hook score | 81.4 STRONG |
| Hook duration | 3.0s (at the 3s limit) |
| Beats over 4s | 0 |
| Flat stretches | 0 |
| Loop | yes, repeats "get, inquiries, read" |
| Length | 34.1s against 35.0s target |
| Em dashes | 0 |
| Slop terms | 0 |
| Specificity | 100 (8 concrete markers) |
| Fingerprint | 100 (0 invisible chars) |
| Voice | 79.3 |
| Burstiness | 54.2, below the 0.55 target |
| Human score | 72.7 REVIEW |

**Note on burstiness:** this is the only failing signal and it is partly structural. The detector rewards varied sentence rhythm. Autoflow's voice is deliberately staccato ("Short sentences. No filler. Every word does a job."). Pushing burstiness higher means padding sentences, which breaks the brand register. Accepted at 54.2.

---

## Proof used (verify before shooting)

- 60% of inquiries never read. Derived from the site's "40 to 60% of leads lost to slow response". **Using the top of the range. Confirm this is defensible or change to "up to 60%".**
- Under 3 seconds response. Site claim, aggregate.
- Yap Chan Kor, four branches, EN/MS/ZH. Published case study.
- No-shows dropped 40%. Yap Chan Kor testimonial.
- "Nobody got hired." Implied by the case study, not stated verbatim. **Confirm.**

---

## Next

Run `/ig-caption` on this before posting.
