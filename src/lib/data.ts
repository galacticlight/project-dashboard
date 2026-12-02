import YAML from 'yaml';
import projectsRaw from '../../data/projects.yaml?raw';
import metricsJson from '../../data/metrics.json';

export const cfg: any = YAML.parse(projectsRaw);
export const metrics: any = metricsJson;

export type Status = 'confirmed' | 'transcript-only' | 'contradicted';
export const STATUSES: Status[] = ['confirmed', 'transcript-only', 'contradicted'];
export const KINDS = ['phase', 'iteration', 'ship', 'fail', 'rework', 'challenge', 'lesson', 'improvement'] as const;
export const KIND_LABEL: Record<string, string> = {
  phase: 'Phase', iteration: 'Iteration', ship: 'Shipped', fail: 'Failed', rework: 'Rework',
  challenge: 'Challenge', lesson: 'Lesson', improvement: 'Improvement',
};

export const projects: any[] = cfg.projects;
export const primary = projects.filter((p) => p.group === 'primary');
export const related = projects.filter((p) => p.group === 'related');
export const repoOf = (p: any) => metrics.repos[p.repos[0]];
export const recordedOf = (p: any) => metrics.recorded?.[p.id] ?? null;

export function tally(list: any[]) {
  const t: Record<Status, number> = { confirmed: 0, 'transcript-only': 0, contradicted: 0 };
  for (const c of list) t[c.status as Status]++;
  return t;
}
export const allClaims = projects.flatMap((p) => p.claims.map((c: any) => ({ ...c, project: p.id })));

const PT = 'America/Los_Angeles';
export function fmtDate(iso?: string | null, withTime = false) {
  if (!iso) return 'not recorded';
  // Values without an offset in projects.yaml are already Pacific wall-clock times.
  const hasZone = /Z$|[+-]\d\d:\d\d$/.test(iso);
  const d = hasZone ? new Date(iso) : new Date(pacificMs(iso.length <= 10 ? iso + 'T12:00' : iso));
  const opts: Intl.DateTimeFormatOptions = { timeZone: PT, year: 'numeric', month: 'short', day: 'numeric', ...(withTime ? { hour: 'numeric', minute: '2-digit' } : {}) };
  return d.toLocaleString('en-US', opts) + (withTime ? ' PT' : '');
}
export function pacificMs(local: string) {
  // projects.yaml times are Pacific; Nov–Mar is PST (-08:00), otherwise PDT (-07:00).
  const m = Number(local.slice(5, 7));
  const off = m >= 11 || m <= 3 ? '-08:00' : '-07:00';
  return new Date(local + ':00' + off).getTime();
}
export function duration(from: string, to: string) {
  const mins = Math.round((pacificMs(to) - pacificMs(from)) / 60000);
  if (mins < 60) return `${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  if (h < 48) return `${h} h${m ? ` ${m} min` : ''}`;
  return `${Math.round(h / 24)} days`;
}
export function pct(n: number, d: number) { return d ? Math.round((100 * n) / d) + '%' : 'not recorded'; }

/** Per-page footnote registry: every number on the page points at one of these. */
export function footnotes() {
  const list: string[] = [];
  return {
    list,
    ref(src: string) { let i = list.indexOf(src); if (i < 0) { list.push(src); i = list.length - 1; } return i + 1; },
  };
}
