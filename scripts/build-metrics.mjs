#!/usr/bin/env node
// Recomputes GitHub-derived metrics for every repo listed in data/projects.yaml and writes data/metrics.json.
// Requires: git, and the gh CLI authenticated (locally) or GH_TOKEN set (in Actions).
// Counts only. It never writes author names or emails. Bot commits ([bot] authors) are counted separately.
// Transcript-derived data is NOT produced here (CI cannot read bot transcripts); it lives in data/projects.yaml.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';

const ROOT = new URL('..', import.meta.url).pathname;
const CACHE = join(ROOT, '.cache', 'repos');
const FIXISH = /^(fix|revert|restore|hotfix|undo|rollback)\b/i;
const sh = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: 'utf8', maxBuffer: 256 << 20, ...opts }).trim();
const gh = (path) => JSON.parse(sh('gh', ['api', '--paginate', '--slurp', path]));
const ghOne = (path) => { try { return JSON.parse(sh('gh', ['api', path], { stdio: ['ignore', 'pipe', 'ignore'] })); } catch { return null; } };

function weekStart(iso) {
  const d = new Date(iso); const day = (d.getUTCDay() + 6) % 7;
  d.setUTCDate(d.getUTCDate() - day); return d.toISOString().slice(0, 10);
}

function repoMetrics(full) {
  const [owner, name] = full.split('/');
  const meta = ghOne(`repos/${full}`);
  if (!meta) throw new Error(`cannot read ${full}`);
  if (meta.private) return { repo: full, private: true, note: 'private repo: counted, not read' };
  const dir = join(CACHE, name);
  if (!existsSync(dir)) sh('git', ['clone', '-q', '--filter=blob:none', '--no-checkout', `https://github.com/${full}.git`, dir]);
  else sh('git', ['-C', dir, 'fetch', '-q', '--prune', 'origin', '+refs/heads/*:refs/remotes/origin/*']);
  const def = meta.default_branch;
  const head = sh('git', ['-C', dir, 'rev-parse', `origin/${def}`]);
  const log = sh('git', ['-C', dir, 'log', '--remotes=origin', '--format=%H%x09%cI%x09%an%x09%s']).split('\n').filter(Boolean)
    .map((l) => { const [sha, date, author, ...s] = l.split('\t'); return { sha, date, bot: /\[bot\]/.test(author), subject: s.join('\t') }; });
  const human = log.filter((c) => !c.bot);
  const onMain = new Set(sh('git', ['-C', dir, 'rev-list', `origin/${def}`]).split('\n'));
  const weeks = {};
  for (const c of human) weeks[weekStart(c.date)] = (weeks[weekStart(c.date)] || 0) + 1;
  const days = new Set(human.map((c) => new Date(c.date).toLocaleDateString('en-CA', { timeZone: 'America/Los_Angeles' })));
  const fixish = human.filter((c) => FIXISH.test(c.subject)).map((c) => ({ sha: c.sha.slice(0, 7), date: c.date, subject: c.subject }));
  const branches = sh('git', ['-C', dir, 'for-each-ref', '--format=%(refname:short)', 'refs/remotes/origin']).split('\n')
    .filter((b) => b && b !== 'origin/HEAD' && b !== 'origin').map((b) => {
      const n = b.replace(/^origin\//, ''); const tip = sh('git', ['-C', dir, 'rev-parse', b]);
      return { name: n, merged: onMain.has(tip), tip: tip.slice(0, 7) };
    });
  // Actions
  const pages = gh(`repos/${full}/actions/runs?per_page=100`);
  const runs = pages.flatMap((p) => p.workflow_runs || []);
  const wf = {};
  for (const r of runs) {
    const w = (wf[r.name] ||= { name: r.name, success: 0, failure: 0, cancelled: 0, other: 0, scheduled: 0 });
    if (r.event === 'schedule') w.scheduled++;
    if (r.conclusion === 'success') w.success++; else if (r.conclusion === 'failure') w.failure++;
    else if (r.conclusion === 'cancelled') w.cancelled++; else w.other++;
  }
  const failed = runs.filter((r) => r.conclusion === 'failure').map((r) => ({ id: r.id, workflow: r.name, sha: r.head_sha.slice(0, 7), date: r.created_at, url: r.html_url }));
  const known = new Set(log.map((c) => c.sha));
  const runShas = [...new Set(runs.map((r) => r.head_sha))];
  const unreachable = runShas.filter((s) => !known.has(s));
  const timeline = runs.filter((r) => r.event !== 'schedule' && r.event !== 'dynamic')
    .map((r) => ({ date: r.created_at, conclusion: r.conclusion, sha: r.head_sha.slice(0, 7) })).reverse();
  const rel = gh(`repos/${full}/releases?per_page=100`).flat();
  const pagesSite = ghOne(`repos/${full}/pages`);
  const totals = Object.values(wf).reduce((a, w) => ({ success: a.success + w.success, failure: a.failure + w.failure, cancelled: a.cancelled + w.cancelled }), { success: 0, failure: 0, cancelled: 0 });
  return {
    repo: full, private: false, default_branch: def, head: head.slice(0, 7), pushed_at: meta.pushed_at, created_at: meta.created_at,
    pages_url: pagesSite?.html_url ?? null, releases: rel.length,
    git: {
      commits_human_all_branches: human.length, commits_human_default_branch: human.filter((c) => onMain.has(c.sha)).length,
      commits_bot: log.length - human.length, first_commit: human.at(-1)?.date ?? null, last_commit: human[0]?.date ?? null,
      active_days: days.size, by_week: Object.entries(weeks).sort().map(([week, n]) => ({ week, n })),
      fixish: { count: fixish.length, share: human.length ? +(fixish.length / human.length).toFixed(3) : null, commits: fixish },
      branches,
      source: `git log --remotes=origin on a partial clone of github.com/${full} at ${head.slice(0, 7)}; [bot] authors excluded`,
    },
    actions: {
      runs_total: runs.length, totals, workflows: Object.values(wf), failed_runs: failed, push_timeline: timeline,
      run_shas_distinct: runShas.length, run_shas_unreachable: unreachable.length,
      source: `GET /repos/${full}/actions/runs (all pages)`,
    },
  };
}

const cfg = YAML.parse(readFileSync(join(ROOT, 'data', 'projects.yaml'), 'utf8'));
mkdirSync(CACHE, { recursive: true });
const out = { generated_at: new Date().toISOString(), generator: 'scripts/build-metrics.mjs',
  definitions: {
    iterations: 'Human commits on all branches (bot authors excluded).',
    ship_fail: 'GitHub Actions run conclusions. CI/deploy outcomes, not design outcomes.',
    rework_proxy: `Share of human commits whose subject starts with ${FIXISH.source}. A keyword proxy, not a measured rework rate.`,
    cycle_time: 'Elapsed time between two dated events named in projects.yaml, each with its own source.',
    unreachable_run_shas: 'Distinct SHAs that Actions ran on but that are no longer reachable from any branch (history rewritten or force-pushed).',
  },
  repos: {} };
const raw = (repo, path) => sh('gh', ['api', '-H', 'Accept: application/vnd.github.raw', `repos/${repo}/contents/${path}`]);
out.recorded = {};
for (const p of cfg.projects) {
  for (const r of p.repos) {
    process.stderr.write(`metrics: ${r}\n`);
    out.repos[r] = repoMetrics(r);
  }
  // Files in the project repo that explicitly record phases or status. Parsed, never estimated.
  if (p.recorded_phases_file) {
    const path = p.recorded_phases_file.split('/').slice(1).join('/');
    const phases = JSON.parse(raw(p.repos[0], path));
    out.recorded[p.id] = { kind: 'phases', source: `${p.repos[0]}/${path} @ ${out.repos[p.repos[0]].head}`,
      phases: phases.map((ph) => ({ id: ph.id, name: ph.name, kanji: ph.kanji ?? null,
        milestones: ph.milestones.length, done: ph.milestones.filter((m) => m.status === 'done').length,
        hours_planned: ph.milestones.reduce((a, m) => a + (m.hours || 0), 0),
        hours_done: ph.milestones.filter((m) => m.status === 'done').reduce((a, m) => a + (m.hours || 0), 0) })) };
  }
  if (p.recorded_checklist_file) {
    const path = p.recorded_checklist_file.split('/').slice(1).join('/');
    const md = raw(p.repos[0], path);
    const items = [...md.matchAll(/^- \[( |x|X)\] (.+)$/gm)].map((m) => ({ text: m[2].trim(), done: m[1] !== ' ' }));
    out.recorded[p.id] = { kind: 'checklist', source: `${p.repos[0]}/${path} @ ${out.repos[p.repos[0]].head}`, items };
  }
}
writeFileSync(join(ROOT, 'data', 'metrics.json'), JSON.stringify(out, null, 1) + '\n');
console.log(`wrote data/metrics.json (${Object.keys(out.repos).length} repos)`);
