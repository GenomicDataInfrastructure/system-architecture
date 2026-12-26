// The four registers (decisions D-054, D-057): open questions, assumptions, risks and technical debt. Each is a YAML file
// in src/data/, with one entry per question, assumption, risk or debt. This module reads them, checks them, and writes
// each entry as Markdown. It is used by collect-page-meta.mjs (the website) and export-docx.mjs (Word),
// so that both show the same text.
//
// The format of an entry is described at the top of each YAML file, and in the page recipe
// "Risks, technical debt and open questions" (docs/handbook/recipes.md).

import yaml from 'js-yaml';

const ISSUES = 'https://github.com/GenomicDataInfrastructure/system-architecture/issues';

// `fields`: the texts of an entry, in the order the page shows them, with the label the reader sees.
// `parts`: the page imports one generated file per part: src/data/<part>.mdx.
// `noIssue`: an entry may do without a GitHub issue.
export const REGISTERS = [
  {
    file: 'src/data/open-questions.yaml',
    list: 'open_questions',
    kind: 'Open question',
    page: '/appendix/open-questions',
    groups: ['governance', 'architecture', 'dependencies'],
    fields: {
      what_is_open: 'What is open',
      why_it_matters: 'Why it matters',
      how_it_will_be_explored: 'How it will be explored',
    },
    optional: ['how_it_will_be_explored'],
  },
  {
    file: 'src/data/assumptions.yaml',
    list: 'assumptions',
    kind: 'Assumption',
    page: '/appendix/open-questions',
    fields: {
      what_is_assumed: 'What is assumed',
      what_the_sources_say: 'What the sources say',
      what_depends_on_it: 'What depends on it',
      who_confirms_it: 'Who confirms it',
    },
    noIssue: true, // the assumptions are reviewed together; one gets a GitHub issue only when it needs a discussion of its own
  },
  {
    file: 'src/data/risks.yaml',
    list: 'risks',
    kind: 'Risk',
    page: '/risks',
    fields: {
      what_could_happen: 'What could happen',
      probability: 'Probability',
      impact: 'Impact',
      mitigation: 'Mitigation',
      owner: 'Owner',
    },
    levels: ['probability', 'impact'],
  },
  {
    file: 'src/data/technical-debt.yaml',
    list: 'technical_debt',
    kind: 'Technical debt',
    page: '/risks',
    fields: {
      what_we_owe: 'What is owed',
      why_we_took_it: 'Why it was taken on',
      impact: 'Impact',
      how_to_pay_it_back: 'How to pay it back',
    },
    levels: ['impact'],
  },
];

/** The name of the generated file that holds an entry: "open-questions.governance", "risks" or "technical-debt". */
const partOf = (register, entry) => {
  const name = register.file.replace(/^.*\/|\.yaml$/g, '');
  return register.groups ? `${name}.${entry.group}` : name;
};

/** Every part, also the empty ones, so that a page can always import it. */
export const PARTS = REGISTERS.flatMap((r) => (r.groups ?? [null]).map((group) => partOf(r, {group})));

/**
 * Reads the registers. `read(file)` returns the text of a file, or null if it doesn't exist (a version of the
 * repository from before D-054). Problems with the files go to `errors`, as sentences.
 * Each entry gets `register` and `part`, and `affects` is always a list; the texts stay as they are in the file.
 */
export function loadRegisters(read, errors = []) {
  const entries = [];
  for (const register of REGISTERS) {
    const text = read(register.file);
    if (text === null) continue;
    let data;
    try {
      data = yaml.load(text) ?? {};
    } catch (e) {
      errors.push(`${register.file}: not valid YAML: ${e.message.split('\n')[0]}`);
      continue;
    }
    const list = data[register.list] ?? [];
    if (!Array.isArray(list)) {
      errors.push(`${register.file}: "${register.list}" must be a list of entries`);
      continue;
    }
    for (const key of Object.keys(data)) if (key !== register.list) errors.push(`${register.file}: unknown list "${key}"; the file holds "${register.list}" only`);
    list.forEach((entry, i) => {
      if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) return errors.push(`${register.file}: entry ${i + 1} is not an entry with fields`);
      const isList = Array.isArray(entry.affects);
      if (!isList) errors.push(`${register.file}: ${entry.id ?? `entry ${i + 1}`}: "affects" must be a list of page addresses, like [/context/business]; write [] if no page is known yet`);
      return entries.push({...entry, affects: isList ? entry.affects.map(String) : [], register, part: partOf(register, entry)});
    });
  }
  return entries;
}

