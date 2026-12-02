#!/usr/bin/env node
// Writes data/reports/<project>.id.md from the committed snapshot (projects.yaml)
// and the generated GitHub counts (metrics.json). Does not invent numbers.
import { mkdirSync, readFileSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';

const ROOT = new URL('..', import.meta.url).pathname;
const cfg = YAML.parse(readFileSync(join(ROOT, 'data', 'projects.yaml'), 'utf8'));
const metrics = JSON.parse(readFileSync(join(ROOT, 'data', 'metrics.json'), 'utf8'));
const OUT = join(ROOT, 'data', 'reports');
mkdirSync(OUT, { recursive: true });

const PT = 'America/Los_Angeles';
function fmt(iso, withTime = false) {
  if (!iso) return 'not recorded';
  const hasZone = /Z$|[+-]\d\d:\d\d$/.test(iso);
  const d = hasZone ? new Date(iso) : new Date(pacificMs(iso.length <= 10 ? iso + 'T12:00' : iso));
  const opts = { timeZone: PT, year: 'numeric', month: 'short', day: 'numeric', ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}) };
  return d.toLocaleString('en-US', opts) + (withTime ? ' PT' : '');
}
function pacificMs(local) {
  const m = Number(local.slice(5, 7));
  const off = m >= 11 || m <= 3 ? '-08:00' : '-07:00';
  return new Date(local + ':00' + off).getTime();
}
function duration(from, to) {
  const mins = Math.round((pacificMs(to) - pacificMs(from)) / 60000);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), min = mins % 60;
  if (h < 48) return `${h} h${min ? ` ${min} min` : ''}`;
  return `${Math.round(h / 24)} days`;
}
function pct(n, d) { return d ? `${Math.round((100 * n) / d)}%` : 'not recorded'; }
function tally(list) {
  const t = { confirmed: 0, 'transcript-only': 0, contradicted: 0 };
  for (const c of list) t[c.status]++;
  return t;
}
const KIND = { phase: 'Phase', iteration: 'Iteration', ship: 'Shipped', fail: 'Failed', rework: 'Rework', challenge: 'Challenge', lesson: 'Lesson', improvement: 'Improvement' };

