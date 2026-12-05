# Ordis

Generated from `data/projects.yaml` (bot-history snapshot) and `data/metrics.json` (GitHub counts). Every claim keeps its status: confirmed, transcript-only, or contradicted. A value with no source is marked not recorded, never shown as 0.

- **Status:** active
- **Status source:** Portfolio entry 01 (no label); last main commit 2026-11-06
- **Group:** primary
- **Repo:** [galacticlight/ordis](https://github.com/galacticlight/ordis)
- **HEAD:** `b2bd97b` on `main`
- **Last human commit:** Dec 4, 2026, 10:22 PM PT
- **Bot-history snapshot:** Dec 1, 2026, 9:00 PM PT
- **Metrics generated:** Dec 4, 2026, 10:22 PM PT

Real-time desktop AI companion (Electron, Three.js). Built by 10xer with Researcher and Principal QA gating each SHA in the Ordis Companion room.

## GitHub counts

Source: git log --remotes=origin on a partial clone of github.com/galacticlight/ordis at b2bd97b; [bot] authors excluded

| Measure | Value |
|---|---|
| Human commits (all branches) | 82 |
| Human commits on `main` | 69 |
| Bot commits | 0 |
| First human commit | Aug 27, 2026, 5:21 PM PT |
| Last human commit | Dec 4, 2026, 10:22 PM PT |
| Active days (Pacific calendar) | 7 |
| Rework proxy (fix/revert/restore/hotfix/undo/rollback subjects) | 4 of 82 (5%) |
| Actions runs (success / failure / cancelled) | 46 / 12 / 1 |
| Releases | 0 |
| Run SHAs no longer in history | 0 of 57 |

Ship vs fail above is GitHub Actions run conclusions. CI/deploy outcomes, not design outcomes.

Rework proxy: Share of human commits whose subject starts with ^(fix|revert|restore|hotfix|undo|rollback)\b. A keyword proxy, not a measured rework rate.

Matching commits:
- `ad695f2` Dec 4, 2026, 8:44 PM PT — Fix lint in the TTS fallback test (type import).
- `e9085d0` Nov 6, 2026, 8:21 PM PT — Restore the raymarched mercury volume and skip stale apps.
- `95c411a` Aug 28, 2026, 6:32 PM PT — Fix HuggingFace relative redirects so voice extras vendor on macos-14
- `0704c70` Aug 28, 2026, 5:58 PM PT — Fix packaged preload: emit CJS index.js so window.ordis exists

Unmerged branches:
- `eval/recall-set-v1` at `9d10fb6`
- `feat/agent-tools-g2-g4` at `02b971b`
- `feat/local-provider-g1` at `8f28e31`
- `feat/memory-v2` at `d80470f`

Failed Actions runs:
- CI `bea310d` Dec 4, 2026, 8:48 PM PT ([run 47480589727](https://github.com/galacticlight/ordis/actions/runs/47480589727))
- CI `2c308ee` Dec 4, 2026, 8:43 PM PT ([run 47480179652](https://github.com/galacticlight/ordis/actions/runs/47480179652))
- CI `3d5cf8c` Dec 4, 2026, 8:43 PM PT ([run 47480130335](https://github.com/galacticlight/ordis/actions/runs/47480130335))
- CI `bea310d` Dec 4, 2026, 8:42 PM PT ([run 47480101242](https://github.com/galacticlight/ordis/actions/runs/47480101242))
- CI `d3529ce` Dec 4, 2026, 8:42 PM PT ([run 47480093600](https://github.com/galacticlight/ordis/actions/runs/47480093600))
- CI `6b4b6ec` Dec 4, 2026, 8:42 PM PT ([run 47480037678](https://github.com/galacticlight/ordis/actions/runs/47480037678))
- CI `295ee88` Nov 6, 2026, 6:58 AM PT ([run 42238683249](https://github.com/galacticlight/ordis/actions/runs/42238683249))
- CI `8052669` Sep 6, 2026, 12:13 AM PT ([run 34018579346](https://github.com/galacticlight/ordis/actions/runs/34018579346))
- CI `95c411a` Aug 28, 2026, 6:32 PM PT ([run 33226676982](https://github.com/galacticlight/ordis/actions/runs/33226676982))
- CI `785d222` Aug 28, 2026, 6:26 PM PT ([run 33226412893](https://github.com/galacticlight/ordis/actions/runs/33226412893))
- CI `305db2e` Aug 27, 2026, 10:03 PM PT ([run 33143615871](https://github.com/galacticlight/ordis/actions/runs/33143615871))
- CI `12f152c` Aug 27, 2026, 5:21 PM PT ([run 33129461469](https://github.com/galacticlight/ordis/actions/runs/33129461469))

Human commits by ISO week (Monday start):

| Week starting | Commits |
|---|---|
| 2026-08-24 | 32 |
| 2026-08-31 | 14 |
| 2026-11-02 | 13 |
| 2026-11-30 | 23 |

## Phases

- **Personality pack and repo** — done; Aug 27, 2026, 5:04 PM PT → Aug 27, 2026, 5:21 PM PT (17 min). Status: confirmed. Source: Researcher 17:04 PDT; commit 12f152c 17:21 PDT
- **Overlay, security bar, cube-seal** — done; Aug 27, 2026, 5:21 PM PT → Aug 27, 2026, 9:13 PM PT (3 h 52 min). Status: confirmed. Source: commits e589ab3, c355756, 11b2b8f
- **Mac packaging and on-device voice** — done; Aug 27, 2026, 10:03 PM PT → Aug 28, 2026, 5:58 PM PT (19 h 55 min). Status: confirmed. Source: commits 305db2e → 0704c70; runs 33143615871 (failure), 33225103621 (success)
- **Habitat tasks without Harbor** — done; Aug 28, 2026, 7:47 PM PT → Sep 6, 2026, 10:33 AM PT (9 days). Status: confirmed. Source: commits 9f5388d → 72580bc
- **Motion pass** — done; Nov 6, 2026, 6:50 AM PT → Nov 6, 2026, 6:59 AM PT (9 min). Status: confirmed. Source: commits 6ffd976, ccf02cb, 295ee88, 70f878f
- **Raymarched mercury spike** — done; Nov 6, 2026, 5:11 PM PT → Dec 4, 2026, 8:52 PM PT (28 days). Status: confirmed. Source: PR
- **Post-merge cleanup on main** — done; Dec 4, 2026, 8:54 PM PT → Dec 4, 2026, 8:57 PM PT (3 min). Status: confirmed. Source: commits 7ee76f5 (remove unused helpers), b2bd97b (set aside a corrupt memory.json or tasks.json as a sidecar)
- **Steering Harness v1 pass (findings only)** — done; Dec 1, 2026, 11:09 AM PT → Dec 1, 2026, 11:19 AM PT (10 min). Status: transcript-only. Source: Portfolio Design Owner, 2026-12-01 11:19 PST

## Cycle times

- **17 min** — Personality pack to first commit. Aug 27, 2026, 5:04 PM PT → Aug 27, 2026, 5:21 PM PT. Status: confirmed. Source: Researcher 17:04 PDT; 12f152c committed 17:21 PDT
- **24 h 37 min** — First commit to working Mac app. Aug 27, 2026, 5:21 PM PT → Aug 28, 2026, 5:58 PM PT. Status: confirmed. Source: 12f152c → 0704c70 (P0 preload fix); run 33225103621 success
- **3 h 12 min** — Spike start to last spike commit. Nov 6, 2026, 5:11 PM PT → Nov 6, 2026, 8:23 PM PT. Status: confirmed. Source: 3cdb3cb → 997df03
- **28 days** — Spike start to merge on main. Nov 6, 2026, 5:11 PM PT → Dec 4, 2026, 8:52 PM PT. Status: confirmed. Source: 3cdb3cb → d410161 (PR

## Claims from bot history

Tally: 11 confirmed, 3 transcript-only, 0 contradicted.

- **Iteration** (Aug 27, 2026) — No-glitch overlay on main; glitch engine removed.
  - Status: confirmed
  - 10xer · Distinguished Engineer. Evidence: commit e589ab3. The '41 tests passing' figure is transcript-only.
- **Shipped** (Aug 27, 2026) — First-push security bar met: plaintext keys refused, renderer session pinned.
  - Status: confirmed
  - Researcher. Evidence: commit c355756
- **Failed** (Aug 27, 2026) — Missing chat composer on wake called a product fail; three commits with the same subject followed within 8 minutes.
  - Status: confirmed
  - Principal QA Engineer. Evidence: 0c43813, 84178c4, c5b0625 (19:16–19:23 PDT)
- **Failed** (Aug 27, 2026) — macos-14 package job failed: icon under 512×512; fixed with a 1024 px icon.
  - Status: confirmed
  - Ordis Companion. Evidence: run 33143615871 failure on 305db2e; fix cea6924
- **Failed** (Aug 28, 2026) — P0: every packaged Mac build from cea6924 to 24657e4 shipped the wrong preload file. The abed633 artifact called demo-ready was recalled.
  - Status: confirmed
  - Principal QA Engineer. Evidence: run 33223441798 was green on abed633; fix 0704c70 'Fix packaged preload'
- **Rework** (Aug 28, 2026) — Gatekeeper 'damaged' message on the Mac: ad-hoc signing added after pack.
  - Status: confirmed
  - 10xer · Distinguished Engineer. Evidence: commit 1a31318
- **Iteration** (Nov 6, 2026) — Spike frame time (software GL, p50 idle) went from 134.4 ms to 59.3 ms, about 2.4× mesh down to about 1.1×.
  - Status: transcript-only
  - Ordis Companion. Evidence: Ordis Companion room 17:16–17:21 PST; commits 44ecbc3 → 44ec405 confirmed, timings not on GitHub
- **Failed** (Nov 6, 2026) — Chrome lighting pass left the raymarch cube empty, a regression; volume restored.
  - Status: confirmed
  - Principal QA Engineer. Evidence: 23c817d → e9085d0 'Restore the raymarched mercury volume'
- **Failed** (Nov 6, 2026) — Overall FAIL on first-build launch at e9085d0; launcher fix followed.
  - Status: transcript-only
  - Principal QA Engineer. Evidence: Ordis Companion room 20:23 PST; commit 997df03 confirmed
- **Failed** (Nov 6, 2026) — CI failed after moving the package job to macos-15; test expectation updated.
  - Status: confirmed
  - 10xer · Distinguished Engineer. Evidence: run 42238683249 failure on 295ee88; fix 70f878f
- **Improvement** (Dec 1, 2026) — Mercury vs mesh is the one decision with a weighted trade study; four earlier decisions (Electron over Tauri, Kokoro, visual direction, cloud vs local LLM) have none.
  - Status: confirmed
  - Researcher. Evidence: commit bea310d on spike/raymarched-mercury 'Add Steering Harness v1 compliance record and weighted trade study'. Scores (1.45 vs 1.80) are transcript-only.
- **Challenge** (Dec 1, 2026) — README still describes a Sentinel with cyan crescent eyes; code ships the glass cube seal.
  - Status: confirmed
  - Portfolio Design Owner. Evidence: ordis README.md line 3 @ 70f878f; commit 11b2b8f replaced the Sentinel
- **Challenge** (Dec 1, 2026) — 'Shipping a native product' is unsupported: no releases.
  - Status: confirmed
  - Portfolio Design Owner. Evidence: GET /repos/galacticlight/ordis/releases → 0
- **Challenge** (Dec 1, 2026) — No self-scoring loop; no QA of live Harbor replies; nothing measured on a Mac.
  - Status: transcript-only
  - Portfolio Design Owner. Evidence: Portfolio Design Owner 11:19 PST, 2026-12-01

## Lessons

- Green CI is not a working app: the packaged preload bug passed CI for several builds. Status: confirmed. Source: Principal QA Engineer 2026-08-28 17:57 PDT; run 33223441798
- Gate one SHA at a time and only re-run what changed (reusable spike harness). Status: transcript-only. Source: Ordis Companion room 2026-11-06 16:56 PST

## Improvement processes

- Trap tests fail CI on banned speech patterns (glitch/rage lines). Status: confirmed. Source: 10xer 2026-08-27 17:35 PDT; tests/traps.test.ts @ 70f878f
- Proposed self-check loop, score-and-log only first; existing filters stay hard blocks. Status: transcript-only. Source: Portfolio Design Owner 2026-12-01 11:19 PST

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

