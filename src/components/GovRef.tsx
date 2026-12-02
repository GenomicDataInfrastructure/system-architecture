import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import governance from '@site/src/data/governance.json';
import {govAnchor} from './vocab';

type Section = {id: string; title: string; printed_as?: string; pdf_page?: number; pdf_dest?: string};
const byId = new Map<string, Section>(
  (governance.sections as Section[]).map((s) => [s.id, s]),
);

/**
 * Cite a section of the 1+MG Data Governance master document (published as the annex of GDI D2.4).
 * Always by section number, never by page. The link opens the published PDF, in the site's own viewer,
 * at the section heading (decisions D-035, D-045); the traceability page lists which pages implement each section.
 * Usage: <GovRef id="VII.2.3" />  or  <GovRef id="VII.2.3" long />
 */
export default function GovRef({id, long = false}: {id: string; long?: boolean}) {
  const section = byId.get(id);
  if (!section) {
    return <span className="govref govref--unknown" title="Unknown governance section">DG {id} (?)</span>;
  }
  const printed = section.printed_as ? ` (numbered ${section.printed_as} in the published document)` : '';
  const page = section.pdf_page ? `, page ${section.pdf_page} of the PDF` : '';
  const tooltip = `1+MG Data Governance (version ${governance.version}), section ${id}${printed}: ${section.title}${page}`;
  return (
    <Link className="govref" href={useBaseUrl(govHref(id))} target="_blank" rel="noopener" title={tooltip}>
      DG {id}
      {long ? ` — ${section.title}` : ''}
    </Link>
  );
}

export function govSection(id: string): Section | undefined {
  return byId.get(id);
}

/**
 * Path to the section in the site's copy of the published PDF, opened in the site's own PDF viewer
 * (pdf.js, in static/pdfjs), or to its traceability row if its page is not known. Pass it through
 * useBaseUrl. The viewer is a web page, so browser extensions that take over PDF links, such as
 * Adobe Acrobat's, which drops #page, don't intercept it; and it honours both #page and #nameddest,
 * so the reader lands on the section heading in every browser.
 */
export function govHref(id: string): string {
  const section = byId.get(id);
  if (!section?.pdf_page) return `/appendix/traceability#${govAnchor(id)}`;
  const dest = section.pdf_dest ? `&nameddest=${section.pdf_dest}` : '';
  // The file is given relative to the viewer (static/pdfjs/web/), so it works under any baseUrl.
  const file = encodeURIComponent(`../..${governance.pdf_url}`);
  return `/pdfjs/web/viewer.html?file=${file}#page=${section.pdf_page}${dest}`;
}
