import raw from '../data/git-metrics.json';
import type { Project } from '../data/projects';

export interface Commit { h: string; t: string; s: string; rw: boolean }
export interface GitPhase { start: string; end: string; commits: number; days: number; rework: number }
export interface RepoMetrics {
  head: string; commits: number; botCommits: number; upstreamCommits: number; rework: number;
  first: string | null; last: string | null; days: Record<string, number>; phases: GitPhase[]; log: Commit[];
  actions: { byWorkflow: Record<string, Record<string, number>>; first: string | null; last: string | null };
  pages: string | null;
}
export const collectedAt: string = (raw as any).collectedAt;
const repos = (raw as any).repos as Record<string, RepoMetrics>;
export const git = (p: Project): RepoMetrics | undefined => (p.gitKey ? repos[p.gitKey] : undefined);

export const dayMs = 86400000;
export const daysBetween = (a: string, b: string) =>
  Math.round((Date.parse(b.slice(0, 10)) - Date.parse(a.slice(0, 10))) / dayMs) + 1;

export function runTotals(m?: RepoMetrics) {
  let success = 0, failure = 0, other = 0;
  if (!m) return { success, failure, other, total: 0 };
  for (const w of Object.values(m.actions.byWorkflow))
    for (const [k, v] of Object.entries(w)) {
      if (k === 'success') success += v; else if (k === 'failure') failure += v; else other += v;
    }
  return { success, failure, other, total: success + failure + other };
}

export function cycle(m?: RepoMetrics) {
  if (!m || !m.first || !m.last) return null;
  const spans = m.phases.map((p) => daysBetween(p.start, p.end)).sort((a, b) => a - b);
  const median = spans.length ? spans[Math.floor((spans.length - 1) / 2)] : 0;
  return { span: daysBetween(m.first, m.last), median, longest: spans[spans.length - 1] ?? 0 };
}

export const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);

export const fmtDate = (iso: string) =>
  new Date(iso.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const fmtTime = (iso: string) => {
  const [, hm] = iso.split('T');
  let [h, mi] = hm.slice(0, 5).split(':').map(Number);
  const ap = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  return `${h}:${String(mi).padStart(2, '0')} ${ap}`;
};
