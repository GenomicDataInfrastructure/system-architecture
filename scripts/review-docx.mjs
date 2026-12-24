#!/usr/bin/env node
// Builds the Word files for a review of the architecture by people who don't use GitHub (handbook: "Reviewing in Word").
//
//   npm run review-docx
//
// The files hold the branch that is checked out, as committed:
// - the architecture: every chapter and every page of the website's menu, in the same order. A page has its text if it is
//   approved, or if it has reviewers and is a draft or in review. So does the page with the risks. The others are only named.
// - each appendix as a file of its own: the requirements and the quality scenarios if they have reviewers, and the open
//   questions, which the pages name.
// To review several pull requests together, merge their branches into one local branch first.
//
// The files hold the architecture and nothing else. The cover names the owner of the pages as author, and their reviewers as
// contributors. Who reads what, until when and how to comment goes into the message to the reviewers. For that message, the
// command prints the reviewers and the reading time of each part.
//
// The files are the GDI deliverable template (scripts/gdi-deliverable-template.docx), filled in: its cover, log of changes,
// contents, header, footer, page, fonts and colours. In place of its example chapters stand the chapters of the website.
//
//   --pages /context,/constraints/legal   the text of these pages only (their address on the website, or their file)
//   --out <folder>                        another folder than exports/
//
// The contents are Word's own table of contents, with two levels: the chapters and the pages directly below them. Word fills
// them in when you open a file. The message at the end says what to do in Word before you send one.
//
// Needs Pandoc (https://pandoc.org, `brew install pandoc`, or set PANDOC to its path) and, for pages with diagrams,
// the draw.io desktop app (or set DRAWIO). The text comes from scripts/lib/review-markdown.mjs, the template from
// gdi-template.mjs, and the last steps for Word from review-word.mjs.

import {execFileSync, spawnSync} from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {fillIn, gdiTemplate, pandocReference} from './lib/gdi-template.mjs';
import {andList, loadPages, markdownWriter, OPEN_QUESTIONS, SITE, styled, wordsOf} from './lib/review-markdown.mjs';
import {changedSince, finish} from './lib/review-word.mjs';

const TITLE = 'Genome EDIC system architecture';
const [UNDER_REVIEW, APPROVED] = [['draft', 'in-review'], 'approved'];
const DRAFT = 'Draft for review';
const ALWAYS = ['/risks', OPEN_QUESTIONS];
const CONTENTS_LEVELS = 2; // the chapters and the pages directly below them; in an appendix, its sections
/** What the cover of the template asks for and the pages don't say: one or more lines for each label. A row without a value is left out. */
const COVER = {
  'WP No & Title': [],
  'WP Leaders': [],
  'Deliverable Lead Beneficiary': [],
  'Contractual delivery date': [],
  'Actual delivery date': [],
  Delayed: [],
  'Partner(s) contributing to deliverable': [],
  Acknowledgements: [],
};

function stop(message) {
  console.error(`review-docx: ${message}`);
  process.exit(1);
}
process.on('uncaughtException', (e) => stop(process.env.DEBUG ? e.stack : e.message));
function options() {
  try {
    return parseArgs({options: {pages: {type: 'string'}, out: {type: 'string'}}}).values;
  } catch (e) {
    return stop(e.message);
  }
}
const {pages: wanted, out: folder} = options();

const run = (cwd, ...args) => execFileSync('git', args, {cwd, encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['ignore', 'pipe', 'pipe']}).trimEnd();
const ROOT = (() => { try { return run('.', 'rev-parse', '--show-toplevel'); } catch { return stop('run it in the folder of the repository.'); } })();
const git = (...args) => run(ROOT, ...args);
function findTool(...candidates) {
  return candidates.filter(Boolean).find((c) => {
    try { return execFileSync(c, ['--version'], {stdio: 'pipe'}); } catch { return false; }
  });
}
const pandoc = findTool(process.env.PANDOC, 'pandoc', '/Applications/quarto/bin/tools/aarch64/pandoc') ?? stop('Pandoc not found. Install it (https://pandoc.org), or set PANDOC to its path.');

