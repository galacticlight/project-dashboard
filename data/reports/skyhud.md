# SKYHUD

Generated from `data/projects.yaml` (bot-history snapshot) and `data/metrics.json` (GitHub counts). Every claim keeps its status: confirmed, transcript-only, or contradicted. A value with no source is marked not recorded, never shown as 0.

- **Status:** live
- **Status source:** https://galacticlight.github.io/SKYHUD/
- **Group:** related
- **Repo:** [galacticlight/SKYHUD](https://github.com/galacticlight/SKYHUD)
- **Live:** https://galacticlight.github.io/SKYHUD/
- **HEAD:** `069b958` on `main`
- **Last human commit:** Nov 1, 2026, 7:19 AM PT
- **Bot-history snapshot:** Dec 1, 2026, 9:00 PM PT
- **Metrics generated:** Dec 4, 2026, 10:22 PM PT

Night-sky dashboard; gated per SHA by Principal QA in the Ordis Companion room.

## GitHub counts

Source: git log --remotes=origin on a partial clone of github.com/galacticlight/SKYHUD at 069b958; [bot] authors excluded

| Measure | Value |
|---|---|
| Human commits (all branches) | 121 |
| Human commits on `main` | 121 |
| Bot commits | 94 |
| First human commit | Aug 22, 2026, 9:46 AM PT |
| Last human commit | Nov 1, 2026, 7:19 AM PT |
| Active days (Pacific calendar) | 4 |
| Rework proxy (fix/revert/restore/hotfix/undo/rollback subjects) | 3 of 121 (2%) |
| Actions runs (success / failure / cancelled) | 212 / 1 / 0 |
| Releases | 0 |
| Run SHAs no longer in history | 0 of 113 |

Ship vs fail above is GitHub Actions run conclusions. CI/deploy outcomes, not design outcomes.

Rework proxy: Share of human commits whose subject starts with ^(fix|revert|restore|hotfix|undo|rollback)\b. A keyword proxy, not a measured rework rate.

Matching commits:
- `fa4d914` Nov 1, 2026, 7:19 AM PT — Fix glance test regex (min() has a comma); df02543 shipped it failing
- `7ddbf74` Oct 24, 2026, 7:58 PM PT — Fix: a fresh live ISS reading was always labelled stale (parseIssNow gives a Date, issReadingFresh only took numbers); test with parseIssNow output
- `1269aa1` Aug 22, 2026, 8:17 PM PT — Fix visor overlay and add NASA news, citizen asks, and grants

Failed Actions runs:
- pages build and deployment `3c8929d` Nov 2, 2026, 12:22 PM PT ([run 41518536993](https://github.com/galacticlight/SKYHUD/actions/runs/41518536993))

Human commits by ISO week (Monday start):

| Week starting | Commits |
|---|---|
| 2026-08-17 | 9 |
| 2026-10-19 | 45 |
| 2026-10-26 | 67 |

## Phases

Not recorded.

## Cycle times

Not recorded. No dated start and ship events exist for this project.

## Claims from bot history

Tally: 2 confirmed, 0 transcript-only, 0 contradicted.

- **Iteration** (Oct 24, 2026) — Fast-forward pushes gated by QA: c14c438 → 600a759 → 8d381ac → a04a5ff → a37c99e.
  - Status: confirmed
  - Ordis Companion. Evidence: all five SHAs on main
- **Challenge** (Dec 1, 2026) — README says launch data refreshes about every 2 h; recent runs were at least 5.4 h apart, 4 gaps over 12 h.
  - Status: confirmed
  - Portfolio Design Owner. Evidence: Last 31 launches.yml runs: min gap 5.4 h, median 8.9 h, 4 > 12 h (Actions API, 2026-12-01)

## Lessons

Not recorded.

## Improvement processes

Not recorded.

## Not recorded

- Design phases
- Cycle times
- Lessons learned
- Improvement processes
- Design-level ship vs fail decisions (only CI/deploy outcomes exist)
- Rework rate measured from reviews or issues (no issues or PRs exist; keyword proxy only)

## Conversations read

- Dev CEO
- Lunar Kit Architect
- Lunar 3D Viz Engineer
- Lunar Thesis Writer
- Lunar Emergency Kit (coordination room)
- Harness QA
- Steering Harness
- Portfolio Design Owner
- Ordis Companion (room)
- 10xer · Distinguished Engineer
- Researcher
- Principal QA Engineer
- Grok Bot

Keyword searches (SearchTranscripts) over each bot's said messages plus the newest ~25 messages of each transcript (ReadTranscript). Not every message of the longer transcripts (some over 1,000 positions) was read, so absence of a claim here does not mean it never happened.

Only projects with a public GitHub repo are included. Local-only projects, and material that exists only on a local machine (code, assumptions, thesis text and figures), are excluded.