function report(p) {
  const m = metrics.repos[p.repos[0]];
  const rec = metrics.recorded?.[p.id];
  const t = tally(p.claims);
  const unmerged = (m.git?.branches ?? []).filter((b) => !b.merged);
  const lines = [];
  const L = (s = '') => lines.push(s);
  L(`# ${p.name}`);
  L();
  L('Generated from `data/projects.yaml` (bot-history snapshot) and `data/metrics.json` (GitHub counts). Every claim keeps its status: confirmed, transcript-only, or contradicted. A value with no source is marked not recorded, never shown as 0.');
  L();
  L(`- **Status:** ${p.status}`);
  L(`- **Status source:** ${p.status_source}`);
  L(`- **Group:** ${p.group}`);
  L(`- **Repo:** [${p.repos[0]}](https://github.com/${p.repos[0]})`);
  if (m?.pages_url) L(`- **Live:** ${m.pages_url}`);
  if (p.private_duplicates) L(`- **Private duplicate repos:** ${p.private_duplicates} (counted, not read)`);
  if (m && !m.private) {
    L(`- **HEAD:** \`${m.head}\` on \`${m.default_branch}\``);
    L(`- **Last human commit:** ${fmt(m.git.last_commit, true)}`);
  }
  L(`- **Bot-history snapshot:** ${fmt(cfg.snapshot.taken, true)}`);
  L(`- **Metrics generated:** ${fmt(metrics.generated_at, true)}`);
  L();
  L(p.summary);
  L();
  L('## GitHub counts');
  L();
  if (!m || m.private) {
    L('Private or unread. Counts are not shown.');
  } else {
    const a = m.actions.totals;
    L(`Source: ${m.git.source}`);
    L();
    L('| Measure | Value |');
    L('|---|---|');
    L(`| Human commits (all branches) | ${m.git.commits_human_all_branches} |`);
    L(`| Human commits on \`${m.default_branch}\` | ${m.git.commits_human_default_branch} |`);
    L(`| Bot commits | ${m.git.commits_bot} |`);
    L(`| First human commit | ${fmt(m.git.first_commit, true)} |`);
    L(`| Last human commit | ${fmt(m.git.last_commit, true)} |`);
    L(`| Active days (Pacific calendar) | ${m.git.active_days} |`);
    L(`| Rework proxy (fix/revert/restore/hotfix/undo/rollback subjects) | ${m.git.fixish.count} of ${m.git.commits_human_all_branches} (${pct(m.git.fixish.count, m.git.commits_human_all_branches)}) |`);
    L(`| Actions runs (success / failure / cancelled) | ${a.success} / ${a.failure} / ${a.cancelled} |`);
    L(`| Releases | ${m.releases} |`);
    L(`| Run SHAs no longer in history | ${m.actions.run_shas_unreachable} of ${m.actions.run_shas_distinct} |`);
    L();
    L(`Ship vs fail above is ${metrics.definitions.ship_fail}`);
    L();
    L(`Rework proxy: ${metrics.definitions.rework_proxy}`);
    if (m.git.fixish.commits.length) {
      L();
      L('Matching commits:');
      for (const c of m.git.fixish.commits) L(`- \`${c.sha}\` ${fmt(c.date, true)} — ${c.subject}`);
    }
    if (unmerged.length) {
      L();
      L('Unmerged branches:');
      for (const b of unmerged) L(`- \`${b.name}\` at \`${b.tip}\``);
    }
    if (m.actions.failed_runs?.length) {
      L();
      L('Failed Actions runs:');
      for (const r of m.actions.failed_runs) L(`- ${r.workflow} \`${r.sha}\` ${fmt(r.date, true)} ([run ${r.id}](${r.url}))`);
    }
    if (m.git.by_week?.length) {
      L();
      L('Human commits by ISO week (Monday start):');
      L();
      L('| Week starting | Commits |');
      L('|---|---|');
      for (const w of m.git.by_week) L(`| ${w.week} | ${w.n} |`);
    }
  }
  L();
  L('## Phases');
  L();
  if (p.phases?.length) {
    for (const ph of p.phases) {
      const when = [ph.start ? fmt(ph.start, true) : null, ph.end ? fmt(ph.end, true) : null].filter(Boolean).join(' → ');
      const dur = ph.start && ph.end ? ` (${duration(ph.start, ph.end)})` : '';
      L(`- **${ph.name}** — ${ph.state}${when ? `; ${when}${dur}` : ''}. Status: ${ph.status}. Source: ${ph.source}`);
    }
  } else {
    L('Not recorded.');
  }
  if (rec?.kind === 'phases') {
    L();
    L(`### Recorded in the repo`);
    L();
    L(`Source: ${rec.source}`);
    L();
    L('| Phase | Milestones done | Planned hours done |');
    L('|---|---|---|');
    for (const ph of rec.phases) L(`| ${ph.kanji ? ph.kanji + ' ' : ''}${ph.name} | ${ph.done} of ${ph.milestones} | ${ph.hours_done} of ${ph.hours_planned} |`);
  }
  if (rec?.kind === 'checklist') {
    L();
    L('### Status checklist in the repo');
    L();
    L(`Source: ${rec.source}`);
    L();
    for (const it of rec.items) L(`- [${it.done ? 'x' : ' '}] ${it.text}`);
  }
  L();
  L('## Cycle times');
  L();
  if (p.cycle_times?.length) {
    for (const c of p.cycle_times) {
      L(`- **${duration(c.from, c.to)}** — ${c.label}. ${fmt(c.from, true)} → ${fmt(c.to, true)}. Status: ${c.status}. Source: ${c.source}`);
    }
  } else {
    L('Not recorded. No dated start and ship events exist for this project.');
  }
  L();
  L('## Claims from bot history');
  L();
  L(`Tally: ${t.confirmed} confirmed, ${t['transcript-only']} transcript-only, ${t.contradicted} contradicted.`);
  L();
  if (p.claims?.length) {
    for (const c of p.claims) {
      L(`- **${KIND[c.kind] ?? c.kind}** (${fmt(c.date)}) — ${c.text}`);
      L(`  - Status: ${c.status}`);
      L(`  - ${c.bot}. Evidence: ${c.evidence}`);
    }
  } else {
    L('No claims extracted for this project.');
  }
  L();
  L('## Lessons');
  L();
  if (p.lessons?.length) {
    for (const l of p.lessons) L(`- ${l.text} Status: ${l.status}. Source: ${l.source}`);
  } else {
    L('Not recorded.');
  }
  L();
  L('## Improvement processes');
  L();
  if (p.improvements?.length) {
    for (const l of p.improvements) L(`- ${l.text} Status: ${l.status}. Source: ${l.source}`);
  } else {
    L('Not recorded.');
  }
  L();
  L('## Not recorded');
  L();
  if (!p.phases?.length) L('- Design phases');
  if (!p.cycle_times?.length) L('- Cycle times');
  if (!p.claims?.some((c) => c.kind === 'ship') && !(m?.actions?.runs_total)) L('- Ship vs fail outcomes');
  if (!p.lessons?.length) L('- Lessons learned');
  if (!p.improvements?.length) L('- Improvement processes');
  if (!p.claims?.some((c) => c.kind === 'challenge')) L('- Challenges');
  L('- Design-level ship vs fail decisions (only CI/deploy outcomes exist)');
  L('- Rework rate measured from reviews or issues (no issues or PRs exist; keyword proxy only)');
  L();
  L('## Conversations read');
  L();
  L(cfg.snapshot.transcripts_read.map((n) => `- ${n}`).join('\n'));
  L();
  L(cfg.snapshot.method);
  L();
  L(cfg.snapshot.scope_note);
  L();
  return lines.join('\n') + '\n';
}

const keep = new Set();
for (const p of cfg.projects) {
  const path = join(OUT, `${p.id}.md`);
  writeFileSync(path, report(p));
  keep.add(`${p.id}.md`);
  process.stderr.write(`wrote data/reports/${p.id}.md\n`);
}
for (const f of readdirSync(OUT)) {
  if (f.endsWith('.md') && !keep.has(f)) {
    unlinkSync(join(OUT, f));
    process.stderr.write(`removed stale data/reports/${f}\n`);
  }
}
console.log(`wrote ${keep.size} reports`);
