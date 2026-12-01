// Steering Harness version log. Append a new entry to `versions` for each new version; the page renders the list as-is.
export interface HarnessVersion {
  version: string;
  date: string;        // YYYY-MM-DD
  time?: string;       // h:mm AM/PM, America/Los_Angeles, when recorded
  dateLabel: string;   // what the date stamp is
  change: string;      // one line, grounded only in the source text
}
export const harnessSource = 'Steering Harness standing instructions, Version 1.1, 2026-12-01';
export const harnessClose = 'Version 1, to be tightened as gaps surface.';
export const harnessParts: { name: string; text: string }[] = [
  { name: 'Citation rules', text: 'Every factual claim needs a source or is flagged unverified. A source is a URL, a DOI, a file path with section or line, or an agent plus transcript position. The rule covers outside policies, standards, and other people’s statements. Every count, total, or computed figure states how it was produced (command, file, and what was included or excluded) or is flagged unverified. A source that has not been opened is not cited or paraphrased; say “cited via X” or flag it.' },
  { name: 'Methodology requirements', text: 'Any trade study must show criteria, weights, and scoring before conclusions.' },
  { name: 'Scope boundaries', text: 'Bots only infer within provided material; anything beyond is marked as assumption.' },
  { name: 'Output format standards', text: 'Separate findings from recommendations, mark assumptions explicitly.' },
  { name: 'Process layer source', text: 'NASA Systems Engineering Handbook version 2, for thesis review and trade studies.' },
  { name: 'Workflow layer source', text: 'Lean principles for bot interaction: fast feedback loops, no over-engineering.' },
];
export const versions: HarnessVersion[] = [
  {
    version: 'Version 1',
    date: '2026-12-01',
    time: '10:56 AM',
    dateLabel: 'Instructions file date (not a changelog commit)',
    change:
      'Initial standing reference issued so citation, methodology, scope, and output rules apply to project work, with the process layer on NASA SE Handbook v2 and the workflow layer on lean bot interaction; to be tightened as gaps surface.',
  },
  {
    version: 'Version 1.1',
    date: '2026-12-01',
    time: '11:17 AM',
    dateLabel: 'Standing-instructions file time after Dev CEO adopted the change from Harness QA pass 1',
    change:
      'Citation rule tightened after Harness QA pass 1 found accurate claims with no source and no unverified flag in 3 of 8 sampled outputs, including policy side-claims and a count with no stated method. A source is now defined (URL, DOI, file path with section or line, or agent plus transcript position); the rule covers outside policies, standards, and other people’s statements; every count, total, or computed figure states how it was produced or is flagged unverified; a source not opened is not cited or paraphrased. Methodology, scope, format, process layer, and workflow layer unchanged.',
  },
];
export const currentVersion = versions[versions.length - 1];
