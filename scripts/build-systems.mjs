// Builds data/systems.json: a public, static snapshot of the system graph.
//
// ALLOWLIST, not denylist. A node is included only if its id is in ALLOW_NODES and it
// passes the public-repo checks. An edge is included only if BOTH ends are included.
// Every output field is copied by name from the lists below; nothing else is carried over.
// Free text (edge rationale / reason) is kept sentence by sentence, and only sentences
// that pass the SAFE_TEXT check survive. The finished JSON is scanned and the script
// fails (writes nothing) if any forbidden string is present.
//
// Usage:
//   node scripts/build-systems.mjs <path/to/seed.json>   full rebuild from a curated graph file
//   node scripts/build-systems.mjs --refresh-live        keep the committed graph; refresh live
//                                                        figures from data/metrics.json (CI)
// The seed lives outside this repo and is not available in Actions. --refresh-live never reads it,
// never adds nodes, and keeps only allowlisted ids whose repo still matches ALLOW_REPO.
// Extra forbidden patterns can be listed one regex per line in scripts/.scrub-local
// (git-ignored, never published).
import fs from 'node:fs';

const REFRESH_LIVE = process.argv.includes('--refresh-live');
const SEED = process.argv.filter((a) => a !== '--refresh-live')[2] || process.env.SYSTEM_SEED;
const OUT = new URL('../data/systems.json', import.meta.url);
const METRICS = JSON.parse(fs.readFileSync(new URL('../data/metrics.json', import.meta.url), 'utf8'));

