# Project intelligence

A one-stop dashboard of every Galacticlight project, current, past and future: phases, ship and fail,
iterations, rework, cycle time, findings, recommendations, assumptions, and a Steering Harness compliance pass
for each. Live at https://galacticlight.github.io/project-dashboard/

- Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml`.
- `src/data/projects.ts`: the curated record. Every claim carries a source.
- `src/data/git-metrics.json`: counted, never estimated. Regenerate with `python3 scripts/collect.py <dir-of-full-clones>`.
- `src/data/harness.ts`: Steering Harness version log; append a version to extend it.
- The command channel ships no endpoint or token. The owner unlocks it per browser session.

Methods: see `/methods/` on the site.
