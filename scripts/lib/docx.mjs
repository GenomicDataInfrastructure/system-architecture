// Reads and writes Word files, without dependencies: the zip container, and a small tree for the XML of its parts.
// It is enough for the files that Pandoc, Word and Google Docs write; it is not a general XML parser. Used by review-docx.mjs and
// export-docx.mjs.

import zlib from 'node:zlib';

// zlib.crc32 needs Node 22, and this project accepts Node 20
const CRC = Uint32Array.from({length: 256}, (_, n) => {
  for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1;
  return n;
});
function crc32(buffer) {
  let c = ~0;
  for (const byte of buffer) c = CRC[(c ^ byte) & 255] ^ (c >>> 8);
  return ~c >>> 0;
}

/** The files of a zip: a Map from name to Buffer. */
export function unzip(zip) {
  const files = new Map();
  const end = zip.lastIndexOf(Buffer.from('PK\x05\x06', 'latin1'));
  if (end < 0) throw new Error('not a zip file');
  let at = zip.readUInt32LE(end + 16);
  for (let i = zip.readUInt16LE(end + 10); i > 0; i--) {
    const [size, nameLength, extra, comment] = [zip.readUInt32LE(at + 20), zip.readUInt16LE(at + 28), zip.readUInt16LE(at + 30), zip.readUInt16LE(at + 32)];
    const name = zip.toString('utf8', at + 46, at + 46 + nameLength);
    const local = zip.readUInt32LE(at + 42);
    const start = local + 30 + zip.readUInt16LE(local + 26) + zip.readUInt16LE(local + 28);
    const data = zip.subarray(start, start + size);
    if (!name.endsWith('/')) files.set(name, zip.readUInt16LE(at + 10) ? zlib.inflateRawSync(data) : Buffer.from(data));
    at += 46 + nameLength + extra + comment;
  }
  return files;
}

/** A zip with these files, in this order. The same files always give the same bytes. */
export function zip(files) {
  const [body, directory] = [[], []];
  let offset = 0;
  for (const [name, content] of files) {
    const [label, data, packed] = [Buffer.from(name), Buffer.from(content), zlib.deflateRawSync(content, {level: 9})];
    const header = Buffer.alloc(26); // from "version needed" to "extra length", the same in both headers
    header.writeUInt16LE(20, 0);
    header.writeUInt16LE(0x0800, 2); // names in UTF-8
    header.writeUInt16LE(8, 4);
    header.writeUInt16LE(0x21, 8); // 1 January 1980
    header.writeUInt32LE(crc32(data), 10);
    header.writeUInt32LE(packed.length, 14);
    header.writeUInt32LE(data.length, 18);
    header.writeUInt16LE(label.length, 22);
    const tail = Buffer.alloc(14);
    tail.writeUInt32LE(offset, 10);
    directory.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), header, tail, label);
    body.push(Buffer.from('PK\x03\x04', 'latin1'), header, label, packed);
    offset += 30 + label.length + packed.length;
  }
  const end = Buffer.alloc(22);
  end.write('PK\x05\x06', 'latin1');
  end.writeUInt16LE(files.size, 8);
  end.writeUInt16LE(files.size, 10);
  end.writeUInt32LE(Buffer.concat(directory).length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...body, ...directory, end]);
}

const ENTITIES = {amp: '&', lt: '<', gt: '>', quot: '"', apos: "'"};
export const escapeXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const unescapeXml = (s) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (all, hex, dec, name) =>
  (hex || dec ? String.fromCodePoint(parseInt(hex ?? dec, hex ? 16 : 10)) : ENTITIES[name] ?? all));

/** An element: its name, its attributes, and its children (elements, or text as it stands in the file). */
export const el = (name, attrs = {}, ...children) => ({name, attrs: Object.fromEntries(Object.entries(attrs).map(([k, v]) => [k, escapeXml(v)])), children});

export function parseXml(text) {
  const root = {name: '', attrs: {}, children: []};
  const open = [root];
  let at = 0;
  for (const m of text.matchAll(/<\?[^>]*\?>|<!--[\s\S]*?-->|<(\/?)([^\s/>]+)((?:\s+[^\s=]+="[^"]*"|\s+[^\s=]+='[^']*')*)\s*(\/?)>/g)) {
    if (m.index > at) open.at(-1).children.push(text.slice(at, m.index));
    at = m.index + m[0].length;
    if (!m[2]) continue;
    if (m[1]) { open.pop(); continue; }
    const node = {name: m[2], attrs: Object.fromEntries([...m[3].matchAll(/([^\s=]+)=(?:"([^"]*)"|'([^']*)')/g)].map((a) => [a[1], a[2] ?? a[3]])), children: []};
    open.at(-1).children.push(node);
    if (!m[4]) open.push(node);
  }
  if (open.length !== 1) throw new Error('docx: the XML of a part is not complete');
  return root.children.find((c) => c.name);
}

export const writeXml = (n) => (typeof n === 'string' ? n
  : `<${n.name}${Object.entries(n.attrs).map(([k, v]) => ` ${k}="${v}"`).join('')}${n.children.length ? `>${n.children.map(writeXml).join('')}</${n.name}>` : '/>'}`);
export const xmlFile = (root) => `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n${writeXml(root)}`;

/** The first child with this name, or the child at the end of a path like "w:pPr/w:pStyle". */
export const child = (node, path) => path.split('/').reduce((n, name) => n?.children.find((c) => c.name === name), node);
export const childrenOf = (node, name) => node.children.filter((c) => c.name === name);
/** Every element with this name below a node, in the order of the document. */
export function* all(node, name) {
  for (const c of node.children) {
    if (typeof c === 'string') continue;
    if (c.name === name) yield c;
    yield* all(c, name);
  }
}

const BREAKS = {'w:tab': '\t', 'w:br': ' ', 'w:noBreakHyphen': '-'};
/** The text a reader sees in a paragraph. */
export const textOf = (node) => [...all(node, 'w:r')].map((r) => r.children.map((c) =>
  (c.name === 'w:t' ? unescapeXml(c.children.join('')) : BREAKS[c.name] ?? '')).join('')).join('');
