// The last steps for the Word files (review-docx.mjs, export-docx.mjs), after Pandoc: the first pages of the GDI template, tables,
// pictures, page breaks, and the settings that Word needs.

import {all, child, childrenOf, el, escapeXml, parseXml, textOf, unzip, xmlFile, zip} from './docx.mjs';
import {colourPages, embedFonts, LABEL, SHADE, showAddresses, styleOf, tableBorders} from './gdi-template.mjs';

const wordCount = (node) => [...all(node, 'w:p')].map(textOf).join(' ').split(/\s+/).filter(Boolean).length;
/** The layout of a paragraph, made if it has none yet. */
function layout(p, styleId) {
  let pr = child(p, 'w:pPr');
  if (!pr) p.children.unshift(pr = el('w:pPr'));
  let style = child(pr, 'w:pStyle');
  if (styleId) {
    if (!style) pr.children.unshift(style = el('w:pStyle'));
    style.attrs['w:val'] = styleId;
  }
  return pr;
}
const afterStyle = (pr, node) => pr.children.splice(child(pr, 'w:pStyle') ? 1 : 0, 0, node);

/** Tables: the width of the page, small text, a head in the look of the labels of the template, repeated on each page, and no short row cut by the end of a page. */
function layOutTables(body, width) {
  for (const t of all(body, 'w:tbl')) {
    if (child(t, 'w:tblPr/w:tblStyle')?.attrs['w:val'] !== 'Table') continue;
    const pr = child(t, 'w:tblPr');
    const grid = childrenOf(child(t, 'w:tblGrid'), 'w:gridCol');
    const given = grid.map((c) => Number(c.attrs['w:w']));
    const widths = given.map((w) => Math.round((w * width) / given.reduce((a, b) => a + b, 0)));
    widths[widths.length - 1] += width - widths.reduce((a, b) => a + b, 0);
    grid.forEach((c, i) => { c.attrs['w:w'] = widths[i]; });
    Object.assign(child(pr, 'w:tblW').attrs, {'w:type': 'dxa', 'w:w': width});
    const [last, own] = [['w:tblLook'], ['w:tblStyle', 'w:tblW', 'w:jc', 'w:tblInd']].map((names) => pr.children.filter((c) => names.includes(c.name)));
    pr.children = [...own, tableBorders(), ...pr.children.filter((c) => !own.includes(c) && !last.includes(c)), ...last];
    const look = pr.children.findIndex((c) => c.name === 'w:tblLook');
    pr.children.splice(look < 0 ? pr.children.length : look, 0, el('w:tblCellMar', {}, ...[['top', 60], ['left', 100], ['bottom', 60], ['right', 100]].map(([side, w]) => el(`w:${side}`, {'w:w': w, 'w:type': 'dxa'}))));
    for (const row of childrenOf(t, 'w:tr')) {
      const head = Boolean(child(row, 'w:trPr/w:tblHeader'));
      if (head || wordCount(row) <= 170) {
        if (!child(row, 'w:trPr')) row.children.unshift(el('w:trPr'));
        child(row, 'w:trPr').children.unshift(el('w:cantSplit'));
      }
      childrenOf(row, 'w:tc').forEach((cell, i) => {
        if (!child(cell, 'w:tcPr')) cell.children.unshift(el('w:tcPr'));
        const cellPr = child(cell, 'w:tcPr');
        cellPr.children = [el('w:tcW', {'w:w': widths[i], 'w:type': 'dxa'}), ...cellPr.children.filter((c) => c.name !== 'w:tcW')];
        if (head) {
          const at = cellPr.children.findIndex((c) => c.name === 'w:vAlign');
          cellPr.children.splice(at < 0 ? cellPr.children.length : at, 0, el('w:shd', {'w:val': 'clear', 'w:color': 'auto', 'w:fill': SHADE}));
        }
        for (const p of childrenOf(cell, 'w:p')) {
          const plain = ['Compact', 'BodyText', 'FirstParagraph', ''].includes(styleOf(p));
          const ppr = layout(p, plain ? 'TableText' : undefined);
          if (!head) continue;
          afterStyle(ppr, el('w:keepNext'));
          for (const r of all(p, 'w:r')) {
            if (!child(r, 'w:rPr')) r.children.unshift(el('w:rPr'));
            const rpr = child(r, 'w:rPr');
            if (!child(rpr, 'w:b')) rpr.children.splice(child(rpr, 'w:rStyle') ? 1 : 0, 0, el('w:b'));
            if (!child(rpr, 'w:color')) rpr.children.push(el('w:color', {'w:val': LABEL}));
          }
        }
      });
    }
  }
}

