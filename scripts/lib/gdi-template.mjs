// The GDI deliverable template, filled in. The cover, the log of changes, the contents, the header and footer, the page, the
// fonts and the colours of the Word files come from the template itself: scripts/gdi-deliverable-template.docx. What this file
// adds are styles for text that the template has no example of, in the fonts and colours of the template.
//
// A new version of the template: take out its comments and the text after the contents in a copy in Google Docs, but keep the page
// break. They hold names and an internal link, they are not used here, and this repository is public. Download the copy as a Word
// file, and replace the file with it. Don't save it in Word: this code reads it as Google Docs writes it.

import fs from 'node:fs';
import {all, child, childrenOf, el, escapeXml, parseXml, textOf, unzip, writeXml, zip} from './docx.mjs';

const FILE = new URL('../gdi-deliverable-template.docx', import.meta.url);
// in the tables of the template: the letters of the labels, the colour behind them, and the lines
export const [LABEL, SHADE, LINE] = ['656598', 'C2D5F0', '4B9BD9'];

const words = (node) => [...all(node, 'w:p')].map(textOf).join(' ').replace(/\s+/g, ' ').trim();
export const styleOf = (p) => child(p, 'w:pPr/w:pStyle')?.attrs['w:val'] ?? '';
const isPageBreak = (n) => n.name === 'w:p' && [...all(n, 'w:br')].some((b) => b.attrs['w:type'] === 'page');

