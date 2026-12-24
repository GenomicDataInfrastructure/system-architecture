// Controlled values used in page front matter. Keep in sync with scripts/collect-page-meta.mjs.

import glossaryTerms from '@site/src/data/glossary-terms.json';
import acronymData from '@site/src/data/acronyms.json';

export const AUDIENCES: Record<string, string> = {
  policy: 'Policy makers',
  legal: 'Legal experts',
  elsi: 'ELSI specialists',
  security: 'Security advisors',
  dpo: 'Data protection officers',
  implementer: 'Implementers',
};

export const STATUSES: Record<string, {label: string; className: string}> = {
  placeholder: {label: 'Placeholder', className: 'badge--secondary'},
  draft: {label: 'Draft', className: 'badge--warning'},
  'in-review': {label: 'In review', className: 'badge--info'},
  approved: {label: 'Approved', className: 'badge--success'},
};

/**
 * The pages that show the open questions, the risks and the technical debt (decision D-054). They cite
 * governance sections, but don't implement them.
 */
export const REGISTER_PAGES = ['/risks', '/appendix/open-questions'];

/** Anchor used on the traceability page for a governance section id such as "VII.2.3". */
export const govAnchor = (id: string) => `dg-${id.replace(/\./g, '-')}`;

/** Anchor of an acronym's row in the glossary, e.g. "acronym-1mg" for "1+MG". */
export const acronymAnchor = (id: string) => `acronym-${id.toLowerCase().replace(/[^a-z0-9]+/g, '')}`;

/** Chapters that a requirement row may point to for detail, with the overview link (decision D-038). */
export const CHAPTERS: Record<string, {label: string; to: string}> = {
  context: {label: 'chapter 3', to: '/context'},
  constraints: {label: 'chapter 2', to: '/constraints'},
  'building-blocks': {label: 'chapter 5', to: '/building-blocks'},
  runtime: {label: 'chapter 6', to: '/runtime'},
  deployment: {label: 'chapter 7', to: '/deployment'},
  concepts: {label: 'chapter 8', to: '/concepts'},
  quality: {label: 'chapter 10', to: '/quality'},
};

/** Where a quality goal of 1.2 may be addressed (decision D-053). */
export const GOAL_PLACES: Record<string, {label: string; to: string}> = {
  'solution-strategy': {label: 'chapter 4', to: '/solution-strategy'},
  'building-blocks': CHAPTERS['building-blocks'],
  runtime: CHAPTERS.runtime,
  deployment: CHAPTERS.deployment,
  concepts: CHAPTERS.concepts,
  'national-profile': {label: 'national implementation profile', to: '/appendix/national-profile-template'},
};

/**
 * Glossary terms that tables generated from data link on their first mention (decisions D-022, D-051):
 * the words as written, and the anchor of the term in the glossary. The list is in
 * src/data/glossary-terms.json, so that `npm run check` can compare its anchors with the glossary.
 * A term that starts with a lower-case letter also matches with a capital first letter, as at the
 * start of a sentence or a cell.
 */
export const GLOSSARY_TERMS: [string, string][] = (() => {
  const terms = new Map<string, string>();
  for (const [term, anchor] of glossaryTerms.terms as [string, string][]) {
    terms.set(term, anchor);
    const capital = term[0].toUpperCase() + term.slice(1);
    if (!terms.has(capital)) terms.set(capital, anchor);
  }
  return [...terms];
})();

/**
 * Acronyms that tables generated from data mark on their first use: every acronym of
 * src/data/acronyms.json, and its plural with "s" where it ends in a capital letter ("SPEs" → SPE).
 */
export const TABLE_ACRONYMS: Record<string, string> = Object.fromEntries(
  (acronymData.acronyms as {id: string}[]).flatMap(({id}) =>
    /[A-Z]$/.test(id) ? [[id, id], [`${id}s`, id]] : [[id, id]],
  ),
);
