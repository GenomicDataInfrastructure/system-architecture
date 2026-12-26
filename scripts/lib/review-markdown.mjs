// Turns pages of the architecture into Pandoc Markdown for the review document (review-docx.mjs).
//
// The text is the text of the pages. What changes is what can't work in Word, or would be hard to comment on there:
// - The complete lists of requirements and scenarios are blocks, one per entry, with the names of the columns as labels.
//   On the website they are tables with seven or eight columns; in Word these are too narrow to read and to comment on.
// - An acronym is followed by its meaning at its first use on a page, where that fits in the sentence, and all are in a list
//   in the glossary, or at the end. The website shows the meaning as a tooltip.
// - A link to an open question or a risk shows its title, and where it is if that is another file: a reader can't click there.
// - The GDI template wants no links in the text, but footnotes. So the address of another website becomes a footnote. A link to a
//   part of the same file jumps there, and looks like the text around it. All other links keep only their text.
// - The first reference to the governance in a file has a footnote that explains how references are written.
// - The line under a title names the open questions and risks that could affect the part. As on the website, a long list is only
//   counted there.
// - Sentences about how the website works are reworded or left out (WEBSITE_ONLY).

import matter from 'gray-matter';
import yaml from 'js-yaml';
import {PARTS, REGISTERS, entryMarkdown, loadRegisters} from './registers.mjs';

export const SITE = 'https://genomicdatainfrastructure.github.io/system-architecture';
export const OPEN_QUESTIONS = '/appendix/open-questions';
const REFERENCES = '“DG VII.5.4” is section VII.5.4 of the 1+MG Data Governance, not of a Directorate-General. The other sources have their short name in square brackets.';
const RISKS = '/risks';
const FOLD_AFTER = 10; // as in src/components/PageMeta.tsx: longer lists are only counted under a title

const asList = (v) => (Array.isArray(v) ? v : v == null ? [] : [v]).map(String);
const oneLine = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const slugger = (text) => text.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const byLength = (a, b) => b.length - a.length;
export const andList = (l) => (l.length > 1 ? `${l.slice(0, -1).join(', ')} and ${l.at(-1)}` : l[0] ?? '');

// ---------- Pandoc ----------
const TAB = '`<w:r><w:tab/></w:r>`{=openxml}';
const BREAK = '`<w:r><w:br/></w:r>`{=openxml}';
export const styled = (style, text) => `::: {custom-style="${style}"}\n${text}\n:::`;
// Word draws one frame around two boxes in a row. A paragraph 3 points high keeps them apart.
const GAP = '```{=openxml}\n<w:p><w:pPr><w:spacing w:before="0" w:after="0" w:line="60" w:lineRule="exact"/></w:pPr></w:p>\n```';
const field = (label, text) => (text ? `**${label}:** ${text}` : '');
const SEP = ' · ';
const table = (head, rows) => [head, head.map(() => '---'), ...rows.map((r) => r.map((c) => oneLine(c).replace(/\|/g, '\\|')))]
  .map((cells) => `| ${cells.join(' | ')} |`).join('\n');