/** The template: its parts, its first pages (everything before the first chapter), the colour of its pages, and the width of its text in twentieths of a point. */
export function gdiTemplate() {
  const files = unzip(fs.readFileSync(FILE));
  const lost = ['document.xml', 'styles.xml', 'footer1.xml', 'fontTable.xml', '_rels/fontTable.xml.rels'].filter((name) => !files.has(`word/${name}`));
  if (lost.length) throw new Error(`the GDI template changed: it has no ${lost.join(', ')}. Its footer and its embedded fonts are needed`);
  // Google Docs writes fractions where Word expects whole numbers, a note of an old change into every table, and no gutter
  for (const [name, content] of files) {
    if (/^word\/\w+\.xml$/.test(name)) files.set(name, Buffer.from(content.toString().replace(/( w:\w+="-?\d+)\.\d+"/g, '$1"').replace(/<w:tblGridChange .*?<\/w:tblGridChange>/gs, '').replace(/<w:pgMar (?![^>]*gutter)/, '$&w:gutter="0" ')));
  }
  const document = parseXml(files.get('word/document.xml').toString());
  const body = child(document, 'w:body');
  const end = body.children.findIndex(isPageBreak);
  const section = child(body, 'w:sectPr');
  if (end < 0 || !section) throw new Error('the GDI template changed: no page break after the contents');
  const gone = [LABEL, SHADE, LINE].filter((c) => !writeXml(body).toUpperCase().includes(`"${c}"`));
  if (gone.length) throw new Error(`the GDI template changed: its tables no longer have the colour ${gone.join(', ')}. Change the colours at the top of scripts/lib/gdi-template.mjs`);
  if ([...files.keys()].some((name) => name.includes('comments')) || body.children.slice(end + 1).some((n) => n.name !== 'w:sectPr')) console.warn('scripts/gdi-deliverable-template.docx has comments, or text after the contents. Take them out before you commit it: they hold names and an internal link.');
  const [page, margins] = [child(section, 'w:pgSz'), child(section, 'w:pgMar')].map((n) => n.attrs);
  return {files, front: body.children.slice(0, end), background: child(document, 'w:background'), width: page['w:w'] - margins['w:left'] - margins['w:right']};
}

// ---------- styles that the template doesn't have ----------
const spacing = (before, after, line = 240) => `<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>`;
const size = (points) => `<w:sz w:val="${points * 2}"/><w:szCs w:val="${points * 2}"/>`;
const color = (value) => `<w:color w:val="${value}"/>`;
const ITALIC = '<w:i/><w:iCs/>';
const lines = (sides, kind, width, space) => `<w:pBdr>${sides.map((s) => `<w:${s} w:val="${kind}" w:sz="${width}" w:space="${space}" w:color="${LINE}"/>`).join('')}</w:pBdr>`;
const SIDES = ['top', 'left', 'bottom', 'right'];
/** The lines of a table: those of the table with the project outcomes. */
export const tableBorders = () => el('w:tblBorders', {}, ...[...SIDES, 'insideH', 'insideV'].map((side) => el(`w:${side}`, {'w:val': 'single', 'w:sz': 6, 'w:space': 0, 'w:color': LINE})));
const style = (type, name, own, {id = name.replace(/ /g, ''), based, next, layout = '', letters = ''} = {}) => `<w:style w:type="${type}"${own ? ' w:customStyle="1"' : ''} w:styleId="${id}"><w:name w:val="${name}"/>${
  based ? `<w:basedOn w:val="${based}"/>` : ''}${next ? `<w:next w:val="${next}"/>` : ''}<w:qFormat/>${layout && `<w:pPr>${layout}</w:pPr>`}${letters && `<w:rPr>${letters}</w:rPr>`}</w:style>`;
const text = (name, options = {}) => style('paragraph', name, true, {based: 'BodyText', ...options});
const wordStyle = (name, options = {}) => style('paragraph', name, false, {based: 'Normal', ...options});

function extraStyles(width) {
  const box = {layout: `<w:keepLines/>${lines(SIDES, 'single', 6, 6)}${spacing(60, 60, 250)}<w:ind w:left="140" w:right="140"/>`};
  return [
    // those that Pandoc uses
    wordStyle('Body Text'), text('First Paragraph', {next: 'BodyText'}),
    text('Compact', {layout: `${spacing(0, 160, 276)}<w:contextualSpacing/>`}), // an item of a list, as in the template
    wordStyle('Block Text', {layout: '<w:ind w:left="480" w:right="480"/>'}),
    wordStyle('caption', {id: 'Caption', layout: spacing(0, 160), letters: `${ITALIC}${size(10)}`}),
    text('Table Caption', {based: 'Caption', layout: '<w:keepNext/>'}), text('Image Caption', {based: 'Caption'}),
    text('Figure'), text('Captioned Figure', {based: 'Figure', layout: '<w:keepNext/>'}),
    wordStyle('footnote text', {id: 'FootnoteText', layout: spacing(0, 0), letters: size(10)}),
    style('character', 'footnote reference', false, {id: 'FootnoteReference', letters: '<w:vertAlign w:val="superscript"/>'}),
    style('character', 'Hyperlink', false), // no look of its own: Word gives it to the lines of the contents
    style('character', 'Verbatim Char', true, {letters: ITALIC}), // the template has no font for code
    `<w:style w:type="table" w:customStyle="1" w:styleId="Table"><w:name w:val="Table"/><w:basedOn w:val="TableNormal"/><w:qFormat/><w:tblPr>${writeXml(tableBorders())}</w:tblPr></w:style>`,
    // those of review-markdown.mjs and export-docx.mjs
    text('In short', box), text('Box', box),
    text('Table Text', {layout: spacing(0, 0), letters: size(9)}),
    text('Entry', {layout: `<w:keepNext/><w:keepLines/>${lines(['top'], 'dotted', 8, 6)}<w:tabs><w:tab w:val="left" w:pos="1500"/></w:tabs>${spacing(180, 60, 250)}<w:ind w:left="1500" w:hanging="1500"/>`}),
    text('Entry text', {layout: `<w:keepLines/>${spacing(0, 60, 250)}<w:ind w:left="1500"/>`, letters: size(10)}),
    text('Entry detail', {layout: `<w:keepLines/>${spacing(0, 50, 250)}<w:ind w:left="1500"/>`, letters: size(9)}),
    style('character', 'Reference', true, {letters: `${color(LABEL)}${size(9)}`}),
    // the lines of the contents, which Word writes: as in the template
    ...[1, 2, 3, 4, 5, 6].map((n) => `<w:style w:type="paragraph" w:styleId="TOC${n}"><w:name w:val="toc ${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:uiPriority w:val="39"/><w:unhideWhenUsed/><w:pPr><w:tabs><w:tab w:val="right" w:pos="${width}"/></w:tabs>${spacing(60, 0)}<w:ind w:left="${360 * (n - 1)}" w:right="600"/></w:pPr></w:style>`),
  ].join('');
}

/** Replaces text in a part of the template. If the template has changed, so that something isn't there any more, it stops, unless the change is only for templates that need it. */
const change = (part, content, changes) => changes.reduce((now, [from, to, ifNeeded]) => {
  if (!ifNeeded && !now.match(from)) throw new Error(`${part} of the GDI template changed: ${from} not found`);
  return now.replace(from, to);
}, content);
/** A place in one style, and what stands before it in that style. */
const inStyle = (name, place) => new RegExp(`(<w:name w:val="${name}"/>(?:(?!</w:style>).)*?)${place}`, 's');

const mark = (type, attrs = '') => `<w:r><w:fldChar w:fldCharType="${type}"${attrs}/></w:r>`;
// A field of Word: something that Word works out, such as a page number, and what it shows until then.
const code = (instruction) => `<w:r><w:instrText xml:space="preserve"> ${instruction} </w:instrText></w:r>`;
const shown = (content) => `<w:r><w:t xml:space="preserve">${escapeXml(content)}</w:t></w:r>`;

/** The template as Pandoc needs it (--reference-doc): with the styles above, and page numbers below the footer, as in the deliverables. `breaks`: every heading of the first level starts a new page. */
export function pandocReference({files, width}, {breaks = false} = {}) {
  const out = new Map(files);
  const edit = (name, ...changes) => out.set(name, Buffer.from(change(name, files.get(name).toString(), changes)));
  // some viewers ignore the default letters of a document, so the text style names them too
  const letters = /<w:rPrDefault><w:rPr>(.*?)<w:lang /s.exec(files.get('word/styles.xml').toString())?.[1] ?? '';
  edit('word/styles.xml', [/<w:lang w:val="en[_-]GB"\/>/, '<w:lang w:val="en-GB"/>'],
    [/<w:name w:val="normal"\/>/, `$&<w:rPr>${letters}</w:rPr>`],
    // each heading says on which level it is, for the navigation pane of Word
    ...[1, 2, 3, 4, 5, 6].map((n) => [inStyle(`heading ${n}`, '(?:<w:outlineLvl [^>]*>)?</w:pPr>'), `$1<w:outlineLvl w:val="${n - 1}"/></w:pPr>`]),
    // the template has an empty line below these headings; here it is some room, as below heading 2
    ...[1, 3, 4].map((n) => [inStyle(`heading ${n}`, ' w:after="0"'), '$1 w:after="120"', true]),
    ...(breaks ? [[inStyle('heading 1', '(<w:keepLines [^>]*>)'), '$1$2<w:pageBreakBefore/>']] : []),
    [/<\/w:styles>/, `${extraStyles(width)}</w:styles>`]);
  edit('word/footer1.xml', [/(<w:p(?: [^>]*)?><w:pPr>(?:(?!<\/w:pPr>).)*?)<w:rPr>(?:(?!<\/w:rPr>).)*<\/w:rPr><\/w:pPr>(?:(?!<\/w:p>).)*<\/w:p>(?=<\/w:ftr>)/s, `$1</w:pPr><w:r><w:tab/></w:r><w:r><w:tab/></w:r>${mark('begin')}${code('PAGE')}${mark('separate')}${shown('1')}${mark('end')}</w:p>`]);
  return zip(out);
}

// ---------- the first pages ----------
/** Writes a text, of one line or more, into a paragraph of the template, in the look of its first words. */
function setText(p, content) {
  const run = childrenOf(p, 'w:r').find((r) => child(r, 'w:t')) ?? childrenOf(p, 'w:r')[0];
  run.children = [child(run, 'w:rPr'), ...content.split('\n').flatMap((line, i) => [i && el('w:br'), el('w:t', {'xml:space': 'preserve'}, escapeXml(line))])].filter(Boolean);
  p.children = [child(p, 'w:pPr'), run].filter(Boolean);
}
/** Writes lines into a cell of the template, each as a paragraph. */
function setLines(cell, list) {
  const pattern = childrenOf(cell, 'w:p')[0];
  cell.children = [...cell.children.filter((c) => c.name !== 'w:p'), ...list.map((line) => { const p = structuredClone(pattern); setText(p, line); return p; })];
}
const LOG = ['Date', 'Mvm', 'Who', 'Description']; // the columns of the log of changes
const OWN_PAGE = ['Log of changes', 'Table of contents']; // the titles on the first pages that start a new page
const isPlaceholder = (content) => /^(?:\[|dd\/mm\/yyyy$)/.test(content);

/**
 * The first pages of the template, filled in.
 * @param cover   the values of the cover by their label: {'Authors': ['Name (Institution)', …]}. A row that still has a
 *                placeholder of the template afterwards is left out, and named in "missing".
 * @param log     the rows of the log of changes, with a list of lines for each column
 * @param levels  how many levels of headings the contents show
 */
export function fillIn({front, width}, {title, subtitle, cover, log, levels}) {
  const nodes = structuredClone(front);
  const [project, changes] = nodes.filter((n) => n.name === 'w:tbl');
  const contents = nodes.find((n) => n.name === 'w:sdt');
  const [heading, name] = ['Title', 'Subtitle'].map((s) => nodes.find((n) => styleOf(n) === s));
  if (!project || !changes || !contents || !heading || !name) throw new Error('the GDI template changed: the title, a table of the first page, or the contents are not found');
  const [head, example] = childrenOf(changes, 'w:tr');
  if (childrenOf(head, 'w:tc').map(words).join() !== LOG.join()) throw new Error(`the GDI template changed: its second table is not the log of changes, with the columns ${LOG.join(', ')}`);
  setText(heading, title);
  setText(name, subtitle);

  const left = new Map(Object.entries(cover));
  const missing = [];
  project.children = project.children.filter((row) => {
    if (row.name !== 'w:tr') return true;
    const cells = childrenOf(row, 'w:tc');
    const labels = cells.filter((_, i) => i % 2 === 0).map(words);
    const open = labels.filter((label, i) => !left.get(label)?.length && isPlaceholder(words(cells[2 * i + 1])));
    missing.push(...open);
    labels.forEach((label, i) => {
      if (left.get(label)?.length) setLines(cells[2 * i + 1], left.get(label));
      else if (open.includes(label)) setLines(cells[2 * i + 1], ['']); // the other label of the row has a value, such as one of the two dates
      left.delete(label);
    });
    return open.length < labels.length;
  });
  if (left.size) throw new Error(`the cover of the GDI template has no row "${[...left.keys()].join('", "')}"`);

  changes.children = [...changes.children.filter((n) => n.name !== 'w:tr'), head, ...log.map((entry, n) => {
    const row = structuredClone(example);
    childrenOf(row, 'w:tc').forEach((cell, i) => {
      setLines(cell, entry[i]);
      const line = child(cell, 'w:tcPr/w:tcBorders/w:bottom');
      if (line && n === log.length - 1) Object.assign(line.attrs, {'w:val': 'nil', 'w:sz': 0}); // no line below the last row, as in the template
    });
    return row;
  })];

  // Word's own table of contents, as in the template. The lines are examples there; Word writes the real ones when the file opens.
  const line = childrenOf(child(contents, 'w:sdtContent'), 'w:p')[0];
  const hint = 'Word fills in this table when you open the file: answer Yes when it asks to update the fields. Or right-click here, and choose Update Field.';
  const layout = child(line, 'w:pPr');
  layout.children = layout.children.filter((n) => n.name !== 'w:rPr');
  for (const tab of all(layout, 'w:tab')) tab.attrs['w:pos'] = width;
  // The field ends in a paragraph of its own, which Word keeps below the contents. It is 1 point high: a full line could get a page of its own.
  const low = el('w:pPr', {}, el('w:spacing', {'w:before': 0, 'w:after': 0, 'w:line': 20, 'w:lineRule': 'exact'}), el('w:rPr', {}, el('w:sz', {'w:val': 2}), el('w:szCs', {'w:val': 2})));
  child(contents, 'w:sdtContent').children = [el('w:p', {}, layout, `${mark('begin', ' w:dirty="true"')}${code(`TOC \\o "1-${levels}" \\h \\z \\u`)}${mark('separate')}${shown(hint)}`), el('w:p', {}, low, mark('end'))];
  for (const n of nodes) n.children = withoutBookmarks(n);
  const pages = nodes.slice(0, nodes.indexOf(contents) + 1);
  // a title stays on the page of what follows it; the log of changes and the contents start on a page of their own
  const titles = pages.filter((p) => p.name === 'w:p' && textOf(p).trim());
  const lost = OWN_PAGE.filter((name) => !titles.some((p) => textOf(p).trim() === name));
  if (lost.length) throw new Error(`the GDI template changed: its first pages have no title "${lost.join('", "')}"`);
  for (const p of titles) {
    if (!child(p, 'w:pPr')) p.children.unshift(el('w:pPr'));
    const pr = child(p, 'w:pPr');
    const start = [child(pr, 'w:pStyle'), el('w:keepNext'), child(pr, 'w:keepLines'), OWN_PAGE.includes(textOf(p).trim()) && el('w:pageBreakBefore')].filter(Boolean);
    pr.children = [...start, ...pr.children.filter((c) => !['w:pStyle', 'w:keepNext', 'w:keepLines', 'w:pageBreakBefore'].includes(c.name))];
  }
  return {nodes: pages, missing};
}
const withoutBookmarks = (node) => node.children.filter((c) => !/^w:bookmark(?:Start|End)$/.test(c.name)).map((c) => (typeof c === 'string' ? c : {...c, children: withoutBookmarks(c)}));

/** An address that opens a website looks as in the template: blue and underlined. */
export function showAddresses(files) {
  for (const part of ['word/document.xml', 'word/footnotes.xml']) {
    if (files.has(part)) files.set(part, Buffer.from(files.get(part).toString().replace(/<w:hyperlink r:id=.*?<\/w:hyperlink>/gs, (link) => link.replace(/(<w:rStyle w:val="Hyperlink" ?\/>)(?!<w:color)/g, '$1<w:color w:val="1155CC"/><w:u w:val="single"/>'))));
  }
}

/** The pages have the colour of the template. */
export function colourPages(files, {background}) {
  if (background) files.set('word/document.xml', Buffer.from(files.get('word/document.xml').toString().replace(/<w:body>/, `${writeXml(background)}$&`)));
}

/** Puts the fonts of the template that a file uses into the file, so that it looks the same on a computer that doesn't have them. */
export function embedFonts(files, template) {
  const used = new Set([...files].filter(([name]) => /^word\/(?:document|styles|footnotes|header\d*|footer\d*)\.xml$/.test(name)).flatMap(([, content]) => [...content.toString().matchAll(/ w:ascii="([^"]+)"/g)].map((m) => m[1])));
  const targets = new Map([...template.files.get('word/_rels/fontTable.xml.rels').toString().matchAll(/<Relationship [^>]*>/g)].map(([r]) => [/ Id="([^"]+)"/.exec(r)[1], [r, `word/${/ Target="([^"]+)"/.exec(r)[1]}`]]));
  const kept = [];
  const table = template.files.get('word/fontTable.xml').toString().replace(/<w:font w:name="([^"]+)">.*?<\/w:font>/gs, (font, name) => {
    if (!used.has(name)) return `<w:font w:name="${name}"/>`;
    kept.push(...[...font.matchAll(/ r:id="([^"]+)"/g)].map((m) => m[1]));
    return font;
  });
  files.set('word/fontTable.xml', Buffer.from(table));
  files.set('word/_rels/fontTable.xml.rels', Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${kept.map((id) => targets.get(id)[0]).join('')}</Relationships>`));
  for (const name of [...files.keys()]) if (name.startsWith('word/fonts/')) files.delete(name); // Pandoc takes all of them over
  for (const id of kept) files.set(targets.get(id)[1], template.files.get(targets.get(id)[1]));
  const types = files.get('[Content_Types].xml').toString();
  if (!types.includes('Extension="ttf"')) files.set('[Content_Types].xml', Buffer.from(types.replace(/(<Types [^>]*>)/, '$1<Default Extension="ttf" ContentType="application/x-font-ttf"/>')));
}

