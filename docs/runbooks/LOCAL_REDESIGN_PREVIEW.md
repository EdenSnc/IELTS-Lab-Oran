# IELTSLab Oran local redesign

Service. In-person IELTS preparation in Bir El Djir for the next eight-learner group. The primary action registers interest. The secondary action opens the five-question Reading sample.

Split hero with a working Reading exercise. The dealt photo layout needed a suitable wide frame and the available portrait serves the instructor section. The UI-only deal gave the split. Source Serif 4 gives the headline an editorial rhythm. The existing Inter and Cairo handle controls and localized copy. Brand white, charcoal and crimson carry the decision hierarchy, with yellow reserved for passage evidence. The instructor paragraph uses the dealt word-highlight moment. Flat surfaces keep the exercise legible. The page uses the existing logo and instructor portrait.

## Open the preview

Use the local branch `codex/ieltslab-oran-local-redesign` in the sibling worktree `IELTS-Lab-Oran-local-redesign`. Install packages with `npm.cmd ci` if this worktree does not already have dependencies. Create a local `.env.local` with only these loopback values and launch the Next.js server.

```dotenv
DATABASE_URL=postgresql://preview:preview@127.0.0.1:3472/ieltslab_preview
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:3473
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=publishable-local-preview-placeholder
IELTSLAB_LOCAL_PREVIEW=1
NEXT_TELEMETRY_DISABLED=1
GEMINI_API_KEY=
QSTASH_TOKEN=
CHARGILY_SECRET_KEY=
```

```powershell
npm.cmd run dev -- --hostname 127.0.0.1 --port 3471
```