/** Inside a styled box, Word gives list items the style of a list, not of the box. So they become paragraphs with "•" or their number, or "–" on the second level. */
function boxText(text, file) {
  const out = [];
  for (const line of text.trim().split('\n')) {
    if (/^\s*(\||```|>|#{1,6}\s)/.test(line)) throw new Error(`${file}: a box holds something that scripts/lib/review-markdown.mjs can't write in a box yet: ${line.trim().slice(0, 60)}`);
    const [item, indent, number, words] = line.match(/^(\s*)(?:[-*]|(\d+)[.)])\s+(.*)$/) ?? [];
    if (item) out.push(`${indent ? '\u2003' : ''}${number ? `${number}\\.` : indent ? '–' : '•'} ${words}`);
    else if (!line.trim()) out.push('');
    else if (out.length && out.at(-1) !== '') out[out.length - 1] += ` ${line.trim()}`;
    else out.push(line.trim());
  }
  return out.filter(Boolean).join('\n\n');
}

/** Works on a text without its code: an example such as `<Cite id="…" />` stays as it is. */
function outsideCode(text, work) {
  const code = [];
  const rest = text.replace(/```[\s\S]*?```|`[^`\n]*`/g, (c) => `\uE000${code.push(c) - 1}\uE000`);
  return work(rest).replace(/\uE000(\d+)\uE000/g, (_, i) => code[i]);
}

/** Pandoc gives all columns the same width. Here a column is as wide as its longest word needs, and the rest follows the amount of text. `full`: the width of the text in twentieths of a point. */
function fitTables(text, full) {
  return text.replace(/(^\|.*\|[ \t]*\n)(^\|[ \t:|-]+\|[ \t]*\n)((?:^\|.*\|[ \t]*(?:\n|$))+)/gm, (all, head, line, body) => {
    const cells = (row) => row.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/);
    const plain = (s) => s.replace(/`[^`]*`\{=openxml\}/g, ' ').replace(/\^\[[^\]]*\]/g, '').replace(/\[([^\]]*)\]\{[^}]*\}/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`\\]/g, '').trim();
    const rows = [head, ...body.trimEnd().split('\n')].map((r) => cells(r).map(plain));
    const columns = cells(line).map((_, i) => i);
    if (rows.some((r) => r.length !== columns.length)) return all;
    const longest = (i) => Math.max(...rows.flatMap((r) => r[i].replace(/\b([A-Z]{2,4})-(?:([A-Z]{2})-)?(\d+[a-z]?)\b/g, '$1_$2_$3').split(/[\s/–-]+/).map((w) => w.length)));
    const least = columns.map((i) => Math.min(3200, longest(i) * 118 + 260));
    const weight = columns.map((i) => Math.sqrt(Math.max(8, rows.reduce((sum, r) => sum + r[i].length, 0) / rows.length)));
    const sum = (list) => list.reduce((a, b) => a + b, 0);
    let width = least;
    if (sum(least) < full) {
      const fixed = new Set();
      for (;;) {
        const rest = full - sum([...fixed].map((i) => least[i]));
        const free = sum(columns.filter((i) => !fixed.has(i)).map((i) => weight[i]));
        width = columns.map((i) => (fixed.has(i) ? least[i] : (rest * weight[i]) / free));
        const low = columns.find((i) => !fixed.has(i) && width[i] < least[i]);
        if (low === undefined) break;
        fixed.add(low);
      }
    }
    return `\n${head}|${width.map((w) => '-'.repeat(Math.max(3, Math.round((w / sum(width)) * 200)))).join('|')}|\n${body}`;
  });
}

// ---------- sentences about the website ----------
const WEBSITE_ONLY = [
  [/\s*\(select it to open it full size\)/g, ''],
  [/\s*\(\[[^\]]+\]\(\/(?:handbook|appendix\/national-profile-template)[^)]*\)\)/g, ''],
  [/, in the format of the \[page recipe\]\([^)]*\)/g, ''],
  [/ This page is completed in writing wave \d\./g, ''],
  [/^:::note\[To be completed in wave \d\]\n[\s\S]*?^:::\n?/gm, ''],
  [/ decision of wave \d/g, ' decision'],
  [/The box at the top of every page shows the open questions that could affect it\./g, 'In the architecture, a line under the title of a part says which open questions could affect it, or how many.'],
  [/(and which|, and the) pages (it could affect)/g, '$1 parts $2'],
  [/([Ss]earch) this page for/g, '$1 for'],
  [/ See the \[template\]\(\/appendix\/national-profile-template\)\./g, ''],
  [/This chapter links to every scenario from the quality tree, and shows a selection\./g, 'In this chapter, the quality tree names every scenario by its identifier, and the tables show a selection.'],
  [/Each identifier links to its scenario in the complete list\./g, 'To read a scenario, search for its identifier in the file *Quality scenarios*.'],
  [/Each identifier links to the full scenario in the complete list, which also names/g, 'The full scenario is under the same identifier in the complete list, which also names'],
  [/(shows all qualities in a tree, with) links to their scenarios/g, '$1 the identifiers of their scenarios'],
  [/the first use of each acronym links to this table, with its meaning as a tooltip\./g, 'the first use of an acronym is followed by its meaning, where that fits in the sentence.'],
  [/The law itself is in the act linked under \*source\*;/g, 'The law itself is in the act named under *source*; the references at the end give its address.'],
  // the complete lists are blocks with labels here, not tables with columns
  [/\*\*Columns\.\*\*/g, '**Labels.**'],
  // the source and the environment are on one line there, before the stimulus
  [/^(- \*\*Stimulus:\*\*[^\n]*\n)(- \*\*Environment:\*\*[^\n]*\n)/gm, '$2$1'],
  [/Each table holds the scenarios for one quality,/g, 'Each heading below a goal holds the scenarios for one quality,'],
  [/This is not the source of a figure: that is under \*Measure\*\./g, 'This is not the source of a figure: that is under *Basis*.'],
  [/( how a test or an audit checks the response)\. After it comes its \*basis\*: (where the figure comes from[^\n]*)/g, '$1.\n- **Basis:** $2'],
  [/\*\*Labels\.\*\*\n\n- \*ID\*: the identifier of the row\.\n- \*Requirement\*: ([^\n]*)\n([\s\S]*?)- \*Detail\*: what the row covers, the chapters that describe it, and the open points it depends on\. (Most rows point [^\n]*?) A link to chapter 2 or chapter 10 leads to the constraint or the quality scenario that goes with the row\. Each open point links its entry in chapter 11\./g,
    '**Labels.** In this file, each row is a block of text:\n\n- First line: the identifier of the row, then the requirement: $1 To find a row, search for its identifier.\n- *Detail*: what the row covers, partly in key words.\n$2- *Described in*: the chapters that describe the row, or will when they are written. $3 Chapter 2 stands for the constraint, and chapter 10 for the quality scenario, that goes with the row. The file *Quality scenarios* holds every scenario.\n- *Open questions* and *Risks*: what is still open for the row, or could go wrong, by title. The file *Open questions* describes the open questions, and chapter 11 the risks.'],
  [/- \*\*Scenario:\*\* a short title, and its priority: high, medium or low\./g, '- **First line:** the number, a short title, and the priority in brackets: high, medium or low.'],
];

/**
 * @param read     (file) => the text of a file at the version under review, or null if it isn't there
 * @param pages    every page of the chapters, the reader guides and the appendix: {file, data, content}
 * @param parts    the pages in the document: a Map from their address to {id, lower}: their anchor, and how many levels their headings go down
 * @param inFiles  the addresses of the pages that have their text in one of the files
 * @param diagram  (name) => the path of a diagram as a picture
 * @param width    the width of the text in twentieths of a point
 */
export function markdownWriter({read, pages, parts, inFiles, diagram, width}) {
  const json = (name) => JSON.parse(read(`src/data/${name}.json`));
  const data = (name) => yaml.load(read(`src/data/${name}.yaml`) ?? '') ?? {};
  const [governance, sources, acronyms] = [json('governance').sections, json('sources'), json('acronyms').acronyms].map((list) => new Map((list.sources ?? list).map((x) => [x.id, x])));
  const [requirements, goals, scenarios] = ['requirements', 'quality-goals', 'quality-scenarios'].map(data);
  const errors = [];
  const entries = loadRegisters(read, errors);
  if (errors.length) throw new Error(errors.join('\n'));
  const entryById = new Map(entries.map((e) => [e.id, e]));
  const pageBySlug = new Map(pages.map((p) => [p.data.slug, p]));
  const cited = new Set();

  // ---------- the entries of the lists ----------
  const requirementById = new Map((requirements.requirements ?? []).map((r) => [r.id, r]));
  const CHAPTERS = {context: 3, constraints: 2, 'building-blocks': 5, runtime: 6, deployment: 7, concepts: 8, quality: 10};
  /** The entries by kind, open questions first: "Open questions" and their titles, "Risks" and theirs. */
  const kindOf = (id) => entryById.get(id)?.register.kind ?? 'Open question';
  const byKind = (ids) => [...new Set(REGISTERS.map((r) => r.kind))].map((kind) => [kind, ids.filter((id) => kindOf(id) === kind)]).filter(([, list]) => list.length).map(([kind, list]) => ({
    name: list.length > 1 ? kind.replace(/(question|assumption|risk)$/i, '$1s') : kind,
    place: ['Open question', 'Assumption'].includes(kind) ? '' : ' (chapter 11)',
    count: list.length,
    titles: list.map((id) => `[=${entryById.get(id)?.title ?? id}](${RISKS}#${id})`).join('; '), // "=": see links()
  }));
  const byId = (ids, find) => ids.split(/\s+/).filter(Boolean).map((id) => {
    const found = find(id);
    if (!found) throw new Error(`there is no ${id} in src/data (npm run check names the page)`);
    return found;
  });
  function requirementList({heading, ids, columns}) {
    const rows = ids ? byId(ids, (id) => requirementById.get(id)) : (requirements.requirements ?? []).filter((r) => r.heading === heading);
    if (!rows.length) return `*No requirements under "${heading}" yet.*`;
    return rows.map((r) => {
      const {governance: sections, ehds, draft_act: draft} = r.sources ?? {};
      const source = [asList(sections).map((id) => `<GovRef id="${id}" />`).join(' '),
        asList(ehds).length && `EHDS ${asList(ehds).join(', ')} <Cite id="ehds" />`,
        asList(draft).length && `draft implementing act ${asList(draft).join(', ')} <Cite id="hdeu-ia-draft" />`].filter(Boolean).join('; ');
      const chapters = asList(r.chapters).map((c) => CHAPTERS[c]).filter(Boolean).map(String);
      const open = asList(r.open_points);
      const who = columns === 'short' ? [] : [field('Actor', asList(r.actor).join(', ') || '—')];
      const where = columns === 'short' ? [] : [field('Type of dataset', oneLine(r.type_of_dataset)), field('Building block', asList(r.building_block).join('; ') || 'none yet')];
      return [
        styled('Entry', `[**${r.id}**]{#${r.id.toLowerCase()}}${TAB}${oneLine(r.requirement)}`),
        r.detail && styled('Entry detail', field('Detail', oneLine(r.detail))),
        styled('Entry detail', [...who, field('Type of use', oneLine(r.type_of_use)), ...where].filter(Boolean).join(SEP)),
        styled('Entry detail', [field('Source', source), field('Described in', chapters.length && `chapter${chapters.length > 1 ? 's' : ''} ${andList(chapters)}`)].filter(Boolean).join(SEP)),
        open.length && styled('Entry detail', byKind(open).map((k) => field(`${k.name}${k.place}`, k.titles)).join(SEP)),
      ].filter(Boolean).join('\n\n');
    }).join('\n\n');
  }
  // Before decision D-053, the names of the goals were in the file of the scenarios, and all scenarios on the page of chapter 10.
  const goalGroups = goals.goals ? [...goals.goals, {id: 'other', name: goals.other?.name}] : scenarios.goals ?? [];
  const scenarioPage = goals.goals ? '/appendix/quality-scenarios' : '/quality';
  const goalName = (g) => (g.id === 'other' ? g.name : `${g.id} ${g.name}`);
  const scenariosOf = (goal) => (scenarios.scenarios ?? []).filter((s) => s.goal === goal);
  const byQuality = (list) => [...new Set(list.map((s) => s.refinement))].map((quality) => [quality, list.filter((s) => s.refinement === quality)]);
  const scenarioLink = (s) => `[${s.id}](${scenarioPage}#${s.id.toLowerCase()})`;
  /** The names of the qualities are titles of tables on the website: here they are headings two levels below the goal, which the contents leave out. */
  function scenarioList({goal, ids, columns}, level) {
    const list = ids ? byId(ids, (id) => scenariosOf(goal).find((s) => s.id === id)) : scenariosOf(goal);
    if (columns === 'short') {
      return table(['ID', 'Scenario', 'Source and stimulus', 'Response', 'Measure'], list.map((s) =>
        [scenarioLink(s), `**${s.title}** (${s.priority})<br/>*${s.refinement}*`, `*${s.source}*<br/>${s.stimulus}`, s.response, s.measure]));
    }
    return byQuality(list).map(([quality, group]) => [`${'#'.repeat(level + 2)} ${quality} {#${goal.toLowerCase()}-${slugger(quality)}}`, ...group.map((s) => [
      styled('Entry', `[**${s.id}**]{#${s.id.toLowerCase()}}${TAB}**${oneLine(s.title)}** (${s.priority})`),
      styled('Entry detail', [field('Source', oneLine(s.source)), field('Environment', oneLine(s.environment))].join(SEP)),
      ...[['Stimulus', s.stimulus], ['Response', s.response], ['Measure', s.measure]].map(([label, text]) => styled('Entry text', field(label, oneLine(text)))),
      styled('Entry detail', field('Basis', oneLine(s.basis))),
    ].join('\n\n'))].join('\n\n')).join('\n\n');
  }
  const qualityTree = () => goalGroups.map((g) => [`- **${goalName(g)}**`,
    ...byQuality(scenariosOf(g.id)).map(([quality, list]) => `    - ${quality}: ${list.map(scenarioLink).join(', ')}`)].join('\n')).join('\n');
  const PLACES = {'solution-strategy': ['Chapter 4', '/solution-strategy'], 'building-blocks': ['Chapter 5', '/building-blocks'], runtime: ['Chapter 6', '/runtime'],
    deployment: ['Chapter 7', '/deployment'], concepts: ['Chapter 8', '/concepts'], 'national-profile': ['National implementation profile', '/appendix/national-profile-template']};
  const goalTable = () => table(['ID', 'Quality goal', 'What it means', 'Motivation (governance principle)', 'Where it is addressed'],
    (goals.goals ?? []).map((g) => [`[${g.id}]{#${g.id.toLowerCase()}}`, `**${g.name}**<br/>*ISO/IEC 25010: ${g.characteristics}*`, g.meaning, (g.motivation ?? []).flatMap((part) => Object.values(part)).join(' '),
      asList(g.addressed_in).map((p) => PLACES[p]).filter(Boolean).map(([label, to], i) => `[${i ? label[0].toLowerCase() + label.slice(1) : label}](${to})`).join(', ')]));
  const goalTestTable = () => table(['Quality goal', 'Examples of what chapter 10 tests', 'Where the targets come from'],
    (goals.goals ?? []).map((g) => [`${g.id} ${g.short_name ?? g.name}`, g.tests, g.targets]));
  const retired = (list) => (list ?? []).map((r) => `- **${r.id}**: ${oneLine(r.note)}`).join('\n');

  /** What stands for a component of the website, given its attributes and the level of the heading above it. */
  const COMPONENTS = {
    Requirements: requirementList, RetiredRequirements: () => retired(requirements.retired),
    QualityScenarios: scenarioList, RetiredScenarios: () => retired(scenarios.retired), QualityTree: qualityTree,
    QualityGoals: goalTable, QualityGoalTests: goalTestTable,
    AcronymTable: () => table(['Acronym', 'Meaning'], [...acronyms.values()].map((a) => [a.id, a.meaning])),
  };
  const COMPONENT = new RegExp(`^(#{2,5}) .*$|<(${Object.keys(COMPONENTS).join('|')})\\b((?:\\s+\\w+="[^"]*")*)\\s*/>`, 'gm');

  // The data has no <Acronym> tags. As on the website, the first use of an acronym in the lists of a page is marked.
  const spelled = new Map([...acronyms.keys()].flatMap((id) => (/[A-Z]$/.test(id) ? [[id, id], [`${id}s`, id]] : [[id, id]])));
  const ACRONYM = new RegExp(`(^|[^\\w+@/#-])(${[...spelled.keys()].sort(byLength).map(escapeRe).join('|')})(?![\\w-])`, 'g');
  const terms = json('glossary-terms').terms.flatMap(([t]) => [t, t[0].toUpperCase() + t.slice(1)]).sort(byLength);
  const NOT_AN_ACRONYM = new RegExp(`<[^>]+>|\`[^\`]*\`\\{=openxml\\}|\\{[^}]*\\}|\\]\\([^)]*\\)|${terms.map(escapeRe).join('|')}`, 'g');
  function markAcronyms(text, seen) {
    const mark = (part) => part.replace(ACRONYM, (all, before, word) => {
      const id = spelled.get(word);
      if (seen.has(id)) return all;
      seen.add(id);
      return `${before}<Acronym id="${id}">${word}</Acronym>`;
    });
    let [out, at] = ['', 0];
    for (const m of text.matchAll(NOT_AN_ACRONYM)) {
      out += mark(text.slice(at, m.index)) + m[0];
      at = m.index + m[0].length;
    }
    return out + mark(text.slice(at));
  }
  function expandComponents(body) {
    const seen = new Set();
    let level = 2;
    return body.replace(COMPONENT, (all, hashes, name, attributes) => {
      if (hashes) { level = hashes.length; return all; }
      const a = Object.fromEntries([...attributes.matchAll(/(\w+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
      return markAcronyms(COMPONENTS[name](a, level), seen);
    });
  }

  /** The entries that a page names: in its front matter (before decision D-054), its text, and the rows that it shows. A scenario says in words what is open, and lists the entries in "open_points". */
  const linked = (text) => [...text.matchAll(/\]\((?:\/risks|\/appendix\/open-questions)#([a-z0-9-]+)\)/g)].map((m) => m[1]);
  const fromScenarios = (text) => [...text.matchAll(/<QualityScenarios\b([^>]*)\/>/g)].filter((m) => !/columns="short"/.test(m[1])).flatMap((m) => {
    const [goal, ids] = ['goal', 'ids'].map((name) => new RegExp(`\\b${name}="([^"]*)"`).exec(m[1])?.[1]);
    return scenariosOf(goal).filter((s) => !ids || ids.split(/\s+/).includes(s.id)).flatMap((s) => asList(s.open_points));
  });
  const namedBy = new Map();
  function named(page) {
    if (!namedBy.has(page)) namedBy.set(page, new Set([...asList(page.data.open_points), ...linked(outsideCode(page.content, expandComponents)), ...fromScenarios(page.content)]));
    return namedBy.get(page);
  }

  /** Chapter 11 and the page of the open questions import their entries: each import becomes its entries (decision D-054). */
  const affected = (e) => pages.filter((p) => e.affects.includes(p.data.slug) || named(p).has(e.id)).map((p) => ({slug: p.data.slug, title: p.data.title}));
  /** The same for these files: the parts that they hold by title, and the chapters that are still being written. The reader guides are on the website only. */
  const chapterOf = (p) => /^(\d+)\./.exec(p.title)?.[1];
  const written = (number) => pages.some((p) => p.data.title.startsWith(`${number}. `) && inFiles.has(p.data.slug));
  function affectedParts(e) {
    const all = affected(e).sort((a, b) => a.title.localeCompare(b.title, 'en', {numeric: true}));
    const later = all.filter((p) => !inFiles.has(p.slug) && chapterOf(p));
    const chapters = [...new Set(later.map(chapterOf).filter((n) => !written(n)))];
    return [...all.filter((p) => inFiles.has(p.slug)).map((p) => p.title), ...later.filter((p) => written(chapterOf(p))).map((p) => `${p.title} (still being written)`),
      ...(chapters.length ? [`chapter${chapters.length > 1 ? 's' : ''} ${andList(chapters)} (still being written)`] : [])].join('; ') || 'none listed yet';
  }
  function expandImports(content) {
    const imports = new Map();
    const body = content.replace(/^import (\w+) from '@site\/src\/([^']+)';\n/gm, (_, tag, file) => { imports.set(tag, PARTS.find((p) => file === `data/${p}.mdx`)); return ''; });
    return body.replace(/^<(\w+)\s*\/>$/gm, (all, tag) => {
      if (tag === 'ForwardQuestions') return ''; // it only sends the old addresses of the open questions on to their page
      const part = imports.get(tag);
      if (!part) return all; // pageText stops at what it doesn't know
      return entries.filter((e) => e.part === part)
        .map((e) => `${entryMarkdown(e, {resolve: (id) => `${RISKS}#${id}`}).trimEnd()}\n- **Parts it could affect:** ${affectedParts(e)}.\n`).join('\n') || '*None recorded yet.*';
    });
  }

  /** A line with the open questions and risks that could affect a page: those that name the page, and those that it names. */
  function entryNote(page) {
    const ids = entries.filter((e) => e.affects.includes(page.data.slug) || named(page).has(e.id)).map((e) => e.id);
    if (!ids.length) return '';
    const kinds = byKind(ids);
    if (ids.length > FOLD_AFTER) {
      return `${andList(kinds.map((k) => `${k.count} ${k.name[0].toLowerCase()}${k.name.slice(1)}${k.place}`))} could affect this part. In the file *Open questions*, each entry names the parts that it could affect.`;
    }
    return links(kinds.map((k, i) => `${k.name}${i ? '' : ' that could affect this part'}${k.place}: ${k.titles}.`).join(' '), page);
  }

  // ---------- text ----------
  const reference = (text) => `[${text.replace(/[[\]]/g, (c) => `\\${c}`)}]{custom-style="Reference"}`;
  let explained = false;
  const explain = () => (explained ? '' : (explained = true, `^[${REFERENCES} The list at the end gives all of them in full.]`));
  function references(body, page) {
    return body
      .replace(/(\bchapter ([IVX]+)) <GovRef id="\2"\s*\/>/g, (_, words) => { cited.add('dg'); return words; })
      .replace(/<GovRef id="([^"]+)"\s+long\s*\/>/g, (_, id) => { cited.add('dg'); return `DG ${id} — ${governance.get(id)?.title ?? ''}`; })
      .replace(/<GovRef id="[^"]+"\s*\/>(?:\s*<GovRef id="[^"]+"\s*\/>)*/g, (run) => { cited.add('dg'); return reference(`DG ${[...run.matchAll(/id="([^"]+)"/g)].map((m) => m[1]).join(', ')}`) + explain(); })
      .replace(/<Cite id="([^"]+)"\s*\/>/g, (_, id) => {
        if (!sources.has(id)) throw new Error(`${page.file}: unknown source "${id}"`);
        cited.add(id);
        return reference(`[${sources.get(id).short}]`);
      });
  }
  /** The meaning as part of a sentence: without the legal reference, and "secure processing environments" for "SPEs". */
  function meaningOf(id, plural) {
    const meaning = acronyms.get(id).meaning.replace(/\s*\((?:[^()]|\([^()]*\))*\)/g, '').trim();
    const text = /^\S+ [a-z]/.test(meaning) ? meaning[0].toLowerCase() + meaning.slice(1) : meaning;
    return plural && !text.endsWith('s') ? `${text.replace(/y$/, 'ie')}s` : text;
  }
  /** The first use of an acronym on a page gets its meaning, unless that would break up a name ("SPE providers"), a reference in brackets or a link. */
  const MAY_FOLLOW = /^(?:[.,;:]|\s+(?:and|or|of|in|on|to|for|by|with|that|which|from|as|at|is|are|must|may|can|shall|should|has|have|does|do|asks?|says?)\b|\s*(?:\||\n|$))/;
  function acronymMeanings(body) {
    const seen = new Set();
    return body.replace(/<Acronym id="([^"]+)"\s*(?:\/>|>([^<]*)<\/Acronym>)/g, (tag, id, text, at, whole) => {
      const shown = text ?? id;
      if (!acronyms.has(id) || seen.has(id)) return shown;
      seen.add(id);
      const before = whole.slice(whole.lastIndexOf('\n', at) + 1, at).split('|').at(-1);
      const open = (a, b) => before.split(a).length > before.split(b).length;
      const near = whole.slice(Math.max(0, at - 120), at + 160).toLowerCase();
      const explained = near.includes(acronyms.get(id).meaning.toLowerCase().split(/\s+/).slice(0, 3).join(' '));
      if (explained || open('(', ')') || open('[', ']') || !MAY_FOLLOW.test(whole.slice(at + tag.length))) return shown;
      const meaning = meaningOf(id, shown === `${id}s`);
      const again = meaning.split(' ').map((_, i, w) => ` ${w.slice(i).join(' ')}`).slice(1).find((end) => whole.slice(at + tag.length).startsWith(end));
      return `${shown} (${again ? meaning.slice(0, -again.length) : meaning})`;
    });
  }
  /** The address of another website, as a footnote: once for each address on a page. */
  function footnotes(body) {
    const seen = new Set();
    const note = (url) => (seen.has(url) ? '' : (seen.add(url), `^[<${url}>]`));
    return body.replace(/(?<!!)\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label, url) => label + note(url)).replace(/(?<!\^\[)<(https?:\/\/[^>\s]+)>/g, (_, url) => `this website${note(url)}`);
  }
  /** Where a link leads: to a place in this file, or nowhere (then only its text stays). */
  function links(body, page) {
    return body
      .replace(/(?<!!)\[([^\]]+)\]\((\/[^)\s#]*)?(?:#([^)\s]+))?\)/g, (all, label, target, anchor, at, whole) => {
        if (!target && !anchor) return all;
        let slug = target ? target.replace(/\/$/, '') || '/' : page.data.slug;
        const entry = [RISKS, OPEN_QUESTIONS].includes(slug) ? entryById.get(anchor) : undefined;
        if (entry) slug = entry.register.page;
        const to = pageBySlug.get(slug);
        let text = label;
        if (entry) {
          // "chapter 11" stands for the title; open questions left chapter 11 with decision D-054. "[=title]" is from a list of titles.
          const place = slug === OPEN_QUESTIONS ? 'Open questions' : 'chapter 11';
          if (/^chapter 11$/i.test(label)) text = `${slug === OPEN_QUESTIONS ? place : label}: ${entry.title}`;
          else if (label.startsWith('=')) text = label.slice(1);
          else if (!parts.has(slug)) text = inBrackets(whole, at) ? `“${entry.title}”, in ${place}` : `“${entry.title}” (${place})`;
        } else if (to && !inFiles.has(slug) && to.data.status && to.data.status !== 'approved' && /^\d+(?:\.\d+)+$/.test(label)) {
          text = `${to.data.title}${inBrackets(whole, at) ? ', still being written' : ' (still being written)'}`; // a number alone, such as 6.3.8, says nothing about a part that isn't there
        }
        return parts.has(slug) && slug !== '/glossary' ? `[${text}](#${parts.get(slug).id}${anchor ? `--${anchor}` : ''})` : text;
      });
  }
  /** Whether a place in a text is inside round brackets. */
  function inBrackets(whole, at) {
    const before = whole.slice(whole.lastIndexOf('\n', at - 1) + 1, at).replace(/\]\([^)]*\)/g, ']');
    return before.split('(').length > before.split(')').length;
  }
  const websiteOnly = (text) => WEBSITE_ONLY.reduce((t, [from, to]) => t.replace(from, to), text);

  /** One page as Pandoc Markdown, without its title. */
  function pageText(page) {
    const {id, lower} = parts.get(page.data.slug);
    let body = websiteOnly(expandImports(page.content.replace(/\{\/\*[\s\S]*?\*\/\}/g, '')));
    if (/<Requirements\b|<QualityScenarios\b(?![^>]*\bcolumns="short")/.test(page.content) && /\b(columns?|tables?)\b/i.test(body)) console.warn(`review-docx: ${page.file} speaks of columns or tables, but its lists are blocks in Word: see WEBSITE_ONLY in scripts/lib/review-markdown.mjs`);
    body = body.replace(/<InShort>\s*([\s\S]*?)\s*<\/InShort>/g, (_, text) => styled('In short', `**In short**\n\n${boxText(text, page.file)}`));
    body = body.replace(/^:::(\w+)(?:\[([^\]]*)\])?\s*$([\s\S]*?)^:::\s*$/gm, (_, type, title, text) => styled('Box', `**${title || type[0].toUpperCase() + type.slice(1)}**\n\n${boxText(text, page.file)}`))
      .replace(/^:::\n+(?=::: \{custom-style="Box"\})/gm, `$&${GAP}\n\n`);
    body = outsideCode(body, (text) => {
      // headings: an anchor that holds the part, and as many levels lower as the part needs
      const headed = acronymMeanings(references(expandComponents(text), page)).replace(/^(#{2,6})\s+(.*?)(?:\s*\{#([^}]+)\})?\s*$/gm, (_, hashes, words, anchor) =>
        `${'#'.repeat(hashes.length + lower)} ${words} {#${id}--${anchor ?? slugger(words.replace(/[*_`]/g, ''))}}`);
      return footnotes(links(headed.replace(/\]\{#(qs-|req-|qg-)/g, `]{#${id}--$1`), page)).replace(/\s*<br\s*\/?>\s*/g, BREAK);
    });
    body = body.replace(/<Diagram\s+src="([^"]+)"([^>]*)\/>/g, (_, src, rest) => `![${(rest.match(/alt="([^"]*)"/)?.[1] ?? '').replace(/[[\]]/g, '')}](${diagram(src)}){width=100%}`);
    const unknown = body.replace(/`[^`]*`/g, '').match(/<\/?[A-Za-z][A-Za-z0-9]*(?:\s[^>]*)?\/?>/g);
    if (unknown) throw new Error(`${page.file} uses something that scripts/lib/review-markdown.mjs can't write in Word yet: ${[...new Set(unknown)].join(' ')}`);
    return fitTables(body.trim(), width);
  }

  return {
    pageText,
    entryNote,
    /** The acronyms that a text uses, with their full meaning. */
    acronymList: (text) => [...acronyms.values()].filter((a) => new RegExp(`(^|[^\\w+])${escapeRe(a.id)}s?(?![\\w+])`).test(text)).map((a) => `- **${a.id}**: ${a.meaning}`).join('\n'),
    /** The sources that the text cites, and how it writes a reference. */
    referenceList: () => (cited.has('dg') ? `${REFERENCES}\n\n` : '')
      + [...cited].map((id) => sources.get(id)).sort((a, b) => a.short.localeCompare(b.short, 'en', {numeric: true}))
      .map((s) => `- **[${s.short}]** ${s.title}.${s.url ? ` [${s.url}](${s.url})` : ''}`).join('\n'),
  };
}

/** How many words a text has, without its markup. */
export const wordsOf = (md) => md.replace(/`[^`]*`\{=openxml\}|\{[^}]*\}|\]\([^)]*\)|[|*_:#>[\]()-]+/g, ' ').split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** The pages that have an address on the website. */
export function loadPages(files, read) {
  return files.filter((f) => /\.mdx?$/.test(f)).map((file) => { const {data, content} = matter(read(file)); return {file, data, content}; }).filter((p) => p.data.slug);
}
