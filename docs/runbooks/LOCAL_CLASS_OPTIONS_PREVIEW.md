# IELTSLab Oran class-options preview

Service. Independent IELTS preparation in Oran. One primary action opens the two class formats.

## Hero decisions before implementation

**Teaching-led**

```text
Prepare for IELTS in Oran.       IELTSLab Reading preview
Small-group classes and          Passage with highlighted evidence
one-to-one coaching.             One question and three choices
[ See class options ]  Sample
```

The offer is legible in five seconds. The first click reaches both formats. Real Reading proof needs no new asset. At phone sizes the CTA precedes the exercise. Selected for implementation.

**Instructor-led**

```text
Prepare for IELTS in Oran.       Real portrait
Two teaching formats             One legible feedback example
[ See class options ]
```

The real portrait establishes identity quickly. A consented marked example would make the lesson tangible. The portrait by itself gives less evidence of what happens in class. Keep it in the instructor section.

**Product-led**

```text
Practise Reading on computer.    Large interactive Reading sample
[ Try the Reading sample ]
Small link to Oran classes
```

The fastest route for a practice-search visitor. A prospective learner could leave for the sample before finding one-to-one coaching. Reserve that hierarchy for the sample route.

The selected hero borrows Stride’s scoped practice proof and PrepMyself’s meaningful annotation. The next section borrows The Nest’s clear separation of evaluation and teaching, and The London School of English’s emphasis on schedule and class fit. The original Inter and Cairo typography, supplied brand red and white space carry the presentation. Yellow marks one sentence of evidence. The instructor’s portrait is the only photograph.

Desktop attention hypothesis: headline → class formats → highlighted evidence → main action. Mobile: headline → formats and location → action → evidence. Use the latter as the DOM order and test both with tasks rather than inferring gaze. The French poster still enters at the group enquiry. A referral can open the private anchor directly.


## Preview

