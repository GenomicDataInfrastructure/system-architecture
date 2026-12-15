#!/usr/bin/env node
// Collects the front matter of every page in docs/ into src/data/pages.json.
// That file feeds the "Document status" and "Governance traceability" pages.
//
//   node scripts/collect-page-meta.mjs          write src/data/pages.json
//   node scripts/collect-page-meta.mjs --check  also validate front matter; exit 1 on errors (used in CI)

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import matter from 'gray-matter';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(ROOT, 'src/data/pages.json');
const RISKS_OUT = path.join(ROOT, 'src/data/risks.json');
const DIAGRAMS = path.join(ROOT, 'static/diagrams');
const ACRONYMS = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/acronyms.json'), 'utf8')).acronyms.map((a) => a.id));
const governance = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/governance.json'), 'utf8'));
const WAVES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/waves.json'), 'utf8')).waves.map((w) => w.id);

// Keep in sync with src/components/vocab.ts
const AUDIENCES = ['policy', 'legal', 'elsi', 'security', 'dpo', 'implementer'];
const STATUSES = ['placeholder', 'draft', 'in-review', 'approved'];
const REQUIRED = ['title', 'slug', 'owner', 'reviewers', 'status', 'audience', 'wave'];
const REVIEW_MAX_AGE_DAYS = 180;

const govIds = new Set(governance.sections.map((s) => s.id));

