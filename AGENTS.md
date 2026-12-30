# Genome EDIC System Architecture — guide for contributors and coding agents

Read this first. It tells you what this repository is, where the plan lives and which rules to follow. It applies to human authors and to any AI assistant or coding agent working in this repository; the repository does not depend on a specific AI tool.

## What this repository is
The Genome EDIC system architecture, written with the arc42 template and published as a Docusaurus site on GitHub Pages. It must:
- respect the 1+MG Data Governance (Genome EDIC Secondary Use Framework, master document version 2025-12, published as the annex of GDI D2.4: https://zenodo.org/records/19096953);
- implement data protection by design and by default (GDPR Art. 25);
- cover three responsible parties: the Genome EDIC, the Genome EDIC Member Country (its 1+MG NCP, 1+MG Data Holders, 1+MG Data Providers, 1+MG Data Hosts, Local DACs) and the User Organisation (with its Users). Deployment is described at central, national and local level (decisions D-018, D-036).

Primary audience: implementers. Also read by ministries, legal experts, ELSI specialists, security advisors and DPOs, so write in plain, direct language.

## Where the context lives
| File | What it holds | Update when |
|---|---|---|
| `planning/architecture-plan.md` | Agreed structure, chapter outline, sources, tooling, phases | The plan changes |
| `planning/decisions.md` | Decisions about the documentation itself, and open questions | A decision is taken or a question is raised |
| `planning/session-log.md` | Short handover notes: what was done, what is next | At the end of every working session |
| `CONTRIBUTING.md` | Review workflow, front matter, writing rules, page issues, releases | The workflow changes |
| `docs/handbook/` | Taskforce handbook: writing order (waves), page choreography, page recipes, sources, review checklists, drafting and review roles | The way we write changes |
| `.claude/agents/` | Thin wrappers for the drafting and review roles (`docs/handbook/drafting-roles.md`, decision D-026); the role text lives in the handbook | A role changes |
| `src/data/waves.json` | The six writing waves (the `wave` field of each page refers to them) | The writing order changes |
| `docs/` | The published architecture (arc42 chapters, reader guides, appendices) | Normal writing work |
| `src/data/governance.json` | Catalogue of governance sections (IDs for `governance_refs` and `<GovRef>`) | The governance document changes |
| `src/data/sources.json` | Source register (IDs for `<Cite>`) | A new source is cited |
| `src/data/acronyms.json` | Acronyms and their meaning (IDs for `<Acronym>`; generates the glossary's acronym table) | A new acronym is used |
| `src/data/requirements.yaml` | The requirements on the system, the source of the appendix page *Requirements*; 1.1 will show its extract from it (IDs `REQ-…`; shown with `<Requirements>`; decision D-051) | A requirement is added, reworded, moved, split or retired |
| `src/data/quality-goals.yaml` | The quality goals, the source of the table of 1.2 and of the names in the quality tree (IDs `QG-…`; shown with `<QualityGoals>`; decision D-053) | A goal, its motivation or its example of a test changes |
| `src/data/quality-scenarios.yaml` | The quality scenarios, the source of the appendix page *Quality scenarios*, and of the quality tree and the selection in chapter 10 (IDs `QS-…`; shown with `<QualityScenarios>` and `<QualityTree>`; decisions D-051, D-053) | A scenario is added, changed, moved or retired |
| `src/data/glossary-terms.json` | The glossary terms that tables generated from data link on their first mention (decision D-051) | A glossary term is added or renamed |
| `src/data/open-questions.yaml` | The open questions, the source of the appendix page *Open questions and assumptions* (decision D-054) | A question is raised, changed or settled |
| `src/data/assumptions.yaml` | The assumptions: rules that the system needs, where the governance gives only the aim. They stand on the same appendix page as the open questions (decision D-057) | An assumption is made, changed, confirmed or dropped |
| `src/data/risks.yaml`, `src/data/technical-debt.yaml` | The risks and the technical debt, the source of chapter 11 (decision D-054) | A risk or a piece of technical debt is raised, changed or settled |
| `static/diagrams/` | Diagrams (draw.io, `.drawio.svg`), shown with `<Diagram>`; rules in `docs/handbook/diagrams.md` | A diagram is added or changed |
| `CONTRIBUTORS.md` | Owners and reviewers of the approved pages (created with the first close-out) | A page is approved (decisions D-040, D-042) |

Files outside `docs/` are not published on the site.

## Commands
- `npm start` — live preview.
- `npm run check` — validate the front matter of all pages, and the YAML files in `src/data/` (run before every commit).
- `npm run build` — build the site; fails on broken links or anchors.
- `npm run export-docx -- --wave N --ref <commit> --pr <number> --round <R> --due "<date>" --contact "<name, e-mail>"` — export a wave (or `--pages …`) at one version to Word, for reviewers without GitHub (needs Pandoc; output in `exports/`, not committed).
- `npm run review-docx` — build the Word files for a review from the branch that is checked out: the architecture, with every page of the website's menu, and a file each for the requirements, the quality scenarios and the open questions (decision D-055; needs Pandoc, and draw.io for pages with diagrams; output in `exports/`, not committed). The files are the GDI deliverable template, filled in (`scripts/gdi-deliverable-template.docx`): to change their look, replace that file (the handbook says how); the styles that the template doesn't have are in `scripts/lib/gdi-template.mjs`. Use `export-docx` only for one wave or an older version.
- `npm run diagrams` — re-export the draw.io diagrams in `static/diagrams/` (light colours, editable copy embedded); run it after editing a diagram. Needs the draw.io desktop app.

## Rules for writing

When you help write a page, follow the steps in `docs/handbook/choreography.md` and the matching recipe in `docs/handbook/recipes.md`. Check the page against the arc42 documentation for its section (`https://docs.arc42.org/section-N/`) and its FAQ: the recipe lists what arc42 asks and the departures we agreed. Explain any other departure in the pull request (decision D-024).

1. Every page has front matter: `title`, `slug`, `owner`, `reviewers` (names and affiliations, decision D-029), `status`, `wave`, `audience`, `governance_refs`, `last_reviewed`. The metadata box at the top of the page is generated from it, and from the entries that list the page (rule 10); do not write it by hand.
2. Every page opens with `<InShort>` (at most three plain-language bullets).
3. Cite governance sections as `<GovRef id="VII.2.3" />` (Roman section numbers from the governance master document, never page numbers) and list them in `governance_refs`. This feeds the traceability page. Sections cited by rows shown with `<Requirements>`, `<QualityGoals>` or `<QualityScenarios>` count automatically: `governance_refs` lists only those the prose cites (decisions D-051, D-053).
4. Cite other sources as `<Cite id="gdi-d3.4" />` and add new ones to `src/data/sources.json`.
5. Use the governance definitions word for word (e.g. "1+MG Data Holder", "Genome EDIC CC", "key-coded identifier", not "pseudonym"). Link the first mention of each glossary term (chapter 12) on a page to its entry, e.g. `[1+MG Data Holder](/glossary#1mg-data-holder)`. Leave headings and the `<InShort>` box without links (decisions D-022, D-038).
6. Short sentences, active voice, one idea per paragraph. Link the first use of each acronym on a page to the glossary with `<Acronym id="SPE" />` (tooltip with its meaning); add new acronyms to `src/data/acronyms.json` (decisions D-021, D-022). `<Acronym>` is for acronyms only. Acronyms inside a glossary term ("1+MG Data Holder", "Genome EDIC CC") are covered by the term's link.
7. Interfaces first: describe each component by its function, interfaces and standards, then name its reference implementation (the GDI Starter Kit component for national nodes, or the GDI central service for the Genome EDIC). Say that a Member Country may use other tools that meet the same interfaces (governance II.2; decisions D-007, D-020).
8. The architecture describes only the Genome EDIC target state, for all four uses (research, policy development, QM in healthcare, healthcare reuse). It says nothing about what exists today: no "what GDI already delivers", no "target state" labels. Dashed lines in diagrams mean an open point. A transitional constraint that shapes the architecture is an open question or a risk (rule 10; decisions D-006, D-039).
9. Diagrams follow `docs/handbook/diagrams.md` (decision D-019): draw.io, saved as `.drawio.svg` in `static/diagrams/` and shown with `<Diagram>`; notation chosen per diagram (C4 by default for structure) and named in the legend; a white background; a legend with the section and *Last edited* date, updated on every edit. No Mermaid in architecture pages.
10. Record every open question, risk and piece of technical debt as an entry in its data file (`src/data/open-questions.yaml`, `src/data/risks.yaml` or `src/data/technical-debt.yaml`), in the same pull request that raises it. List in its field `affects` every page the entry could affect: the metadata box of those pages shows it. Entries named by rows that a page shows from other data files count automatically (decisions D-051, D-053). On the page, say in words what is open, and don't link to the open question. Mark a point in a `:::caution[Open point]`, `:::caution[Risk]` or `:::caution[Technical debt]` box only on the page that owns its answer: the page whose content changes when the point is settled. A risk or technical debt box links to its entry: `[chapter 11](/risks#gdi-end-gap)`. Elsewhere, link to a risk or to technical debt inline only where a sentence depends on it. Only the entry links to the GitHub issue. The old addresses of open questions (`/risks#…`) still work, for bookmarks and GitHub issues; don't use them on a page. `npm run check` rejects an incomplete entry, a box whose point has no entry, and a link to an entry that doesn't exist; it warns when a page links to an open question, and when a page names an entry that doesn't list the page (decisions D-023, D-048, D-054). Format of an entry: `docs/handbook/recipes.md`, *Risks, technical debt and open questions*.
11. Propose an ADR only when the answer to an open question, or the mitigation of a risk, changes the architecture (structure, interfaces, components or deployment). Everything else stays an open question or a risk (rule 10). ADRs have their own evaluation and review flow, separate from the review rounds of the pages (decision D-034).
12. **Cross-references** (decision D-038): link terms to the glossary, back claims with their source (`<GovRef>`, `<Cite>`), and link risks and technical debt to chapter 11 (rule 10). Name other parts of the architecture by chapter, linking the chapter overview ("[chapter 6](/runtime)"), never a single page of another chapter, and without section numbers or titles in the link text. Pages within one chapter may link to each other. Architecture pages don't link to ADRs; an ADR names the chapters it changes. `npm run check` warns on links that break this rule.

13. **The text implements the governance** (decision D-057). A sentence says what the system does, or what the design must do, and cites the section or the article that it implements. Don't write "we", "our" or "ours", nor "the architecture's reading", "proposal" or "choice". Where the governance gives only the aim, or says "should", the rule that the text uses is an assumption: record it in `src/data/assumptions.yaml`, name it in the `open_points` of the rows that rest on it, and list other pages in its field `affects`. Never cite a section for more than it says. A proposal of a project or a draft act is a source: name it as what it is.

## Things to be careful with
- The HealthData@EU implementing regulation is a Commission **draft** (Ref. Ares(2026)8339104), published for feedback on the Have your say portal: https://ec.europa.eu/info/law/better-regulation/have-your-say/initiatives/16155-European-Health-Data-Space-technical-requirements-for-HealthData@EU_en. Cite it as a draft with `<Cite id="hdeu-ia-draft" />` (decisions D-008, D-017). Do not copy its text into this repository; link to it.
- The governance master document is **published** under CC BY 4.0 as the annex of GDI D2.4 (decision D-016). Cite the document with `<Cite id="dg" />` and its sections by number with `<GovRef>`, never by page. Summarise in your own words, and quote only definitions and short passages, with attribution. The published document numbers the overview section as "I."; its ID here is `IV`.
- The published governance has no "under discussion" marking. Where a section says a point is still open (for example "to be discussed" or "still to be clarified"), record it in `src/data/open-questions.yaml`, in the group `governance` (rule 10), and do not present it as settled.
- Do not change a page's `status` to `approved` yourself. Pages are approved only in their own pull request, after the architecture lead's close-out commit, when the page's reviewers approve it on GitHub (decisions D-042, D-040).
