# Portfolio site

Generated from `data/projects.yaml` (bot-history snapshot) and `data/metrics.json` (GitHub counts). Every claim keeps its status: confirmed, transcript-only, or contradicted. A value with no source is marked not recorded, never shown as 0.

- **Status:** live
- **Status source:** https://galacticlight.github.io/ (Pages, workflow build)
- **Group:** primary
- **Repo:** [galacticlight/galacticlight.github.io](https://github.com/galacticlight/galacticlight.github.io)
- **Live:** https://galacticlight.github.io/
- **HEAD:** `ee26aca` on `main`
- **Last human commit:** Nov 30, 2026, 8:54 PM PT
- **Bot-history snapshot:** Dec 1, 2026, 9:00 PM PT
- **Metrics generated:** Dec 4, 2026, 10:22 PM PT

Astro static portfolio in ink, washi and muted gold. Built by Portfolio Design Owner; lunar 07 added by the lunar fleet.

## GitHub counts

Source: git log --remotes=origin on a partial clone of github.com/galacticlight/galacticlight.github.io at ee26aca; [bot] authors excluded

| Measure | Value |
|---|---|
| Human commits (all branches) | 6 |
| Human commits on `main` | 6 |
| Bot commits | 0 |
| First human commit | Nov 13, 2026, 3:49 PM PT |
| Last human commit | Nov 30, 2026, 8:54 PM PT |
| Active days (Pacific calendar) | 2 |
| Rework proxy (fix/revert/restore/hotfix/undo/rollback subjects) | 0 of 6 (0%) |
| Actions runs (success / failure / cancelled) | 6 / 0 / 0 |
| Releases | 0 |
| Run SHAs no longer in history | 0 of 6 |

Ship vs fail above is GitHub Actions run conclusions. CI/deploy outcomes, not design outcomes.

Rework proxy: Share of human commits whose subject starts with ^(fix|revert|restore|hotfix|undo|rollback)\b. A keyword proxy, not a measured rework rate.

Human commits by ISO week (Monday start):

| Week starting | Commits |
|---|---|
| 2026-11-09 | 3 |
| 2026-11-30 | 3 |

## Phases

- **Design direction** — done; Nov 13, 2026, 3:02 PM PT → Nov 13, 2026, 3:05 PM PT (3 min). Status: transcript-only. Source: Portfolio Design Owner 15:02 / 15:05 PST
- **Initial build (five sections)** — done; Nov 13, 2026, 3:46 PM PT → Nov 13, 2026, 3:51 PM PT (5 min). Status: confirmed. Source: commits 7f2b11d, 6a17c65; runs 43529938148, 43530179524
- **SKYHUD added + ambient motion** — done; Nov 13, 2026, 11:11 PM PT → Nov 13, 2026, 11:14 PM PT (3 min). Status: confirmed. Source: commit 35f9c48; run 43570119809
- **Lunar 07 + 10 s sequence** — done; Nov 30, 2026, 5:11 PM PT → Nov 30, 2026, 8:54 PM PT (3 h 43 min). Status: confirmed. Source: commits 9b6cfb4, aa37239, ee26aca
- **Harness pass on sections 01–02 (copy fixes proposed)** — open; Dec 1, 2026, 11:10 AM PT. Status: transcript-only. Source: Portfolio Design Owner 2026-12-01 11:19 PST; not pushed

## Cycle times

- **3 min** — Build go to first deploy. Nov 13, 2026, 3:46 PM PT → Nov 13, 2026, 3:49 PM PT. Status: confirmed. Source: owner message 15:46 PST (Portfolio Design Owner session); 7f2b11d 15:49:16; run 43529938148 success
- **3 min** — SKYHUD request to deploy. Nov 13, 2026, 11:11 PM PT → Nov 13, 2026, 11:14 PM PT. Status: confirmed. Source: owner message 23:11 PST; 35f9c48 23:14; run 43570119809 success

## Claims from bot history

Tally: 3 confirmed, 2 transcript-only, 0 contradicted.

- **Shipped** (Nov 13, 2026) — Repo created and commit 7f2b11d landed at 3:49 PM PT with five sections and the Pages workflow.
  - Status: confirmed
  - Portfolio Design Owner. Evidence: 7f2b11d 2026-11-13 15:49:16 PST; run 43529938148 success
- **Improvement** (Nov 13, 2026) — Kept gold as the single accent; avoided an icon whose teal would break that rule.
  - Status: transcript-only
  - Portfolio Design Owner. Evidence: Portfolio Design Owner 15:50 PST
- **Rework** (Nov 13, 2026) — SKYHUD was missing from the first scope; added as 02 and the rest renumbered.
  - Status: confirmed
  - Portfolio Design Owner. Evidence: 35f9c48 'Add SKYHUD as 02, renumber…'
- **Shipped** (Dec 1, 2026) — Actions totals across 5 repos at 11:14 AM: 378 succeeded, 7 failed.
  - Status: confirmed
  - Dev CEO. Evidence: Recount from Actions API for SKYHUD, portfolio, joinery, ordis, quantum-market-sentinel matches 378 / 7 up to that time
- **Challenge** (Dec 1, 2026) — Section 02 'all computed in your browser' overstates it: forecast, space weather and ISS position are fetched.
  - Status: transcript-only
  - Portfolio Design Owner. Evidence: Portfolio Design Owner 2026-12-01 11:19 PST

## Lessons

- Inventory the account before scoping: one shipped project was missed in the first build. Status: confirmed. Source: owner message 2026-11-13 23:11 PST; commit 35f9c48

## Improvement processes

- Every motion is gated by prefers-reduced-motion. Status: confirmed. Source: src/styles/global.css @ ee26aca

## Not recorded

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