const LINK_TO_ENTRY = /\]\(#([^)\s]+)\)/g;
/** The texts of an entry, as one string. */
export const entryText = (entry) => Object.keys(entry.register.fields).map((k) => String(entry[k] ?? '')).join('\n');

/** Checks every entry. `slugs`: the addresses an entry may affect. Markup with ids (<GovRef>, <Cite>, …) is checked by the caller. */
export function checkRegisters(entries, slugs) {
  const errors = [];
  const warnings = [];
  const byId = new Map();
  const byIssue = new Map();
  for (const e of entries) {
    const {register: r} = e;
    const at = `${r.file}: ${e.id ?? '(no id)'}`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(e.id ?? ''))) errors.push(`${at}: the id must be lower-case words with hyphens, like dataset-type-choice`);
    // The registers share their ids: /risks#<id> must lead to one entry only.
    if (byId.has(e.id)) errors.push(`${at}: the id is used twice (also in ${byId.get(e.id).register.file})`);
    byId.set(e.id, e);
    if (typeof e.title !== 'string' || !e.title.trim()) errors.push(`${at}: missing "title"`);
    if (r.groups && !r.groups.includes(e.group)) errors.push(`${at}: group "${e.group}" is not one of ${r.groups.join(', ')}`);
    for (const k of Object.keys(r.fields)) {
      if (e[k] === undefined && r.optional?.includes(k)) continue;
      if (typeof e[k] !== 'string' || !e[k].trim()) errors.push(`${at}: missing "${k}"`);
    }
    for (const k of r.levels ?? []) {
      if (typeof e[k] === 'string' && !/^(low|medium|high|to be assessed)\b/.test(e[k])) errors.push(`${at}: "${k}" must start with low, medium, high or "to be assessed"`);
    }
    const known = ['id', 'title', 'issue', 'related_issues', 'affects', 'register', 'part', ...(r.groups ? ['group'] : []), ...Object.keys(r.fields)];
    for (const k of Object.keys(e)) if (!known.includes(k)) errors.push(`${at}: unknown field "${k}"`);
    if (e.issue !== 'none' && !Number.isInteger(e.issue) && !(r.noIssue && e.issue === undefined)) errors.push(`${at}: "issue" must be the number of its GitHub issue, or none`);
    if (e.issue === 'none' && !r.noIssue) warnings.push(`${at}: has no GitHub issue yet`);
    if (Number.isInteger(e.issue)) {
      if (byIssue.has(e.issue)) warnings.push(`${at}: issue #${e.issue} also tracks ${byIssue.get(e.issue)}`);
      byIssue.set(e.issue, e.id);
    }
    if (e.related_issues !== undefined && !(Array.isArray(e.related_issues) && e.related_issues.every(Number.isInteger))) errors.push(`${at}: "related_issues" must be a list of issue numbers`);
    for (const slug of e.affects) if (!slugs.has(slug)) errors.push(`${at}: affects "${slug}", which is not the address of a page with a header box`);
    if (new Set(e.affects).size !== e.affects.length) errors.push(`${at}: "affects" lists a page twice`);
  }
  for (const e of entries) {
    for (const m of entryText(e).matchAll(LINK_TO_ENTRY)) {
      if (!byId.has(m[1])) errors.push(`${e.register.file}: ${e.id}: links to #${m[1]}, which is not an entry of the registers`);
    }
  }
  // Open questions are in alphabetical order within their group, and assumptions in one order, so that pull requests rarely add entries at the same place.
  for (const part of PARTS.filter((p) => /^(?:open-questions\.|assumptions$)/.test(p))) {
    const list = entries.filter((e) => e.part === part);
    list.slice(1).forEach((e, i) => {
      if (String(list[i].title).localeCompare(String(e.title), 'en') > 0) warnings.push(`${e.register.file}: ${e.id}: "${e.title}" should come before "${list[i].title}" (alphabetical order within the group)`);
    });
  }
  return {errors, warnings};
}

const issueLink = (n) => `[issue #${n}](${ISSUES}/${n})`;
function trackedIn(entry) {
  if (!Number.isInteger(entry.issue)) return 'no issue yet; to be opened by the architecture lead.';
  const related = [entry.related_issues ?? []].flat().map(issueLink);
  return `${issueLink(entry.issue)}${related.length ? `; related to ${related.join(', ')}` : ''}.`;
}

/**
 * One entry as Markdown: a heading with its anchor, and one bullet per field.
 * - `level`: the level of the heading.
 * - `pages`: the pages the entry could affect, as {slug, title}; without it, the field is left out.
 * - `resolve(id)`: the address of another entry. In the data, a link to another entry is only its id: (#accreditation).
 */
export function entryMarkdown(entry, {level = 3, pages, resolve = (id) => `#${id}`} = {}) {
  const bullet = (label, text) => `- **${label}:** ${text.replace(/\n(?=[^\n])/g, '\n  ')}`;
  const lines = [];
  for (const [key, label] of Object.entries(entry.register.fields)) {
    if (entry[key] === undefined) continue;
    const text = String(entry[key]).trim().replace(LINK_TO_ENTRY, (_, id) => `](${resolve(id)})`);
    lines.push(bullet(label, text));
  }
  if (!entry.register.noIssue || Number.isInteger(entry.issue)) lines.push(bullet('Tracked in', trackedIn(entry)));
  if (pages) {
    const sorted = [...pages].sort((a, b) => String(a.title).localeCompare(String(b.title), 'en', {numeric: true})); // 3.1 before 12
    lines.push(bullet('Pages it could affect', sorted.length ? `${sorted.map((p) => `[${p.title}](${p.slug})`).join(', ')}.` : 'none listed yet.'));
  }
  return `${'#'.repeat(level)} ${entry.title} {#${entry.id}}\n\n${lines.join('\n')}\n`;
}

/** The address of an entry. Seen from the page that shows it (`here`), only its anchor. */
export const entryHref = (entry, here) => (entry.register.page === here ? '' : entry.register.page) + `#${entry.id}`;

/**
 * The text of one part ("open-questions.governance", "risks", …), as the page that shows it imports it.
 * `pagesOf(id)`: the pages an entry could affect.
 */
export function partMarkdown(part, entries, pagesOf) {
  const byId = new Map(entries.map((e) => [e.id, e]));
  const list = entries.filter((e) => e.part === part);
  const resolve = (from) => (id) => (byId.has(id) ? entryHref(byId.get(id), from.register.page) : `#${id}`);
  return list.length ? list.map((e) => entryMarkdown(e, {pages: pagesOf(e.id), resolve: resolve(e)})).join('\n') : '_None recorded yet._\n';
}
