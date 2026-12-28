# Global Scholars Program

[Open the planner](https://ayafor-bill.github.io/global-scholars-program/) · [Manifest](https://ayafor-bill.github.io/global-scholars-program/agent-manifest.json) · [Resolved network](https://ayafor-bill.github.io/global-scholars-program/scholars.network.json) · [Verification status](STATUS.md)

Global Scholars helps students and returning academics compare graduate opportunities and keep track of their own applications. The three-record pilot covers the US (also the demo student's home) and the UK. It has no affiliation with the institutions listed.

## Try it in a minute

1. Choose **Personalize matches → Use demo choices → Show my matches**. Review the local save prompt. The fictional student is interested in public policy, prefers the US and applied to HKS on time.
2. Open **Equity Fellowship → View details**. Compare the earlier admissions deadline with the financial aid deadline. Read the source and suggested tasks. Check all dates before acting.
3. Select **Save to shortlist**. Try cancelling, then approve. Open **Manage application**, check a task and change the stage to **Preparing**. Reload and visit **My applications**.
4. Remove the plan or clear all planning data under **My profile**. AI settings have a separate deletion button.

No key is needed for this flow. The ranking in [catalog.js](site/catalog.js) adds two points for a field match and one for region. Missed deadlines and a known missed HKS prerequisite rank below other records. This is a preference and prerequisite screen. A school must assess qualifications and determine eligibility. The site cannot contact schools, verify submissions, guarantee funding or write an essay for you.

## AI guide

Use a restricted OpenRouter key on a trusted device. Select **AI model settings**, paste your own key and review the settings. Only `https://openrouter.ai/api/v1` and `openrouter/free` or model names ending in `:free` are supported. Free models vary in availability, rate limits and tool quality. Check the displayed provider and model before confirming. No key is included.

Try “Find programs in Europe”, “Open profile”, “Show matches”, “Show Oxford checklist”, “Save Oxford”, “Oxford preparing” or “Show tracker”. The page maps these requests to a small vocabulary locally. Check the proposed interpretation before approving. Unrecognized wording can fall back to comparison. Approval covers a maximum of 16 model calls in two minutes for that turn. Provider model-list checks and plan changes ask separately. AI output may be wrong; compare it against the official source.

The `navigator` delegates to `intake`, `finder`, `matcher`, `coach` and `tracker`. The seven [site actions](site/site-actions.js) share catalog and storage functions with the manual interface. Intake, match explanations and tracking display private state on this page. Model requests include standardized questions, public program data, action outcomes and chat context. The guide never needs personal details. Do not paste personal information, documents or secrets into chat.

Browser storage is unencrypted. GitHub Pages projects sharing a hostname share an origin. Other scripts on that origin could read saved keys. Use **Delete all AI settings**, close any other open tabs and revoke a key at your provider if needed. Deleting an individual saved setup alone can leave a tab session active. Browser data does not sync across devices.

## Sources and maintenance

Checked December 28, 2026. The catalog includes source links, source-local times, explicit UTC offsets and date checked. Checklist tasks include planning suggestions. Verify each new cycle before changing any date; an expired entry remains visible as passed.

* [Oxford MSc in Water Science, Policy and Management](https://www.ox.ac.uk/admissions/graduate/courses/msc-water-science-policy-and-management) — January 26, 2027 at noon GMT. Official indexed course information; direct automated retrieval returned 403.
* [HKS Equity Fellowship](https://www.hks.harvard.edu/centers/cpl/fellowships/equity-fellowship) — aid January 15, 2027 at noon EST; admission December 1, 2026 at noon EST.
* [Stanford Education FAQ](https://ed.stanford.edu/admissions/faq) and [LDT requirements](https://ed.stanford.edu/admissions/application-reqs/programs) — January 7, 2027 at 11:59 pm PST.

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
node upstream/conformance/check_site.mjs http://127.0.0.1:8293/ --local-site
node upstream/conformance/check_site.mjs https://ayafor-bill.github.io/global-scholars-program/
python test.py
python agent_test.py
python partner/test.py
node --test upstream/tests/skills/agentify-website/runtime/*.test.mjs
```

Add `--scripted-only` to guarantee zero live checker inference even if credentials exist. Both Python journey tests accept the public URL with a trailing slash as their first argument. They use temporary Chrome profiles and random stand-ins, intercept provider traffic, and make no live model calls. `test.py` refreshes screenshots in `evidence/` and assumes the pilot cycle is still current. `agent_test.py` supplies streaming replies to exercise all seven actions. `partner/test.py` starts temporary servers on 8294 and 8295, adds one peer to a temporary copy and tests consent, wrong names, key isolation, private context, invalid graphs, execution limits and an ambiguous timeout. The partner has no real school data. Its deliberately unusable model and router test that caller settings prevail. The published site has a closed peer policy and no partner dependencies.

## Build, license and release

`python build.py` creates the HOCON source, manifest and resolved artifacts, copies the Apache-2.0 [agentify-website runtime](https://github.com/cognizant-ai-labs/agentic-web/tree/a5efcf59148eebb7f37a97874532f9f6d03637df/skills/agentify-website) and applies documented edits: storage namespacing, no loopback credential cookies, free model selection, stricter network validation and redirect refusal. Keep `build.py` in sync with network changes. The upstream builder warns that optional CRUSE widgets are off. This site uses its own forms. The generated discovery files and runtime licenses are included. Original code and illustrations are released under [Apache 2.0](LICENSE).

Only `site/` is deployed. With a tested commit on `main`, `git subtree split --prefix site -b gh-pages` followed by `git push origin gh-pages` updates the Pages branch. Preserve `.nojekyll`, `.well-known`, JSON MIME types and wildcard public GET CORS. Repeat the public checks after deployment. Recheck current official rules, the latest checker and program deadlines before submitting.
