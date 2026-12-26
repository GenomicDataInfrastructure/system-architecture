import React from 'react';
import Link from '@docusaurus/Link';
import useBrokenLinks from '@docusaurus/useBrokenLinks';
import requirements from '@site/src/data/requirements.json';
import quality from '@site/src/data/quality-scenarios.json';
import risks from '@site/src/data/risks.json';
import GovRef from './GovRef';
import Cite from './Cite';
import Acronym from './Acronym';
import {CHAPTERS, GLOSSARY_TERMS, TABLE_ACRONYMS} from './vocab';

// Tables generated from src/data/requirements.yaml and src/data/quality-scenarios.yaml (decision D-051).
// `npm run meta` checks the YAML files and writes the JSON files read here.

type Requirement = {
  id: string;
  heading: string;
  requirement: string;
  actor: string[];
  type_of_use: string;
  type_of_dataset: string;
  building_block: string[];
  sources: {governance?: string[]; ehds?: string[]; draft_act?: string[]};
  detail: string;
  chapters: string[];
  open_points: string[];
};
type Retired = {id: string; note: string};
type Goal = {id: string; name: string};
type Scenario = {
  id: string;
  goal: string;
  refinement: string;
  title: string;
  priority: string;
  source: string;
  stimulus: string;
  environment: string;
  response: string;
  measure: string;
  basis: string;
};

const REQS = (requirements as {requirements: Requirement[]}).requirements ?? [];
const REQ_BY_ID = new Map(REQS.map((r) => [r.id, r]));
const RETIRED = (requirements as {retired?: Retired[]}).retired ?? [];
const GOALS = (quality as {goals: Goal[]}).goals ?? [];
const SCENARIOS = (quality as {scenarios: Scenario[]}).scenarios ?? [];
const RETIRED_SCENARIOS = (quality as {retired?: Retired[]}).retired ?? [];
const ENTRY = new Map((risks as {id: string; title: string; kind: string}[]).map((e) => [e.id, e]));
const isAssumption = (id: string) => ENTRY.get(id)?.kind === 'Assumption';

export const reqAnchor = (id: string) => id.toLowerCase();

// ---------- text with first-mention links ----------

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const byLength = (a: string, b: string) => b.length - a.length; // longer forms first: "User Organisation" before "User"
const TERM_RE = new RegExp(
  `(^|[^\\w@+-])(${GLOSSARY_TERMS.map(([t]) => t).sort(byLength).map(escape).join('|')})(?![\\w@-])`,
  'g',
);
const TERM_ANCHOR = new Map(GLOSSARY_TERMS);
const ACR_RE = new RegExp(
  `(^|[^\\w+@/#-])(${Object.keys(TABLE_ACRONYMS).sort(byLength).map(escape).join('|')})(?![\\w-])`,
  'g',
);
// Markup that the YAML may hold: links, <GovRef>, <Cite>, <Acronym>.
const MARKUP_RE =
  /\[([^\]]+)\]\(([^)\s]+)\)|<GovRef id="([^"]+)"\s*\/>|<Cite id="([^"]+)"\s*\/>|<Acronym id="([^"]+)"\s*(?:\/>|>([^<]*)<\/Acronym>)/g;

/** Tracks the terms and acronyms already linked in one table: each is linked on its first mention. */
type Seen = {terms: Set<string>; acronyms: Set<string>};
const newSeen = (): Seen => ({terms: new Set(), acronyms: new Set()});

function acronyms(text: string, seen: Seen, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let pos = 0;
  for (const m of text.matchAll(ACR_RE)) {
    const id = TABLE_ACRONYMS[m[2]];
    if (seen.acronyms.has(id)) continue;
    seen.acronyms.add(id);
    const start = m.index! + m[1].length;
    out.push(text.slice(pos, start));
    out.push(
      <Acronym key={`${key}-a${start}`} id={id}>
        {m[2]}
      </Acronym>,
    );
    pos = start + m[2].length;
  }
  out.push(text.slice(pos));
  return out;
}

// Glossary terms are linked on their first mention. An acronym inside a term ("Genome EDIC CC",
// "1+MG Data Holder") is covered by the term, so it is never marked on its own (rule 6).
function plainText(text: string, seen: Seen, key: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  let pos = 0;
  for (const m of text.matchAll(TERM_RE)) {
    const anchor = TERM_ANCHOR.get(m[2])!;
    const start = m.index! + m[1].length;
    out.push(...acronyms(text.slice(pos, start), seen, `${key}-${pos}`));
    if (seen.terms.has(anchor)) out.push(m[2]);
    else {
      seen.terms.add(anchor);
      out.push(
        <Link key={`${key}-t${start}`} to={`/glossary#${anchor}`}>
          {m[2]}
        </Link>,
      );
    }
    pos = start + m[2].length;
  }
  out.push(...acronyms(text.slice(pos), seen, `${key}-${pos}`));
  return out;
}

