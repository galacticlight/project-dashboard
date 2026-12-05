# Japanese Joinery Journey

Generated from `data/projects.yaml` (bot-history snapshot) and `data/metrics.json` (GitHub counts). Every claim keeps its status: confirmed, transcript-only, or contradicted. A value with no source is marked not recorded, never shown as 0.

- **Status:** paused
- **Status source:** No commits since 2026-10-14 (git); 1 of 28 milestones done (src/data/phases.json @ d8feef6)
- **Group:** primary
- **Repo:** [galacticlight/japanese-joinery-journey](https://github.com/galacticlight/japanese-joinery-journey)
- **Live:** https://galacticlight.github.io/japanese-joinery-journey/
- **HEAD:** `d8feef6` on `main`
- **Last human commit:** Oct 14, 2026, 2:57 PM PT
- **Bot-history snapshot:** Dec 1, 2026, 9:00 PM PT
- **Metrics generated:** Dec 4, 2026, 10:22 PM PT

Public learning roadmap for Japanese joinery: seven phases, budget, tools, joints and a journal. Built by Grok Bot, QA'd by Principal QA Engineer.

## GitHub counts

Source: git log --remotes=origin on a partial clone of github.com/galacticlight/japanese-joinery-journey at d8feef6; [bot] authors excluded

| Measure | Value |
|---|---|
| Human commits (all branches) | 8 |
| Human commits on `main` | 8 |
| Bot commits | 0 |
| First human commit | Oct 13, 2026, 9:31 AM PT |
| Last human commit | Oct 14, 2026, 2:57 PM PT |
| Active days (Pacific calendar) | 2 |
| Rework proxy (fix/revert/restore/hotfix/undo/rollback subjects) | 1 of 8 (13%) |
| Actions runs (success / failure / cancelled) | 10 / 0 / 1 |
| Releases | 0 |
| Run SHAs no longer in history | 8 of 10 |

Ship vs fail above is GitHub Actions run conclusions. CI/deploy outcomes, not design outcomes.

Rework proxy: Share of human commits whose subject starts with ^(fix|revert|restore|hotfix|undo|rollback)\b. A keyword proxy, not a measured rework rate.

Matching commits:
- `d8feef6` Oct 14, 2026, 2:57 PM PT — Fix Odate resource: Open Library borrow unavailable; link used AbeBooks copies

Human commits by ISO week (Monday start):

| Week starting | Commits |
|---|---|
| 2026-10-12 | 8 |

## Phases

- **Site built and launched** — done; Oct 13, 2026, 9:27 AM PT → Oct 13, 2026, 9:34 AM PT (7 min). Status: confirmed. Source: Grok Bot 09:27 / 09:34 PDT; Actions run 38431211850 success 09:31 PDT
- **QA pass and 9 fixes** — done; Oct 13, 2026, 9:35 AM PT → Oct 13, 2026, 9:48 AM PT (13 min). Status: confirmed. Source: Principal QA 09:37 PDT; commit 0562aed; re-check 09:48 PDT
- **Budget realism (contingency, unplanned bucket)** — done; Oct 13, 2026, 2:38 PM PT → Oct 13, 2026, 5:36 PM PT (2 h 58 min). Status: confirmed. Source: commits d3f2d44, d61339c
- **Learning phases p0–p6** — open. Status: confirmed. Source: phases.json: 1 of 28 milestones done

### Recorded in the repo

Source: galacticlight/japanese-joinery-journey/src/data/phases.json @ d8feef6

| Phase | Milestones done | Planned hours done |
|---|---|---|
| 学 Study & Space | 1 of 4 | 2 of 20 |
| 研 Starter Kit & Sharpening | 0 of 5 | 0 of 40 |
| 継 First Joints | 0 of 5 | 0 of 60 |
| 作 First Projects | 0 of 4 | 0 of 80 |
| 組 Splices & Connections | 0 of 4 | 0 of 80 |
| 組子 Kumiko | 0 of 3 | 0 of 60 |
| 匠 Advanced Joinery | 0 of 3 | 0 of 100 |

## Cycle times

- **7 min** — Request to live site. Oct 13, 2026, 9:27 AM PT → Oct 13, 2026, 9:34 AM PT. Status: confirmed. Source: Grok Bot 09:27 PDT (request) and 09:34 PDT; run 38431211850 success at 09:31 PDT
- **8 min** — QA report to fixes live. Oct 13, 2026, 9:37 AM PT → Oct 13, 2026, 9:45 AM PT. Status: transcript-only. Source: Principal QA 09:37 PDT; Grok Bot 09:45 PDT (the fix commit's SHA was later rewritten)

## Claims from bot history

Tally: 3 confirmed, 1 transcript-only, 0 contradicted.

- **Iteration** (Oct 13, 2026) — QA found nothing critical but 9 issues, including a vulnerable Astro version and broad deploy permissions.
  - Status: confirmed
  - Principal QA Engineer. Evidence: Live matched e1c1d57: run 38431372328 success. That SHA is no longer on main (history rewritten).
- **Rework** (Oct 13, 2026) — All 9 QA fixes deployed; system fonts; actions pinned to SHAs.
  - Status: confirmed
  - Grok Bot. Evidence: commit 0562aed 'QA fixes: Astro 7 (audit clean), least-privilege SHA-pinned workflow…'
- **Iteration** (Oct 13, 2026) — Lighthouse reached 100 in all four categories after fixes.
  - Status: transcript-only
  - Grok Bot. Evidence: Grok Bot 09:45 PDT. Git records only 98/100/100/100 (commit 9375b90 subject).
- **Rework** (Oct 13, 2026) — Budgets lacked scrap allowance; per-phase contingency and an unplanned bucket added.
  - Status: confirmed
  - Grok Bot. Evidence: commits d3f2d44, d61339c

## Lessons

- Ask QA before pushing: QA held its fixes until the owner OK'd repo changes. Status: transcript-only. Source: Principal QA Engineer 2026-10-13 09:38 PDT

## Improvement processes

- Prebuild budget consistency check (warns, never fails). Status: confirmed. Source: scripts/check-budgets.mjs @ d8feef6

## Not recorded

- Challenges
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

