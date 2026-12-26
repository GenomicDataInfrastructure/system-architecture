---
title: Drafting and review roles
slug: /handbook/drafting-roles
sidebar_position: 7
hide_page_meta: true
---

# Drafting and review roles

Pages are drafted with AI assistance, wave by wave, and reviewed by people (decision D-026). This page describes the roles that take part. Each role can be filled by a person or by an AI agent: the instructions and the checks are the same. People stay responsible for the content. An agent never approves a page.

## How a wave runs

1. **Sources.** The architecture lead adds the documents for the wave to the shared source collection. The source librarian looks for missing deliverables and lists what each page needs.
2. **Draft.** The writer drafts every page of the wave, each on its own branch (`page/<slug>`), following the [page choreography](/handbook/choreography) (steps 4 to 8) and the [recipe](/handbook/recipes) for each page.
3. **Review by the roles below.** The reviewers, the specialists the page's `audience` calls for, and the reader test run at the same time. Each returns a list of findings.
4. **Fix.** The writer answers every finding: fixed, or declined with a reason. Disagreements go to the architecture lead.
5. **Pull requests.** One pull request per page, into `main` (decision D-042). Changes that several pages of the wave need, such as open questions, risks, sources, acronyms or glossary terms, go first in one groundwork pull request, which changes no page under review. The page `status` becomes `in-review`. Each pull request says that the page was drafted with AI assistance, which roles reviewed it, and what is still open.
6. **Human review, in rounds.** Taskforce reviewers and specialists review one fixed version of the pages, on the pull request or in a Word document, using the [review checklists](/handbook/review-checklists). The writer changes the pages again only when every reviewer has answered (see [Review rounds](#review-rounds)). Steps 4 to 6 repeat until a reviewer approves.

## Review rounds {#review-rounds}

A review round lets every reviewer comment on the same text, and gives the writer all comments at once (decision D-028).

1. **Open the round on one version.** When a page is ready, the architecture lead names the version under review: one commit on the page's branch. A comment on the page's pull request opens the round ("Round 2 opened on version c45c887"), with the review date. The pull request description lists the page's reviewers, by name and affiliation, with the link to its preview; reviewers with a GitHub account are requested on the pull request (decision D-029). Each reviewer gets a **review task**: one `[review]` issue per reviewer, per page, per round, a sub-issue of the page issue, assigned to them, with the review date as due date, on the task backlog of the [taskforce board](https://github.com/orgs/GenomicDataInfrastructure/projects/12/views/4). The task of a reviewer without GitHub is assigned to the architecture lead, who sends them the Word export. A task is closed when its reviewer has answered (decision D-043).
2. **The page is frozen during the round.** Nobody changes the page on its branch until the round closes. A problem found on another page goes to that page's issue. Merging `main` into the branch is allowed if it doesn't change the page.
3. **Reviewers comment** on the pull request or in the Word document ([below](#reviewing-in-word)), within 5 working days ([choreography](/handbook/choreography), step 9).
4. **The round has a review date, and closes when it has passed.** The comment that opens the round gives the date. Every reviewer answers by then: with comments, an approval, or "no comments". "Every reviewer" means the reviewers named in the page's front matter, specialists included: those with an open review task. If a reviewer hasn't answered by the review date, the architecture lead decides whether to wait or to close the round without them, and says so on the pull request. The architecture lead may move the review date; the opening comment then says so.
5. **Only after the review date does the writer react,** even if every reviewer answered earlier, so that a late reviewer still reads the same text and nobody reads a half-fixed page (decision D-033). The writer answers all comments of the round together: fixed, recorded as an open question, or declined with a reason. A comment on the pull request closes the round with every comment, its reviewer, what happened to it, and the commit that handles it.
6. **The next round starts from the new version.** Human review has two rounds at most; after that, the architecture lead decides ([choreography](/handbook/choreography), step 9).
   - **One draft pull request per theme,** into the page's branch. Comments that touch the same question form a theme. Each pull request quotes, with a link, the comments it answers, and has one commit. The architecture lead reviews it before it is merged, with a merge commit.
   - **A reply in every thread** once its theme is merged: what changed, with a link to the commit, or why not.
   - **No rewriting after review.** Changes reviewers have seen are never amended or force-pushed: a correction is a new commit.
   - **The reviewers of each page** are those who answered in the round. A reviewer who didn't answer is taken off the page's `reviewers`, and comes back on it when they review in a later round. A page left with no reviewer gets one from the architecture lead.
   - The round may close at the taskforce meeting, so that what is still open is settled there.
7. **A close-out ends the page's review.** After the last round, a close-out commit on the page's branch sets the page to approved and adds its owner and reviewers to `CONTRIBUTORS.md`; the reviewers approve the page's pull request on GitHub ([choreography](/handbook/choreography), step 10; decisions D-040, D-042).

## Reviewing in Word or Google Docs {#reviewing-in-word}

Reviewers who don't use GitHub review Word files of the round's version. The architecture lead sends them, with the list of pages assigned to each reviewer.

- **Word files from one branch.** `npm run review-docx` builds them from what is committed on the branch that is checked out (decision D-055).
  - **Several pull requests together:** start a local branch from the newest `main`, and merge their branches into it. It is only for the review, and is never merged into `main`. Where Git reports a conflict in a data file, both branches added something: keep the entries and the pages of both sides. Then run `npm run check`, and commit. Keep the branch until the round is closed: the comment that opens the round names the commit shown in the files, and the commits of the merged pull requests.
  - **The architecture** is `exports/Genome-EDIC-architecture-for-review-<date>.docx` (not committed). It has every chapter and every page of the website's menu, in the same order. A page has its text if it is approved (the log of changes names these parts), or if it has reviewers and is a draft or in review. The page with the risks always has its text. All other pages are only named, as still being written.
  - **The appendices** are files of their own, `Genome-EDIC-appendix-<name>-for-review-<date>.docx`: the requirements, the legal and organisational analysis and the quality scenarios, if they have reviewers, and the open questions.
  - **The look** is that of the GDI deliverable template: the command fills in the template itself, `scripts/gdi-deliverable-template.docx`. Its cover, log of changes, contents, header and footer, page, fonts and colours are used as they are. In place of its example chapters stand the chapters of the website. The cover, the log of changes and the contents each have a page of their own; after them the text runs on, without page breaks (decision D-058). To use a new version of the template, make a copy of it in Google Docs. There, take out the comments and the text after the contents, but keep the page break: they hold names and an internal link, and this repository is public. Download the copy as a Word file, and replace the file with it. Don't save it in Word in between: the command reads it as Google Docs writes it.
  - **The cover** names the owner of the pages as author, and the people who are asked to review as contributors. The rows of the template that the pages say nothing about, such as the work package and the delivery dates, are left out until `COVER` in `scripts/review-docx.mjs` has a value for them. The *log of changes* gives the date and the commit, and says which parts are approved, and which are still being written. The credit for a review is in `CONTRIBUTORS.md`, after the close-out (decision D-040).
  - **Nothing in the files is about how to review.** That goes into the message to the reviewers: which parts are theirs and how long reading takes (the command prints both), what to look for (see the [review checklists](/handbook/review-checklists)), how to comment, whom to send the files to and by when, to reply "no comments" if they have none, and what happens with their comments.
  - **What differs from the website:** the complete lists of the requirements and of the quality scenarios are blocks, one per entry, instead of wide tables. The box at the top of a page is left out: the file with the open questions names, for each question and each assumption, the parts that it could affect. A link to an open question or a risk shows its title, and the file or chapter that has the entry. The number of a part that has no text yet is followed by its title. The meaning of an acronym follows its first use. Sentences about how the website works are reworded or left out. The address of another website is a footnote, as the template asks; a link to the glossary or to another file keeps only its text. Each file lists the acronyms that it uses, and its references. When you take over a change from a file that comes back, remember that these words are not in the page.
  - **Before you send a file,** open it in Word, and answer *Yes* when Word asks to update the fields. The contents are Word's own table of contents, with two levels: the chapters and the pages directly below them, or the sections of an appendix. Word fills in the lines, which makes the file longer, so the page numbers can be wrong at first: right-click the contents, and choose *Update Field* and *Update page numbers only*. Then switch on *Review › Track Changes* (*For Everyone*, if Word offers a choice), and save the file. Close it and open it again: Word should not ask about the fields any more.
  - **Only some pages:** `npm run review-docx -- --pages /context,/constraints/legal` gives only these pages their text. An appendix is built only if it is named. `--out <folder>` writes the files to another folder. The command doesn't overwrite a file that was changed after it was built.
  - **Tools:** Pandoc (`brew install pandoc`, or `PANDOC` set to its path) and, for pages with diagrams, the draw.io desktop app.
- **Export of one wave or of an older version.** `npm run export-docx -- --wave 1 --ref <commit> --pr 133 --round 2 --due "Friday 6 November 2026" --contact "Name (Institution), e-mail"` writes `exports/wave-1-round-2-<commit>.docx` (not committed). `--pages <file,…>` exports chosen pages instead of a wave. It needs Pandoc (`brew install pandoc`, or `PANDOC` set to its path); diagrams are embedded as images when the draw.io desktop app is installed. The document follows the same GDI deliverable template: its header and footer, fonts and colours, a project table and a log of changes before the contents, and links to other sites as footnotes. A link to a page or section in the document becomes a cross-reference to its heading; glossary links and links to pages outside the document keep only their text, and references to the governance and to sources are small, in the colour of the template's labels. *How to review this document* tells reviewers which pages are theirs, what to check, the deadline (`--due`), whom to send the file to (`--contact`), and to reply "no comments" if they have none. Acronyms are explained at their first use, and sentences about how the website works are left out. The table of contents has a page of its own; before sending the file, open it in Word, accept the update of fields so that the table shows the page numbers, and save it. The cover shows the version, the status, the authors and the reviewers. Each page names its reviewers, and its link points to the pull request's preview.
- **Comment.** Reviewers use Word comments, or *Track changes* to suggest wording. Google Docs works too: upload the file to Google Drive, open it with Google Docs, and download it again as a Word file.
- **Return.** Reviewers send the file back to the architecture lead. Their comments become findings under the reviewer's name, and the round's closing comment on the pull request lists them, so that everyone sees them. The returned files are kept outside the repository.
- **What changed since the last round.** Keep the file of each round. Word's *Review › Compare* shows the changes between two rounds' files as tracked changes.

## What changed since your review, on GitHub {#changes-since-review}

GitHub has no view of the changes made after one comment. A reviewer finds them in three ways:

- **The round's closing comment** lists each comment with the commit that handles it. Open the commit to see exactly what changed for your comment.
- **Your review as you saw it.** On the *Conversation* tab, *View reviewed changes* on your review shows the pull request as it was when you reviewed it ([GitHub documentation](https://docs.github.com/en/pull-requests/how-tos/review-pull-requests/viewing-a-pull-request-review)).
- **Only the new commits.** On *Files changed*, the commit filter shows one commit or a range, for example the commits after the round's version ([GitHub changelog](https://github.blog/changelog/2025-12-11-review-commit-by-commit-improved-filtering-and-more-in-the-pull-request-files-changed-public-preview/)). A file you marked *Viewed* is unmarked when it changes again ([GitHub documentation](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/reviewing-changes-in-pull-requests/reviewing-proposed-changes-in-a-pull-request)).

## Roles

| Role | Does | Model and effort, when an agent fills it |
|---|---|---|
| [Source librarian](#source-librarian) | Finds and summarises the sources for each page | Claude Opus 5.5, high |
| [Writer](#writer) | Drafts the pages of a wave and answers every finding | Claude Opus 5.5, high |
| [Architecture reviewer](#architecture-reviewer) | Checks structure, arc42 fit, interfaces and consistency | Claude Opus 5.5, high |
| [Governance reviewer](#governance-reviewer) | Checks every claim against the governance and the wording against the glossary | Claude Fable 5.1, high |
| [Legal specialist](#legal-specialist) | Checks legal acts, roles and responsibilities | Claude Fable 5.1, high |
| [DPO specialist](#dpo-specialist) | Checks data protection | Claude Opus 5.5, high |
| [Security specialist](#security-specialist) | Checks security | Claude Opus 5.5, high |
| [ELSI specialist](#elsi-specialist) | Checks ethical, legal and societal aspects | Claude Opus 5.5, high |
| [Reader test](#reader-test) | Reads the page with no context, as a non-specialist would | Claude Opus 5.5, high |

The governance and legal reviews use the most capable model because their errors cost most: a claim the governance doesn't make, or a task given to the wrong actor.

### Source librarian {#source-librarian}

- **Reads:** the page's `governance_refs` and *What this page must answer* questions; the source collection (its index of deliverables with Zenodo links, and the plain-text copies for searching).
- **Does:** for each page, lists the governance sections that apply and what each says that matters; the other sources worth citing and why; examples and good practice (choreography step 5). Proposes `src/data/sources.json` entries (status `candidate`, Zenodo or official URL). Lists deliverables that are missing from the collection, with their links.
- **Returns:** one source list per page.

### Writer {#writer}

- **Reads:** the source lists, the recipe, `AGENTS.md`, the neighbouring pages, chapter 11 and the [open questions](/appendix/open-questions).
- **Does:** drafts the pages. Follows the writing rules in `AGENTS.md`: front matter, *In short* box, `<GovRef>` and `<Cite>`, glossary and acronym links, interfaces first, the target state only (decision D-039), diagrams in draw.io, an entry for each open question, risk or piece of technical debt. Summarises sources in its own words. Sets `owner` to the person responsible for the page, never to an agent. Runs `npm run check` and `npm run build`.
- **Returns:** the drafted pages, and an answer to each finding.

### Architecture reviewer {#architecture-reviewer}

- **Reads, before reviewing:** for each page, the arc42 documentation of its section in full: *Content*, *Motivation* and *Form* at `https://docs.arc42.org/section-N/`, and every tip that section links. Also the arc42 FAQ entries for the section (`https://faq.arc42.org`: category C covers sections 1 to 12, J large systems, K customisation), and the *Fit with arc42* table of agreed departures in the [recipes](/handbook/recipes). A plain-text copy of the arc42 documentation and FAQ is in the source collection. The reviewer doesn't judge arc42 fit from memory.
- **Checks:** the general checklist of the [review checklists](/handbook/review-checklists), with most weight on: *fits arc42* (the recipe and the arc42 documentation for the section), *interfaces first*, *consistent* with neighbouring pages, approved pages and ADRs, *both axes covered* (types of use and types of dataset), *diagrams*, and the implementer checklist for chapters 5 to 8.
- **Fit with arc42, section by section:** the page gives what arc42 asks for its section, in the form it suggests, or the departure is agreed in the recipes or explained in the pull request (decision D-024). For example: 1.2 names the top three to five quality goals; 3.1 shows every communication partner with its inputs and outputs; 5 describes each white box with an overview diagram, the reason for the decomposition and its building blocks; 10 has a quality tree and measurable scenarios. Every arc42 finding names the section and the tip or FAQ entry it rests on (for example "arc42 3.1, tip 3-5" or "FAQ C-3-3").

### Governance reviewer {#governance-reviewer}

- **Checks:** every claim that rests on the governance matches the section cited; `governance_refs` lists every section the page implements; governance definitions are used word for word; points the governance leaves open are recorded as open questions and not presented as settled; quotes are short and attributed; the governance is cited by section, never by page.

### Legal specialist {#legal-specialist}

- **Checks:** the legal expert checklist. Also: the EHDS, the GDPR and NIS2 are cited correctly; the HealthData@EU implementing act is cited as a draft; tasks that the law gives to Member States or to health data access bodies are not given to another actor.

### DPO specialist {#dpo-specialist}

- **Checks:** the data protection officer checklist.

### Security specialist {#security-specialist}

- **Checks:** the security advisor checklist.

### ELSI specialist {#elsi-specialist}

- **Checks:** the ELSI specialist checklist.

### Reader test {#reader-test}

- **Reads:** only the rendered page, with no other context.
- **Checks:** whether a reader from a ministry or a DPO office understands the *In short* box and can answer the page's key questions; sentences that are too long or too technical; terms and acronyms used before they are explained.

## Findings

Every role returns its findings in the same form, one per line:

| Field | Content |
|---|---|
| Where | Page and line, or section heading |
| What | The problem, in one sentence |
| Rule | The checklist item, `AGENTS.md` rule or decision it breaks, or the source it contradicts |
| Severity | **Must fix** or **nice to have** |
| Suggestion | Concrete wording, where possible |

A role that finds nothing says so.

## Rules for AI-assisted drafting

- A person is the `owner` of every page and answers for it. Only human reviewers approve a page: they approve the page's pull request after its close-out commit (decisions D-040, D-042).
- Every claim is traceable to a cited source. An agent that can't find a source for a claim marks it as an open point instead of guessing.
- The source collection is kept outside the repository. Pages cite the public record (Zenodo or official URL), never a local file. Drafts and internal documents in the collection are background only, unless the taskforce agrees to cite them.
- Sources are summarised in our own words. Only definitions and short passages are quoted, with attribution.
