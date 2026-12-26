#!/usr/bin/env node
// Collects the front matter of every page in docs/ into src/data/pages.json.
// That file feeds the "Document status" and "Governance traceability" pages.
// Also checks the requirements, the quality goals and the quality scenarios (src/data/*.yaml, decisions
// D-051 and D-053) and writes them as JSON for the tables that show them.
//
//   node scripts/collect-page-meta.mjs          write src/data/pages.json (and print any errors)
//   node scripts/collect-page-meta.mjs --check  the same, and exit 1 on errors (used in CI)

import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import matter from 'gray-matter';
import yaml from 'js-yaml';
import {PARTS, checkRegisters, entryHref, entryText, loadRegisters, partMarkdown} from './lib/registers.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(ROOT, 'src/data/pages.json');
const RISKS_OUT = path.join(ROOT, 'src/data/risks.json');
const DIAGRAMS = path.join(ROOT, 'static/diagrams');
const ACRONYMS = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/acronyms.json'), 'utf8')).acronyms.map((a) => a.id));
const SOURCES = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/sources.json'), 'utf8')).sources.map((s) => s.id));
const GLOSSARY_TERMS = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/glossary-terms.json'), 'utf8')).terms;
const governance = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/governance.json'), 'utf8'));
const WAVES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/data/waves.json'), 'utf8')).waves.map((w) => w.id);

// Keep in sync with src/components/vocab.ts
const AUDIENCES = ['policy', 'legal', 'elsi', 'security', 'dpo', 'implementer'];
const STATUSES = ['placeholder', 'draft', 'in-review', 'approved'];
const REQUIRED = ['title', 'slug', 'owner', 'reviewers', 'status', 'audience', 'wave'];
const REVIEW_MAX_AGE_DAYS = 180;

const govIds = new Set(governance.sections.map((s) => s.id));
const govOrder = new Map(governance.sections.map((s, i) => [s.id, i]));

const REGISTER_BOX = /^:::(?:caution|warning|note)\[(Open points?|Risks?|Technical debt)\]([\s\S]*?)^:::/gm;
const check = process.argv.includes('--check');

const errors = [];
const warnings = [];