Use [English](http://127.0.0.1:3475/en), [French poster arrival](http://127.0.0.1:3475/fr#intake), [Arabic](http://127.0.0.1:3475/ar), or the [private-coaching referral](http://127.0.0.1:3475/en#private-lessons). From this worktree, run `npm.cmd run dev -- --hostname 127.0.0.1 --port 3475`. The current worktree has an ignored local environment file. For another machine, use the loopback setup from [the earlier preview runbook](LOCAL_REDESIGN_PREVIEW.md), with `IELTSLAB_LOCAL_PREVIEW=1` and `ATTEMPTS_ENABLED=false`, and bind the app to loopback. Use only a disposable local database and the local auth fixture configuration.

The class-options card reads the existing published group timetable endpoint and distinguishes loading, known empty and failed loads. The group form still checks the current timetable when the user starts it. Private coaching uses the existing WhatsApp channel with a neutral localized message. The pasted implementation brief uses that channel and scopes the work to the layout. The earlier handoff describes a separate stored-request and dashboard workflow. Private delivery mode, tutor assignment, fee, duration and published availability were unavailable as confirmed facts. The page invites visitors to agree on details directly. Private and group enquiries do not create reservations from the landing page.

The Reading demo uses the first-party sample. It has a native radio group, a text announcement after selecting an answer and a readable answer with scripts disabled. The sample results point back to class options and retain a separate mock link. The local mock availability message remains truthful without a local approved content bundle. The original application, mock account and Writing controls, directions, QR and metadata are reused.

## Evidence and path checks

The baseline is the running preview at reference commit `3746027`, captured on a separate loopback port. Its hero showed the group offer, interest CTA and Reading link. Private coaching was absent from its first-screen offer. The new CTA leads to a comparison in one step. The French poster still goes directly to the group form and the nearby private link opens the private option.

| Viewport | Baseline | Classes preview |
| --- | --- | --- |
| 1440×900 | [Before](../../.taste-skill/evidence/before/en/1440x900.png) | [After](../../.taste-skill/evidence/after/en/1440x900.png) |
| 1024×768 | [Before](../../.taste-skill/evidence/before/en/1024x768.png) | [After](../../.taste-skill/evidence/after/en/1024x768.png) |
| 820×1180 | [Before](../../.taste-skill/evidence/before/en/820x1180.png) | [After](../../.taste-skill/evidence/after/en/820x1180.png) |
| 768×1024 | [Before](../../.taste-skill/evidence/before/en/768x1024.png) | [After](../../.taste-skill/evidence/after/en/768x1024.png) |
| 390×844 | [Before](../../.taste-skill/evidence/before/en/390x844.png) | [After](../../.taste-skill/evidence/after/en/390x844.png) |
| 320×720 | | [After](../../.taste-skill/evidence/after/en/320x720.png) |

[Mobile comparison](../../.taste-skill/evidence/mobile-comparison.png) · [Class choices on desktop](../../.taste-skill/evidence/after/en-classes/1440x900.png) · [French poster baseline](../../.taste-skill/evidence/before/fr-poster/390x844.png) · [French poster after](../../.taste-skill/evidence/after/fr-poster/390x844.png) · [Arabic hero](../../.taste-skill/evidence/after/ar/390x844.png) · [Arabic private referral](../../.taste-skill/evidence/after/ar-private/390x844.png)

Use the existing local browser script at `scripts/verify-local-redesign.py`. It intercepts app writes and blocks external requests. The mock player scenario uses synthetic section data. The earlier preview database checks covered isolated persistence and are recorded in the earlier runbook.

## After approval

Measure class-options CTA clicks, format selection, group application starts and stored receipts, private WhatsApp intent, private qualified enquiries, sample starts and completions, and paid enrollments. Join group applications to approved QR attribution only when a persisted scan is available. Report the funnel separately by poster, local search, referral and direct/unknown. Keep pending groups and unscheduled private enquiries visible to distinguish waiting from abandonment. Count a person once per true enrollment, and count private conversations as qualified only after actual contact. Treat the proposed eye paths and class preference as hypotheses. In observed sessions, check whether visitors can name both formats and reach their first relevant action after a five-second view. Keep measured outcomes separate from the design intent.


## Acceptance checks

The browser checks exercised the three locales at six widths. They covered the first-screen action, restored font families, 320 px touch targets, the Plus Code and English passage direction, keyboard entry, and the class and private anchors. A separate run checked 200% text resizing, a French-to-Arabic switch from the poster fragment, focus styling and the native answer disclosure with scripts disabled. These are browser checks, with the visual and layout checker reported separately below. The native FAQ disclosure was opened by keyboard, and the focus target was verified in view after scrolling. [Mobile FAQ capture](../../.taste-skill/evidence/after/en-faq/390x844.png)

Synthetic browser requests exercised loading, empty, published and failed timetable responses; a five-step French application with the scan ID and selected time in its captured payload; a scored Reading sample that links back to classes; and mock reporting and stored-response states. The mock run uses fixture data. The public mock landing showed its unavailable state without an approved local mock bundle.

TypeScript, the optimized build, changed-source ESLint and ten targeted regression tests were run. The fixture flag supplies an empty timetable and blocks application writes in both local development and optimized review. The published timetable query and actual submission pipeline are used when the flag is absent. No new collection events were added.

Calculated contrast is 6.00:1 for white on the crimson action, 7.55:1 for muted text on the warm surface, and 16.24:1 for charcoal on white. These ratios apply to those colour pairs. The device and focus checks are part of the acceptance evidence.

## Final gate and performance

**GATE: OPEN 34 (rounds used up).** The third run completed. The 34 open findings primarily concern the checker’s section rhythm, alignment, heading and visual-density rules. Two focus-rule findings refer to existing generated Tailwind stylesheet utilities. The browser passed the targeted focus, keyboard and reflow checks described above. The full list, scope and fixes from the checker are in the [final gate log](../../.taste-skill/gate-final.log). The earlier development gate timed out during consistency checks. The optimized gate completed them.

The gate accepted five waivers:

- The existing QR user-agent validation affects scan counting without changing what the browser renders.
- The first-party Reading exercise is a real, working proof visual.
- The Reading frame is a split column inside the desktop hero.
- The existing business phone and WhatsApp paths are part of the required public contact flow.
- A focused section keeps a visible two-pixel heading outline. Links and buttons retain their own focus indicators.

The optimized review measured LCP of 0.97 seconds at 1440×900 and 0.92 seconds at 390×844. CLS was 0.00011 and 0.00000. The browser reported 110.1 KiB of encoded font resources in each of those English samples. The logo SVG is 7.0 KiB on disk. The above-fold proof does not require a photograph. These are local lab samples. [Metrics receipt](../../.taste-skill/evidence/optimized-metrics.json) · [Runtime smoke receipt](../../.taste-skill/runtime-smoke.log)

The optimized build finished. Both local runtimes passed the canonical and anchor checks, returned a safe empty timetable, and denied a synthetic application write. The prior worktree remains at the reference commit. Production and the extraction launch gate were untouched.