- English [homepage](http://127.0.0.1:3471/en), French [poster landing point](http://127.0.0.1:3471/fr#intake), Arabic [homepage](http://127.0.0.1:3471/ar).
- [Reading sample](http://127.0.0.1:3471/sample?locale=en) runs from the bundled original practice exercise.
- [Free Academic mock preview](http://127.0.0.1:3471/en/mock-test) uses the existing published Academic fixed blueprint and account, device, execution and result controls. It shows an availability message when the isolated local database lacks approved content. The review configuration returns an empty timetable and rejects actual application writes.
- The founder's report inbox is at `/[locale]/admin/preview-feedback` behind the existing admin MFA check. Use the migration and isolated fixtures for reports. A successful receipt follows a committed report insert.

## Research and choice

The old hero names Oran, the PC format and groups of eight. At 1440 the first screen includes Apply, Program Details and the opening paid-mock panel. At 390 the mock panel pushes the free sample down. The group form follows the paid promotion, methodology, programme comparison and testimonials. The first visible evidence of the teaching format is stated in copy. Tangible instructor evidence appears further down. The French poster fragment targets the intake directly, where the page asks the visitor to start a separate application sequence. The founder verified a tracked submission. The 27 redirect opens and zero active applications are a small observation with possible repeat opens. They leave the point of abandonment unknown.

| Source | First screen and next action | Use | Avoid |
| --- | --- | --- | --- |
| [Engline](https://englineacademy.com/en) | Desktop leads with an English-tutor image and tutor or video paths. Mobile uses the same promise and collapses its menu. Group cards later show teacher, price and places remaining. | Put concrete group facts at the point of selection. | A generic language-learning promise delays identifying the local IELTS offer. |
| [British Council IELTS Ready](https://takeielts.britishcouncil.org/prepare/ielts-ready) | The public page explains free signup and distinguishes inclusive preparation from extras unlocked by booking. Browser access to the viewport was intermittent. | Name the free activity, account requirement and available results beside the action. | Official-provider language would misrepresent IELTSLab. |
| [Engnovate](https://engnovate.com/) | Desktop offers a premium action, partner proof and a menu dense with practice categories. On mobile, open the menu to reach the deep catalogue. | Name practice by skill and keep the Reading link easy to find. | A broad catalogue would imply a release beyond the available preview. |
| [Brilliant](https://brilliant.org/) | The learning promise, direct audience actions and exercise examples establish what happens next. On mobile the exercise strip appears above the headline, with the learner action still visible in the first screen. | Put a genuine exercise on the homepage before asking for an account. | Multiple sample cards would compete with the course action and make the phone view denser. |

The coaching-led concept gives the owner a way to collect relevant interest while the timetable is published in stages. A product-led hero would serve search intent quickly but give the prototype the appearance of a primary commercial offer. A portrait-led hero builds trust for referred learners, but gives poster and search visitors less first-screen evidence of how they’ll practise. The instructor portrait belongs after the offer and application, with the documented 8.0 overall and 9.0 Listening.

### Journey hypotheses

- **French poster on a phone.** The headline and site mark orient a visitor from the plain homepage. A fragment arrival lands directly at directions, application terms and the form. The offer says applying is free and the existing form uses a published time when one is available or accepts an interest-list application.
- **Search.** The visual starts at the passage, moves through the yellow evidence to the question, then leads to the sample. The lower mock link labels the account requirement and describes which results the preview can return.
- **Referral with a deadline.** The headline and eight-person model establish fit. The instructor evidence answers who teaches. Timetable, directions and contact support the decision. Arabic reads right-to-left while the exam English and the Plus Code keep their own direction.

On a desktop the headline, scope and location lead to the crimson action, alongside the evidence panel. At phone widths the action comes before the exercise. The hierarchy is a reading order and can be measured. [NN/g on scanning patterns](https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/)

## Writing and attribution

The legacy public Writing grading route uses an in-process five-request, 15-minute IP rate limit. It is an abuse control and provides no evidence of Gemini free quota. The deployment model configuration allows multiple passes and model fallback. Google documents quotas by model and project, with active limits in AI Studio. The local preview has no provider key. The active deployment project’s free allowance and billing status could not be verified. Preview submissions bypass Writing-run creation and keep the essay with the completed attempt. The worker also rejects a preview run before grading. [Google’s Gemini rate-limits documentation](https://ai.google.dev/gemini-api/docs/rate-limits)

After approval, measure homepage CTA clicks by placement, actual sample starts on the Start Reading control, application starts on the first form transition, and application completions on successful storage. Join synthetic or real poster paths by the existing persisted scan attribution, then segment distinct entries by poster, search, referral and direct/unknown. Report distinct sessions and counts alongside rates, and keep English, French and Arabic visible as segments. Compare consecutive windows with their sample sizes and timetable availability. Record mock start and result completion separately. The preview makes no claim of conversion lift.


## Review evidence

The old English intake began about 4,501 px below the top at 1440×900 and 6,980 px down at 390×844. The redesign starts intake immediately after the hero. The baseline French intake began about 4,696 px down on desktop and 7,492 px on mobile. The printed fragment still opens the intake directly. Those are viewport measurements from the captured pages, not scroll-depth analytics.

| Viewport | Before | After |
| --- | --- | --- |
| 1440×900 | [English](../../.taste-skill/evidence/before-en/review-1440x900.png) | [English](../../.taste-skill/evidence/after-en/review-1440x900.png) |
| 1024×768 | [English](../../.taste-skill/evidence/before-en/review-1024x768.png) | [English](../../.taste-skill/evidence/after-en/review-1024x768.png) |
| 820×1180 | [English](../../.taste-skill/evidence/before-en/review-820x1180.png) | [English](../../.taste-skill/evidence/after-en/review-820x1180.png) |
| 768×1024 | [English](../../.taste-skill/evidence/before-en/review-768x1024.png) | [English](../../.taste-skill/evidence/after-en/review-768x1024.png) |
| 390×844 | [English](../../.taste-skill/evidence/before-en/review-390x844.png) | [English](../../.taste-skill/evidence/after-en/review-390x844.png) |
| 390×844 | [French intake](../../.taste-skill/evidence/before-fr-intake/review-390x844.png) | [French intake](../../.taste-skill/evidence/after-fr-intake/review-390x844.png) |
| 390×844 | [French homepage](../../.taste-skill/evidence/before-fr/review-390x844.png) | [French homepage](../../.taste-skill/evidence/after-fr/review-390x844.png) and [Arabic homepage](../../.taste-skill/evidence/after-ar/review-390x844.png) |
| 320×720 | | [English](../../.taste-skill/evidence/after-en/review-320x720.png), [French](../../.taste-skill/evidence/after-fr/review-320x720.png), [Arabic](../../.taste-skill/evidence/after-ar/review-320x720.png) |

The primary white-on-crimson action has a calculated contrast ratio of 6.00:1. Chrome viewport measurements are in [viewport metrics](../../.taste-skill/evidence/viewport-metrics.json). The direct QR synthetic fixture verifies the same acquisition parameters accepted by the client, five form steps, schedule choice and the scan ID in the submission payload. Each application request in that fixture was intercepted locally. The QR redirect implementation and printed code destinations remain as in the source branch.

The browser regression script is `scripts/verify-local-redesign.py`. Its mock interaction substitutes synthetic HTTP responses so no live account, remote asset or provider is needed. The PostgreSQL test in `tests/database/academic-preview.test.ts` exercises the real attempt and feedback services against a disposable local Prisma database named `ieltslab_preview_test`. It checks duplicate admission and submission, essay finalization, saved Reading results, scope and feedback rate limits. A separate rollback-only migration check verified that storage rejection leaves no report and the anonymous database role lacks feedback access.


Engline identifies Oran in its contact block. Its group pitch states a four-person maximum. A public detail page shows the cap, remaining spots, weekdays and recurring hours together. A separate group CTA redirected to sign-in. For IELTSLab, the eight-person model and published-time or waitlist state belong in the public decision path. [Engline group listing](https://englineacademy.com/en/group-courses), [public course detail](https://englineacademy.com/en/group-courses/57)

The flat navigation follows the hierarchy in the founder workspace. The page needs no foreground layer over moving content, so glass would add visual weight without improving orientation. [Apple’s material guidance](https://developer.apple.com/design/human-interface-guidelines/materials)

### Verification receipts

- 91 unit tests and 18 HTTP and proxy integration tests passed. Nine certification tests passed. The existing live certification fixture skipped without approved local content.
- The Next.js build and TypeScript check passed. Next.js reported an existing metadata-base warning during static generation. The HTTP assertions passed for localized canonical metadata, footer landmarks and the noindex/RTL sample route.
- Browser fixtures passed the four timetable states, application submission with attribution, Reading sample score, and feedback from the mock and results. A separate mock run checked the timer while its report dialog was open. Feedback fixtures covered a successful stored receipt, retained input on storage failure, and a rate-limit response.
- The app uses the real logo, instructor portrait and original Reading exercise. No new stand-in photos were added. Initial English viewport measurements found about 97 KiB of font data at 1440 and about 125 KiB at 390, with CLS near zero. Arabic used about 188 KiB of font data and measured CLS of 0.024 or less in the sampled views. [Mobile comparison](../../.taste-skill/evidence/mobile-comparison.png)

### Visual gate and release limits

**GATE: OPEN 41** after the third round. The full [gate log](../../.taste-skill/gate-final.log) includes the section rhythm, heading scale, alignment, visual recognition, focus and contrast findings. The QR user-agent check has one waiver because it filters scan counts and leaves the rendered experience the same for visitors and the checker. The founder’s existing public phone and WhatsApp stay intact under the brief.

The optimized build measured LCP of about 1.18 s and CLS of 0.000 in the skill run. Its JavaScript budget passed. The performance script still failed its family count because it includes generated fallback faces, and its local Vercel Analytics and Speed Insights requests returned errors. Timing was sampled under host load. [Optimized performance log](../../.taste-skill/perf-optimized.log)

The local review database has no approved full mock content. The public route therefore shows the unavailable state here. The full protected service and player were exercised using isolated PostgreSQL and browser fixtures. The provider allowance is unverified, so the preview admits zero Writing provider requests. Live Writing success, quota exhaustion and provider-error behavior remain unverified. The extraction launch gate remains blocked.