// Seed ids that may appear. Anything not listed here is dropped.
const ALLOW_NODES = [
  'lunar-emergency-kit', 'ordis', 'japanese-joinery-journey', 'drone-enviro-monitor',
  'galacticlight-portfolio', 'skyhub', 'quantum-market-sentinel', 'meridian-desk',
];
// Repos that the public site may name, and the display name used for each id.
const ALLOW_REPO = {
  'lunar-emergency-kit': 'galacticlight/lunar-emergency-kit',
  ordis: 'galacticlight/ordis',
  'japanese-joinery-journey': 'galacticlight/japanese-joinery-journey',
  'drone-enviro-monitor': 'galacticlight/drone-enviro-monitor',
  'galacticlight-portfolio': 'galacticlight/galacticlight.github.io',
  skyhub: 'galacticlight/SKYHUD',
  'quantum-market-sentinel': 'galacticlight/quantum-market-sentinel',
  'meridian-desk': 'galacticlight/meridian-desk',
};
// The seed calls the SKYHUD repo "Skyhub"; this site uses the repo name.
const NAME_OVERRIDE = { skyhub: 'SKYHUD' };
const ALLOW_KIND = new Set(['hosts', 'data-feed', 'shared-code', 'api', 'frontend-for', 'hardware', 'other']);
const ALLOW_EDGE_STATUS = new Set(['existing', 'planned', 'speculative']);
const ALLOW_NODE_STATUS = new Set(['current', 'past', 'future']);
const LIVE_URL = /^https:\/\/galacticlight\.github\.io\/[A-Za-z0-9._\-\/]*$/;
const SAFE_TEXT = /^[A-Za-z0-9 .,;:'"()\/\-+%’]+$/;
// Sentences containing any of these are dropped from free text (local docs and requirements).
const UNSAFE_WORDS = /lunar-kit|\b[A-Z]{2,}-\d+\b|\.md\b|\bL\d+\b|workspace|localhost|127\.|@|http|private|local only|local-only/i;
// Final scan over the whole output. Any hit aborts the write.
const FORBIDDEN = [/\/(workspace|home|Users|root)\//, /127\.0\.0\.1/, /localhost/i, /@/, /token/i, /secret/i, /password/i];
const LOCAL = new URL('./.scrub-local', import.meta.url);
if (fs.existsSync(LOCAL)) for (const l of fs.readFileSync(LOCAL, 'utf8').split('\n')) if (l.trim()) FORBIDDEN.push(new RegExp(l.trim(), 'i'));

function writeOut(out, msg) {
  const text = JSON.stringify(out, null, 2) + '\n';
  if (FORBIDDEN.some((re) => re.test(text))) {
    console.error('scrub failed, nothing written');
    process.exit(1);
  }
  fs.writeFileSync(OUT, text);
  console.log(msg);
}

function live(id) {
  const m = METRICS.repos[ALLOW_REPO[id]];
  if (!m) return null;
  const t = m.actions?.totals;
  return {
    head: m.head ?? null,
    last_commit: m.git?.last_commit ?? null,
    pushed_at: m.pushed_at ?? null,
    runs_total: m.actions?.runs_total ?? null,
    runs_success: m.actions?.runs_total ? t.success : null,
    runs_failure: m.actions?.runs_total ? t.failure : null,
  };
}

if (REFRESH_LIVE) {
  const existing = JSON.parse(fs.readFileSync(OUT, 'utf8'));
  const nodes = (existing.nodes || []).filter((n) => ALLOW_NODES.includes(n.id) && n.repo === ALLOW_REPO[n.id]);
  const have = new Set(nodes.map((n) => n.id));
  const edges = (existing.edges || []).filter((e) => have.has(e.source) && have.has(e.target) && ALLOW_KIND.has(e.kind) && ALLOW_EDGE_STATUS.has(e.status));
  for (const n of nodes) n.live = live(n.id);
  const out = {
    generated_at: existing.generated_at,
    seed_generated_at: existing.seed_generated_at ?? null,
    live_generated_at: METRICS.generated_at ?? new Date().toISOString(),
    nodes,
    edges,
  };
  writeOut(out, `refreshed live figures for ${nodes.length} allowlisted nodes, ${edges.length} edges; graph snapshot ${out.generated_at}`);
  process.exit(0);
}

if (!SEED) { console.error('usage: node scripts/build-systems.mjs <path/to/seed.json>  (or set SYSTEM_SEED)\n       node scripts/build-systems.mjs --refresh-live'); process.exit(2); }
const seed = JSON.parse(fs.readFileSync(SEED, 'utf8'));
const byId = new Map(seed.nodes.map((n) => [n.id, n]));

function cleanText(t) {
  if (typeof t !== 'string') return null;
  const kept = t.replace(/Skyhub/g, 'SKYHUD').split(/(?<=[.!?])\s+/).map((s) => s.trim()).filter((s) => s && SAFE_TEXT.test(s) && !UNSAFE_WORDS.test(s));
  return kept.length ? kept.join(' ') : null;
}

const nodes = [];
for (const id of ALLOW_NODES) {
  const n = byId.get(id);
  if (!n) continue; // not in this seed
  if (n.visibility?.value !== 'public') continue;
  if (n.repo !== ALLOW_REPO[id]) continue;
  if (!ALLOW_NODE_STATUS.has(n.status)) continue;
  const name = NAME_OVERRIDE[id] || n.name;
  nodes.push({
    id,
    name,
    category: String(n.category).replace(/[^a-z-]/g, ''),
    status: n.status,
    repo: ALLOW_REPO[id],
    liveUrl: typeof n.liveUrl === 'string' && LIVE_URL.test(n.liveUrl) ? n.liveUrl : null,
    live: live(id),
  });
}
const keep = new Set(nodes.map((n) => n.id));

const edges = [];
for (const e of seed.edges) {
  if (!keep.has(e.source) || !keep.has(e.target)) continue;
  if (!ALLOW_KIND.has(e.kind) || !ALLOW_EDGE_STATUS.has(e.status)) continue;
  edges.push({
    id: e.id,
    source: e.source,
    target: e.target,
    kind: e.kind,
    status: e.status,
    assumption: e.assumption === true,
    rationale: cleanText(e.rationale),
    reason: e.status === 'speculative' ? cleanText(e.reason) : null,
  });
}

const out = {
  generated_at: new Date().toISOString(),
  seed_generated_at: typeof seed.meta?.generatedAt === 'string' ? seed.meta.generatedAt : null,
  nodes,
  edges,
};
const cnt = (arr, f) => arr.filter(f).length;
writeOut(out, `seed: ${seed.nodes.length} nodes, ${seed.edges.length} edges`);
console.log(`included: ${nodes.length} nodes, ${edges.length} edges`);
console.log(`excluded: ${seed.nodes.length - nodes.length} nodes (${cnt(seed.nodes, (n) => n.visibility?.value === 'local-only')} local-only, ${cnt(seed.nodes, (n) => n.visibility?.value === 'private')} private, ${cnt(seed.nodes, (n) => n.visibility?.value === 'public' && !keep.has(n.id))} public but not allowlisted), ${seed.edges.length - edges.length} edges`);
console.log('nodes:', nodes.map((n) => n.id).join(', '));