/**
 * A text from the YAML as React nodes: plain words, with the markup above; glossary terms and
 * acronyms linked on their first mention in `seen`. A plain function, called by the table that owns
 * `seen` during its own render, so that every render starts from a fresh `seen` and gives the same
 * output on the server and in the browser.
 */
function linkText(text: unknown, seen: Seen, k: string): React.ReactNode[] {
  const s = String(text ?? '');
  const out: React.ReactNode[] = [];
  let pos = 0;
  for (const m of s.matchAll(MARKUP_RE)) {
    out.push(...plainText(s.slice(pos, m.index), seen, `${k}-${pos}`));
    const key = `${k}-m${m.index}`;
    if (m[1] !== undefined) {
      if (m[2].startsWith('/glossary#')) seen.terms.add(m[2].slice('/glossary#'.length));
      out.push(<Link key={key} to={m[2]}>{m[1]}</Link>);
    } else if (m[3] !== undefined) out.push(<GovRef key={key} id={m[3]} />);
    else if (m[4] !== undefined) out.push(<Cite key={key} id={m[4]} />);
    else {
      seen.acronyms.add(m[5]);
      out.push(<Acronym key={key} id={m[5]}>{m[6] ?? m[5]}</Acronym>);
    }
    pos = m.index! + m[0].length;
  }
  out.push(...plainText(s.slice(pos), seen, `${k}-${pos}`));
  return out;
}

/** Renders one text from the YAML on its own, with its own first mentions. */
export function Text({text}: {text: string}) {
  return <>{linkText(text, newSeen(), 't')}</>;
}

// ---------- requirements ----------

function sources(s: Requirement['sources'] = {}): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  (s.governance ?? []).forEach((id, i) => parts.push(<GovRef key={`g${i}`} id={id} />, ' '));
  if (s.ehds?.length) parts.push(`EHDS ${s.ehds.join(', ')} `, <Cite key="ehds" id="ehds" />, ' ');
  if (s.draft_act?.length) {
    parts.push(`draft implementing act ${s.draft_act.join(', ')} `, <Cite key="ia" id="hdeu-ia-draft" />);
  }
  return parts;
}