const MAX_HEIGHT = 20 * 360000; // 20 cm
function layOutPictures(body, width) {
  for (const picture of all(body, 'wp:inline')) {
    const sizes = [child(picture, 'wp:extent'), ...[...all(picture, 'a:ext')].filter((e) => e.attrs.cx)];
    const [wide, high] = [Number(sizes[0].attrs.cx), Number(sizes[0].attrs.cy)];
    const factor = Math.min((width * 635) / wide, MAX_HEIGHT / high);
    for (const s of sizes) Object.assign(s.attrs, {cx: Math.round(wide * factor), cy: Math.round(high * factor)});
  }
  // Pandoc writes the path of the picture on this computer here
  for (const p of all(body, 'pic:cNvPr')) if (p.attrs.descr?.includes('/')) p.attrs.descr = p.attrs.descr.replace(/^.*\//, '');
}

/** Lists have the signs of the template: a dot, a circle, a square. Pandoc's need fonts that not every computer has. */
const listSigns = (numbering) => numbering.replace(/<w:abstractNum w:abstractNumId="99\d+">.*?<\/w:abstractNum>/gs, (list) => (/<w:numFmt w:val="bullet" ?\/><w:lvlText w:val="[^ ]/.test(list)
  ? list.replace(/(<w:lvl w:ilvl="(\d)">.*?<w:lvlText w:val=")[^"]*(".*?)(?:<w:rPr>.*?<\/w:rPr>)?(<\/w:lvl>)/gs, (_, start, level, middle, end) => `${start}${'●○■'[level % 3]}${middle}<w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial"/></w:rPr>${end}`) : list));

const BLOCKS = [['Box'], ['Inshort'], ['Entry', 'Entrytext', 'Entrydetail']]; // paragraphs that belong together, by their styles
/** How deep a paragraph stands in a list: -1 outside of one. */
const depth = (p) => (child(p, 'w:pPr/w:numPr') ? Number(child(p, 'w:pPr/w:numPr/w:ilvl')?.attrs['w:val'] ?? 0) : -1);

/** Turns the Word file of Pandoc into the review document. `first`: the filled-in first pages of the template; `start`: the anchor of the first part, which starts on a new page. */
export function finish(pandocFile, {template, first, title, author, version, date, start}) {
  const files = unzip(pandocFile);
  const root = parseXml(files.get('word/document.xml').toString());
  const body = child(root, 'w:body');
  layOutTables(body, template.width);
  layOutPictures(body, template.width);
  // Pandoc gives a list with more than one paragraph in an item no style: then it looks looser than the lists around it
  for (const p of all(body, 'w:p')) if (child(p, 'w:pPr/w:numPr') && !styleOf(p)) layout(p, 'Compact');
  body.children = body.children.filter((node) => typeof node !== 'string');
  const level = (n) => Number(/^Heading(\d)$/.exec(n?.name === 'w:p' ? styleOf(n) : '')?.[1]);
  body.children.forEach((node, i) => {
    const next = body.children.slice(i + 1).find((c) => c.name === 'w:p');
    const before = body.children.slice(0, i).findLast((c) => ['w:p', 'w:tbl'].includes(c.name));
    // Pandoc puts the anchor of a heading before it, and the anchor of another paragraph inside it
    const [anchor, p] = node.name === 'w:bookmarkStart' ? [node, next] : node.name === 'w:p' ? [child(node, 'w:bookmarkStart'), node] : [];
    if (anchor?.attrs['w:name'] === start) afterStyle(layout(p), el('w:pageBreakBefore'));
    // A heading stays on the page of what follows it. A planned part has no text to stay with: without this, a long list of such
    // parts moves to the next page as one piece, and leaves most of a page empty.
    if (level(node) >= level(next) && body.children.slice(i + 1).find((c) => ['w:p', 'w:tbl'].includes(c.name)) === next) afterStyle(layout(node), el('w:keepNext', {'w:val': 0}));
    // some room below a table, a box and a block of a list
    if (node.name === 'w:tbl' && next) layout(next).children.push(el('w:spacing', {'w:before': 240}));
    const block = BLOCKS.find((names) => names.includes(styleOf(node)));
    if (node.name !== 'w:p') return;
    const [follows, second] = body.children.slice(i + 1).filter((c) => ['w:p', 'w:tbl'].includes(c.name));
    // a line that introduces a list or a table stays on its page
    if (!block && !level(node) && textOf(node).trim() && follows && (follows.name === 'w:tbl' || depth(follows) > depth(node))) afterStyle(layout(node), el('w:keepNext'));
    if (!block) return;
    if (!next || !block.includes(styleOf(next))) layout(node).children.push(el('w:spacing', {'w:after': 200}));
    // A box stays on one page. In a complete list, the title of an entry stays with its first two lines, and the last line of
    // an entry with the one before it: so no page begins with a line that doesn't say what it belongs to.
    else if (['Box', 'Inshort'].includes(styleOf(node)) || (styleOf(node) === 'Entrydetail' && styleOf(before ?? node) === 'Entry')
      || (styleOf(follows) !== 'Entry' && (!second || second.name === 'w:tbl' || !block.includes(styleOf(second)) || styleOf(second) === 'Entry'))) afterStyle(layout(node), el('w:keepNext'));
  });
  body.children.unshift(...first);
  const anchors = new Set([...all(body, 'w:bookmarkStart')].map((b) => b.attrs['w:name']));
  const dead = [...all(body, 'w:hyperlink')].filter((l) => l.attrs['w:anchor'] && !anchors.has(l.attrs['w:anchor'])).map((l) => textOf(l));
  if (dead.length) throw new Error(`these links lead nowhere in the document: ${[...new Set(dead)].join(', ')}`);
  // a fixed number for each paragraph, so that a file that comes back can be compared with the one that was sent
  Object.assign(root.attrs, {'xmlns:w14': 'http://schemas.microsoft.com/office/word/2010/wordml', 'xmlns:mc': 'http://schemas.openxmlformats.org/markup-compatibility/2006', 'mc:Ignorable': 'w14'});
  let n = 0x10000000;
  for (const p of all(body, 'w:p')) Object.assign(p.attrs, {'w14:paraId': (++n).toString(16).toUpperCase(), 'w14:textId': '77777777'});
  files.set('word/document.xml', Buffer.from(xmlFile(root)));

  // Pandoc adds 31 styles for the colours of program code. Those that no text uses would only fill the list of styles in Word.
  const texts = ['word/document.xml', 'word/footnotes.xml'].map((name) => files.get(name)?.toString() ?? '').join('');
  files.set('word/styles.xml', Buffer.from(files.get('word/styles.xml').toString().replace(/<w:style [^>]*w:styleId="(\w+Tok)">.*?<\/w:style>\s*/gs, (style, id) => (texts.includes(`"${id}"`) ? style : ''))));
  files.set('word/numbering.xml', Buffer.from(listSigns(files.get('word/numbering.xml').toString())));
  colourPages(files, template);
  showAddresses(files);
  embedFonts(files, template);

  // Word fills in the contents when the file opens; it asks first. *Track Changes* is off, because Word would mark every line of
  // the contents as a change. It goes on before the file is sent.
  const compatibility = [['compatibilityMode', 15], ['overrideTableStyleFontSizeAndJustification', 1], ['enableOpenTypeFeatures', 1], ['doNotFlipMirrorIndents', 1], ['differentiateMultirowTableHeaders', 1]]
    .map(([name, value]) => `<w:compatSetting w:name="${name}" w:uri="http://schemas.microsoft.com/office/word" w:val="${value}"/>`).join('');
  const notes = '<w:footnotePr><w:footnote w:id="-1"/><w:footnote w:id="0"/></w:footnotePr>'; // the lines above the footnotes, as Pandoc numbers them
  files.set('word/settings.xml', Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<w:settings xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">${template.background ? '<w:displayBackgroundShape/>' : ''}<w:embedTrueTypeFonts/><w:doNotTrackFormatting/><w:defaultTabStop w:val="720"/><w:updateFields w:val="true"/>${
    notes}<w:compat>${compatibility}</w:compat><w:clrSchemeMapping w:bg1="light1" w:t1="dark1" w:bg2="light2" w:t2="dark2" w:accent1="accent1" w:accent2="accent2" w:accent3="accent3" w:accent4="accent4" w:accent5="accent5" w:accent6="accent6" w:hyperlink="hyperlink" w:followedHyperlink="followedHyperlink"/></w:settings>`));
  const property = (name, value, type = '') => `<${name}${type}>${escapeXml(value)}</${name}>`;
  files.set('docProps/core.xml', Buffer.from(`<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">${
    property('dc:title', title)}${property('dc:creator', author)}${property('dcterms:created', `${date}T00:00:00Z`, ' xsi:type="dcterms:W3CDTF"')}${property('cp:version', version)}</cp:coreProperties>`));
  return {docx: zip(files), words: wordCount(body)};
}

/** The last steps for a file of the older command (export-docx.mjs): tables and pictures as in the files of a review, and the pages and fonts of the template. Without them, Word can't read the fonts that Pandoc copies. */
export function complete(docx, template) {
  const files = unzip(docx);
  const root = parseXml(files.get('word/document.xml').toString());
  const body = child(root, 'w:body');
  layOutTables(body, template.width);
  layOutPictures(body, template.width);
  files.set('word/document.xml', Buffer.from(xmlFile(root)));
  colourPages(files, template);
  showAddresses(files);
  embedFonts(files, template);
  return zip(files);
}

/** Whether somebody saved the file after it was built: Word and others then write who did, or when, or leave out the version. */
export function changedSince(docx) {
  const core = String(unzip(docx).get('docProps/core.xml') ?? '');
  return !core.includes('<cp:version>') || /lastModifiedBy|dcterms:modified/.test(core);
}
