#!/usr/bin/env python3
"""Collect git + GitHub API evidence for the dashboard.

Usage: python3 scripts/collect.py <dir-with-full-clones>
Writes src/data/git-metrics.json. Every number here is counted, never estimated.
Rules (also shown on the Methods page):
  - commits: all branches, merges excluded, authors ending in [bot] excluded,
    and for forks only commits by the repo owner are counted.
  - rework: a commit whose subject contains fix/fixes/fixed/hotfix/revert/restore/rollback/undo,
    or starts with fixup!/squash!. A proxy, not a measurement of redesign.
  - phases: consecutive commit days with no gap over 7 days.
  - times: America/Los_Angeles.
  - runs: GitHub Actions workflow runs, all pages, grouped by workflow and conclusion.
"""
import subprocess, json, re, os, sys, datetime
from zoneinfo import ZoneInfo
LA = ZoneInfo("America/Los_Angeles")
OWNER = "galacticlight"
OWNER_AUTHORS = {"galacticlight", "Prince", "Prince Thai", "Ordis"}
REPOS = ["SKYHUD", "ordis", "japanese-joinery-journey", "quantum-market-sentinel", "meridian-desk",
         "xeno-menu", "home-workout-tracker", "drone-enviro-monitor", "galacticlight.github.io",
         "lunar-emergency-kit", "bashscript", "hello-world", "learning-java-2825378"]
FORKS = {"learning-java-2825378"}
REWORK = re.compile(r'^(fixup!|squash!)|\b(fix|fixes|fixed|hotfix|revert|reverts|restore|rollback|undo)\b', re.I)
GAP_DAYS = 7

def sh(*a, cwd=None):
    return subprocess.run(a, cwd=cwd, capture_output=True, text=True).stdout

def runs(repo):
    out = sh("gh", "api", "--paginate", f"repos/{OWNER}/{repo}/actions/runs?per_page=100",
             "--jq", ".workflow_runs[]|[.name,(.conclusion//\"none\"),.created_at]|@tsv")
    tally, first, last = {}, None, None
    for line in out.strip().splitlines():
        name, concl, created = line.split("\t")
        tally.setdefault(name, {}).setdefault(concl, 0)
        tally[name][concl] += 1
        t = datetime.datetime.fromisoformat(created.replace("Z", "+00:00")).astimezone(LA).isoformat()
        first = min(first or t, t); last = max(last or t, t)
    return {"byWorkflow": tally, "first": first, "last": last}

def pages(repo):
    out = sh("gh", "api", f"repos/{OWNER}/{repo}/pages", "--jq", ".html_url")
    return out.strip() if out.startswith("http") else None

src = sys.argv[1]
data = {"collectedAt": datetime.datetime.now(LA).isoformat(timespec="minutes"), "repos": {}}
for r in REPOS:
    p = os.path.join(src, r)
    sha = sh("git", "rev-parse", "--short", "origin/HEAD", cwd=p).strip()
    log = sh("git", "log", "--all", "--no-merges", "--format=%h%x09%aI%x09%an%x09%s", cwd=p).strip().splitlines()
    human, bots = [], 0
    for l in log:
        h, d, an, s = l.split("\t", 3)
        if an.endswith("[bot]"): bots += 1; continue
        if r in FORKS and an not in OWNER_AUTHORS: continue
        t = datetime.datetime.fromisoformat(d).astimezone(LA)
        human.append({"h": h, "t": t.isoformat(), "s": s, "rw": bool(REWORK.search(s))})
    human.sort(key=lambda c: c["t"])
    days = {}
    for c in human: days[c["t"][:10]] = days.get(c["t"][:10], 0) + 1
    phases, cur = [], None
    for d in sorted(days):
        dd = datetime.date.fromisoformat(d)
        if cur and (dd - datetime.date.fromisoformat(cur["end"])).days <= GAP_DAYS:
            cur["end"] = d; cur["commits"] += days[d]; cur["days"] += 1
        else:
            cur = {"start": d, "end": d, "commits": days[d], "days": 1}; phases.append(cur)
    for ph in phases:
        ph["rework"] = sum(1 for c in human if ph["start"] <= c["t"][:10] <= ph["end"] and c["rw"])
    upstream = 0
    if r in FORKS:
        upstream = sum(1 for l in log if l.split("\t")[2] not in OWNER_AUTHORS)
    data["repos"][r] = {
        "head": sha, "commits": len(human), "botCommits": bots, "upstreamCommits": upstream,
        "rework": sum(c["rw"] for c in human),
        "first": human[0]["t"] if human else None, "last": human[-1]["t"] if human else None,
        "days": days, "phases": phases, "log": human,
        "actions": runs(r), "pages": pages(r),
    }
    print(r, len(human), bots, data["repos"][r]["rework"], len(phases), file=sys.stderr)
os.makedirs("src/data", exist_ok=True)
json.dump(data, open("src/data/git-metrics.json", "w"), indent=1)