// ---------- the version: what is committed on the branch that is checked out ----------
const [commit, date, branch] = [git('rev-parse', '--short=8', 'HEAD'), git('show', '-s', '--format=%cs', 'HEAD'), git('rev-parse', '--abbrev-ref', 'HEAD')];
const dateInWords = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'});
const CONTENT = ['docs', 'src/data', 'static/diagrams'];
const files = git('ls-tree', '-r', '-z', '--name-only', 'HEAD', '--', ...CONTENT).split('\0').filter(Boolean);
const read = (file) => (files.includes(file) ? git('show', `HEAD:${file}`) : null);
const uncommitted = git('status', '--porcelain', '--', ...CONTENT);
if (uncommitted) console.warn(`review-docx: these changes are not committed, so they are not in the files:\n${uncommitted}`);

// ---------- the pages that have their text in the files ----------
const pages = loadPages(files.filter((f) => /^docs\/(arc42|readers|appendix)\//.test(f)), read);
const menu = pages.filter((p) => !p.file.startsWith('docs/readers/')); // the reader guides have a menu of their own
const names = wanted?.split(',').map((n) => n.trim().replace(/(?<=.)\/$/, '')).filter(Boolean);
if (names && !names.length) stop('--pages names no page.');
const unknown = names?.filter((n) => !menu.some((p) => [p.data.slug, p.file].includes(n)));
if (unknown?.length) stop(`no page ${unknown.join(', ')} on ${branch}. Give the address of the page, such as /constraints/legal, or its file.`);
const underReview = (p) => UNDER_REVIEW.includes(p.data.status) && p.data.reviewers?.length;
const chosen = new Set(menu.filter((p) => (names ? names.some((n) => [p.data.slug, p.file].includes(n))
  : ALWAYS.includes(p.data.slug) || p.data.status === APPROVED || underReview(p))));
if (!names && !menu.some((p) => underReview(p) && !ALWAYS.includes(p.data.slug))) stop(`no page on ${branch} is under review: a page with reviewers, and the status draft or in-review. Check out another branch, or name the pages with --pages.`);

// ---------- the files: the architecture, in the order of the website's menu, and each appendix on its own ----------
const template = gdiTemplate();
const inAppendix = (p) => p.file.startsWith('docs/appendix/');
/** The page above a page in the menu: the index.md of its folder, or for an index.md the one of the folder above. */
const above = (p) => menu.find((x) => x.file === path.posix.join(path.posix.dirname(p.file), p.file.endsWith('/index.md') ? '..' : '.', 'index.md'));
const line = (p) => (p ? [...line(above(p)), p] : []);
const place = (p) => line(p).map((x) => x.data.sidebar_position ?? 999);
const inOrder = (a, b) => { const [x, y] = [place(a), place(b)]; const i = x.findIndex((n, k) => n !== y[k]); return i < 0 ? -1 : x[i] - (y[i] ?? -1); };
const chapters = menu.filter((p) => !inAppendix(p)).sort(inOrder); // with all their pages, as in the menu
const appendices = menu.filter((p) => inAppendix(p) && chosen.has(p)).sort(inOrder);
const unplaced = [...chapters, ...appendices].filter((p) => p.data.sidebar_position === undefined);
if (unplaced.length) console.warn(`review-docx: these pages have no sidebar_position, so their place in the file can differ from the website's menu: ${unplaced.map((p) => p.file).join(', ')}`);
/** Parts by their number: "2.4, 3.2 and chapters 4 to 9". */
function numbers(list) {
  const found = list.map((p) => /^(\d+)(\.\d+)?/.exec(p.data.sidebar_label ?? p.data.title)).filter(Boolean);
  const runs = [];
  for (const n of found.filter((m) => !m[2]).map((m) => +m[1])) if (runs.at(-1)?.at(-1) === n - 1) runs.at(-1).push(n); else runs.push([n]);
  const whole = runs.flatMap((r) => (r.length > 2 ? [`${r[0]} to ${r.at(-1)}`] : r.map(String)));
  return andList([...found.filter((m) => m[2]).map((m) => m[0]), ...(whole.length ? [`chapter${runs.flat().length > 1 ? 's' : ''} ${andList(whole)}`] : [])]);
}
const approved = chapters.filter((p) => chosen.has(p) && p.data.status === APPROVED);
const hasText = (p) => chosen.has(p) || p.data.status === APPROVED || underReview(p) || ALWAYS.includes(p.data.slug); // here or elsewhere
const unwritten = chapters.filter((p) => !hasText(p) && (!above(p) || hasText(above(p))));
const documents = [
  // The sections of a page are one level below it, and never above the third: the second is for the pages of a chapter.
  {name: 'architecture', title: TITLE, label: TITLE, parts: chapters.map((page) => ({page, level: line(page).length, lower: Math.max(line(page).length, 2) - 1})),
    subtitle: DRAFT, state: DRAFT, status: [numbers(approved) && `Approved by their reviewers: ${numbers(approved)}.`, numbers(unwritten) && `Still being written: ${numbers(unwritten)}.`]},
  ...appendices.map((page) => ({name: `appendix-${path.posix.basename(page.data.slug)}`, title: page.data.title, label: `${TITLE}, appendix: ${page.data.title}`, parts: [{page, level: 1, lower: 0}],
    subtitle: `Appendix of the ${TITLE}\n${page.data.status === APPROVED ? 'Approved' : DRAFT}`, state: page.data.status === APPROVED ? 'Approved by its reviewers' : DRAFT, status: []})),
].filter((d) => d.parts.some((p) => chosen.has(p.page)));
/** The other files, in the log of changes of each one: the parts point to each other by the number of a chapter, or by the title of an appendix. */
function otherFiles(d) {
  const others = documents.filter((x) => x !== d).map((x) => (x.name === 'architecture' ? `the architecture (${numbers(chapters.filter((p) => !above(p)))})` : `“${x.title}”`));
  if (!others.length) return '';
  const [one, more] = d.name === 'architecture' ? ['appendix', 'appendices'] : ['other part', 'other parts'];
  return `The ${others.length > 1 ? `${more} are files of their own` : `${one} is a file of its own`}: ${andList(others)}.`;
}
const inFiles = new Set([...chosen].map((p) => p.data.slug));

// ---------- the text ----------
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'review-docx-'));
process.on('exit', () => fs.rmSync(tmp, {recursive: true, force: true}));
const inTmp = (name, content) => { fs.writeFileSync(path.join(tmp, name), content); return path.join(tmp, name); };
let drawio;
function diagram(name) {
  drawio ??= findTool(process.env.DRAWIO, '/Applications/draw.io.app/Contents/MacOS/draw.io', 'drawio') ?? stop('draw.io not found, and a page has a diagram. Install the draw.io desktop app, or set DRAWIO to its path.');
  const [svg, png] = [name, name.replace(/\.drawio\.svg$/, '.png')].map((f) => path.join(tmp, path.basename(f)));
  fs.writeFileSync(svg, read(`static/diagrams/${name}`) ?? stop(`no diagram ${name}`));
  const {stderr} = spawnSync(drawio, ['-x', '-f', 'png', '-s', '2', '-o', png, svg], {encoding: 'utf8', timeout: 120000, killSignal: 'SIGKILL'});
  if (!fs.existsSync(png)) stop(`draw.io made no picture of ${name}. Close draw.io if it is open, and run this again. ${stderr ?? ''}`);
  return path.basename(png);
}