// Chapter 11 holds the open points, risks and technical debt (decision D-023). Its anchors are the
// explicit heading ids ({#id}); pages link to them, and boxes that mark these points must do so.
// The entries are the level-4 headings; the level-2 heading above each says its kind. They are written
// to src/data/risks.json for the page metadata box and the table of pages per entry (decision D-048).
const RISKS_PAGE = path.join(DOCS, 'arc42/11-risks-and-technical-debt/index.md');
const RISKS_TEXT = fs.readFileSync(RISKS_PAGE, 'utf8');
const RISKS_ANCHORS = new Set([...RISKS_TEXT.matchAll(/^#+ .*\{#([a-z0-9-]+)\}\s*$/gm)].map((m) => m[1]));
const KINDS = {'open-points': 'Open point', risks: 'Risk', 'technical-debt': 'Technical debt'};
const ENTRIES = [];
{
  let kind = '';
  for (const m of RISKS_TEXT.matchAll(/^(##|####) (.+?)\s*\{#([a-z0-9-]+)\}\s*$/gm)) {
    if (m[1] === '##') kind = KINDS[m[3]] ?? '';
    else ENTRIES.push({id: m[3], title: m[2].trim(), kind});
  }
}
const ENTRY_IDS = new Set(ENTRIES.map((e) => e.id));
const REGISTER_BOX = /^:::(?:caution|warning|note)\[(Open points?|Risks?|Technical debt)\]([\s\S]*?)^:::/gm;
const check = process.argv.includes('--check');

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.mdx?$/.test(e.name) ? [p] : [];
  });
}

const errors = [];
const warnings = [];

/** Checks a diagram against the diagram rules (docs/handbook/diagrams.md, decision D-019). */
function checkDiagram(rel, data, src) {
  const file = path.join(DIAGRAMS, src);
  if (!fs.existsSync(file)) return errors.push(`${rel}: diagram "${src}" not found in static/diagrams/`);
  const svg = fs.readFileSync(file, 'utf8');
  if (!svg.includes('content="&lt;mxfile')) {
    errors.push(`${rel}: diagram "${src}" has no editable draw.io copy; save it from draw.io as .drawio.svg`);
  }
  if (svg.includes('light-dark(')) {
    errors.push(`${rel}: diagram "${src}" uses colours that change in dark mode; run \`npm run diagrams\``);
  }
  // The legend text, with tags removed and entities decoded (it appears in the image and in the embedded copy).
  let text = svg;
  for (let i = 0; i < 3; i++) text = text.replace(/<[^>]*>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');
  text = text.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
  if (!/Last edited: ?\d{4}-\d{2}-\d{2}/.test(text)) {
    errors.push(`${rel}: diagram "${src}" has no "Last edited: YYYY-MM-DD" in its legend`);
  }
  const section = String(data.title ?? '').match(/^(\d+(?:\.\d+)*)\.?\s/);
  if (section && !text.includes(`Section ${section[1]}`)) {
    warnings.push(`${rel}: the legend of diagram "${src}" does not name section ${section[1]}`);
  }
}
const pages = [];
const crossRefs = []; // links per page, for the cross-reference rule (decision D-038)
const boxedOn = new Map(); // chapter 11 entry -> pages that mark it in a box (decision D-048)

for (const file of walk(DOCS).sort()) {
  const rel = path.relative(ROOT, file);
  const {data, content} = matter(fs.readFileSync(file, 'utf8'));
  const prose = content.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, ''); // examples in code are not checked
  crossRefs.push({rel, slug: data.slug, links: [...prose.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1].replace(/\/$/, ''))});
  for (const m of prose.matchAll(/<Diagram\b[^>]*\bsrc="([^"]+)"/g)) checkDiagram(rel, data, m[1]);
  for (const m of prose.matchAll(/<Acronym\b[^>]*\bid="([^"]+)"/g)) {
    if (!ACRONYMS.has(m[1])) errors.push(`${rel}: <Acronym id="${m[1]}"> is not in src/data/acronyms.json`);
  }
  if (/<Term\b/.test(prose)) errors.push(`${rel}: <Term> is renamed <Acronym> (decision D-022)`);
  for (const m of prose.matchAll(/\]\(\/risks#([^)\s]+)\)/g)) {
    if (!RISKS_ANCHORS.has(m[1])) errors.push(`${rel}: links to /risks#${m[1]}, which is not an entry in chapter 11`);
  }
  for (const m of prose.matchAll(REGISTER_BOX)) {
    for (const l of m[2].matchAll(/\]\(\/risks#([^)\s]+)\)/g)) boxedOn.set(l[1], [...new Set([...(boxedOn.get(l[1]) ?? []), rel])]);
    const items = m[2].split('\n').filter((l) => /^\s*[-*] /.test(l));
    const unlinked = (items.length ? items : [m[2]]).filter((t) => !/\]\(\/risks#[^)]+\)/.test(t));
    for (const t of unlinked) {
      errors.push(`${rel}: "${m[1]}" box: link each point to its entry in chapter 11 (/risks#…, decision D-023): "${t.trim().slice(0, 60)}…"`);
    }
  }
  if (!data.hide_page_meta && data.slug !== '/risks' && /github\.com\/[^)\s]+\/issues\/\d+/.test(prose)) {
    warnings.push(`${rel}: links to a GitHub issue; link to the point's entry in chapter 11 instead (decision D-023)`);
  }
  if (data.hide_page_meta) continue; // landing pages without ownership tracking

  for (const key of REQUIRED) {
    if (data[key] === undefined) errors.push(`${rel}: missing front matter field "${key}"`);
  }
  if (data.status && !STATUSES.includes(data.status)) {
    errors.push(`${rel}: status "${data.status}" is not one of ${STATUSES.join(', ')}`);
  }
  if (data.wave !== undefined && !WAVES.includes(Number(data.wave))) {
    errors.push(`${rel}: wave "${data.wave}" is not one of ${WAVES.join(', ')} (see src/data/waves.json)`);
  }
  for (const a of data.audience ?? []) {
    if (!AUDIENCES.includes(a)) errors.push(`${rel}: audience "${a}" is not one of ${AUDIENCES.join(', ')}`);
  }
  // Open points (decision D-048): the page lists the chapter 11 entries it depends on, and links
  // inline only to entries in that list.
  const openPoints = (data.open_points ?? []).map(String);
  for (const id of openPoints) {
    if (!ENTRY_IDS.has(id)) errors.push(`${rel}: open_points "${id}" is not an entry in chapter 11`);
  }
  if (data.slug !== '/risks' && rel.startsWith('docs/arc42/') && (data.status ?? 'placeholder') !== 'placeholder') {
    const missing = [...new Set([...prose.matchAll(/\]\(\/risks#([^)\s]+)\)/g)].map((m) => m[1]).filter((id) => ENTRY_IDS.has(id) && !openPoints.includes(id)))];
    if (missing.length) warnings.push(`${rel}: links to chapter 11 entries not listed in open_points: ${missing.join(', ')} (decision D-048)`);
  }
  for (const r of data.governance_refs ?? []) {
    if (!govIds.has(String(r))) errors.push(`${rel}: governance_refs "${r}" is not a section of the governance document`);
  }
  if (['in-review', 'approved'].includes(data.status)) {
    if (!data.owner || data.owner === 'TBD') errors.push(`${rel}: status "${data.status}" needs an owner`);
    if (!data.reviewers?.length) errors.push(`${rel}: status "${data.status}" needs at least one reviewer`);
  }
  if (data.status === 'approved') {
    if (!data.last_reviewed) {
      errors.push(`${rel}: approved pages need "last_reviewed"`);
    } else {
      const ageDays = (Date.now() - new Date(data.last_reviewed).getTime()) / 86_400_000;
      if (ageDays > REVIEW_MAX_AGE_DAYS) warnings.push(`${rel}: last review is ${Math.round(ageDays)} days old`);
    }
  }

  pages.push({
    file: rel,
    slug: data.slug,
    title: data.title,
    owner: data.owner ?? '',
    reviewers: data.reviewers ?? [],
    status: data.status ?? 'placeholder',
    wave: Number(data.wave ?? 0),
    audience: data.audience ?? [],
    governance_refs: (data.governance_refs ?? []).map(String),
    open_points: openPoints,
    last_reviewed: data.last_reviewed ? new Date(data.last_reviewed).toISOString().slice(0, 10) : '',
  });
}

// Cross-references (decision D-038): a page in an arc42 chapter names other chapters by linking to
// their overview page, never to a single page of another chapter (ADRs included). Pages within one
// chapter may link to each other. Warning for now; it becomes an error once the wave pages follow it.
const chapterOf = (rel) => {
  const m = rel.match(/^docs\/arc42\/(\d\d)-[^/]+\/(.+)$/);
  return m ? {chapter: m[1], overview: /^index\.mdx?$/.test(m[2])} : null;
};
const bySlug = new Map(crossRefs.filter((p) => p.slug).map((p) => [p.slug.replace(/\/$/, ''), chapterOf(p.rel)]));
for (const p of crossRefs) {
  const from = chapterOf(p.rel);
  if (!from || from.overview) continue; // chapter overviews and pages outside arc42 help readers navigate
  const bad = [...new Set(p.links.filter((l) => {
    const to = bySlug.get(l);
    return to && !to.overview && to.chapter !== from.chapter;
  }))];
  if (bad.length) {
    warnings.push(`${p.rel}: ${bad.length} link(s) to single pages of other chapters; link the chapter overview, the glossary or the source instead (decision D-038): ${bad.slice(0, 3).join(', ')}${bad.length > 3 ? ', …' : ''}`);
  }
}

// Boxes (decision D-048): a point is marked in a box only on the page that owns its answer, the page
// whose content changes when the point is settled. Other pages list it in open_points.
for (const [id, files] of boxedOn) {
  if (files.length > 1) warnings.push(`chapter 11 entry "${id}" is marked in a box on ${files.length} pages (${files.join(', ')}); keep the box only on the page that owns the answer, and list it in open_points elsewhere (decision D-048)`);
}

// Credit (decision D-040): the owner and the reviewers of every approved page are listed in
// CONTRIBUTORS.md, which the close-out pull request of each wave updates. Names are matched without
// the affiliation in brackets.
const approved = pages.filter((p) => p.status === 'approved');
if (approved.length) {
  const file = path.join(ROOT, 'CONTRIBUTORS.md');
  const credits = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  for (const p of approved) {
    for (const person of [p.owner, ...p.reviewers]) {
      const name = String(person).replace(/\s*\(.*\)\s*$/, '').trim();
      if (name && !credits.includes(name)) errors.push(`${p.file}: ${name} is not in CONTRIBUTORS.md; add the wave's owner and reviewers in its close-out pull request (decision D-040)`);
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify(pages, null, 1) + '\n');
fs.writeFileSync(RISKS_OUT, JSON.stringify(ENTRIES, null, 1) + '\n');
console.log(`collect-page-meta: ${pages.length} pages written to ${path.relative(ROOT, OUT)}`);

for (const w of warnings) console.warn(`WARNING ${w}`);
if (check) {
  for (const e of errors) console.error(`ERROR ${e}`);
  if (errors.length) {
    console.error(`collect-page-meta: ${errors.length} error(s)`);
    process.exit(1);
  }
  console.log('collect-page-meta: front matter OK');
}
