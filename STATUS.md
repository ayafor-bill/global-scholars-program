# Checklist status · December 28, 2026

[Website](https://ayafor-bill.github.io/global-scholars-program/) · [Source](https://github.com/ayafor-bill/global-scholars-program) · [Test instructions](README.md) · [Submission draft](SUBMISSION.md)

**Official checker PASS locally and on HTTPS** (scripted only). [Deployment 0ec0e61](https://github.com/ayafor-bill/global-scholars-program/actions/runs/52258541008) publishes the site from `16aab47`. All eight actions passed on desktop and phone with scripted provider replies. A live model test is outstanding for this version. The [fictional desk](https://ayafor-bill.github.io/global-scholars-program/partner/) shares the Pages origin. Public consent passed for approval and refusal; separate origins were tested locally only.

**Differences:** BYOK is optional in the first workbook and in the spec when a default path works. This project requires BYOK for AI and supports a key-free manual journey. The build workbook requires default router metadata and two-origin tests even though public partner links are optional in the submission workbook. The release declares a free BYOK route and uses a separate local mock for composition tests. The spec permits a site model policy. The skill template suggests Otari and automatically runs reversible writes; the project restricts inference to free OpenRouter models and confirms every plan write. No deadline discrepancy was found. Devpost blocked full-page access; indexed official rules and schedule were used. Review the complete official text before entry.

## Checklist: 9/15 complete

| ID | Item | Status | Evidence or remaining work |
|---|---|---|---|
| 1 | Standard open web stack | Complete | Chrome journey tests at 1366, 390 and 320 px. |
| 2 | Publicly hosted URL | Complete | https://ayafor-bill.github.io/global-scholars-program/ |
| 3 | Conforming .json manifest | Complete | https://ayafor-bill.github.io/global-scholars-program/agent-manifest.json |
| 4 | Browser runtime file | Complete | HTTPS checker P1; six agents in the browser. |
| 5 | Interaction interface | Complete | AI guide and local journey tested. |
| 6 | Website interaction | Complete | agent_test.py exercised all eight actions. |
| 7 | Open source | Complete | https://github.com/ayafor-bill/global-scholars-program · Apache 2.0; published on main. |
| 8 | LLM/API key configuration UI | Complete | Saved and removed a synthetic setup in Chrome. |
| 9 | Cross-site agent communication | In Progress | Published fictional desk: https://ayafor-bill.github.io/global-scholars-program/partner/ · HTTPS consent passed. Same public origin; two distinct origins tested locally only. |
| 10 | Reusable community tools | In Progress | Reusable catalog and browser test fixtures in the source repository. No separate tool listing. |
| 11 | Text description | In Progress | Draft in SUBMISSION.md. Paste into Devpost after review. |
| 12 | Screenshots | Complete | Public desktop and phone captures in evidence/. Attach after review. |
| 13 | Demo video (under 2 min) | In Progress | Record in your own voice and upload publicly. 1:48 outline in SUBMISSION.md. |
| 14 | Mozilla Otari feedback | Not Started | Conditional. No Otari use for live inference; leave blank unless applicable. |
| 15 | Submit before deadline | Not Started | Submit by January 11, 2027 at 8:00 AM PST. |

## Build Checklist: 30/33 complete

| ID | Item | Status | Evidence or remaining work |
|---|---|---|---|
| P1-01 | Define identity and metadata | Complete | scholars / navigator; public manifest validated. |
| P1-02 | Author internal agents | Complete | Six reachable agents; individually exercised in Chrome. |
| P1-03 | Add invocation schemas | Complete | Function request schemas and validated website action input schemas. No structured agent reply contract. |
| P1-04 | Separate confidential logic | Complete | Public instructions only. No personal profile contents returned by site actions. |
| P1-05 | Declare external capabilities | Complete | Closed policy with one allowed origin and an explicit fictional partner URL. |
| P1-06 | Resolve the artifact | Complete | Resolved network passed N3–N4. |
| P2-01 | Create agent-manifest.json | Complete | site/agent-manifest.json validated locally and over HTTPS. |
| P2-02 | Create links.json | Complete | Empty links map verified via L1. No symbolic peers. |
| P2-03 | Bundle optional coded tools | Not Started | Optional. No coded-tool bundle used. |
| P2-04 | Deploy over HTTPS with CORS | Complete | Pages deployment 0ec0e61 passed HTTPS and wildcard CORS checks, including partner JSON. |
| P3-01 | Pre-flight validation | Complete | Malformed network, missing tool, duplicate agent and invalid front tests passed. |
| P3-02 | Core agent loop | Complete | Streaming tool delegation exercised. Runtime history bounded to 24 messages. |
| P3-03 | Default inference setup | Complete | Free OpenRouter route tested with scripted BYOK responses. |
| P3-04 | BYOK configuration UI | Complete | Only permitted router and free model identifiers allowed. Tested with a synthetic key. |
| P3-05 | BYOK local storage | Complete | Origin storage and deletion tested. Loopback cookie mirroring disabled. |
| P3-06 | BYOK key isolation | Complete | Checker P6 and browser canary tests passed. |
| P3-07 | Local site actions | Complete | Eight registered actions; see site/site-actions.js. |
| P3-08 | Outcome accuracy | Complete | Cancelled write left store unchanged. Synthetic timeout returned unknown after one attempt. |
| P4-01 | Origin consent gates | Complete | Mock origin consent precedes contact. Redirects fail closed. No MCP in release. |
| P4-02 | Exact peer resolution | Complete | Exact name accepted; wrong name refused in browser test. |
| P4-03 | Router isolation | Complete | Partner fixture uses an unusable router; caller retained its approved route. |
| P4-04 | Private-context (sly_data) filtering | Complete | Private marker absent from requests. Upstream private-context tests passed. |
| P4-05 | User-owned writes | Complete | Local confirmation identifies origin and proposed edit. Save denial and approval checked. |
| P4-06 | Execution bounds | Complete | Runtime caps and deadline tests; explicit depth refusal. Per-turn browser approval limit. |
| P4-07 | Fail-closed error handling | Complete | Invalid network, denied origin, cycle and depth errors tested with visible browser messages. |
| P4-08 | Sandbox optional code | Not Started | Optional. No coded bundles run. |
| P5-01 | Publish & load 2-agent network | Complete | Six-agent network passed the official checker locally and on HTTPS. |
| P5-02 | Verify browser inference | In Progress | Scripted browser automation passed. Live BYOK screenshot applies only to previous release. |
| P5-03 | Test agent + capability calls | Complete | Checker navigator → website_search_programs. All eight actions independently tested. |
| P5-04 | Test cross-origin peer load | Complete | Local second-origin browser test: approval loads practice; denial prevents contact. |
| P5-05 | Verify BYOK non-disclosure | Complete | No authorization header or cookies sent to mock peer; router override rejected. |
| P5-06 | Verify sly_data isolation | Complete | No private marker sent to mock peer or model. No private fields allowed downstream. |
| P5-07 | Verify negative test cases | Complete | Browser tests verified visible failures for invalid graph, cycle, excessive depth and denied origin without unauthorized contact. |
