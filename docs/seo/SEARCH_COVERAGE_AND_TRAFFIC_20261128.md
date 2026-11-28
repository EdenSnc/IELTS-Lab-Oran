# IELTSLab Oran search and traffic review
28 November 2026

## Search Console

The XLSX and ZIP are the same property-wide coverage export. The graph ends on 23 November. It shows 32 indexed URLs and 33 excluded URLs. The graph rose from 18 indexed on 16 November to 32 on 17 November. Site impressions were 347 on 10–16 November and 650 on 17–23 November. The export has no clicks, conversion data, rankings, or URL examples for the exclusion reasons.

| Reported reason | URLs | What can be checked |
|---|---:|---|
| Page with redirect | 6 | HTTP, apex and legacy host variants can legitimately redirect to the canonical destination. Check the examples for any public URL expected to return 200. |
| Excluded by noindex | 3 | Auth, account-only experiences, the Reading sample, waitlist and old platform notice have deliberate exclusions. Confirm the actual examples. |
| Redirect error | 2 | Obtain the two URL examples and last crawl timestamps from the issue detail. The exports do not identify them. |
| Not found | 2 | Verify each example against links and route history. Retain a 404 when there is no replacement. |
| Discovered, currently not indexed | 16 | Check a few representative URLs and their internal links and discovery dates. |
| Crawled, currently not indexed | 2 | Inspect Google’s rendered content and canonical selection. |
| Duplicate, Google selected another canonical | 2 | Compare Google’s chosen URL with the canonical and language alternatives. Validation was already marked started. |