/** Each person once, by name, without a note on their part in one page: "Name (Institution, specialist)". */
const peopleOf = (list) => [...new Set(list.filter((n) => n && n !== 'TBD').map((n) => n.replace(/, specialist\)$/, ')')))].sort((a, b) => a.localeCompare(b, 'en'));

function write(document) {
  const {title, subtitle, state, status, parts: list} = document;
  const parts = list.map((p, i) => ({...p, id: `part${i + 1}`}));
  const withText = parts.filter((p) => chosen.has(p.page));
  const text = markdownWriter({read, pages, parts: new Map(withText.map((p) => [p.page.data.slug, p])), inFiles, diagram, width: template.width});
  const texts = new Map(withText.map(({page}) => {
    const info = [page.data.status === APPROVED && 'Approved by its reviewers.', !ALWAYS.includes(page.data.slug) && text.entryNote(page)].filter(Boolean);
    return [page, [...info.map((l) => styled('Page info', l)), text.pageText(page)].join('\n\n')];
  }));
  // A link to a place that this file doesn't have keeps its text only.
  const places = new Set([...parts.flatMap((p) => [p.id, `${p.id}--acronyms`]), ...[...texts.values()].flatMap((t) => [...t.matchAll(/\{#([^\s}]+)/g)].map((m) => m[1]))]);
  for (const [page, body] of texts) {
    texts.set(page, body.replace(/\[((?:[^[\]]|\[[^\]]*\](?:\{[^}]*\})?)*)\]\(#([^)]+)\)/g, (link, words, to) => {
      if (places.has(to)) return link;
      console.warn(`review-docx: ${page.file}: the link "${words}" leads to a place that the file doesn't have, so only its text stays`);
      return words;
    }));
  }
  // The list of the acronyms is part of the glossary, as on the website. A file without that chapter has it at the end.
  const glossary = parts.find((p) => p.page.data.slug === '/glossary');
  const acronyms = (hashes, id) => `${hashes} Acronyms {#${id}}\n\n${text.acronymList([...texts.values()].join('\n'))}`;
  // Where no page of a chapter has its text, one line says so for all of them.
  const chapter = (page) => line(page)[0];
  const written = new Set(withText.map((p) => chapter(p.page)));
  const hasPages = (page) => parts.some((p) => above(p.page) === page);
  function note(page) {
    if (page.data.status === APPROVED) return `Approved by its reviewers. The text is on the website^[<${SITE}${page.data.slug}>].`;
    if (hasText(page)) return 'Not in this file.';
    if (written.has(chapter(page))) return 'Still being written.';
    return page === chapter(page) ? `Still being written.${hasPages(page) ? ' These parts are planned:' : ''}` : '';
  }
  const textOf = (p) => texts.get(p.page) ?? [note(p.page), p === glossary && acronyms('###', `${p.id}--acronyms`)].filter(Boolean).join('\n\n');
  const [owners, reviewers] = [(p) => p.owner ?? [], (p) => p.reviewers ?? []].map((of) => peopleOf(withText.flatMap((p) => of(p.page.data))));
  const first = fillIn(template, {
    title, subtitle: `${subtitle}, ${dateInWords}`, levels: CONTENTS_LEVELS,
    cover: {...COVER, Authors: owners, Contributors: reviewers, Reviewers: []}, // who is asked to review is a contributor (decision D-055)
    log: [[[date.split('-').reverse().join('/')], [state === DRAFT ? 'draft' : ''], owners.length ? owners : ['–'], [`${state}, from commit ${commit}.`, ...status, otherFiles(document)].filter(Boolean)]],
  });
  const markdown = [
    ...parts.flatMap((p) => [`${'#'.repeat(p.level)} ${p.page.data.sidebar_label ?? p.page.data.title} {#${p.id}}`, textOf(p)]),
    ...(glossary ? [] : [acronyms('#', 'acronyms')]), `# References {#references}\n\n${text.referenceList()}`,
  ].join('\n\n');
  // Chapters start on a new page, but not after another chapter without text. The pages of a chapter do so too, if they have a text.
  const chapterStarts = (p, i) => !i || [p, parts[i - 1]].some((x) => written.has(chapter(x.page)));
  const newPage = new Set([...parts.filter((p, i) => (p.level === 1 ? chapterStarts(p, i) : p.level === 2 && chosen.has(p.page))).map((p) => p.id), 'acronyms', 'references']);
  return {markdown, first, newPage, author: andList(owners), texts};
}

// ---------- the Word files ----------
// Pandoc's Markdown, without the rules that the website doesn't have
const MARKDOWN = 'markdown-implicit_figures-tex_math_dollars-raw_tex-fancy_lists-example_lists-citations-implicit_header_references-table_captions+lists_without_preceding_blankline';
const outFolder = path.resolve(folder ?? path.join(ROOT, 'exports'));
function inTheWay(file) {
  // Word marks an open file with a second one next to it: "~$" and the name, without the first letters of a long name
  if ([0, 1, 2].some((n) => fs.existsSync(path.join(outFolder, `~$${path.basename(file).slice(n)}`)))) return 'is open in Word';
  if (!fs.existsSync(file)) return '';
  try { return changedSince(fs.readFileSync(file)) ? 'was changed after it was built' : ''; } catch { return 'is not a Word file'; }
}
if (fs.existsSync(outFolder) && !fs.statSync(outFolder).isDirectory()) stop(`${outFolder} is not a folder.`);
for (const d of documents) {
  d.file = path.join(outFolder, `Genome-EDIC-${d.name}-for-review-${date}.docx`);
  if (inTheWay(d.file)) stop(`${d.file} ${inTheWay(d.file)}. Close or move it first, or choose another folder with --out.`);
}
const reference = inTmp('reference.docx', pandocReference(template));
for (const d of documents) {
  const {markdown, texts, first, ...layout} = write(d);
  const raw = path.join(tmp, 'raw.docx');
  execFileSync(pandoc, ['-f', MARKDOWN, '-t', 'docx', `--resource-path=${tmp}`, `--reference-doc=${reference}`, '-o', raw, inTmp('review.md', markdown)], {stdio: 'inherit'});
  Object.assign(d, {texts, missing: first.missing}, finish(fs.readFileSync(raw), {template, first: first.nodes, title: d.state === DRAFT ? `${d.label}, draft for review` : d.label, version: `${commit} (${branch})`, date, ...layout}));
}
fs.mkdirSync(outFolder, {recursive: true});
for (const d of documents) fs.writeFileSync(d.file, d.docx);

// for the message to the reviewers
const minutes = (count) => (count < 11000 ? `${Math.max(5, Math.ceil(count / 200 / 5) * 5)} min` : `${String(Math.round(count / 200 / 30) / 2).replace(/^(\d+)\.5$/, '$1½')} h`);
console.log(`review-docx: from ${branch} at ${commit} (${dateInWords}), in ${outFolder}. Reading time at 200 words a minute.
${documents.map((d) => `${path.basename(d.file)} (${d.words} words)\n${[...d.texts].map(([page, text]) => `  ${page.data.title}: ${andList(page.data.reviewers ?? []) || 'nobody named'}, ${minutes(wordsOf(text))}`).join('\n')}`).join('\n')}`);
const missing = [...new Set(documents.flatMap((d) => d.missing))].filter((label) => !['Authors', 'Contributors', 'Reviewers'].includes(label)); // these three come from the pages
if (missing.length) console.log(`\nThese fields of the template have no value in COVER in scripts/review-docx.mjs, so they are not on the cover, or empty: ${missing.join(', ')}.`);
console.log(`
Before you send a file, open it in Word and answer Yes when Word asks to update the fields: Word then fills in the contents. That makes the
file longer, so the page numbers can be wrong at first: right-click the contents, and choose Update Field and "Update page numbers only".
Then switch on Review > Track Changes (For Everyone, if Word offers a choice), and save the file. Close it and open it again: Word should not
ask about the fields any more.`);
