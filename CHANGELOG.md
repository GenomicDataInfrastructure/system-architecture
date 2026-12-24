<!--
SPDX-FileCopyrightText: 2024 PNED G.I.E.

SPDX-License-Identifier: CC-BY-4.0
-->

# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- Open questions have their own appendix page, and open questions, risks and technical debt are kept as data in `src/data/open-questions.yaml`, `src/data/risks.yaml` and `src/data/technical-debt.yaml` (decision D-054). Chapter 11 shows the risks and the technical debt. Each entry lists the pages it could affect, and the metadata box of those pages is generated from it. Old addresses of open questions (`/risks#…`) lead to the new page.
- Pages say in words what is open, and no longer link to the open questions; the box at the top of each page still lists them. `npm run check` warns about a new link to an open question (decision D-054).
- Governance links open the site's own PDF viewer (pdf.js) at the section heading, in every browser, also with the Adobe Acrobat extension (decision D-045).

### Added

- Word files for a review (decision D-055): `npm run review-docx` builds them from the branch that is checked out: the architecture, with every page of the website's menu and Word's own table of contents (the chapters and the pages directly below them), and one file each for the requirements, the quality scenarios and the open questions (`scripts/review-docx.mjs`; no new dependency). The files hold the architecture only; for the message to the reviewers, the command prints who reviews what and how long reading takes.
- The Word files are the current GDI deliverable template, filled in: `scripts/gdi-deliverable-template.docx` replaces `scripts/export-docx-reference.docx`. The cover, the log of changes, the contents, the header and footer, the page, the fonts and the colours come from the template itself, and its fonts are embedded. `npm run export-docx` takes its page, header, footer, fonts and styles, and its tables look the same; otherwise it stays as it is.
- Review tasks (decision D-043): one `[review]` issue per reviewer, page and round, label `review`, *Review task* template; the taskforce board's view 4 is now the task backlog (action points and review tasks).
- The Word export follows the GDI deliverable template: its header and footer (logos and funding line), page layout, fonts and colours, a project table and a log of changes before the table of contents, and links to other sites as footnotes (`scripts/export-docx-reference.docx`, `scripts/export-docx.mjs`). To keep it short: a link to a page or section that is in the document becomes a Word cross-reference (a jump to its heading); glossary links and links to pages outside the document keep only their text; governance and source references are small and grey, and adjacent governance references are merged ("DG VII.2.3, VII.2.4"); each table column gets a width that follows its text. After a reader test: *How to review* gives the reviewer's pages, three questions to check, the deadline and the contact (`--due`, `--contact`) and asks for "no comments" when there are none; acronym meanings no longer nest brackets or repeat a spelled-out term, and none are added inside the glossary's quoted definitions; the glossary's acronym table is generated; sentences about how the website works are dropped; each page shows only its reviewers.
- Taskforce board and action points (decision D-032): the organisation project *GDI Architecture Taskforce* holds the page issues of the active waves, the wave pull requests and the action points; action points from meetings are issues with the label `action` (new *Action point* issue template); the handbook gives the standing agenda of the meeting invitation. Page issues are assigned to the owner and the reviewers. Issue titles follow `[label] Title`; new labels `open-point` and `risk`, new *Open point* and *Risk* templates; the reader question template uses `[reader-question]`.
- Taskforce meetings and decisions (decision D-030): the handbook's start page describes the monthly GDI Architecture Taskforce meeting (Pillar II slot, 14:00–15:00 CET), its agenda, the rolling minutes, and the GDI Management Board's review of ADRs; the ADR recipe says who accepts an ADR.
- Wave targets (decision D-031): `target` in `src/data/waves.json`, shown on *Writing order*; waves 1 and 2 by December 2026.