Read-only live crawl on 28 November: all **51** canonical sitemap URLs returned 200 without redirect or noindex, with the expected self-canonical and four language alternates. The sampled HTTP, apex and legacy .tech URLs terminated on the expected page. The longest sampled chain had three permanent hops. Auth, waitlist and sample controls behaved as intended. The test 404 returned 404. These are current responses and cannot identify the two historical examples in Search Console. No Search Console validation, indexing request or sitemap submission was made. [Google Page Indexing guidance](https://support.google.com/webmasters/answer/7440203) · [Google redirect guidance](https://developers.google.com/search/docs/crawling-indexing/301-redirects)

## Local changes

- The public Academic mock detail route returns 200 and has its own canonical and language alternates. Its separate start route takes visitors to account creation and preserves the return path. Private attempts, auth and assessment safeguards stay in place. The isolated preview remains unable to run the complete exam.
- The homepage metadata now describes classroom and one-to-one preparation for the computer-delivered exam. Structured data identifies IELTS Lab Oran as the provider and CCE School as the class venue. It uses the current first-cohort offer when the offer is shown on the page.
- The sitemap dates reflect the changed public pages. The public reference files now agree with the site on venue, first-cohort price, free mock access and official exam payment. These reference files supplement the HTML that crawlers and people can read. [Google guidance for AI search features](https://developers.google.com/search/docs/appearance/ai-features)
- The French payment guide retains its URL and search title. It now answers how to follow up after a transfer and links interested readers to the localized class application with a label that distinguishes it from official exam booking.

## Google Trends and search suggestions

The fresh Google Trends Explore page and its data request both returned HTTP 429. The quantitative review uses the saved **17 November** export covering 20 batches, 99 term rows and 399 related-query rows in Algeria and Oran Province. These cover five years, 12 months and 90 days. Scores are relative to the specific batch. Consider sparse or zero rows alongside actual queries, applicant questions and the live results. [Saved Trends report](GOOGLE_TRENDS_AND_DEMAND_REPORT_20261117.md) · [Raw Trends summary](trends-data-20261117/trends_summary.csv) · [Google Trends data explanation](https://support.google.com/trends/answer/4365533)

| Intent | Evidence and decision |
|---|---|
| Seasonality | The saved five-year Algeria IELTS series averaged 37.6 in August, 36.4 in September and 36.2 in October, versus 18.7 in April. Use the pattern to time updates and verify it against next season’s first-party data. |
| Registration and payment | “Inscription IELTS Algérie” had one nonzero week in its 53-week batch. The exact English payment term had zero sampled weeks. The older Search Console audit still shows the French registration guide leading the listed pages with 4,173 impressions and 14 clicks. Keep the existing registration URL and add answers to the questions people actually call about. |
| Oran | “IELTS Oran” appeared in two of 53 sampled weeks in the Oran Province batch. “Préparation IELTS” appeared in one. Map and test-day logistics have a better immediate research case than multiplying near-identical city pages. |
| Other centres | Constantine and Sétif appeared in two weeks each of the national cities batch. The official IELTS directory lists Sétif alongside Oran, Algiers and Constantine. Each listing still needs a check against current booking availability before publication. |
| Free practice and retakes | “IELTS mock test” appeared in two of 53 weeks. “IELTS One Skill Retake” appeared in one. Give each existing page a plain answer and show the actual access conditions. |
| Local language | “دورة ايلتس” appeared in one national Trends week. On 28 November, fresh Algeria autocomplete suggested “ايلتس وهران” and “سعر الايلتس في الجزائر”, as well as “ielts oran rendez vous”, “centre ielts oran”, “paiement ielts algeria” and “test blanc ielts gratuit”. Eleven of 16 seeds returned suggestions. These guide wording and question discovery. |

The founder reports strong placement and phone enquiries for the payment guide. The current coverage export cannot validate placement for an individual search. Capture a Search Console **Performance** export filtered to that page, then compare queries, clicks and class enquiries by period. [Previous migration and performance audit](SEARCH_CONSOLE_MIGRATION_AUDIT_20261117.md)

## Traffic experiments that follow the payment guide

| Priority | Candidate problem | What the page or tool should do |
|---|---|---|
| 1 | “I transferred the money. Is my IELTS booking confirmed?” | Keep the new answer in the existing registration guide. If calls keep repeating, add a short checklist for bank execution, booking reference, receipt and portal status. Offer a copyable follow-up email with blank fields. |
| 2 | “Where do I go on test day in Oran?” | Publish one practical guide when the venue and procedures are verified. Explain which appointment details govern, the original ID to bring, the separate Speaking appointment, and the difference between an exam centre and the preparation classroom. Include a clear map link and verification date. [Official IELTS directory](https://ielts.org/test-centres?city=all&country=dza&expanded=true) · [British Council test-day instructions](https://www.britishcouncil.dz/fr/examen/ielts/jour-examen) |
| 3 | “Can my parent pay from a different bank?” | Extend the current payment guide with a transfer scenario. The official receipt instructions already allow a different payer name. Get written confirmation of whose ID HSBC requires before documenting a third-party cash deposit. [Official booking instructions](https://www.britishcouncil.dz/fr/examen/ielts/reserver-examen) |
| 4 | “My test is too late, or my ID changed. Who can help?” | Collect the two or three cases callers actually raise, then make a guide that routes people by exam type and what changed. Verify every eligibility rule and expiry with the official Algeria page before publishing. [British Council cancellation and transfer policy](https://www.britishcouncil.dz/fr/examen/ielts/annulation-politique-remboursement) |
| 5 | “Will the result arrive before my deadline?” | Prototype a date-planning tool that explains provider ranges and gives users time for delays. Link to the current preparation and mock pages when relevant. Review date rules whenever the underlying source changes. |

A practical publishing test: collect the exact question people repeat, compare the relevant official pages, identify the decision that still requires work, and write the smallest answer that completes that decision. Put an answer on an existing page when visitors have the same goal. Publish a separate page when the user has a separate decision and there is enough verified local information.

## Website-first acquisition and future platform work

Keep ieltslab.org as the destination for posters, QR codes and social profile links. A social post can show the brand and describe the offer before a visitor opens the website. A visitor’s expectation of an Instagram page is one hypothesis. Search visitors who want payment help and poster visitors who want classes may have different goals. The earlier 27 redirect opens and zero active applications cannot tell us where people stopped.

Once approved, measure by locale and entry path. Track a loaded landing page, Apply and mock clicks, first application field interaction, saved submissions, and real practice starts. Compare each rate with its upstream count. A QR redirect is an open and may repeat. Keep target URLs and attribution intact. Label payment-support contacts separately from class enquiries using anonymous counts. Use a mobile usability session with an Oran learner to test whether the website destination is surprising and whether the offer answers their first question.

**Future e-learning feature — IELTS booking and preparation checklist.** Reuse the existing account and the foundation routing work catalogued in the product backlog. Give candidates one checklist that links the public answers to their next step: choose an exam type, use the official booking portal, verify the payment deadline, check confirmation, then start a suitable practice activity or ask for classes. Make the public checklist functional without an account and offer account-based progress only when useful. Keep provider payment on their official channels. Skip collection of bank data, identity documents and receipts. Start with a read-only prototype and test it with French and Arabic mobile users. Track checklist completion, practice starts and class intent. This feature is recorded for future implementation.

## Release verification

After approval, obtain the two Redirect error examples from Search Console, verify the exact URLs and decide whether a public URL or a legacy alias needs correction. Compare the indexed, declared and selected canonicals of the French registration guide. Confirm mobile rendering and language alternates after release. Changes in index coverage, traffic and applications need a subsequent measurement.

Local verification passed for the public mock pages and their start URLs in English, French and Arabic. The homepage action continued to signup in all three languages. Navbar targets stayed at least 44 pixels tall. Typecheck, lint and 23 focused tests passed. A full local sitemap crawl encountered a development compilation timeout. The live crawl covered all 51 entries.
