# Global Scholars Program

[Open the planner](https://ayafor-bill.github.io/global-scholars-program/) · [Manifest](https://ayafor-bill.github.io/global-scholars-program/agent-manifest.json) · [Resolved network](https://ayafor-bill.github.io/global-scholars-program/scholars.network.json) · [Verification status](STATUS.md)

Global Scholars helps high-achieving students and academic professionals on tight budgets compare funding, application costs and deadlines. This branch contains 11 records spanning the US, Europe and Japan. The site has no affiliation with the institutions listed. See [status](STATUS.md) for which version is live.

## Try it in a minute

1. Choose **Personalize matches → Use demo choices → Show my matches**. Approve the fictional US undergraduate’s environmental interests. Leave sensitive questions blank.
2. Open **NOAA → View details**. Look for the unknown citizenship requirement and follow the official link to check the full criteria.
3. Select **Save to shortlist**. Try cancelling, then approve. Open **Manage application**, check a task and change the stage to **Preparing**. Reload and visit **My applications**.
4. Save NIST too. Under **My applications**, compare gaps and export upcoming program deadlines as `.ics`. Check prerequisite dates separately. The file reveals which programs you chose. Delete it separately if needed.
5. **My profile** lets you delete just preferences or clear all plans too. AI settings have a separate deletion button.

No key is needed for this flow. [Ranking](site/catalog.js) adds four points for level, three for field and two for region. Unmet need adds two for tuition support or need-based awards; prioritizing waivers adds two for a documented, current waiver route. Known blockers rank below other options; closed rounds come last. Unknowns remain visible. Institutions decide eligibility. Only the applicant writes and submits applications.

An explicit level outside the listed options blocks a match. The [TheDream.US eligibility rules](https://www.thedream.us/scholarships/national-scholarship/#eligibility-anchor) exclude federal aid–eligible status categories (including [US permanent residents](https://studentaid.gov/understand-aid/eligibility/requirements/non-us-citizens)), international students and temporary nonimmigrants. “Other status” and skipped answers leave eligibility unresolved.

## AI guide

Use a restricted OpenRouter key on a trusted device. Select **AI model settings**, paste your own key and review the settings. Only `https://openrouter.ai/api/v1` and `openrouter/free` or model names ending in `:free` are supported. Free models vary in availability, rate limits and tool quality. Check the displayed provider and model before confirming. No key is included.

Select **Save and start** and approve browser storage. Try “Find programs in Europe”, “Save Oxford”, “Oxford preparing” or “Compare gaps across my shortlist”. Check the standardized request before approving; unfamiliar wording can fall back to comparison. One approval allows up to 16 free model calls initiated within 90 seconds for that turn. No model lookup is needed. Writes and fictional partner requests ask separately. Verify AI output against official sources.

The `navigator` can search directly and delegates to `intake`, `finder`, `matcher`, `coach` and `tracker`. Eight [site actions](site/site-actions.js) share catalog and storage functions with the manual interface. Profile answers and comparison results stay in the browser. Model requests include standardized questions, public program data, action outcomes and chat context. Keep personal details, documents and secrets out of chat.

“Fictional partner reminder” requests a separate practice network under `partner/` on the same Pages origin. After consent the browser loads public files and runs that agent locally with the approved provider. No real school receives an application. A separate two-origin test exercises cross-origin consent and isolation.

Browser storage is unencrypted. GitHub Pages projects sharing a hostname share an origin. Other scripts on that origin could read saved keys. Use **Delete all AI settings**, close any other open tabs and revoke a key at your provider if needed. Deleting an individual saved setup alone can leave a tab session active. Browser data does not sync across devices.

## Sources and maintenance

Checked December 28, 2026. The catalog includes source links, source-local times, explicit UTC offsets and date checked. Checklist tasks include planning suggestions. Verify each new cycle before changing any date; an expired entry remains visible as passed.

* [Oxford MSc in Water Science, Policy and Management](https://www.ox.ac.uk/admissions/graduate/courses/msc-water-science-policy-and-management) — January 26, 2027 at noon GMT. Official indexed course information; direct automated retrieval returned 403.
* [HKS Equity Fellowship](https://www.hks.harvard.edu/centers/cpl/fellowships/equity-fellowship) — aid January 15, 2027 at noon EST; admission December 1, 2026 at noon EST.
* [Stanford Education FAQ](https://ed.stanford.edu/admissions/faq) and [LDT requirements](https://ed.stanford.edu/admissions/application-reqs/programs) — January 7, 2027 at 11:59 pm PST.
* [Cooke Undergraduate Transfer](https://www.jkcf.org/our-scholarships/undergraduate-transfer-scholarship/how-to-apply/) — **closed December 9, 2026 at 23:59 EST**. No next round projected.
* [ILSPSD Erasmus Mundus](https://master-international-law-erasmusmundus.eu/application-selection-timetable/) — scholarship January 4, 2027 at 23:59 CET. The later self-funded date is excluded.
* [NIST SURF](https://www.nist.gov/surf) — student materials January 26, 2027 at 23:59 EST.
* [EPOG Erasmus Mundus](https://www.epog.eu/admission-and-scholarships/admission/) — two-year program January 27, 2027 at 13:00 CET (Paris).
* [NOAA Hollings](https://www.noaa.gov/office-education/hollings-scholarship/prospective) — January 31, 2027 at 23:59 EST.
* [Swedish Institute](https://si.se/en/apply/scholarships/swedish-institute-scholarships-for-global-professionals/) — February 24, 2027 at 14:59 CET. [Master’s application](https://www.universityadmissions.se/en/key-dates-and-deadlines/autumn-semester-dates/) due January 15 at [end-of-day midnight CET](https://www.universityadmissions.se/en/key-dates-and-deadlines/).
* [TheDream.US](https://www.thedream.us/scholarships/national-scholarship/faqs/) — February 28, 2027 at 23:59 PST.
* [OIST](https://www.oist.jp/admissions/research-internship/apply-research-internship) — fall internship April 15, 2027 at 23:59 JST.

The homepage cites [College Board](https://satsuite.collegeboard.org/k12-educators/fee-waivers/college-application). See [Oxford](https://www.ox.ac.uk/admissions/graduate/application-guide/declaration-and-payment/application-fee-waivers) and [Stanford](https://gradadmissions.stanford.edu/apply/application-fee/school-based-waivers) for conditional waivers. Additional eligibility and funding links appear in each record where available. Some checks used indexed official text where automated access was blocked, including Cooke, NOAA and NIST. Unverified waivers, award estimates and future transfer dates are omitted.

## Reproduce the tests

Use Node 22+, Chrome, Python 3.11+ and Git. The committed static `site/` needs no build. For the official test server and tools:

```sh
git clone https://github.com/cognizant-ai-labs/agentic-web.git upstream
git -C upstream checkout a5efcf59148eebb7f37a97874532f9f6d03637df
python -m pip install --target .deps playwright
node upstream/skills/agentify-website/scripts/serve_site.mjs site --port 8293
```

In a second terminal, with no `CONFORMANCE_*` credentials configured:

```sh
node upstream/conformance/check_site.mjs http://127.0.0.1:8293/ --local-site --scripted-only
node upstream/conformance/check_site.mjs https://ayafor-bill.github.io/global-scholars-program/ --scripted-only
node --test catalog.test.js
python test.py
python agent_test.py
python agent_test.py http://127.0.0.1:8293/ 390
python partner/test.py
node --test upstream/tests/skills/agentify-website/runtime/*.test.mjs
```

Both journeys accept the public URL with a trailing slash. They use temporary Chrome profiles, synthetic keys and intercepted provider traffic. `test.py` refreshes `evidence/` and assumes the demo cycle is current. `agent_test.py` exercises all eight actions and partner consent with scripted streams. Local tests serve partner files from the build. `partner/test.py` uses ports 8294 and 8295 for isolation, invalid graphs, wrong names, execution limits and timeout tests. Deliberately unusable partner model settings test that caller settings prevail.

## Build, license and release

`python build.py` creates the HOCON source, manifest and resolved artifacts, copies the Apache-2.0 [agentify-website runtime](https://github.com/cognizant-ai-labs/agentic-web/tree/a5efcf59148eebb7f37a97874532f9f6d03637df/skills/agentify-website) and applies documented edits: storage namespacing, no loopback credential cookies, free model selection, stricter network validation and redirect refusal. Keep `build.py` in sync with network changes. The upstream builder warns that optional CRUSE widgets are off. This site uses its own forms. The generated discovery files and runtime licenses are included. Original code and illustrations are released under [Apache 2.0](LICENSE).

Only `site/` is deployed. With a tested commit on `main`, `git subtree split --prefix site -b gh-pages` followed by `git push origin gh-pages` updates the Pages branch. Preserve `.nojekyll`, `.well-known`, JSON MIME types and wildcard public GET CORS. Repeat the public checks after deployment. Recheck current official rules, the latest checker and program deadlines before submitting.
