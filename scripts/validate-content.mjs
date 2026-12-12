#!/usr/bin/env node
/**
 * Editorial checks that the schema alone cannot express. Runs before every
 * build and fails the build on any error.
 *
 *  1. Every case study contains the required analytical sections, in order.
 *  2. Every citation resolves to a source in that study's Works Cited.
 *  3. Every source in Works Cited is cited at least once (MLA practice).
 *  4. Each study draws on at least three primary (Tier 1) sources.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import yaml from 'js-yaml';

const ROOT = new URL('..', import.meta.url).pathname;
const STUDIES = join(ROOT, 'src/content/case-studies');
const INVESTORS = join(ROOT, 'src/content/investors');

// Must match the headings in src/lib/framework.ts.
const REQUIRED_SECTIONS = ['Snapshot', 'Competitive advantage', 'Viability', 'Expected returns', 'Risks', 'Verdict'];

const TIER_1 = new Set(['Regulatory filing', 'Company release', 'Investor presentation', 'Official statement']);
const MIN_TIER_1 = 3;

const errors = [];
const info = [];

function fail(file, message) {
  errors.push(`  ✗ ${file}: ${message}`);
}

function citedIds(body) {
  const ids = [];
  // <Cite id="x" />
  for (const m of body.matchAll(/<Cite\s+id="([^"]+)"/g)) ids.push(m[1]);
  // <Quote ... cite="x">
  for (const m of body.matchAll(/<Quote\b[^>]*\scite="([^"]+)"/g)) ids.push(m[1]);
  // <Cite id={["x", "y"]} />  and  cite: ['x', 'y'] / cite: 'x' inside component props
  for (const m of body.matchAll(/(?:<Cite\s+id=\{|cite:\s*)(\[[^\]]*\]|'[^']*'|"[^"]*")/g)) {
    for (const q of m[1].matchAll(/['"]([^'"]+)['"]/g)) ids.push(q[1]);
  }
  return ids;
}

const investors = Object.fromEntries(
  readdirSync(INVESTORS)
    .filter((f) => f.endsWith('.json'))
    .map((f) => [f.replace(/\.json$/, ''), JSON.parse(readFileSync(join(INVESTORS, f), 'utf8'))]),
);

const files = readdirSync(STUDIES).filter((f) => f.endsWith('.mdx'));
if (files.length === 0) errors.push('  ✗ No case studies found.');

for (const file of files) {
  const raw = readFileSync(join(STUDIES, file), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!match) {
    fail(file, 'missing frontmatter');
    continue;
  }
  const data = yaml.load(match[1]);
  const body = match[2];
  const sources = data.sources ?? [];
  const sourceIds = new Set(sources.map((s) => s.id));

  // 1. Required sections, in order.
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  let cursor = -1;
  for (const section of REQUIRED_SECTIONS) {
    const at = headings.indexOf(section);
    if (at === -1) fail(file, `missing required section "## ${section}"`);
    else if (at < cursor) fail(file, `section "## ${section}" is out of order`);
    else cursor = at;
  }

  // Duplicate source ids.
  const seen = new Set();
  for (const s of sources) {
    if (seen.has(s.id)) fail(file, `duplicate source id "${s.id}"`);
    seen.add(s.id);
  }

  // 2. Citations resolve.
  const cited = new Set(citedIds(body));
  for (const fig of data.keyFigures ?? []) if (fig.source) cited.add(fig.source);
  const investor = investors[data.investor];
  if (!investor) fail(file, `unknown investor "${data.investor}"`);
  else cited.add(investor.aum.sourceId);

  for (const id of cited) {
    if (!sourceIds.has(id)) fail(file, `citation "${id}" has no matching entry in sources`);
  }

  // 3. No uncited works.
  for (const id of sourceIds) {
    if (!cited.has(id)) fail(file, `source "${id}" is listed but never cited`);
  }

  // 4. Primary-source minimum.
  const tier1 = sources.filter((s) => TIER_1.has(s.kind)).length;
  if (tier1 < MIN_TIER_1) fail(file, `only ${tier1} Tier 1 sources (minimum ${MIN_TIER_1})`);

  const unchecked = sources.filter((s) => !s.accessed).length;
  info.push(
    `  ✓ ${file}: ${headings.length} sections, ${sources.length} sources (${tier1} Tier 1), ${cited.size} cited` +
      (unchecked ? ` · ${unchecked} without an access date` : ''),
  );
}

console.log('Content validation');
console.log(info.join('\n'));
if (errors.length) {
  console.error(`\n${errors.length} problem(s):\n${errors.join('\n')}`);
  process.exit(1);
}
console.log('All checks passed.\n');