- Review rounds and reviews in Word (decision D-028): `npm run export-docx` exports a wave, or chosen pages, at one version to a Word document (Pandoc; styles in `scripts/export-docx-reference.docx`); the handbook's *Drafting and review roles* describes review rounds on a fixed version and how to review in Word or Google Docs.
- Crosscutting decisions before the structure (decision D-027): placeholders for ADR-0004 to ADR-0008 (identity and authorisation, identity link, trust boundaries, catalogue metadata, connection to HealthData@EU) in wave 3; concept pages 8.3, 8.4, 8.7, 8.10 and 8.11 build on them in wave 5.
- AI-assisted drafting (decision D-026): handbook page *Drafting and review roles* (source librarian, writer, architecture and governance reviewers, DPO, security, legal and ELSI specialists, reader test; the findings format; rules), and thin role wrappers in `.claude/agents/`.
- Pull request previews (decision D-025): every pull request from a branch of this repository publishes a rendered copy of the whole site at `…/system-architecture/pr-<number>/`, linked in one comment on the pull request and removed when it is closed. The published site moves to the root of the `gh-pages` branch, next to the previews; the repository's Pages source must be switched to that branch (CONTRIBUTING, *Previews and publication*).
- *Fit with arc42* in the page recipes: how to check a page against arc42, and the table of agreed departures. Each recipe now says what arc42 asks for its chapter (decision D-024).
- Credit to arc42's authors, Gernot Starke and Peter Hruschka, and to its CC BY-SA 4.0 licence, on the home page, in the footer and in the README.
- Chapter 11 records the open points and open questions (open in the governance, open in the architecture, dependencies), the risks and the technical debt, one entry each with a fixed anchor (decision D-023). It starts with 11 open points. Pages link to the entries instead of to GitHub issues; 8.12 and ADR-0002 do so.
- `npm run check`: an *Open point*, *Risk* or *Technical debt* box must link each point to its entry in chapter 11, and links to `/risks#…` must match an entry. Direct issue links in pages give a warning.
- Concept page 8.12 *Types of dataset*: the three types, the rule, how each lifecycle phase differs per type, where it applies, and the open points.
- `<Acronym>` component (named `<Term>` until decision D-022): the first use of an acronym on a page shows its meaning as a tooltip and links to the glossary. Acronyms live in `src/data/acronyms.json`, which also generates the glossary's acronym table (decision D-021); `npm run check` rejects unknown acronyms. New acronyms: 1+MG, CC, IP.
- `<Diagram>` component for draw.io diagrams saved as `.drawio.svg` in `static/diagrams/` (one file is both the editable source and the image; white background and a legend with section and last edit).
- Diagram rules (decision D-019) in a new handbook page *Diagrams*: draw.io, notation per diagram (C4 by default for structure, UML sequence diagrams for runtime), white background, legend with section and *Last edited* date, one colour per scope.
- Chapter 11 lists the open point of ADR-0002 (who chooses the path per dataset, issue #85).
- `npm run diagrams` re-exports every diagram in light colours with its editable copy embedded. `npm run check` fails when a diagram is missing, has no editable copy, uses colours that change in dark mode, or has no *Last edited* date in its legend.
- ADR-0002: who decides on access for each type of dataset (1+MG compliant, 1+MG cohort, externally governed).
- User Organisation scope in chapter 5: 5.3 User Organisation scope and 5.3.1 User Organisation registration and user management.
- Types of dataset (1+MG compliant, 1+MG cohort, externally governed) made visible: a matrix question in 3.3, a "what differs per type of dataset?" question on the pages where it matters, a heading in the building block and runtime scenario recipes, a review checklist item, and a question in the guides for policy makers and legal experts.
- "Applies to" column on the governance traceability page: the notes in square brackets of the governance titles, with types of dataset highlighted.

### Fixed

- Links to anchors that are not headings (acronyms in the glossary, sources, traceability rows) no longer end up under the sticky navbar. The tooltip of a governance link gives the page of the PDF, for viewers that ignore the link's page.

### Changed

- One pull request per page (decision D-042): the handbook, CONTRIBUTING and AGENTS.md describe review rounds, theme pull requests and the close-out per page instead of per wave; the close-out is a commit on the page's branch and the reviewers approve the page's pull request. The January 2027 taskforce meeting is postponed to the date of the postponed Pillar II meeting, still to be set; the taskforce reports at the Pillar II meeting (decision D-044).
- How a human review round is answered (decision D-041): one draft pull request per theme into the wave's branch, quoting the comments it answers; a reply in every thread; no rewriting after review; each page's reviewers are those who answered. Written into *Drafting and review roles*. The review checklist, the writing order and the wave 3 goal no longer point to the withdrawn ADRs.
- Approval by close-out pull request (decision D-040): after a wave's last review round, a close-out pull request sets the pages to approved and adds the wave's owner and reviewers to `CONTRIBUTORS.md`; the reviewers approve it on GitHub, and the wave's merge commit credits them with `Co-authored-by:` lines. The page choreography (step 10), the review rounds, CONTRIBUTING and AGENTS.md follow; `npm run check` fails if a person named on an approved page is missing from `CONTRIBUTORS.md`.
- The target state only (decision D-039, refines D-006): pages describe the Genome EDIC target state and nothing about what exists today; dashed lines in diagrams mean an open point. AGENTS.md rule 8 follows.
- Cross-references (decision D-038): pages link terms to the glossary, claims to their sources, open points to chapter 11, and other parts of the architecture by chapter (the chapter overview), not single pages of other chapters, and not ADRs. AGENTS.md, CONTRIBUTING, the page recipes, the review checklists and the self-check follow; `npm run check` warns on links that break the rule.
- 3.3 folds into 3.1 (decision D-037): the page recipes, the diagram rules and the writing order no longer list 3.3, and the example diagram is `3.1-responsible-parties.drawio.svg`. Wave 1 moves the content of 3.3 to 3.1 and removes the page.
- Responsible parties instead of scopes (decision D-036, refines D-018): the architecture names who is responsible (the Genome EDIC, the Genome EDIC Member Country, the User Organisation) instead of the European, national and User Organisation scopes. AGENTS.md, CONTRIBUTING, the handbook (diagram colours, recipes, checklists), the placeholders of chapter 5, 7.1, 8.4 and ADR-0004, the traceability table (column *Responsible party*, field `parties` in `src/data/governance.json`) and the issue label descriptions follow. Page files, URLs and diagram file names follow: 3.3 is now at `/context/responsible-parties`, chapter 5 at `/building-blocks/genome-edic` and `/building-blocks/member-country`. Issue label names stay. The wave branches apply the rename to their pages when they next merge `main`.
- Review assignment per page (decision D-029): `owner` and `reviewers` give names and affiliations instead of GitHub accounts; the architecture lead assigns the reviewers of each page; reviewers with a GitHub account are requested on the pull request, the others review the Word export. CONTRIBUTING, the page choreography (steps 2 and 9), *Drafting and review roles* and the ADR template are updated.

- Every ADR, like every page, has its `[page]` issue, created in the pull request that adds it; renamed pages have their issue renamed first; pull request descriptions name each page's issue (ADR recipe, *Page issues* in `CONTRIBUTING.md`, pull request template).
- Architecture reviewer: reads the arc42 documentation of each section in full (content, motivation, form, every tip) and its FAQ entries before reviewing, and cites the section, tip or FAQ entry in each arc42 finding; a plain-text copy is kept in the source collection.
- The arc42 check is in the page choreography (steps 5 and 8), the review checklist, the pull request template, `AGENTS.md` and `CONTRIBUTING.md` (decision D-024). Recipe for chapter 11: risks and technical debt are ordered by priority, open points alphabetically. ADR template: status *Deprecated*, and the criteria for the choice. The chapter 2 and 3 overviews ask about conventions and about 3.3 as our addition.
- Writing rule: open points, risks and technical debt are recorded in chapter 11 in the pull request that raises them (decision D-023), in `AGENTS.md` (rule 10), `CONTRIBUTING.md`, the page choreography, the recipe for chapter 11, the review checklist and the pull request template.
- Writing rule: the first mention of each glossary term on a page links to its glossary entry, or to the concept page that explains it (decision D-022), in `AGENTS.md`, `CONTRIBUTING.md`, the page choreography, the review checklist and the pull request template. 8.12 follows it.
- `<Term>` is renamed `<Acronym>` and stays for acronyms only (decision D-022); `npm run check` reports any `<Term>` left.
- `npm run build` fails on a link to an anchor that doesn't exist, such as a glossary entry whose heading changed (`onBrokenAnchors: 'throw'`).
- Writing rule: "explain every acronym on first use" becomes "link the first use of each acronym on a page to the glossary" (decision D-021), in `AGENTS.md`, `CONTRIBUTING.md`, the review checklist and the pull request template.
- The recipes and ADR-0002 point to 8.12 for the differences per type of dataset.
- "Technology-neutral" becomes "interfaces first" (decision D-020, refining D-007): components are described by function, interfaces and standards, and the GDI Starter Kit and GDI central services are named as reference implementation. Contributor guides, recipes, review checklists and the chapter 9 list of candidate decisions updated.
- GitHub set-up script: refreshing issue text (`UPDATE_BODIES=1`) keeps the steps already ticked; the count of existing issues is correct.
- Scopes are scopes of responsibility: European, national and User Organisation (decision D-018, replacing the scopes of D-005). The former local scope pages move to the national scope as 5.2.5 to 5.2.7.
- Chapter 7 is split by IT level (central, national, local); 7.1 is renamed "Central deployment".
- Governance section catalogue: scope tags follow the new scopes; sections of the 1+MG IT infrastructure provider apply to the European and national scopes; VIII.4.4 (treating healthcare professionals) moves to the national scope.
- Glossary: new scope terms, and "central, national and local level" for deployment.
- GitHub set-up script: labels `scope-european`, `scope-national` and `scope-user-organisation`, given to chapter 5 pages only.
- 6.2.4, 5.1.2 and 5.2.2 no longer assume that every access decision is taken by a 1+MG Data Holder; 5.2.2 is renamed "Access review and decision support".
- Traceability coverage no longer counts ADRs: they are listed, but only the pages that implement a section count.

### Removed

- The local scope and its overview page (5.3 Local scope).
- `planning/github-setup.md`: the one-off GitHub set-up is complete. How to find and create page issues, and the release steps, are now in `CONTRIBUTING.md`.

## [0.2.0] - 2026-09-24

### Added

- Taskforce handbook: writing order in six waves (with generated progress per wave), page choreography, page recipes, sources and examples, review checklists.
- `wave` field on every page, shown in the page header and the document status table.

### Changed

- GitHub set-up script: page issues get a `wave-N` label and link to the page choreography and the recipe for their kind of page; `UPDATE_BODIES=1` refreshes the text of existing issues.
- The architecture now cites the published 1+MG Data Governance (version 2025-12, annex of GDI D2.4, https://zenodo.org/records/19096953) instead of the draft for voting: section catalogue, source register, glossary, traceability page, handbook and contributor guide (decision D-016).
- Governance cross-references use section numbers only. Page numbers are removed from the section catalogue, the traceability table and the section tooltips.
- Section titles VII.1.4, VII.4.1, VII.4.2, VII.4.3, VII.4.6 and VIII.5.1–VIII.5.4 follow the published document; six glossary definitions are aligned word for word with it.
- Chapter 11 lists the governance sections that say a point is still open, instead of the draft's "under discussion" marking.
- The draft HealthData@EU implementing regulation (Ref. Ares(2026)8339104) now links to its public page on the Commission's Have your say portal (initiative 16155) (decision D-017).

### Removed

- The unnumbered overview headings (former IV.1.1 to IV.4.11) from the governance section catalogue; they have no section number in the published document.
- The separate `gdi-d2.4` source entry; it is the same Zenodo record as `dg`.

## [0.1.0] - 2026-09-18

### Added

- Docusaurus site with the arc42 structure for the Genome EDIC system architecture: twelve chapters (placeholders), chapters 5 and 7 split into European, national and local scopes.
- Reader guides for policy makers, legal experts, ELSI specialists, security advisors, data protection officers and implementers.
- Glossary based on the definitions of the 1+MG Data Governance.
- Governance section catalogue, generated traceability matrix, document status page and source register.
- Review tooling: page front matter validation, pull request and issue templates, CI and GitHub Pages deployment.
- GitHub set-up script (`scripts/github/setup.mjs`): labels, one issue per page, branch protection.

### Removed

- Docker image, placeholder `index.html` and Docker publishing workflows from the OSS project template (not used by a documentation site).

[Unreleased]: https://github.com/GenomicDataInfrastructure/system-architecture/compare/v0.2...HEAD
[0.2.0]: https://github.com/GenomicDataInfrastructure/system-architecture/compare/v0.1...v0.2
[0.1.0]: https://github.com/GenomicDataInfrastructure/system-architecture/releases/tag/v0.1
