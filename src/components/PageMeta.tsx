import React from 'react';
import Link from '@docusaurus/Link';
import GovRef from './GovRef';
import risks from '@site/src/data/risks.json';
import {AUDIENCES, REGISTER_PAGES, STATUSES} from './vocab';

export type PageFrontMatter = {
  slug?: string;
  owner?: string;
  reviewers?: string[];
  status?: string;
  wave?: number;
  audience?: string[];
  governance_refs?: string[];
  open_points?: string[];
  last_reviewed?: string;
  hide_page_meta?: boolean;
};

/**
 * Header box rendered automatically on every page from its front matter:
 * status, owner, reviewers, last review, audiences, implemented governance sections, and the open
 * questions, assumptions, risks and technical debt that could affect the page (decisions D-048, D-054, D-057).
 */
const ENTRIES = new Map((risks as {id: string; title: string; kind: string; href: string}[]).map((e) => [e.id, e]));

/** Lists longer than this are folded: the reader sees a count and opens the list if needed. */
const FOLD_AFTER = 10;

function Folded({label, count, unit, children}: {label: string; count: number; unit: string; children: React.ReactNode}) {
  if (count <= FOLD_AFTER) {
    return (
      <div className="page-meta__row">
        <strong>{label}</strong>
        {children}
      </div>
    );
  }
  return (
    <details className="page-meta__details">
      <summary>
        <strong>{label}</strong> {count} {unit}
      </summary>
      <div className="page-meta__row">{children}</div>
    </details>
  );
}

export default function PageMeta({fm}: {fm: PageFrontMatter}) {
  if (fm.hide_page_meta) return null;
  const status = STATUSES[fm.status ?? 'placeholder'] ?? STATUSES.placeholder;
  const audiences = fm.audience ?? [];
  const refs = fm.governance_refs ?? [];
  const openPoints = (fm.open_points ?? []).map(String).filter((id) => ENTRIES.has(id));
  const reviewed = fm.last_reviewed ? String(fm.last_reviewed).slice(0, 10) : 'not yet reviewed';
  return (
    <div className="page-meta">
      <div className="page-meta__row">
        <span className={`badge ${status.className}`}>{status.label}</span>
        {fm.wave ? (
          <Link to={`/handbook/writing-order#wave-${fm.wave}`} title="Writing wave: the order in which pages are written">
            Wave {fm.wave}
          </Link>
        ) : null}
        <span>
          <strong>Owner:</strong> {fm.owner || 'unassigned'}
        </span>
        <span>
          <strong>Reviewers:</strong> {fm.reviewers?.length ? fm.reviewers.join(', ') : 'unassigned'}
        </span>
        <span>
          <strong>Last review:</strong> {reviewed}
        </span>
      </div>
      {audiences.length > 0 && (
        <div className="page-meta__row">
          <strong>Who should read this:</strong>
          {audiences.map((a) => (
            <span key={a} className={`audience-badge audience-badge--${a}`}>
              {AUDIENCES[a] ?? a}
            </span>
          ))}
        </div>
      )}
      {refs.length > 0 && (
        <Folded
          label={
            REGISTER_PAGES.includes(fm.slug ?? '')
              ? 'Governance sections cited here:'
              : fm.status === 'placeholder' || !fm.status
                ? 'Governance requirements to implement here:'
                : 'Governance requirements implemented here:'
          }
          count={refs.length}
          unit="sections">
          {refs.map((id) => (
            <GovRef key={id} id={id} />
          ))}
        </Folded>
      )}
      {openPoints.length > 0 && (
        <Folded label="Open questions, assumptions and risks that could affect this page:" count={openPoints.length} unit="entries">
          <ul className="page-meta__list">
            {openPoints.map((id) => (
              <li key={id}>
                <Link to={ENTRIES.get(id)!.href} title={ENTRIES.get(id)!.kind}>
                  {ENTRIES.get(id)!.title}
                </Link>
              </li>
            ))}
          </ul>
        </Folded>
      )}
    </div>
  );
}
