# Devpost draft — Global Scholars Program

**One-line pitch:** Find funding, catch a missed prerequisite and turn a promising program into a checklist you control.

### Inspiration

A student looking for tuition support can find a January fellowship deadline and miss a separate admissions deadline in December. For someone balancing study, work and a limited budget, that distinction can decide where to spend an evening. We wanted to make those decisions easier to check.

### What it does

Global Scholars compares a small, sourced set of graduate opportunities in the United States and Europe. Students choose a field and region, see why a program surfaced, check the official deadline and turn a shortlist into a trackable plan. A fictional US student demonstrates how earlier admissions requirements affect the search for aid. Writing support uses questions to help students develop their own ideas. Students submit their own applications.

### How we built it

A static site publishes a resolved agent network and runs it in a browser. One navigator delegates to five specialists for intake, discovery, matching, coaching and tracking. Seven website actions connect them to the same catalog and planner used by the interface. A browser-side interpreter turns chat input into a short request that students review. Local preferences and checklist records stay on the device. The optional guide uses the visitor’s key with free models; the planner also works without a key.

### What we learned

An action can run successfully while the student declines the proposed change. We tested that distinction by refusing a shortlist save, verifying that nothing changed, then approving and reloading the tracker. A separate mock university also tests whether another agent network can run with permission while the caller retains control over its provider and key.

### Testing and next steps

The official checker passed locally and on the public HTTPS site with scripted responses. Browser tests covered desktop and phone widths. In a separate live test, a free model returned Oxford’s program and deadline for a Europe search. An earlier request timed out, so response times remain a concern. Next priorities are expanding the verified catalog with local advisers, refreshing deadline cycles and evaluating free models with fictional cases.

* Website: https://ayafor-bill.github.io/global-scholars-program/
* Source: https://github.com/ayafor-bill/global-scholars-program
* Screenshots: `evidence/discover-1366.png`, `evidence/guide-390.png`, `evidence/tracker-390.png`
* Public YouTube URL: add after recording.

## 1:48 video outline — record in your own voice

| Time | Browser footage | Explain in your own words |
|---|---|---|
| 0:00–0:12 | Open Discover. | Why a promising scholarship can be unusable if a separate application was missed. |
| 0:12–0:27 | Open profile, choose fictional demo choices, approve locally. | Why the student can explore without sharing a resume or purchasing access. |
| 0:27–0:45 | Show the fellowship explanation and the two dates. | Which earlier step matters, where the source is and what still needs checking. |
| 0:45–1:01 | Show the checklist and writing tip. Cancel a save, then approve. | Why the student controls every change and writes their own responses. |
| 1:01–1:18 | Check a task, set Preparing, reload the tracker in a phone viewport. | What persists and why a status change never submits an application. |
| 1:18–1:38 | Show the published network and a browser test of a specialist action. Label scripted replies clearly. | How the navigator delegates and calls a real local action. Never show a key or account information. |
| 1:38–1:48 | Return to the planner. | Current three-record scope and what you would verify next. |

Use your own explanation and original screen capture. Hide unrelated tabs, third-party branding and account details. No music is needed. Upload publicly to YouTube and attach the URL, description, site, source and screenshots on Devpost before January 11, 2027, 8:00 AM PST. Check the official form and rules before submission.