// Open questions, risks and technical debt are data (decision D-054), read by scripts/lib/registers.mjs.
// Chapter 11 keeps the address of every entry: /risks#<id> shows a risk or a piece of technical debt, and
// forwards an open question to its page in the appendix (src/components/ForwardQuestions.tsx).
function readRegister(file) {
  try {
    return fs.readFileSync(path.join(ROOT, file), 'utf8');
  } catch (e) {
    errors.push(`${file}: ${e.message}`);
    return null;
  }
}
const ENTRIES = loadRegisters(readRegister, errors);
const ENTRY_IDS = new Set(ENTRIES.map((e) => e.id));
const isQuestion = (e) => e.register.kind === 'Open question';
const QUESTION_IDS = new Set(ENTRIES.filter((e) => e.register.page === '/appendix/open-questions').map((e) => e.id)); // the assumptions too (decision D-057)
const anchorsOf = (page) => [...fs.readFileSync(path.join(DOCS, page), 'utf8').matchAll(/^#+ .*\{#([a-z0-9-]+)\}\s*$/gm)].map((m) => m[1]);
const QUESTIONS_ANCHORS = new Set([...anchorsOf('appendix/open-questions.md'), ...QUESTION_IDS]);
const RISKS_ANCHORS = new Set([...anchorsOf('arc42/11-risks-and-technical-debt/index.md'), ...ENTRY_IDS, ...QUESTIONS_ANCHORS]);
/** The entries a text links to, by either address. */
const entryLinks = (text) => [...text.matchAll(/\]\(\/(?:risks|appendix\/open-questions)#([^)\s]+)\)/g)].map((m) => m[1]).filter((id) => ENTRY_IDS.has(id));

/** A list field of the YAML: a list stays a list of strings; anything else is reported, not a crash. */
function asList(v, at, k) {
  if (v == null) return [];
  if (Array.isArray(v)) return v.map(String);
  errors.push(`${at}: "${k}" must be a list, e.g. [${v}]`);
  return [String(v)];
}
const isEntry = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
function topList(data, key, where) {
  if (data[key] == null) return [];
  if (!Array.isArray(data[key])) return errors.push(`${where}: "${key}" must be a list`), [];
  return data[key].filter((x, i) => isEntry(x) || (errors.push(`${where}: ${key} entry ${i + 1} is not an entry with fields`), false));
}
function loadYaml(file, where) {
  try {
    const data = yaml.load(fs.readFileSync(file, 'utf8')) ?? {};
    if (isEntry(data)) return data;
    errors.push(`${where}: the file must hold named lists (requirements:, retired:, …)`);
  } catch (e) {
    errors.push(`${where}: not valid YAML: ${e.message.split('\n')[0]}`);
  }
  return {};
}

// Markup that texts in the YAML may hold. Unknown ids are errors; governance sections and chapter 11
// entries count for the page that shows the text (decision D-051).
function checkMarkup(at, text) {
  for (const m of text.matchAll(/<GovRef id="([^"]+)"/g)) if (!govIds.has(m[1])) errors.push(`${at}: <GovRef id="${m[1]}"> is not a section of the governance document`);
  for (const m of text.matchAll(/<Cite id="([^"]+)"/g)) if (!SOURCES.has(m[1])) errors.push(`${at}: <Cite id="${m[1]}"> is not in src/data/sources.json`);
  for (const m of text.matchAll(/<Acronym id="([^"]+)"/g)) if (!ACRONYMS.has(m[1])) errors.push(`${at}: <Acronym id="${m[1]}"> is not in src/data/acronyms.json`);
  for (const m of text.matchAll(/\/appendix\/open-questions#([a-z0-9-]+)/g)) if (!QUESTION_IDS.has(m[1])) errors.push(`${at}: links to /appendix/open-questions#${m[1]}, which is not an open question`);
  for (const m of text.matchAll(/\/risks#([a-z0-9-]+)/g)) if (!ENTRY_IDS.has(m[1])) errors.push(`${at}: links to /risks#${m[1]}, which is not an entry in chapter 11`);
  if (text.replace(/\*[^*]+\*/g, '').includes('*')) errors.push(`${at}: a "*" has no closing "*"; the tables show *italic*, and no other Markdown emphasis`);
}
const markupRefs = (text) => [...text.matchAll(/<GovRef id="([^"]+)"/g)].map((m) => m[1]);
const markupPoints = (text) => [...text.matchAll(/\/(?:risks|appendix\/open-questions)#([a-z0-9-]+)/g)].map((m) => m[1]);
/** Texts of data rows say in words what is open, as pages do (decision D-054). */
const noQuestionLinks = (at, text) => {
  const ids = [...new Set(markupPoints(text).filter((id) => QUESTION_IDS.has(id)))];
  if (ids.length) warnings.push(`${at}: links to ${ids.length} open question(s); say in words what is open, without a link (decision D-054): ${ids.join(', ')}`);
};
/** The texts of a requirement row that the table shows with markup. */
const reqText = (r) => [r.requirement, r.detail, r.type_of_use, r.type_of_dataset, ...r.actor].map((t) => String(t ?? '')).join(' ');
const joinText = (texts) => texts.map((t) => String(t ?? '')).join(' ');
/** The texts of a scenario that the full and the short table show. */
const qsText = (s) => joinText(Object.values(s));
const qsShortText = (s) => joinText([s.title, s.source, s.stimulus, s.measure]);
/** The texts of a quality goal that the table of 1.2 shows. */
const goalText = (g) => joinText([g.name, g.meaning, g.tests, ...g.motivation.flatMap((p) => Object.values(p))]);

// Requirements, quality goals and quality scenarios (decisions D-051 and D-053): YAML files are the
// source; the tables read JSON.
const REQ_YAML = path.join(ROOT, 'src/data/requirements.yaml');
const QG_YAML = path.join(ROOT, 'src/data/quality-goals.yaml');
const QS_YAML = path.join(ROOT, 'src/data/quality-scenarios.yaml');
const REQ_OUT = path.join(ROOT, 'src/data/requirements.json');
const QG_OUT = path.join(ROOT, 'src/data/quality-goals.json');
const QS_OUT = path.join(ROOT, 'src/data/quality-scenarios.json');
const REQ_WHERE = 'src/data/requirements.yaml';
const QG_WHERE = 'src/data/quality-goals.yaml';
const QS_WHERE = 'src/data/quality-scenarios.yaml';
const REQ = loadYaml(REQ_YAML, REQ_WHERE);
const QG = loadYaml(QG_YAML, QG_WHERE);
const QS = loadYaml(QS_YAML, QS_WHERE);
REQ.requirements = topList(REQ, 'requirements', REQ_WHERE);
REQ.retired = topList(REQ, 'retired', REQ_WHERE);
QG.goals = topList(QG, 'goals', QG_WHERE);
QS.scenarios = topList(QS, 'scenarios', QS_WHERE);
QS.retired = topList(QS, 'retired', QS_WHERE);
// Normalise the list fields once, so that the checks and the tables can rely on them.
for (const s of QS.scenarios) s.open_points = asList(s.open_points, `${QS_WHERE}: ${s.id ?? '(no id)'}`, 'open_points');
for (const r of REQ.requirements) {
  const at = `${REQ_WHERE}: ${r.id ?? '(no id)'}`;
  for (const k of ['actor', 'building_block', 'chapters', 'open_points']) r[k] = asList(r[k], at, k);
  if (r.sources != null && !isEntry(r.sources)) {
    errors.push(`${at}: "sources" must have the fields governance, ehds and draft_act`);
    r.sources = {};
  }
  r.sources ??= {};
  for (const k of ['governance', 'ehds', 'draft_act']) if (r.sources[k] != null) r.sources[k] = asList(r.sources[k], `${at}: sources`, k);
}
// The motivation of a goal is a list of parts, each one text with its kind: "- principle: …".
const MOTIVATION_KINDS = ['principle', 'governance', 'law', 'proposal', 'design_rule'];
for (const g of QG.goals) {
  const at = `${QG_WHERE}: ${g.id ?? '(no id)'}`;
  g.motivation = (Array.isArray(g.motivation) ? g.motivation : [g.motivation ?? {}]).filter((p) => {
    const [[kind, text] = [], ...more] = isEntry(p) ? Object.entries(p) : [];
    const ok = !more.length && MOTIVATION_KINDS.includes(kind) && typeof text === 'string' && text.trim();
    if (!ok) errors.push(`${at}: each part of "motivation" must be one text with its kind, "- <${MOTIVATION_KINDS.join(' | ')}>: …"`);
    return ok;
  });
}
const REQ_BY_HEADING = new Map();
for (const r of REQ.requirements) REQ_BY_HEADING.set(r.heading, [...(REQ_BY_HEADING.get(r.heading) ?? []), r]);
const REQ_BY_ID = new Map(REQ.requirements.map((r) => [r.id, r]));
const REQ_RETIRED = new Set(REQ.retired.map((r) => r.id));
const GOAL_BY_ID = new Map(QG.goals.map((g) => [g.id, g]));
const isGoal = (id) => id === 'other' || GOAL_BY_ID.has(id); // what a scenario may test
const QS_BY_ID = new Map(QS.scenarios.map((s) => [s.id, s]));
const QS_RETIRED = new Set(QS.retired.map((r) => r.id));
const shownHeadings = new Map(); // heading -> pages that show it
let goalTableShown = false; // whether a page shows the table of the quality goals
const shownGoals = new Set(); // goals whose scenarios a page shows in full
const selectedScenarios = new Set(); // scenarios that a page shows in a selection: <QualityScenarios … ids="…" />
const attrs = (s) => Object.fromEntries([...s.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));

// Glossary terms linked in generated tables (src/data/glossary-terms.json) must point to a heading
// of the glossary. The anchor of a heading is its text in lower case, without characters other than
// letters, digits, spaces and hyphens, and with hyphens for spaces; or its explicit {#id}.
{
  const glossary = fs.readFileSync(path.join(DOCS, 'arc42/12-glossary/index.md'), 'utf8');
  const anchors = new Set([...glossary.matchAll(/^### (.+?)\s*$/gm)].map((m) => {
    const explicit = m[1].match(/\{#([^}]+)\}$/);
    return explicit ? explicit[1] : m[1].toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, '').trim().replace(/\s/g, '-');
  }));
  const where = 'src/data/glossary-terms.json';
  for (const [term, anchor] of GLOSSARY_TERMS) {
    if (!anchors.has(anchor)) errors.push(`${where}: "${term}" links to /glossary#${anchor}, which is not a heading of the glossary`);
  }
  const listed = new Set(GLOSSARY_TERMS.map(([, a]) => a));
  const missing = [...anchors].filter((a) => !listed.has(a));
  if (missing.length) warnings.push(`${where}: ${missing.length} glossary term(s) are not linked in generated tables: ${missing.join(', ')}`);
}

function walk(dir) {
  return fs.readdirSync(dir, {withFileTypes: true}).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return walk(p);
    return /\.mdx?$/.test(e.name) ? [p] : [];
  });
}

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
const boxedOn = new Map(); // risk or technical debt -> pages that mark it in a box (decision D-048)
const refersTo = new Map(); // page address -> the entries its text or its `open_points` names (decision D-054)

for (const file of walk(DOCS).sort()) {
  const rel = path.relative(ROOT, file);
  const {data, content} = matter(fs.readFileSync(file, 'utf8'));
  const prose = content.replace(/```[\s\S]*?```/g, '').replace(/`[^`\n]*`/g, ''); // examples in code are not checked
  crossRefs.push({rel, slug: data.slug, links: [...prose.matchAll(/\]\((\/[^)\s#]*)/g)].map((m) => m[1].replace(/\/$/, ''))});
  for (const m of prose.matchAll(/<Diagram\b[^>]*\bsrc="([^"]+)"/g)) checkDiagram(rel, data, m[1]);
  for (const m of prose.matchAll(/<Acronym\b[^>]*\bid="([^"]+)"/g)) {
    if (!ACRONYMS.has(m[1])) errors.push(`${rel}: <Acronym id="${m[1]}"> is not in src/data/acronyms.json`);
  }
  for (const m of prose.matchAll(/<Cite\b[^>]*\bid="([^"]+)"/g)) {
    if (!SOURCES.has(m[1])) errors.push(`${rel}: <Cite id="${m[1]}"> is not in src/data/sources.json`);
  }
  if (/<Term\b/.test(prose)) errors.push(`${rel}: <Term> is renamed <Acronym> (decision D-022)`);
  // Tables generated from data count for the page's traceability and open points (decision D-051).
  const dataRefs = [];
  const dataPoints = [];
  const countRow = (r) => {
    dataRefs.push(...(r.sources.governance ?? []), ...markupRefs(reqText(r)));
    dataPoints.push(...r.open_points, ...markupPoints(reqText(r)));
  };
  for (const m of prose.matchAll(/<Requirements\b((?:\s+\w+="[^"]*")*)\s*\/>/g)) {
    const a = attrs(m[1]);
    const tag = `<Requirements${m[1]} />`;
    if (a.columns !== undefined && !['full', 'short'].includes(a.columns)) errors.push(`${rel}: ${tag}: columns must be "full" or "short"`);
    if ((a.heading === undefined) === (a.ids === undefined)) {
      errors.push(`${rel}: ${tag}: give either heading="…" or ids="…"`);
    } else if (a.heading !== undefined) {
      shownHeadings.set(a.heading, [...(shownHeadings.get(a.heading) ?? []), rel]);
      if (!REQ_BY_HEADING.has(a.heading)) errors.push(`${rel}: <Requirements heading="${a.heading}"> has no rows in ${REQ_WHERE}`);
      for (const r of REQ_BY_HEADING.get(a.heading) ?? []) countRow(r);
    } else {
      const ids = a.ids.split(/\s+/).filter(Boolean);
      if (!ids.length) errors.push(`${rel}: ${tag}: ids is empty`);
      if (new Set(ids).size !== ids.length) errors.push(`${rel}: ${tag}: an id is listed twice`);
      for (const id of ids) {
        const r = REQ_BY_ID.get(id);
        if (r) countRow(r);
        else errors.push(`${rel}: <Requirements ids="…"> names ${id}, which ${REQ_RETIRED.has(id) ? 'is retired' : `is not a row of ${REQ_WHERE}`}`);
      }
    }
  }
  // The entries that the page imports from the registers (decision D-054): their governance sections count.
  for (const m of content.matchAll(/^import \w+ from '@site\/src\/data\/([\w.-]+)\.mdx';$/gm)) {
    if (!PARTS.includes(m[1])) errors.push(`${rel}: imports src/data/${m[1]}.mdx, which is not one of the generated files: ${PARTS.join(', ')}`);
    for (const e of ENTRIES.filter((x) => x.part === m[1])) dataRefs.push(...markupRefs(entryText(e)));
  }
  if (/<RetiredRequirements\s*\/>/.test(prose)) {
    for (const r of REQ.retired) {
      dataRefs.push(...markupRefs(String(r.note ?? '')));
      dataPoints.push(...markupPoints(String(r.note ?? '')));
    }
  }
  if (/<RetiredScenarios\s*\/>/.test(prose)) {
    for (const r of QS.retired) {
      dataRefs.push(...markupRefs(String(r.note ?? '')));
      dataPoints.push(...markupPoints(String(r.note ?? '')));
    }
  }
  if (/<QualityGoalTests\b/.test(prose)) errors.push(`${rel}: <QualityGoalTests /> is gone; <QualityGoals /> shows one example of a test for each goal`);
  if (/<QualityGoals\s*\/>/.test(prose)) {
    goalTableShown = true;
    for (const g of QG.goals) {
      dataRefs.push(...markupRefs(goalText(g)));
      dataPoints.push(...markupPoints(goalText(g)));
    }
  }
  for (const m of prose.matchAll(/<QualityScenarios\b((?:\s+\w+="[^"]*")*)\s*\/>/g)) {
    const a = attrs(m[1]);
    const tag = `<QualityScenarios${m[1]} />`;
    const short = a.columns === 'short';
    if (!isGoal(a.goal)) errors.push(`${rel}: ${tag}: goal must be a goal of ${QG_WHERE}, or "other"`);
    if (a.columns !== undefined && !['full', 'short'].includes(a.columns)) errors.push(`${rel}: ${tag}: columns must be "full" or "short"`);
    let rows = QS.scenarios.filter((s) => s.goal === a.goal);
    if (a.ids === undefined) {
      if (!short) shownGoals.add(a.goal);
    } else {
      const ids = a.ids.split(/\s+/).filter(Boolean);
      if (!ids.length) errors.push(`${rel}: ${tag}: ids is empty`);
      if (new Set(ids).size !== ids.length) errors.push(`${rel}: ${tag}: an id is listed twice`);
      for (const id of ids.filter((x) => !rows.some((s) => s.id === x))) {
        const why = QS_BY_ID.has(id) ? `belongs to ${QS_BY_ID.get(id).goal}` : QS_RETIRED.has(id) ? 'is retired' : `is not a scenario of ${QS_WHERE}`;
        errors.push(`${rel}: <QualityScenarios goal="${a.goal}" ids="…"> names ${id}, which ${why}`);
      }
      rows = rows.filter((s) => ids.includes(s.id));
      for (const s of rows) selectedScenarios.add(s.id);
    }
    for (const s of rows) {
      dataRefs.push(...markupRefs((short ? qsShortText : qsText)(s)));
      dataPoints.push(...markupPoints((short ? qsShortText : qsText)(s)), ...(short ? [] : s.open_points));
    }
  }
  for (const m of prose.matchAll(/^#{2,6} (QG-\d+) (.+?)(?:\s*\{#[^}]+\})?\s*$/gm)) {
    const name = GOAL_BY_ID.get(m[1])?.name;
    if (m[2] !== name) errors.push(`${rel}: heading "${m[1]} ${m[2]}": ${name ? `the name of ${m[1]} is "${name}"` : `there is no ${m[1]}`} in ${QG_WHERE}`);
  }
  for (const m of prose.matchAll(/\]\(\/risks#([^)\s]+)\)/g)) {
    if (!RISKS_ANCHORS.has(m[1])) errors.push(`${rel}: links to /risks#${m[1]}, which is not an entry in chapter 11`);
  }
  for (const m of prose.matchAll(/\]\(\/appendix\/open-questions#([^)\s]+)\)/g)) {
    if (!QUESTIONS_ANCHORS.has(m[1])) errors.push(`${rel}: links to /appendix/open-questions#${m[1]}, which is not an open question`);
  }
  // Boxes. An open question needs no link: it is enough that an entry lists the page in its "affects".
  for (const m of prose.matchAll(REGISTER_BOX)) {
    for (const id of entryLinks(m[2])) if (!QUESTION_IDS.has(id)) boxedOn.set(id, [...new Set([...(boxedOn.get(id) ?? []), rel])]);
    const isOpenPoint = m[1].startsWith('Open point');
    if (isOpenPoint && ENTRIES.some((e) => isQuestion(e) && e.affects.includes(data.slug))) continue;
    const items = m[2].split('\n').filter((l) => /^\s*[-*] /.test(l));
    for (const t of (items.length ? items : [m[2]]).filter((x) => !entryLinks(x).length)) {
      errors.push(`${rel}: "${m[1]}" box: ${isOpenPoint ? `record the question in src/data/open-questions.yaml, with ${data.slug} in its "affects"` : 'link each point to its entry in chapter 11 (/risks#…)'} (decision D-054): "${t.trim().slice(0, 60)}…"`);
    }
  }
  if (!data.hide_page_meta && /github\.com\/[^)\s]+\/issues\/\d+/.test(prose)) {
    warnings.push(`${rel}: links to a GitHub issue; only the entries of the open questions, risks and technical debt do (decision D-023)`);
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
  // `open_points` (decision D-048) is replaced by the field `affects` of the entries (decision D-054). It
  // still counts on pages that were written before.
  const openPoints = (data.open_points ?? []).map(String);
  for (const id of openPoints) {
    if (!ENTRY_IDS.has(id)) errors.push(`${rel}: open_points "${id}" is not an open question, a risk or a piece of technical debt`);
  }
  const linked = entryLinks(prose);
  refersTo.set(data.slug, new Set([...openPoints, ...linked]));
  const toQuestions = [...new Set(linked.filter((id) => QUESTION_IDS.has(id)))];
  if (toQuestions.length) warnings.push(`${rel}: links to ${toQuestions.length} open question(s); say in words what is open, without a link (decision D-054): ${toQuestions.join(', ')}`);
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
    governance_refs: [...new Set([...(data.governance_refs ?? []).map(String), ...dataRefs.filter((id) => govIds.has(id))])].sort((a, b) => (govOrder.get(a) ?? 1e9) - (govOrder.get(b) ?? 1e9)),
    open_points: [...new Set([...openPoints, ...dataPoints.filter((id) => ENTRY_IDS.has(id))])],
    last_reviewed: data.last_reviewed ? new Date(data.last_reviewed).toISOString().slice(0, 10) : '',
  });
}

// Which entry could affect which page (decision D-054): the entries say it, in "affects". What a page itself
// refers to counts too, so that no relation is lost: the data rows it shows (decision D-051), its links and
// its `open_points`. The header box of the page and the entry both show the result.
const registerCheck = checkRegisters(ENTRIES, new Set(pages.map((p) => p.slug)));
errors.push(...registerCheck.errors);
warnings.push(...registerCheck.warnings);
for (const e of ENTRIES) checkMarkup(`${e.register.file}: ${e.id}`, entryText(e));
for (const p of pages) {
  const refers = refersTo.get(p.slug);
  const missing = ENTRIES.filter((e) => refers.has(e.id) && !e.affects.includes(p.slug)).map((e) => e.id);
  if (missing.length) warnings.push(`${p.file}: refers to ${missing.join(', ')}; list ${p.slug} in the "affects" of each of these entries (decision D-054)`);
  p.open_points = ENTRIES.filter((e) => e.affects.includes(p.slug) || p.open_points.includes(e.id) || refers.has(e.id)).map((e) => e.id);
}
const onNoPage = ENTRIES.filter((e) => !pages.some((p) => p.open_points.includes(e.id)));
for (const file of new Set(onNoPage.map((e) => e.register.file))) {
  const ids = onNoPage.filter((e) => e.register.file === file).map((e) => e.id);
  warnings.push(`${file}: no page is listed yet for ${ids.length} of the entries; add the pages they could affect to "affects": ${ids.join(', ')}`);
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

// Boxes (decision D-048): a risk or a piece of technical debt is marked in a box only on the page that owns
// the answer, the page whose content changes when it is settled.
for (const [id, files] of boxedOn) {
  if (files.length > 1) warnings.push(`chapter 11 entry "${id}" is marked in a box on ${files.length} pages (${files.join(', ')}); keep the box only on the page that owns the answer (decision D-048)`);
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

// Requirements (decisions D-049, D-050, D-051). IDs: REQ-<phase>-<n>, never reused once retired.
{
  const where = REQ_WHERE;
  // Each prefix has its top-level heading: a row moves only between the sub-headings of that heading.
  const PREFIX_H2 = {IN: 'Data inclusion', AC: 'Data access', US: 'Data use', GN: 'Across the lifecycle', EH: 'Requirements from the EHDS'};
  const H2 = Object.values(PREFIX_H2);
  const ID_RE = /^REQ-(IN|AC|US|GN|EH)-(\d+)([a-z]?)$/;
  // Building blocks are the pages under a level-1 block of chapter 5, not the level-1 pages (index.md).
  const blockTitle = (f) => String(matter(fs.readFileSync(f, 'utf8')).data.title ?? '').replace(/^[\d.]+\s+/, '');
  const chapter5 = walk(path.join(DOCS, 'arc42/05-building-block-view'));
  const BLOCKS = new Set(chapter5.filter((f) => !/\/index\.mdx?$/.test(f)).map(blockTitle));
  const LEVEL1 = new Set(chapter5.filter((f) => /\/index\.mdx?$/.test(f)).map(blockTitle));
  const CHAPTER_KEYS = ['context', 'constraints', 'building-blocks', 'runtime', 'deployment', 'concepts', 'quality'];
  const ids = new Set();
  const retired = new Set();
  for (const r of REQ.retired) {
    const at = `${where}: retired ${r.id ?? '(no id)'}`;
    if (!ID_RE.test(String(r.id ?? ''))) errors.push(`${at}: the id must be REQ-<IN|AC|US|GN|EH>-<n>`);
    if (retired.has(r.id)) errors.push(`${at}: the id is retired twice`);
    retired.add(r.id);
    if (typeof r.note !== 'string' || !r.note.trim()) errors.push(`${at}: missing "note" (where its content went)`);
    else checkMarkup(at, r.note);
  }
  for (const r of REQ.requirements) {
    const at = `${where}: ${r.id ?? '(no id)'}`;
    const idm = String(r.id ?? '').match(ID_RE);
    if (!idm) errors.push(`${at}: the id must be REQ-<IN|AC|US|GN|EH>-<n>`);
    if (ids.has(r.id)) errors.push(`${at}: the id is used twice`);
    ids.add(r.id);
    if (retired.has(r.id)) errors.push(`${at}: the id is retired and must not be reused`);
    for (const k of ['heading', 'requirement', 'type_of_use', 'type_of_dataset', 'detail']) {
      if (typeof r[k] !== 'string' || !r[k].trim()) errors.push(`${at}: missing "${k}"`);
    }
    const [h2, h3] = String(r.heading ?? '').split(' > ');
    if (!H2.includes(h2) || !h3) errors.push(`${at}: heading "${r.heading}" must be "<${H2.join(' | ')}> > <sub-heading>"`);
    else if (idm && PREFIX_H2[idm[1]] !== h2) errors.push(`${at}: a REQ-${idm[1]} row belongs under "${PREFIX_H2[idm[1]]}", not "${h2}"; a row keeps its id and moves only between the sub-headings of its prefix`);
    if (!/\b(shall|should|may)\b/.test(String(r.requirement ?? ''))) errors.push(`${at}: the requirement has no "shall", "should" or "may"`);
    for (const g of r.sources.governance ?? []) {
      if (!govIds.has(g)) errors.push(`${at}: source "${g}" is not a section of the governance document`);
    }
    if (!['governance', 'ehds', 'draft_act'].some((k) => (r.sources[k] ?? []).length)) errors.push(`${at}: no source`);
    for (const b of r.building_block) {
      if (LEVEL1.has(b)) errors.push(`${at}: building block "${b}" is a level-1 page of chapter 5; name the building block under it`);
      else if (!BLOCKS.has(b)) errors.push(`${at}: building block "${b}" is not a page title in chapter 5`);
    }
    for (const c of r.chapters) if (!CHAPTER_KEYS.includes(c)) errors.push(`${at}: chapter "${c}" is not one of ${CHAPTER_KEYS.join(', ')}`);
    for (const p of r.open_points) if (!ENTRY_IDS.has(p)) errors.push(`${at}: open point "${p}" is not an entry in chapter 11`);
    for (const [k, list] of [['actor', r.actor], ['building_block', r.building_block], ['chapters', r.chapters], ['open_points', r.open_points], ['sources.governance', r.sources.governance ?? []]]) {
      if (new Set(list).size !== list.length) errors.push(`${at}: "${k}" lists an item twice`);
    }
    checkMarkup(at, reqText(r));
  }
  // A split row: REQ-AC-7a and REQ-AC-7b replace REQ-AC-7, which goes under retired:.
  const parts = new Map(); // REQ-AC-7 -> [REQ-AC-7a, REQ-AC-7b]
  for (const id of ids) {
    const m = String(id).match(ID_RE);
    if (m?.[3]) parts.set(`REQ-${m[1]}-${m[2]}`, [...(parts.get(`REQ-${m[1]}-${m[2]}`) ?? []), id]);
  }
  for (const [parent, split] of parts) {
    if (ids.has(parent)) errors.push(`${where}: ${parent} and ${split.join(', ')} all exist; when a row is split, its parts take the suffixes and ${parent} goes under retired:`);
    else if (!retired.has(parent)) warnings.push(`${where}: ${split.join(', ')} are parts of a split row, but ${parent} is not under retired: (add it with the note "split into ${split.join(' and ')}")`);
  }
  for (const [h, rows] of REQ_BY_HEADING) {
    if (!(shownHeadings.get(h) ?? []).length) errors.push(`${where}: heading "${h}" (${rows.length} rows) is not shown on any page; add <Requirements heading="${h}" /> or fix the heading`);
  }
}

// Quality goals (decision D-053; recipe "Quality goals and quality scenarios"). The id is the priority.
{
  const where = QG_WHERE;
  const FIELDS = ['id', 'name', 'characteristics', 'meaning', 'tests', 'motivation'];
  // How a part of the motivation starts when it is not from the governance or the law, so that readers see it at once.
  const SAYS_SO = {proposal: 'A proposal', design_rule: 'Our own design rule'};
  QG.goals.forEach((g, i) => {
    const at = `${where}: ${g.id ?? '(no id)'}`;
    // A field that is misspelt, or that the table no longer shows (short_name, addressed_in, targets), would otherwise go unnoticed.
    for (const k of Object.keys(g)) if (!FIELDS.includes(k)) errors.push(`${at}: unknown field "${k}"; the fields are ${FIELDS.join(', ')}`);
    if (g.id !== `QG-${i + 1}`) errors.push(`${at}: goal number ${i + 1} must have the id QG-${i + 1}; the goals are in order of priority, without gaps`);
    for (const k of ['name', 'characteristics', 'meaning', 'tests']) {
      if (typeof g[k] !== 'string' || !g[k].trim()) errors.push(`${at}: missing "${k}"`);
    }
    if (!('principle' in (g.motivation[0] ?? {}))) errors.push(`${at}: "motivation" must start with the governance principle ("- principle: …")`);
    for (const part of g.motivation) {
      const [[kind, text]] = Object.entries(part);
      if (SAYS_SO[kind] && !text.startsWith(SAYS_SO[kind])) errors.push(`${at}: a "${kind}" part of "motivation" must start with "${SAYS_SO[kind]}", so that readers see what the governance doesn't ask for`);
    }
    // The example of a test is one scenario of the goal, which a page shows in a selection (chapter 10).
    const named = [...new Set(String(g.tests ?? '').match(/\bQS-\d+\b/g) ?? [])];
    if (named.length !== 1) errors.push(`${at}: "tests" must name one scenario by its number, e.g. (QS-32)`);
    for (const id of named) {
      const scenario = QS_BY_ID.get(id);
      if (!scenario) errors.push(`${at}: "tests" names ${id}, which ${QS_RETIRED.has(id) ? 'is retired' : `is not a scenario of ${QS_WHERE}`}`);
      else if (scenario.goal !== g.id) errors.push(`${at}: "tests" names ${id}, which belongs to ${scenario.goal}`);
      else if (!selectedScenarios.has(id)) errors.push(`${at}: "tests" names ${id}, which no page shows in a selection; add it to <QualityScenarios goal="${g.id}" ids="…" columns="short" /> in chapter 10`);
    }
    checkMarkup(at, goalText(g));
    noQuestionLinks(at, goalText(g));
  });
  if (typeof QG.other?.name !== 'string' || !QG.other.name.trim()) errors.push(`${where}: "other" needs a "name", for the scenarios of qualities that are not top goals`);
  if (!goalTableShown) errors.push(`${where}: no page shows <QualityGoals />, so readers miss the quality goals`);
}

// Quality scenarios (decision D-051; recipe "Quality goals and quality scenarios").
{
  const where = QS_WHERE;
  const ids = new Set();
  const retired = new Set();
  for (const r of QS.retired) {
    const at = `${where}: retired ${r.id ?? '(no id)'}`;
    if (!/^QS-\d+$/.test(String(r.id ?? ''))) errors.push(`${at}: the id must be QS-<n>`);
    if (retired.has(r.id)) errors.push(`${at}: the id is retired twice`);
    retired.add(r.id);
    if (typeof r.note !== 'string' || !r.note.trim()) errors.push(`${at}: missing "note" (where its content went)`);
    else checkMarkup(at, r.note);
  }
  let last = 0;
  for (const s of QS.scenarios) {
    const at = `${where}: ${s.id ?? '(no id)'}`;
    const n = Number(String(s.id ?? '').match(/^QS-(\d+)$/)?.[1]);
    if (!n) errors.push(`${at}: the id must be QS-<n>`);
    else if (n <= last) warnings.push(`${at}: ids should be in increasing order`);
    last = n || last;
    if (ids.has(s.id)) errors.push(`${at}: the id is used twice`);
    ids.add(s.id);
    if (retired.has(s.id)) errors.push(`${at}: the id is retired and must not be reused`);
    if (!isGoal(s.goal)) errors.push(`${at}: goal "${s.goal}" is not a goal of ${QG_WHERE}, or "other"`);
    for (const k of ['refinement', 'title', 'priority', 'source', 'stimulus', 'environment', 'response', 'measure', 'basis']) {
      if (typeof s[k] !== 'string' || !s[k].trim()) errors.push(`${at}: missing "${k}"`);
    }
    if (s.priority && !['high', 'medium', 'low'].includes(s.priority)) errors.push(`${at}: priority must be high, medium or low`);
    const text = qsText(s);
    checkMarkup(at, text);
    noQuestionLinks(at, text);
    for (const p of s.open_points) if (!QUESTION_IDS.has(p)) errors.push(`${at}: open point "${p}" is not an open question`);
    if (new Set(s.open_points).size !== s.open_points.length) errors.push(`${at}: "open_points" lists an item twice`);
    for (const m of text.matchAll(/\bQG-\d+-S\d+\b/g)) errors.push(`${at}: "${m[0]}" is an old scenario id; name the scenario by its QS-<n> id`);
  }
  for (const goal of new Set(QS.scenarios.map((s) => s.goal).filter(isGoal))) {
    if (!shownGoals.has(goal)) errors.push(`${where}: no page shows all scenarios of ${goal}; add <QualityScenarios goal="${goal}" />`);
  }
}

fs.writeFileSync(REQ_OUT, JSON.stringify(REQ, null, 1) + '\n');
fs.writeFileSync(QG_OUT, JSON.stringify(QG, null, 1) + '\n');
fs.writeFileSync(QS_OUT, JSON.stringify(QS, null, 1) + '\n');
fs.writeFileSync(OUT, JSON.stringify(pages, null, 1) + '\n');
// The registers (decision D-054): the title, kind and address of every entry, for the header box and the
// tables, and one Markdown file per part, which the page that shows the part imports.
fs.writeFileSync(RISKS_OUT, JSON.stringify(ENTRIES.map((e) => ({id: e.id, title: e.title, kind: e.register.kind, href: entryHref(e)})), null, 1) + '\n');
for (const part of PARTS) {
  const note = '{/* Generated by `npm run meta` from the YAML files in src/data (decision D-054). Do not edit. */}';
  fs.writeFileSync(path.join(ROOT, `src/data/${part}.mdx`), `${note}\n\n${partMarkdown(part, ENTRIES, (id) => pages.filter((p) => p.open_points.includes(id)))}`);
}
console.log(`collect-page-meta: ${pages.length} pages written to ${path.relative(ROOT, OUT)}`);

for (const w of warnings) console.warn(`WARNING ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);
if (errors.length) {
  console.error(`collect-page-meta: ${errors.length} error(s)${check ? '' : '; `npm run check` fails until they are fixed'}`);
  if (check) process.exit(1);
} else if (check) {
  console.log('collect-page-meta: front matter and data OK');
}