function detail(r: Requirement, seen: Seen): React.ReactNode {
  const chapters = (r.chapters ?? []).filter((c) => CHAPTERS[c]);
  const openPoints = r.open_points ?? [];
  return (
    <>
      {linkText(r.detail, seen, `${r.id}-x`)}
      {chapters.length > 0 && (
        <>
          {' ('}
          {chapters.map((c, i) => (
            <React.Fragment key={i}>
              {i > 0 && ', '}
              <Link to={CHAPTERS[c].to}>{CHAPTERS[c].label}</Link>
            </React.Fragment>
          ))}
          {')'}
        </>
      )}
      {[
        {label: '; open: ', ids: openPoints.filter((id) => !isAssumption(id))},
        {label: '; assumed: ', ids: openPoints.filter(isAssumption)}, // decision D-057
      ].map(({label, ids}) => ids.length > 0 && (
        <React.Fragment key={label}>
          {label}
          {ids.map((id, i) => (
            <React.Fragment key={i}>
              {i > 0 && '; '}
              <Link to={`/risks#${id}`}>{ENTRY.get(id)?.title ?? id}</Link>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </>
  );
}

const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : v == null ? [] : [String(v)]);

/**
 * A table of requirements from src/data/requirements.yaml (decisions D-049 to D-051).
 * - All rows under one heading, under the matching "###" heading of the complete list:
 *   <Requirements heading="Data access > The access request" />
 * - Chosen rows, in the order given, e.g. for the extract on 1.1:
 *   <Requirements ids="REQ-IN-1 REQ-AC-4" columns="short" />
 * columns="short" shows ID · Requirement · Type of use · Source · Detail; the default shows all columns.
 */
export default function Requirements({heading, ids, columns}: {heading?: string; ids?: string; columns?: string}) {
  const brokenLinks = useBrokenLinks();
  const rows = ids
    ? ids
        .split(/\s+/)
        .filter(Boolean)
        .map((id) => REQ_BY_ID.get(id))
        .filter((r): r is Requirement => Boolean(r))
    : REQS.filter((r) => r.heading === heading);
  rows.forEach((r) => brokenLinks.collectAnchor(reqAnchor(r.id)));
  if (!rows.length) return <p className="requirements--empty">No requirements under “{heading ?? ids}” yet.</p>;
  const short = columns === 'short';
  const seen = newSeen();
  return (
    <table className="requirements-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Requirement</th>
          {!short && <th>Actor</th>}
          <th>Type of use</th>
          {!short && <th>Type of dataset</th>}
          {!short && <th>Building block</th>}
          <th>Source</th>
          <th>Detail</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => {
          const actor = list(r.actor);
          const blocks = list(r.building_block);
          return (
            <tr key={r.id} id={reqAnchor(r.id)}>
              <td className="nowrap">
                <a href={`#${reqAnchor(r.id)}`}>{r.id}</a>
              </td>
              <td>{linkText(r.requirement, seen, `${r.id}-r`)}</td>
              {!short && <td>{linkText(actor.length ? actor.join(', ') : '—', seen, `${r.id}-a`)}</td>}
              <td>{linkText(r.type_of_use, seen, `${r.id}-u`)}</td>
              {!short && <td>{linkText(r.type_of_dataset, seen, `${r.id}-d`)}</td>}
              {!short && <td>{blocks.length ? blocks.join('; ') : <em>none yet</em>}</td>}
              <td>{sources(r.sources)}</td>
              <td>{detail(r, seen)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/** A list of retired identifiers, never reused, with where their content went. Each keeps its anchor. */
function RetiredList({items}: {items: Retired[]}) {
  const brokenLinks = useBrokenLinks();
  items.forEach((r) => brokenLinks.collectAnchor(reqAnchor(String(r.id))));
  const seen = newSeen();
  return (
    <ul>
      {items.map((r, i) => (
        <li key={`${r.id}-${i}`} id={reqAnchor(String(r.id))}>
          <strong>{r.id}</strong>: {linkText(r.note, seen, `${r.id}-${i}`)}
        </li>
      ))}
    </ul>
  );
}

/** The retired requirement identifiers (src/data/requirements.yaml, "retired:"). */
export function RetiredRequirements() {
  return <RetiredList items={RETIRED} />;
}

/** The retired quality scenario identifiers (src/data/quality-scenarios.yaml, "retired:"). */
export function RetiredScenarios() {
  return <RetiredList items={RETIRED_SCENARIOS} />;
}

// ---------- quality scenarios ----------

export const qsAnchor = (id: string) => id.toLowerCase();
const goalName = (id: string) => GOALS.find((g) => g.id === id)?.name ?? id;
const refinements = (goal: string) => [...new Set(SCENARIOS.filter((s) => s.goal === goal).map((s) => s.refinement))];

/** The quality tree of chapter 10: quality goals, their refinements, and the scenarios that test them. */
export function QualityTree() {
  return (
    <ul>
      {GOALS.map((g) => (
        <li key={g.id}>
          <strong>{g.id === 'other' ? g.name : `${g.id} ${g.name}`}</strong>
          <ul>
            {refinements(g.id).map((ref) => (
              <li key={ref}>
                {ref}
                <ul>
                  {SCENARIOS.filter((s) => s.goal === g.id && s.refinement === ref).map((s) => (
                    <li key={s.id}>
                      <a href={`#${qsAnchor(s.id)}`}>{s.id}</a> {s.title}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

/**
 * The quality scenarios of one quality goal, one table per refinement (recipe "Quality goals and quality scenarios").
 * Usage, under the goal's heading: <QualityScenarios goal="QG-1" />  (goal="other" for the other qualities)
 */
export function QualityScenarios({goal}: {goal: string}) {
  const brokenLinks = useBrokenLinks();
  const rows = SCENARIOS.filter((s) => s.goal === goal);
  rows.forEach((s) => brokenLinks.collectAnchor(qsAnchor(s.id)));
  if (!rows.length) return <p>No scenarios for {goalName(goal)} yet.</p>;
  return (
    <>
      {refinements(goal).map((ref) => {
        const seen = newSeen();
        return (
          <React.Fragment key={ref}>
            <p>
              <strong>{ref}</strong>
            </p>
            <table className="scenario-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Scenario</th>
                  <th>Source</th>
                  <th>Stimulus</th>
                  <th>Environment</th>
                  <th>Response</th>
                  <th>Measure</th>
                </tr>
              </thead>
              <tbody>
                {rows
                  .filter((s) => s.refinement === ref)
                  .map((s) => (
                    <tr key={s.id} id={qsAnchor(s.id)}>
                      <td className="nowrap">
                        <a href={`#${qsAnchor(s.id)}`}>{s.id}</a>
                      </td>
                      <td>
                        <strong>{s.title}</strong> ({s.priority})
                      </td>
                      <td>
                        {linkText(s.source, seen, `${s.id}-s`)}
                      </td>
                      <td>
                        {linkText(s.stimulus, seen, `${s.id}-st`)}
                      </td>
                      <td>
                        {linkText(s.environment, seen, `${s.id}-e`)}
                      </td>
                      <td>
                        {linkText(s.response, seen, `${s.id}-r`)}
                      </td>
                      <td>
                        {linkText(s.measure, seen, `${s.id}-m`)}
                        <br />
                        Basis: {linkText(s.basis, seen, `${s.id}-b`)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </React.Fragment>
        );
      })}
    </>
  );
}
