# Local hero and direct application preview

Review [English](http://127.0.0.1:3475/en), [group application](http://127.0.0.1:3475/fr#intake), [private lessons](http://127.0.0.1:3475/en#private-lessons), [directions](http://127.0.0.1:3475/en#facility), or the [free Academic mock preview](http://127.0.0.1:3475/en/mock-test). This iteration uses the earlier loopback preview and its isolated settings.

## Homepage

The original floating navbar is back. The hero names both class formats and leads directly to the short form. Study location gets the yellow marker. IELTS is red in the heading. The charcoal card links to the full Academic mock route. The old homepage exercise is gone. The site follows the decision order of applying, finding the venue, meeting the instructor, then questions and guides.

The instructor portrait uses its original 576×1024 aspect ratio and remains fully visible. The photographed report and stamp provide evidence for Amine’s own score. The existing Unsplash study-space image is bundled locally and labelled as illustrative. [Image source](https://images.unsplash.com/photo-1497215728101-856f4ea42174) The embedded OpenStreetMap is loaded on request and uses the centre of the existing location code. Google Maps directions remain available. The contact bubble opens Messenger or WhatsApp on the visitor’s action. The Messenger destination resolves to the business conversation’s login path.

Controls have press and focus feedback. The form shows a pending state, keeps input on failure, and shows a receipt after a successful response. Motion respects the visitor’s reduced-motion setting. There are no background third-party map or Messenger requests on initial load.

## Two-field application

Name and WhatsApp are the only required text fields. The learner can choose group or one-to-one. A published group time is optional and revalidated before saving. Private lessons can collect an optional skill and exam date, with a manual WhatsApp confirmation. The existing lead endpoint and contact normalization are reused. Version 5 stores the selected format and the original QR attribution. Prior detailed applications remain valid.

In Applications, **Private lessons** filters the new requests. The existing protected editor records **Received → Contacted → Booked → Closed**. Marking a lesson Booked requires the confirmed Oran time. The change uses the existing inquiry and founder-details records.

## Mock and Gemini

The real Academic mock route keeps its scoped free entitlement, account controls, and existing delivery engine. The local review database has no published-test schema or approved mock bundle. The recovery records still show that launch is blocked. This iteration did not publish production content or claim the mock’s source fidelity had been approved.

The preview makes zero Writing provider requests. The requested model is `gemini-3.5-flash-lite`. Google sets active limits by project and model, including request and token dimensions. The project’s billing state, current quotas and competing usage were unavailable for verification, so the existing no-provider enforcement stays in effect for the free mock. Essays, objective results and issue reporting keep their existing paths. [Gemini API rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) · [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing)


## Verification

The optimized local build and changed-source ESLint passed. All 28 targeted tests passed. The browser checks covered English, French and Arabic at four widths, two-field group and private submissions, retry with the same submission ID, the original poster scan, the short Reading result and the secure mock fixture. A separate accessibility run checked the French-to-Arabic poster fragment, 200% text sizing, map disclosure, the keyboard contact launcher and the portrait’s contain mode. The protected editor’s schema accepts legacy records and requires a valid Oran time before marking a private lesson Booked.

The live iframe displayed the location marker and responded to zoom from level 14 to 15. The real Messenger link redirected to Messenger, where sign-in is handled by Meta. There was no messaging action. A direct POST in the preview returned HTTP 503 from its local write guard. The browser’s successful receipts came from intercepted synthetic responses.

[Mobile homepage](../../.taste-skill/evidence-direct/en-hero-final-390.png) · [Live map check](../../.taste-skill/evidence-direct/map-live-confirmed.log) · [Accessibility check](../../.taste-skill/evidence-direct/accessibility-final.log)

[Apple motion guidance](https://developer.apple.com/design/human-interface-guidelines/motion) · [Meta’s Messenger documentation](https://developers.facebook.com/docs/messenger-platform/marketing-messages/)

## Visual gate

**GATE: OPEN 44 (rounds used up).** The final run retains checker findings about the section rhythm, guide and footer alignment, visual density and generated focus rules. The full findings and accepted waivers are in the [final gate report](../../.taste-skill/evidence-direct/gate-final.log). The targeted browser checks confirmed that both first-screen actions are unobstructed at 320 and 390 pixels. The mock preview route uses the original navbar, and the illustrative image loads from the local asset.

The source is committed only on the local branch. Production was untouched.
