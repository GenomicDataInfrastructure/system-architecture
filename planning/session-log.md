# Session log

Newest first. Keep each entry to a few lines: what was done, what is next, where things are.

## 2026-12-26 — Second pass before the Word review, and a last look at the files (B. Pacheco with Claude)
- Asked by the architecture lead: no texts between the tables of 1.1; a text that implements the governance, without "we" and "ours"; Word files that run on, without the line in italics under the titles; a proposed target for each quality scenario that had none. Decided D-057, D-058 (#324) and D-059 (#252). The changes are on #250 to #253 and #323.
- New: the register of assumptions (`src/data/assumptions.yaml`, 26 entries), on the appendix page *Open questions and assumptions*. Requirements and scenarios name the assumptions that they rest on.
- The proposed targets: 163 scenarios, 40 of the values shared (*Common targets* on the page of the scenarios). The taskforce validates them.
- The Word files were read as Word draws them, all 373 pages, before they go to the reviewers. Nothing had to stop them. The corrections are in this pull request (builder, glossary, the meaning of QM) and on #250 to #253 and #323.
- The review comments of 24 December on #252 and #253 are answered. New open question: whether the EHDS replaces further national conditions (`national-conditions-ehds`, on #253).
- In the afternoon, new 2.1: it lists only what a legal act requires, or a draft act would require (D-061, #253). What the governance asks for is in 2.2 and 2.3 (#253, #323). New open questions for legal experts: whether the decisions that set up the Genome EDIC can be a legal basis, whether the EHDS duties cover data held only for the framework, and whether the Genome EDIC is a Union body. New assumption: an excluded health data user gets no access approval from the Genome EDIC.
- `main` with #325 is in all open pull requests. The lists of changes on #323 are complete: every change of 1.3, 2.2 and 3.1 since their approval.
- In the evening, asked by the architecture lead: page 2.2 *Governance principles* is gone (D-062, #253). A check of its 45 parts found that few were exact repeats, but that most were organisational or technical constraints. They are now in 2.2 *Organisational constraints* (was 2.3) and 2.3 *Technical constraints* (was 2.4, empty until now), and the chapter overview has a table of the eight principles. Checked by agents in the review roles, part by part, against the governance. The approved text of 2.2 goes with #253; #323 no longer changes it.
- Reviewers of the new 2.3 to confirm: Rob Hooft and Dylan Spalding, who reviewed the old 2.2.
- Next: the reviewers get the Word files; the taskforce looks at the proposed targets; somebody has to be named for the assumptions; legal experts for 2.1 and the open legal questions.

## 2026-12-25 — Shorter chapters 1, 2, 3 and 10; the analysis of chapter 2 in an appendix (B. Pacheco with Claude)
- Asked by the architecture lead, before the Word review of the draft opens: less duplication, complexity and length, also on approved pages, and the longer legal and organisational analysis of chapter 2 in an appendix. Decided D-056; D-053 changed (one table on 1.2, three scenarios for each goal in chapter 10).
- The chapters went from 43,800 to 29,200 words, 2.1 from 11,400 to 5,300. Each rule has one home, and the other pages point to it: who decides on access is on 3.1, pooling on 2.2, audit and certification on 2.3, the procedure for healthcare reuse on 1.1. Chapters 11 and 12 did not change.
- Checked by agents in the review roles: governance, legal, data protection, architecture with the tips of arc42, and two reader tests. The corrections of content are in the descriptions of the pull requests.
- In #250, #251, #252, #253 and #256, and in a new pull request for the approved pages 1.3, 2.2 and 3.1, which are in review again.
- Next: build the Word files again, with the new pull request and the new appendix page. Pages grew most in review rounds, when explanations went into the rows; think about a limit of words per page in `npm run check`.

## 2026-12-24 — Word files for a review, built from one branch (B. Pacheco with Claude)
- Asked by the architecture lead: the system architecture as a Word file with the contents of the website, and the appendices as files of their own, for reviewers who don't use GitHub. They hold the open pull requests that are ready (#250, #251, #252, #253, #256). The builder takes the branch that is checked out, and is part of the code. Decided D-055 (refines D-028).
- New: `npm run review-docx`. The files hold the architecture only; the instructions for the reviewers go into the message that the lead sends with them. No new dependency.
- The look: a first version had its own page, fonts, colours and cover. Now `npm run review-docx` fills in the current GDI deliverable template, given by the architecture lead on 24 December; the version of October is gone. `npm run export-docx` takes its page, header, footer, fonts and styles, and still draws its own cover and log of changes. Rows of the cover without a value (work package, lead beneficiary, delivery dates, partners) are left out until the lead gives them.
- Checked on a merge of the five pull requests: the headings equal the website's menu and its lists of sections, line by line, and the contents show the first two levels; every page, requirement, scenario, open question and risk was compared word by word with its source; all links have a target; the files are valid against the Word schemas. Not checked yet: the files in Word itself.
- Next: the architecture lead sends the files to the reviewers. When #252 is merged, decide whether `npm run export-docx` is still needed.

## 2026-12-24 — Links to open questions come out of the pages (B. Pacheco with Claude)
- Asked by the architecture lead: do the second step of D-054 now, because the Word review of the draft has not opened yet.
- The links to open questions are gone from the pages on `main`, except 8.12, whose new text is in #249. The pages say in words what is open. The box at the top of each page lists the same entries as before (compared for all 79 pages).
- One box per point, on the page that owns the answer (D-048, D-054): the box on 1.3 and the one in the glossary are gone, 2.2 keeps 10 points and 3.1 keeps 6. The other points are boxed on the pages that own them, in the open pull requests: 2.1, 2.3, 4, 8.2 and 8.12. On 3.1, two bullets in the box *Risks* were open questions, not risks; they are out of that box.
- `npm run check` now warns about each link to an open question.
- Next: merge `main` into the open pull requests, and take the links out of their pages in the same go.

## 2026-12-24 — Open questions in an appendix; open questions, risks and technical debt as data (B. Pacheco with Claude)
- Asked by the architecture lead: move the open questions to an appendix page, keep risks and technical debt in chapter 11, and keep all three as data files. Decided D-054 (refines D-023 and D-048).
- Moved without a change of words: 60 open questions (22 in the governance, 24 in the architecture, 14 dependencies) and 6 risks, compared entry by entry with the old page, in the source and on the built site. No technical debt is recorded yet; its file and its format are ready.
- Each entry now lists the pages it could affect. The first lists come from what the pages said: their links to chapter 11 and their `open_points`. No page names 26 of the open questions and 3 of the risks yet; `npm run check` lists them. Some get their pages with the open pull requests of wave 2.
- Old addresses (`/risks#…`) still work, on pages, in the data files and in GitHub issues: chapter 11 sends the reader on to the question. 71 links to open questions are still on 12 pages; they come out page by page after the Word review of the draft (comments until 15 January 2027).
- Next: merge `main` into the open pull requests. Six of them (#249, #251, #252, #253, #257, #259) change chapter 11 in the old format. A script carries their entries into the data files (`exports/open-questions-1224/update-branches.sh`, not committed); in a rehearsal, all ten pass the check and the build.
- Next: the architecture lead goes through the entries without a page and adds the pages they could affect.

## 2026-12-18 — Review round 2 of #251, #252 and #253: every claim checked against its source (B. Pacheco with Claude)
- Asked by the architecture lead: validate every claim against an official source, fix gaps, add missing requirements, quality goals and constraints. Sources: the governance (2025-12), EHDS, GDPR, NIS2, Decision (EU) 2022/2481, ISO/IEC TS 27560 (the architecture lead's copy), TEHDAS2 D4.2 and the other TEHDAS2 guidelines, B1MG, B1MG+ and GDI deliverables, other EU acts.
- How: 75 first-pass reviewers (rows, scenarios and page claims; gap analyses per source); a second reviewer per batch tried to refute each finding (350 confirmed, 29 refuted); consolidation and application; an independent check of every change (73 problems, 70 fixed). Rules for the round: standards and guidelines that bind nobody never give a "shall"; DPbDD, inventory and governance v2.0 material stays held back; no row splits; drafts cited as drafts.
- #251: 151 rows corrected, 41 new rows, REQ-US-54 and REQ-IN-46 retired; page 1.1 in line with the data file. #252: 89 scenarios corrected, QS-176 to QS-216 added, no new goal. #253 (`main` merged in first): 2.1 19 rows corrected and 32 added; 2.3 corrected, with two new sections.
- 38 new sources registered, the same block on all three branches so `sources.json` merges cleanly. Two new Commission drafts confirmed on Have your say: the SPE act (Art. 73(5), Ares(2026)10903532, feedback until 21 December 2026) and the templates act (Art. 70, Ares(2026)9764418).
- 16 new chapter 11 entries, tracked in #293 to #308. Merging the three pull requests: chapter 11 conflicts (different new entries side by side); keep both sides.
- Decisions for the architecture lead, and sources not available to the review (paid ISO standards, FitSM, the NIST document of V.1.3, Genome EDIC documents not adopted yet), are in the round 2 comment on each pull request.
- Pushes went over HTTPS with the `gh` login.
- Next: the architecture lead decides the round 2 items on each pull request; then the human review round of wave 2.

## 2026-12-17 — Complete list of requirements, quality goals and scenarios; requirements as data (B. Pacheco with Claude)
- Requirements analysis for #267 finished (analysis files in `exports/requirements-analysis/`, not committed). The pages rest on the published governance (2025-12) and the EHDS only. The candidates from governance v2.0 (pre-approval), the DPbDD infrastructure requirements and the information inventory wait for the architecture lead's review of `new-candidates-v2-dpbdd-inventory.csv`.
- Decided D-050 (grouping of the complete list: lifecycle phase first, chapter 6 steps as sub-headings, new prefix REQ-GN, EHDS rows by trigger condition; the prefix fixes the top-level heading) and D-051 (requirements and quality scenarios kept as data in `src/data/requirements.yaml` and `src/data/quality-scenarios.yaml`, shown with `<Requirements>`, `<QualityTree>` and `<QualityScenarios>`, validated by `npm run check`, written out by the Word export).
- The 55 findings on the 1.1 rows were checked against the sources: 36 hold in full or in part, 18 were refuted. Posted on #251 for its reviewers; 1.1 itself is unchanged.
- Chapter 11: 18 new entries (#269 to #286), 7 entries extended (comments on #95, #99, #100, #102, #103, #106, #155; #100 and #102 renamed). New sources: Implementing Regulation (EU) 2026/2098 (HealthDCAT-AP), the TEHDAS2 draft guideline on research outcomes, the draft act on the data quality and utility label.
- Pages, each in its own draft pull request: the Requirements page (356 rows, 35 retired IDs; stacked on #251, with the groundwork merged in); 1.2 rewritten with five goals (into #252); chapter 4 renumbered to the new goal IDs (into #257); chapter 10 drafted with 154 scenarios and 21 retired numbers (stacked on the groundwork; no owner yet). Chapter 10 moves from wave 6 to wave 2, with 1.2 (architecture lead).
- How: workflows of agents drafted, checked against the sources, reviewed (code, decisions, architecture, security and DPO, reader test, consistency) and fixed. The governance-reviewer role runs on Fable 5.2, which hit its usage limit; the checks ran on Opus 5.5 with the same prompts.
- Next: the architecture lead reviews the candidate rows and scenarios from the new documents, and validates the licence of the DPbDD documents and the inventory (#285); reviewers decide the #251 findings; after #251 is merged, 1.1 shows its rows from the data file (`<Requirements ids=… columns="short">`); an owner for chapter 10; report to the governance authors that the EHDS relevance text of VI.4.1 breaks off mid-sentence.

## 2026-12-15 — Wave 2: groundwork, decisions applied, split into page pull requests (B. Pacheco with Claude)
- `main` merged into `wave-2` twice (wave 1 as approved, then the groundwork). Groundwork #248 merged: chapter 11 entries #146 to #149 and `adr-review-flow`, 16 candidate sources, acronyms, recipe ID schemes, ADR template. `architecture-adoption` stays retired (#113).
- D-036 to D-039 and "no decision numbers" applied to all 12 wave 2 pages on `wave-2` (`5782938b`): responsible parties, no 3.3, chapter-level links, ADR links → chapter 11 entries, no "what GDI already delivers"; 2.1 "The Genome EDIC today" → "When the Genome EDIC is operational"; chapter 4 keeps its step strategy (chapter 11 `genome-edic-operational` refers to it). Check and build pass.
- Found on the way: 8.12 no longer puts the SPE "in the Member Country" (II.1 doesn't say it); row 2 of the 8.2 agreements table reworded.
- Split prepared: 12 page branches from `main` (`page-1-introduction` … `page-adr-0001`), each building on its own. To make that possible, eight links to sections of other wave 2 pages point to the page for now: 1.1 → chapter 1 `#what-is-outside-the-governance`; 8.1 → chapter 4 `#data-protection-by-design-and-by-default` and 8.2 `#joint-controllership`; 8.12 → 8.2 `#joint-controllership` (3×) and `#the-chain-of-agreements`; 8.2 → 8.1 `#the-defaults` and `#support-for-data-protection-impact-assessments`.
- Page pull requests opened as drafts: #249 (8.12), #250 (1), #251 (1.1), #252 (1.2), #253 (2), #254 (2.1), #255 (2.3), #256 (3), #257 (4), #258 (8.1), #259 (8.2), #260 (ADR-0001).
- Decided D-048 (refines D-023): open points are boxed only on the page that owns the answer; each page lists the chapter 11 entries it depends on in `open_points` (shown in the metadata box; chapter 11 ends with a generated table of pages per entry); `npm run check` warns on unlisted links and on a point boxed on more than one page. Groundwork merged in #261; applied to the wave 2 page branches (chapter 4 from 9 boxes to 3; 1.1, 1.2 and 8.1 have none left). The approved wave 1 pages (1.3, 2.2, 3.1, glossary) give warnings until they are next edited.
- #150 closed with pointers to the page pull requests; #211 done. `wave-2` is kept for reference. Pushes over SSH (port 22) timed out on 15 December; they went over HTTPS with the `gh` login.
- Pre-review fixes, each checked by the governance reviewer and, for 2.1 and 2.3, the legal reviewer (on Opus 5.5: the role files name Fable 5.2, which needs usage credits):
  - #263 merged: D-046 recorded (it was committed on `session-log-1210`, `8caa435a`, after #242 was merged, so it and its constraints recipe never reached `main`); two facts removed under D-039 moved to chapter 11 (`accreditation`, `gdi-ms13`; `genome-edic-operational`, `gdi-d4.4`); `MVP` removed from `acronyms.json`.
  - 8.12 (#249): the Genome EDIC CC decides for 1+MG cohort datasets (VII.5.5, VII.4.7); externally governed datasets are listed in the catalogue (VII.2.1, III) and handled in the SPE like the User's own data (VIII.3.1); chapter 11 `external-inclusion-criteria` no longer says the listing is the Genome EDIC CC's decision.
  - 8.2 (#259): the 1+MG IT infrastructure provider is one role at central, national or local level (III); as 1+MG Data Host a processor (VI.4.6); its other roles are open.
  - 4 (#257): Kjell Petersen's points: no order between 1+MG compliant and 1+MG cohort datasets; a Member Country may start with externally governed datasets only (VII.2.1, II.4, III).
  - 2.1 (#254) and 2.3 (#255): D-046 applied. The legal review corrected four rows of 2.1 that stated duties the articles don't impose (Art. 89, Art. 19, HealthData@EU and the public catalogue only for an authorised participant) and the NIS2 scope (Art. 6(35)).
- Before review round 1, also done: the 8.2 agreement diagram names the responsible parties (#259, `7b56f2a6`); the HealthData@EU implementing act (Art. 75(12)) is confirmed still a draft (architecture lead); the text that D-046 moved out of 2.1 and 2.3 is noted on the issues of the pages that will hold it: #15 (5), #18 (5.1.2), #23 (5.2.1), #26 (5.2.4), #34 (6.5), #47 (6.3.7), #51 (7.2), #56 (8.3), #64 (8.11).
- After a restart, SSH to GitHub fails (key not loaded); pushes go over HTTPS with the `gh` login.
- Next: open the human review round of wave 2 per page (review tasks, D-043). Still to do:
  - Put the section anchors above back, once the pages they point to are merged.
  - Rename the chapter 5 page issues that still say "scope" (#16 5.1, #22 5.2, #81 5.3), as D-036 asked.

## 2026-12-12 — Wave 1 closed out: 1.3, 2.2, 3.1 and the glossary approved (B. Pacheco with Claude)
- D-046 recorded (#242): chapter 2 states constraints only; the constraints recipe in the handbook follows it.
- #133 (wave 1) merged into `main` on 11 December, after all 167 review threads were resolved. The split into page pull requests (#202) was no longer needed and is closed; wave 2 (#150) now targets `main`; the `wave-1` branch is deleted.
- Close-outs (D-040, D-042), each setting `status: approved` and `last_reviewed` and adding the page to `CONTRIBUTORS.md` (created in #243): 1.3 (#243) and 2.2 (#244) merged on 11 December, 3.1 (#245) on 12 December; the glossary (#246) is open, waiting for Griet De Clercq and Daniel Ciurea (#220, #221).
- D-047 (in #246): 3.1 and the glossary close without a review round 3; the glossary is then updated along the way, like chapter 11. The round 3 review tasks #217 to #221 became approval tasks.
- #243, #244 and #245 were merged without reviewer approvals on GitHub and without `Co-authored-by:` lines, so the approval and credit that D-040 asks for are not recorded in Git; `CONTRIBUTORS.md` lists the reviewers. Review tasks #212 to #219 were closed by the merges.
- Next: record how the reviewers of 1.3, 2.2 and 3.1 approved (comment on each pull request, or approval by e-mail as D-040 allows); merge #246 with its `Co-authored-by:` lines; wave 2 (#150) and its page pull requests (#211).

## 2026-12-10 — 2.2: all 51 round 3 comments answered (B. Pacheco with Claude)
- All 51 open round 3 comments on 2.2 (Rob Hooft, Dylan Spalding) decided one by one in seven batches, and answered in five pull requests into `wave-1`: #234 (items 1–22, 51), #236 (23–29, 34, 35, and the architecture lead's review of #234), #237 (30–33, 36), #238 (37–43), #241 (44–50). Every thread has a reply with its commit and is resolved; no 2.2 thread on #133 is open. Decisions per item in `~/Documents/gdi-system-architecture/reviews/wave1-round3/22-open-comments.md`.
- How: each batch was drafted, then checked against the governance (2025-12) by the governance reviewer role before the architecture lead decided. Fable 5.2 needs usage credits, so the checks ran on Opus 5.5, high effort; the role files still name Fable (D-026). The checks caught errors in the drafts and in text no reviewer had raised (for example the audit actor in *Implementation freedom*, "Fair access", "temporary and for research only").
- Editorial rule agreed for 2.2 ("constraint-only"): arc42 chapter 2 states what the design must respect, with its governance source; mechanisms and the architecture's own rules move to chapters 4 to 8, noted on their page issues (#14, #38, #39, #42, #54, #55, #56, #58). Not yet written down as a decision.
- Departure from D-041: themes that edit the same lines went as several commits in one pull request, said in each PR. *What the principles cost* moved to chapter 4 (wave 2); its text is on #14. The *Interfaces first* bullet left 2.2 (it is D-020, not governance).
- Chapter 11: new entries `implementation-rules` (#229), `yearly-access-confirmation` (#230), `stable-dataset-term` (#231), `penalties` (#232), risk `revocation-sharing` (#233), `national-extra-requirements` (#235), `output-control-actor` (#239), `hdab-linkage-risk` (#240), `spe-in-another-country` (#228); `enriched-data-return` corrected (recipient: the Genome EDIC or the 1+MG Data Holders); `accreditation`, `catalogue-metadata`, `national-readiness` and `spe-imports` extended. New sources `tehdas2-d7.4` and `eosc-entrust-ehds-workshop`.
- Commits are signed with a smart card that forces a PIN per signature; the agent can't show the PIN prompt, so the architecture lead commits staged changes from a prepared message file.
- Next: record the constraint-only rule as a decision (and whether checks may run on Opus while Fable needs credits); split wave 1 into one pull request per page (#202), close out 2.2 (#204) and 1.3 (#203); open round 3 on 3.1 (#205) and the glossary (#206); wave 4 builds `output-control-actor` on the chapter 11 entry, not a second one.

## 2026-12-02 — Taskforce meeting: one pull request per page, review tasks, last wave 1 comments (B. Pacheco with Claude)
- Taskforce meeting of 2 December: 1.3 and 2.2 accepted with minor issues; one pull request per page, wave 1 included (D-042); one review task per reviewer, per page, per round, a sub-issue of the page issue (D-043); the January meeting is postponed to the date of the postponed Pillar II meeting, still to be set, and the taskforce reports at the Pillar II meeting (D-044). Recorded in #222; minutes in the rolling minutes (`~/Documents/gdi-system-architecture/meetings/`).
- Task backlog: view 4 of the taskforce board shows open action points and review tasks. Meeting tasks #200 to #211; review tasks #212 to #221 (1.3 and 2.2 approval, 3.1 and glossary round 3). Rose Pasigna's editorial pass merged into `wave-1` (#199).
- Last open comments on #133 (79, 25 November to 2 December): 1.3 answered (#223, Rob Hooft's 13), glossary answered (#224, Griet De Clercq's and Daniel Ciurea's 15), 2.2: 20 agreed changes in draft #226, under a governance check; the other 31 are with the architecture lead, one by one, with their governance references (`~/Documents/gdi-system-architecture/reviews/wave1-round3/`). 48 threads answered in round 2 were resolved.
- Governance links open the site's own pdf.js viewer at the section heading, also with Adobe's Acrobat extension, which drops `#page` (D-045, #225; closes #208).
- Next: governance check of #226, then merge and thread replies; the 31 remaining 2.2 comments; only then split wave 1 and wave 2 into page pull requests (#202, #211 on hold), close out 1.3 and 2.2, and open round 3 on 3.1 and its glossary entries.

## 2026-11-23 — Wave 1 review round 2 answered, theme by theme (B. Pacheco with Claude)
- Round 2 on #133 closed on 13 November with five reviewers (Griet De Clercq, Daniel Ciurea, Kjell Petersen, Dylan Spalding, Rob Hooft): 88 comments. Juan Arenas, Johan Viklund, Jack Broeren and Jacek Lebioda did not answer; each page now lists the reviewers who commented, and 2.2 (Rob Hooft, Dylan Spalding) and the glossary (Griet De Clercq, Daniel Ciurea) got new reviewers.
- How we worked: one theme at a time, each as a draft pull request into `wave-1` with the comments it answers quoted and linked (#177, #179, #182, #183, #184, #185, #187, #189, #190, #191, #193, #194, #195, #196); one signed commit per theme, no fix-up commits, merge commits only; after each merge, a reply in every thread with its commit. Site fixes (anchors under the navbar, PDF page in governance tooltips) went to `main` (#188). Work list and drafts in `~/Documents/gdi-system-architecture/reviews/wave1-round2/`.
- Decided on `main`: D-036 responsible parties instead of scopes, with renamed pages and diagrams (#176); D-037 page 3.3 folds into 3.1 (#178); D-038 cross-references: terms to the glossary, claims to sources, other parts by chapter, no links to ADRs, with a check warning (#186); D-039 the target state only (#192). D-034 finished on `wave-1`: ADR-0002 to ADR-0008 removed, ADR-0004 to ADR-0008 now chapter 11 open questions (#152 to #156). New open point `external-only-projects` (#181); `architecture-adoption` retired (#113 closed). Architecture pages no longer cite documentation decisions.
- Closing comment with every comment and its outcome posted on #133; follow-up list for wave 2 posted on #150.
- Next: open round 3 on the new `wave-1` version (Word export for reviewers without GitHub); wave 2 applies D-036 to D-039 and takes over chapter 4 and 8.12 content; Daniel Ciurea to confirm whether his Chrome opens PDFs in an external viewer.

## 2026-11-04 — Architecture taskforce action points (B. Pacheco with Claude)
- Decided D-033 (react to review feedback only after the review date; wave 1 round 2 now closes 13 November) and D-034 (open questions and risks first; ADRs only when the architecture changes; own ADR review flow, to be defined).
- Done: Troels Rasmussen and Regina Becker removed as reviewers in #133 and #150; Daniel Ciurea (`daniel-ciurea`) and Aleš Čep (`AlesCUMSI`) added to the review tables; ADR-0009 and ADR-0010 withdrawn in #150 (content to 8.2); ADR-0001 rewritten; handbook note on finding what changed since a review on GitHub.
- Next: after 13 November, withdraw ADR-0002 and ADR-0003 in #133 (content to chapter 11, 1.1, 8.12, chapter 4) and turn ADR-0004 to ADR-0008 into chapter 11 open questions; name Security, ELSI and Legal reviewers; define the ADR review flow.

## 2026-10-27 — AI-assisted drafting set up; wave 1 through its first agent review round (B. Pacheco with Claude)
- Decided D-026: agents draft and review wave by wave; people own and approve. Handbook page *Drafting and review roles* (source librarian, writer, architecture and governance reviewers, legal, DPO, security and ELSI specialists, reader test; one findings format); thin wrappers in `.claude/agents/`. Models: Claude Opus 5.5, high effort; Claude Fable 5.1, high effort, for the governance reviewer and the legal specialist. Merged in #132.
- Source collection kept outside the repository (`~/Documents/gdi-system-architecture/sources/`, on the architecture lead's machine): GDI, B1MG, B1MG+, TEHDAS and TEHDAS2, HealthData@EU pilot, EOSC-ENTRUST deliverables; HealthData@EU Central Platform and Infrastructure documentation (Release 8); the EHDS regulation. Index `deliverables.md` with each Zenodo or Publications Office link; plain-text copies for searching. TEHDAS2 deliverables are published on tehdas.eu with Zenodo DOIs; EOSC-ENTRUST's also on CORDIS. Pages cite public records only.
- The six wave 1 pull requests (#84, #110, #92, #114, #117, #118) are combined into #133 (one signed merge of their branches, so they will show as merged) and closed with a pointer to it.
- Round 1 on #133: seven agent reviews, consolidated into 129 items (54 must fix); the architecture lead answered eight questions (system boundary on 3.1 includes the bodies that run it; joint controllership an open point; ADR-0002 split, new ADR-0003 *Build the system in steps*; step 1 lasts until the Genome EDIC is operational; identity link a national choice; legal terms in the glossary; 2.2 keeps its design rules; compliant before cohort kept). The writer session fixed 118 items and recorded 11 as open points; eight new chapter 11 entries tracked in #134 to #141. Fifteen findings for later pages posted on their page issues. Summary comment on #133; `main` (with #130) merged into `wave-1`.
- Next: human reviewers for #133 (review checklists; comments go to the writer for round 2); name the owner of the risk `#gdi-end-gap`; then wave 2.

## 2026-10-01 — Previews live; open pull requests brought up to date (B. Pacheco with Claude)
- #124 (D-025) and #126 merged; the Pages source is switched to the `gh-pages` branch. The site and every `pr-<number>/` preview are served from it: `https://genomicdatainfrastructure.github.io/system-architecture/` and `…/pr-<number>/`.
- Lessons from the switch, for the record: the first switch was saved with branch `main`, which served a Jekyll rendering of the repository for a few minutes; it was set right with `gh api -X PUT repos/…/pages -f build_type=legacy -f 'source[branch]=gh-pages' -f 'source[path]=/'`, and a build had to be requested (`gh api -X POST repos/…/pages/builds`) because the switch alone started none. Previews come from pushes: closing and reopening a pull request started no run.
- #126: `.nojekyll` is now created by the production deploy only (`touch build/.nojekyll`), not from `static/`, because the deploy action never deletes it and the folder of a closed pull request survived as an empty `pr-124/.nojekyll`. That leftover was removed by hand from `gh-pages`.
- The six open page branches (#84, #92, #110, #114, #117, #118) merged `main` (a merge, not a rebase: shared branches, signed commits). Only #118 conflicted, in chapter 11 (`genome-edic-operational`): main's GDI D3.4 citation kept, together with the branch's link to the ADR's *Implementation in steps*. #110 also closed a merge of 3.3 into 3.1 that had been left uncommitted in the primary checkout, then merged the updated 3.3. All six have a passing *Check* run, a preview comment and a live preview.
- Next: reviewers for the six branches at the kick-off (they can now read each page in its preview); legal review of the VI.1.3 reading in #118.

## 2026-10-01 — Reader test of the seven open pages against the published governance; fixes applied (B. Pacheco with Claude)
- Fact check of 8.12, ADR-0002, 12 Glossary, 1.3, 3.1, 2.2 and 3.3 against the full D2.4 (body and annex, version 2025-12), role-playing legal expert, DPO, implementer, security advisor, ELSI specialist and policy maker. Findings and fixes are posted on each page issue (#88, #83, #69, #13, #11, #7, #4). The main ones:
  - **VI.1.3** already gives the Member Country the national strategy for downstream disclosure and the nomination of 1+MG Data Holders: the basis of ADR-0002 option B1. What stays open (#85) is the level of the choice and whether a country may nominate no 1+MG Data Holder.
  - The vote on national responsibility is in the **D2.4 body, section 3** (Pillar I GOV group); the annex refers to it (VII.2.1) and says Pillar I voted on an earlier version (II.1). Pages cite D2.4 for it, D3.4 only for the May 2025 date and the interim framing.
  - Healthcare reuse has **no formal access decision** per request (VII.5.4, VII.5.5): the "who decides" tables are marked research, policy development and QM, with a healthcare reuse row.
  - "With whom the application is shared" is published for **both** 1+MG types (VI.4.4, VI.4.5); the inclusion phase differs per type (controller VI.2.2; data held legally by the Data Holder VI.4.5 or the Genome EDIC III).
  - V.1.3: external audit **and/or** certification; 2.2 required both.
  - The 1+MG IT infrastructure provider works for the European or the national scope (glossary, 3.3, 1.3 aligned with the 3.3 diagram).
  - GDI ends in March 2027 (ADR-0002 said 2026).
- #123 merged: chapter 11 (`dataset-type-choice` rewritten on VI.1.3; `genome-edic-operational` moved there from #118) and 8.12. All six draft branches (#84, #92, #110, #114, #117, #118) got their fixes in one signed commit each, merged `main`, and link the new entry where they depend on the GDI step plan. The branch PR descriptions carry a "Reader test 2026-10-01" section.
- GDI D3.4 (dropped into `~/Downloads` during the session) confirms the claims cited to it: the May 2025 member-state vote for decentralised controllership as an interim governance until genomics is shared through the EHDS (section 4.3); the Genome EDIC can't be assumed before GDI ends (section 1); Genome of Europe data for the Genome of Europe consortium (sections 4.3, 4.8); allele frequencies and metadata search without an access decision (sections 4.1.2, 4.8). Two nuances recorded on the pages: D3.4 frames the Genome of Europe data as primary use under that project's own legal basis (the architecture reads them as externally governed datasets), and it expects the project to end about a year after late 2025; the pages say March 2027 (architecture lead). Section numbers added in prose next to each `<Cite id="gdi-d3.4" />`; `gdi-d3.4` set to `published` in `sources.json`.
- Next:
  - reviewers for the six branches at the kick-off; legal review of the VI.1.3 reading in #118;
  - per-PR site previews for reviewers (suggested; GitHub Pages serves one site, so previews go into per-PR subfolders of the `gh-pages` branch, or a preview service). Done the same day: D-025, entry above.

## 2026-10-01 — Pull request previews (B. Pacheco with Claude)
- Decided D-025: every pull request gets a rendered preview of the whole site at `…/system-architecture/pr-<number>/`, on the `gh-pages` branch next to the published site; Netlify / Cloudflare Pages documented as the alternative.
- Done: `.github/workflows/preview.yml` (build with `PR_NUMBER`, publish to `pr-<number>/`, one comment per pull request, folder removed on close); `deploy.yml` now publishes `main` to the root of `gh-pages` and keeps the `pr-*` folders; `docusaurus.config.ts` derives `baseUrl`, `noIndex` and a preview banner from `PR_NUMBER`. Checked locally: `PR_NUMBER=999 npm run build` passes with `onBrokenLinks`/`onBrokenAnchors: 'throw'`, and every asset and page link is under `/system-architecture/pr-999/` (`<Diagram>` uses `useBaseUrl`). CONTRIBUTING ("Previews and publication"), choreography steps 6 and 9, plan and changelog updated.
- Next, once this is merged (in this order): wait for the *Deploy to GitHub Pages* run to create the `gh-pages` branch; in *Settings > Pages* switch the source to *Deploy from a branch*, `gh-pages`, `/ (root)`; check the site and open a test pull request to see its preview comment. Until the switch, the published site is simply not updated. Done the same day: entry above.

## 2026-09-28 — 3.3 and 2.2 re-checked against the glossary, ADR-0002 and 1.3 (B. Pacheco with Claude)
- 3.3 *Scopes* (#13, draft PR #84): the Member Country chooses between the two 1+MG types, and the level of the choice is still to be confirmed (as in ADR-0002); flag what GDI delivers (D-006, cites `gdi-d3.4`). The glossary already follows 3.3.
- 2.2 *Governance principles* (#7, draft PR #92): Users start from the 1+MG User Portal whatever the type of dataset; for externally governed datasets the portal sends them to the dataset's own procedure (VII.3.1, as in ADR-0002).
- D-022 checked on all wave 1 branches: the types of dataset link to 8.12. Fixed in 2.2 and in 3.1 (#110), which linked "externally governed datasets" to the glossary.
- #84 and #92 merge cleanly with `main` and with every other open wave 1 PR. Both patches were checked with `npm run check` and `npm run build` before committing. No new reader tests: a few sentences changed.
- #13 and #7 now have steps 1 and 3–8 ticked: all six wave 1 pages (#4, #7, #11, #13, #69, #83) are at the same point, waiting for reviewers.
- Next:
  - the kick-off: reviewers for all six pages, and the `needs-…` labels for #4, #7 and #11 (#13 has `needs-legal`, #83 has `needs-legal` and `needs-dpo`);
  - the open questions in #117 and #118;
  - after #84 is merged, retarget #110 to `main`.

## 2026-09-28 — 3.1 re-checked against the glossary, ADR-0002 and 1.3 (B. Pacheco with Claude)
- #121 merged (previous session log); branch deleted.
- 3.1 *Business context* (#11, draft PR #110, still stacked on #84) already matched #114, #117 and #118. One addition, to flag what GDI delivers (D-006): until the GDI project ends, externally governed datasets are the only datasets Users can get access to through the system, for example Genome of Europe data (cites `gdi-d3.4`; ADR-0002, proposed). No new reader test: one sentence added.
- #110 merges cleanly with `main`, #92, #114, #117 and #118. #11 now has steps 1 and 3–8 ticked, like #4, #69 and #83; the re-check is posted on #11.
- Next:
  - decide which `needs-…` labels #4 and #11 get (both pages touch legal, security, DPO and ELSI duties);
  - the same re-check for 3.3 (#13, #84) and 2.2 (#7, #92);
  - reviewers for all wave 1 PRs at the kick-off, and the open questions in #117 and #118.

## 2026-09-28 — 1.3 re-checked against the glossary and ADR-0002 (B. Pacheco with Claude)
- #120 merged (previous session log); branch deleted.
- 1.3 *Stakeholders* (#4, draft PR #114) aligned with #117 and #118: the 1+MG IT infrastructure provider is "a role, in any scope" (as in D-018, 3.3 and the glossary; this settles the question the PR had left for reviewers); the GDI project gives access only to externally governed datasets until it ends, the other types follow once the Genome EDIC is operational (ADR-0002, proposed; cites `gdi-d3.4`). No new reader test: two lines changed.
- #114 merges cleanly with #84, #92, #110, #117 and #118. #4 now has steps 1 and 3–8 ticked, like #69 and #83; the re-check is posted on #4.
- Next:
  - decide which `needs-…` labels #4 gets (the page touches legal, security, DPO and ELSI duties; the PR template lists all four sign-offs);
  - reviewers for #114, #117 and #118 (with those for 3.3, 2.2 and 3.1 at the kick-off);
  - the open questions in #117 and #118 (see the entry below).

## 2026-09-28 — Glossary and ADR-0002: steps 3–8 done, reader-tested (B. Pacheco with Claude)
- #119 merged (previous session log); branch deleted. Both #69 and #83 now have steps 1 and 3–8 ticked; only reviewers (step 2), review and approval remain.
- 12 *Glossary* (#69, draft PR #117):
  - scope note, sources (no new ones) and the arc42 check (tips 12-1 to 12-6) posted on #69; comparable examples: EHDS Art. 2 (refer to the GDPR instead of redefining), the 1+MG Framework (no glossary);
  - new departure, explained in #117: no translations (arc42 tip 12-4); national names belong in the national implementation profile;
  - self-check fixes: first acronyms linked (GDI, EHDS, GDPR, ELSI, WG5; "WG" added to `acronyms.json`); *Open point* box on the accreditation of 1+MG IT infrastructure (`accreditation`, #93); link to the 3.3 diagram;
  - reader test, two runs: a note under each type of dataset says who decides on access (VII.3.1, VII.5.4, VII.5.5, added to `governance_refs`); the box covers all the details still "to be defined"; the actors not tied to one scope; "Data Access Committee" capitalised as in the governance.
- ADR-0002 (#83, draft PR #118):
  - `needs-legal` and `needs-dpo` added;
  - scope note, sources (GDI D3.4 checked: §4.4 supports one entry point for Users) and the arc42 check posted on #83; comparable examples: EGA (a DAC per dataset decides; the archive routes) and EHDS Art. 67(3) (one application, each health data access body decides for its country);
  - open departure: arc42 tip 9-9 asks for one decision per ADR; the owner's recommendation is to keep one ADR, with splitting the steps as the alternative;
  - reader test, two runs: the Decision names its three parts (which types, who chooses, when) and what is proposed or open in each; a controller row; the cohort decision made consistent (the Genome EDIC decides, the Genome EDIC CC adopts and documents); externally governed datasets outside the 1+MG request; non-member countries; the User Portal as the entry point in step 1; the order of steps 2 and 3 marked as proposed.
- Next:
  - reviewers for #117 and #118 (with those for 3.3, 2.2, 3.1 and 1.3 at the kick-off); the legal and DPO specialist review for #118;
  - decide in #118: one ADR or two; the order "1+MG compliant before 1+MG cohort"; other records of "externally governed first"; whether the GDI Pillar I vote and the member states' vote of May 2025 are the same;
  - decide in #117: "User organisation" vs "User Organisation"; "Genome EDIC General Assembly" and "1+MG Member Countries" in the quoted definitions; which undefined terms to add (key-coded identifier, 1+MG minimum dataset, 1+MG IT infrastructure, catalogue, Pillar II);
  - the architecture lead to review `gdi-d3.4`, still `candidate` in `sources.json`.

## 2026-09-28 — Glossary claimed; ADR-0002 broadened with implementation in steps (B. Pacheco with Claude)
- Before claiming the glossary: the four open wave 1 branches (1.3, 2.2, 3.1, 3.3) don't edit the glossary or `acronyms.json`, and all their glossary links and `<Acronym>` IDs resolve on `main`.
- 12 *Glossary* claimed (owner B. Pacheco, issue #69, draft PR #117): European and national scope aligned with D-018 and the 3.3 draft; intro to the architecture terms, linking to 3.3; the three types of dataset point on to 8.12; the intro explains the order of the terms. No heading changed. Questions in the PR: "User organisation" (governance) versus "User Organisation" (all other pages); "Genome EDIC General Assembly" in one definition; candidate terms (key-coded identifier, 1+MG minimum dataset).
- ADR-0002 *Who decides on access, per type of dataset* (issue #83, draft PR #118) broadened: seven situations the decision must cover; five criteria; options A1–A5 (which types the system supports) and B1–B3 (who chooses the type); decision A5 + B1. New *Implementation in steps* in the consequences: step 1 is GDI, with externally governed datasets only (Genome of Europe data) and discovery without an access decision; then 1+MG compliant, then 1+MG cohort datasets once the Genome EDIC is operational; later the EHDS. The type of dataset is part of the interfaces from step 1. Source: GDI D3.4 (§1, §4.3, §4.8), which also says the May 2025 vote on national access decisions is interim until the EHDS. Also: first mentions linked, open points #104 and #105 added to the box.
- New chapter 11 dependency `genome-edic-operational` (#116), in #118.
- Both PRs: signed commits; check, build and CI pass.
- Next:
  - reviewers for #117 and #118 (with those for 3.3, 2.2, 3.1 and 1.3 at the kick-off);
  - confirm in #118 where the "externally governed first" decision is recorded besides D3.4, the order "1+MG compliant before 1+MG cohort", and whether to split the steps into their own ADR (the ADR is now longer than one page);
  - answer the glossary questions in #117;
  - scope note, sources and reader test for #69 and #83 (steps 3–5 and 8).

## 2026-09-28 — Pages checked against arc42 (D-024); 1.3 drafted and reader-tested (B. Pacheco with Claude)
- Decided D-024 (#112 merged): every page is checked against the arc42 documentation for its section (docs.arc42.org, its tips and FAQ) at step 5 and in the self-check. The recipes now say what arc42 asks for each chapter, and list our departures: one document with scoped chapters (FAQ J-1), 1.3 contacts as roles, 3.1 split into its European and national parts (FAQ C-3-3), 3.3 added, chapter 11 as the register (open points in alphabetical order, risks and debt by priority), and glossary headings. Other departures are explained in the pull request, which now has a checkbox for it. The site credits arc42's authors and its CC BY-SA 4.0 licence (introduction, README, footer). The check found gaps only in 1.3, which was not written yet.
- Page 1.3 *Stakeholders* drafted (owner B. Pacheco, issue #4, draft PR #114). It has:
  - a table of the twelve governance actors: their role, what they expect from the architecture (derived from their duties), and where it is answered;
  - how to reach each group: the Genome EDIC CC, each 1+MG NCP, and GitHub issues for the taskforce;
  - the other stakeholders, the six kinds of readers, and who decides on the architecture.
- 1.3 was reader-tested twice, and the fixes are included:
  - the Genome EDIC CC provides the minimum requirements for the audit and certification framework (V.1.2), while the Assembly of Members adopts the policies;
  - IT infrastructure providers are audited and/or certified, and certification is required for an SPE that pools data from several countries (V.1.3);
  - missing stakeholders were added.
- New chapter 11 entry `architecture-adoption` (#113): no body adopts the architecture as a whole, and the taskforce's decision process is not set. The page also links the `accreditation` entry (#93). The reader guides for policy makers and legal experts point to 1.3. Scope note, sources and examples are on #4, with steps 1 and 4–8 ticked. The changes merge cleanly with `main`, #92 and #110. Merged branch `arc42-fit` deleted.
- Next:
  - the kick-off meeting: reviewers for 3.3 (#84), 2.2 (#92), 3.1 (#110) and 1.3 (#114); an owner for chapter 11; who adopts the architecture (#113);
  - a legal look at the licence mix raised in #112 (our content is CC BY 4.0, the arc42 structure is CC BY-SA 4.0);
  - after #84 is merged, check that #110 moves to `main`;
  - after #92 is merged, keep one link to *1+MG Data Provider* in chapter 11;
  - the only wave 1 page still without an owner is 12 Glossary (#69).

## 2026-09-27 — 2.2 and 3.1 drafted and reader-tested; chapter 11 register and its issues (B. Pacheco with Claude)
- 2026-09-25: merged branches deleted (remote and local). Page 2.2 *Governance principles* drafted (owner B. Pacheco, issue #7, draft PR #92): the eight principles of II.2 as design rules (a table of what each means and what it rules out, then one section per principle, each rule citing its governance section), and where principles pull in different directions. Scope note, sources and examples posted on #7.
- 2026-09-27: reader test run twice on 2.2; fixes committed in #92 (data stay in the country "as a rule"; pooling is a national exception the governance describes for research; every node at minimum externally audited; who does what between the Assembly of Members, the Genome EDIC CC and Working Group 3; Users may keep an older dataset version, V.2.1). The reader guides for policy makers and implementers now point to 2.2. #7 steps 1 and 4–8 ticked.
- Open points tracked in issues: #91 who decides on pooling for 1+MG compliant datasets (VIII.3.4), #93 accreditation of 1+MG IT infrastructure providers (III), #94 data and metadata models from 1+MG Working Group 3 (II.1), #95 the draft HealthData@EU implementing act. #85 (who chooses the dataset path) was already open.
- Decided D-023 (#97 merged): chapter 11 is the one register of open points and open questions (open in the governance, open in the architecture, dependencies), risks and technical debt. One entry per point with a fixed anchor (`{#id}`), in alphabetical order within its group; the pull request that raises a point adds its entry; pages link to the entry, and only the entry links to the GitHub issue. `npm run check` rejects an *Open point*, *Risk* or *Technical debt* box without a link to chapter 11 and links to missing entries, and warns on direct issue links in pages. We kept one file rather than one file per entry: conflicts are rare and easy to resolve. Chapter 11 started with 11 open points; 8.12 and ADR-0002 link to them.
- #84 and #92 rebased on `main` after #97 and switched to chapter 11 links. #92 adds its own two entries (pooling, #91; data models, #94); #84 adds none (its points already had entries). The two PRs touch different files. Merged local branches deleted; local `main` up to date.
- Issues for the eight chapter 11 entries that had none: #99 licensed healthcare professional check (VII.4.3), #100 review time for healthcare reuse (VII.4.3), #101 who informs data subjects after an access decision (VII.5.3), #102 repeated consent or objection for healthcare reuse and clinical trials (VII.5.3), #103 legal basis for returning incidental findings (VIII.11.1), #104 when a national veto applies (VII.4.7, VII.5.1), #105 datasets of more than one type (related to #85), #106 EHDS requirements for access applications (VII.3.3). #107 merged: every chapter 11 entry names its issue, and the national veto entry separates what the governance settles from what is open. #107 and #92 both edit chapter 11 without conflict (checked with a three-way merge); *1+MG Data Provider* is linked twice there until both are merged. Merged branches deleted.
- Page 3.1 *Business context* drafted (owner B. Pacheco, issue #11, draft PR #110, stacked on #84 because 3.1's questions come from it): the system as a black box (what the European and national scopes run), a C4 system context diagram in draw.io with the system split into its European and national parts and 13 partners by scope (dashed arrows depend on an open point), a table of what each partner sends and receives, where data about people come in and go out, and scopes versus the system boundary (the User Organisation scope and part of the national scope are outside the system). Reader test run twice; fixes included. New chapter 11 entry `commission-spe` (VIII.2.2, #109). Reader guides for DPOs, policy makers and implementers point to 3.1. Scope note, sources and examples on #11; steps 1 and 4–8 ticked. Its chapter 11 and reader-guide changes merge cleanly with `main` and #92.
- Next: the kick-off meeting, including reviewers for 3.3 (#84), 2.2 (#92; a legal or ELSI member) and 3.1 (#110), and an owner for chapter 11 (still a placeholder); after #84 is merged, check that #110 moves to `main`; after #92 is merged, keep one link to *1+MG Data Provider* in chapter 11; wave 1 pages still without an owner: 1.3 (#4), 12 Glossary (#69).

## 2026-09-25 — 8.12 and D-022 merged, #84 rebased (B. Pacheco with Claude)
- #87 merged (8.12 *Types of dataset*, acronym component, D-021); issue #88 created for 8.12. In 3.3 (#84) the types of dataset link to 8.12, and the first mention of each glossary term links to its entry (18 links).
- #89 merged: decided D-022 (link the first mention of each glossary term on a page; `<Term>` renamed `<Acronym>`, for acronyms only; broken anchors fail the build). Rule texts updated; 8.12 follows the rule. Branch deleted.
- #84 rebased on `main` after #89: four signed commits; 3.3 uses `<Acronym>` for SPE, ELSI and GDI; check and build pass. Still a draft, waiting for reviewers.
- Next: the kick-off meeting (cadence, decision rights, page workflow, milestones, wave 1 owners and reviewers, Pillars I–III); then reviewers for 3.3 (#84) and ADR-0002 (#83); adapt the ways of working to the meeting's decisions.

## 2026-09-25 — Ways of working merged, 3.3 reader-tested, kick-off deck (B. Pacheco with Claude)
- 3.3: step 5 done (comparable infrastructures: Federated EGA, ELIXIR, HealthData@EU; C4 system landscape) and noted on #13 with the scope note and sources; `needs-legal` added. Reader test run twice with a reader without context; fixes committed in #84 (dataset types defined, controller named per phase, "the Member Country chooses the type" marked as proposed, acronyms linked to the glossary, "1+MG" added to the glossary). #13 steps 1 and 4–8 ticked.
- Open point of ADR-0002 (who chooses the type of a dataset) tracked in #85 and listed in chapter 11. Set-up script: refreshing issue text keeps ticked steps.
- Decided D-020 "interfaces first" (refines D-007): components described by function, interfaces and standards; the GDI Starter Kit and GDI central services named as reference implementation; countries may use other tools that meet the same interfaces.
- PR #84 split: the ways of working (D-019, D-020, `<Diagram>` and checks, `npm run diagrams`, set-up script, chapter 11 line) went to #86, merged; `main` merged into #84, which now holds only page 3.3, its diagram and the 3.1/3.2 questions (draft, waiting for reviewers).
- Kick-off deck `TF Architecture Kick-off.pptx` (16 slides, GDI template): why, the plan, five principles, six waves, the four-stage page workflow (to agree), roles, three cadence options, the review meeting, seven questions for the meeting, next steps.
- Started branch `terms-and-dataset-types`: concept page 8.12 *Types of dataset* (draft, wave 2); `<Term>` component with `src/data/acronyms.json` generating the glossary's acronym table; decided D-021 (link the first use of each acronym on a page to the glossary). When #84 is merged, its "1+MG" row in the glossary table conflicts with the generated table: keep the generated one ("1+MG" is in `acronyms.json`).
- Next: the kick-off meeting (cadence, decision rights, page workflow, milestones, wave 1 owners and reviewers, Pillars I–III); then reviewers for 3.3 and ADR-0002; after merging 8.12, run `setup.mjs issues` to create its issue and switch the 3.3 glossary links to 8.12; adapt the ways of working to the meeting's decisions.

## 2026-09-24 — Page 3.3 drafted (B. Pacheco with Claude)
- Issue housekeeping after #80 done (renames, labels, new issues #81–#83). Page 3.3 drafted (owner B. Pacheco, issue #13): three scopes, actor-to-scope table, why no local scope, dataset type × phase matrix, IT infrastructure provider as a role, scopes vs deployment levels. Draft pull request open; no reviewers yet.
- Diagrams: the Mermaid scope diagram (hard to read in dark mode and at small sizes) is replaced by a draw.io diagram in C4 notation (`static/diagrams/3.3-scopes.drawio.svg`, white frame, legend with section and last edit), shown with the new `<Diagram>` component. 3.1 and 3.2 questions sharpened: 3.1 = black box and what crosses the boundary, 3.2 = channels and standards; 3.3 = who is responsible inside.
- Decided D-019 (diagram rules): draw.io `.drawio.svg`, notation per diagram (C4 by default), white background, legend with section and *Last edited*, one colour per scope, no shared template, no Mermaid in architecture pages. New handbook page *Diagrams*; `npm run diagrams` re-exports in light colours (the draw.io app saves adaptive colours by default); `npm run check` checks diagrams. The 3.3 diagram now has no grey border (B. Pacheco also aligned the legend).
- Next: step 5 for 3.3; reviewers; reader test.

## 2026-09-24 — Scopes restructured (B. Pacheco with Claude)
- Decided D-018: scopes of responsibility European, national, User Organisation; no local scope; chapter 7 by IT level (central, national, local). ADR-0002 (proposed): the Member Country decides whether its data are 1+MG compliant (national 1+MG Data Holder decides) or 1+MG cohort data (Genome EDIC decides); the system supports both paths per dataset, plus externally governed datasets.
- Done: 5.3.x pages moved to 5.2.5–5.2.7; new 5.3 User Organisation scope and 5.3.1; 7.1 renamed Central deployment; governance scope tags, glossary, reader guides, handbook, script and plan updated.
- Types of dataset made visible: 3.3 matrix question, per-type questions on 1.1, 5.1.1, 5.1.2, 5.2.2 (renamed Access review and decision support), 6.1, 6.2.1, 6.2.3, 6.2.4, 6.3.1, 8.2, 8.6, 8.10; recipes and review checklist; guide questions; "Applies to" column in the traceability table; ADRs no longer count as coverage.
- Next, after merge: rename the GitHub issues of moved or renamed pages (3.3, 5.2.2, 5.2.5–5.2.7, 7.1), close the issue of the old 5.3 Local scope, create the `scope-user-organisation` label, relabel and delete `scope-local`, run `setup.mjs issues` for the new pages; then draft 3.3 (owner: B. Pacheco).

## 2026-09-24 — Published governance (B. Pacheco with Claude)
- The governance is published as the annex of GDI D2.4 (https://zenodo.org/records/19096953, version 2025-12, CC BY 4.0). Decided D-016 (replaces D-012).
- Done: `governance.json` rebuilt against the published document (133 numbered sections, no page numbers; overview printed as "I." keeps ID IV); titles updated; `dg` source points to Zenodo; glossary aligned word for word; page numbers removed from `<GovRef>` and the traceability table; AGENTS.md, handbook, plan and chapter 11 updated. All existing `governance_refs` IDs are unchanged and valid. The published text has no cyan "under discussion" marking; open points are named in III, VII.3.3, VII.4.3, VII.5.3, VIII.11.1.
- Draft HealthData@EU implementing act: now cited through its public Have your say page (initiative 16155), decision D-017; source register, AGENTS.md, handbook and plan updated.
- Changelog split into `[0.1.0]` (what `v0.1` shipped) and `[0.2.0]` (handbook, waves, published governance).
- Tagged `v0.2` (signed) on `main`; published GitHub releases for `v0.1` and `v0.2`; deleted the merged branches.
- The one-off GitHub set-up is complete, so `planning/github-setup.md` is removed. Page issues (searches, creating issues for new pages) and the release steps are now in `CONTRIBUTING.md`.
- Next: assign owners for wave 1; start writing 3.3.

## 2026-09-18 — Writing order and taskforce handbook (B. Pacheco with Claude)
- Decided D-015: six writing waves; handbook for authors and reviewers.
- Done: `wave` field on all 76 pages (wave 1: 3.3, 3.1, 1.3, 2.2, 12); `src/data/waves.json`; handbook (`docs/handbook/`: writing order with generated progress, 11-step page choreography, recipes per kind of page, sources and examples, review checklists); issues now carry `wave-N` labels and link to the choreography and the matching recipe.
- Next: run `labels` and `issues` again (adds wave labels); assign owners for wave 1; start writing 3.3.

## 2026-09-18 — Open questions closed (B. Pacheco with Claude)
- Decided D-012 (governance document not public, cite by section and summarise), D-013 (authors use Git/PRs), D-014 (sources chosen per chapter). No open questions left.
- Next: run the GitHub set-up script; start writing chapter 3.3.

## 2026-09-18 — GitHub set-up simplified (B. Pacheco with Claude)
- Decided D-011: roles tracked only in GitHub issues (assignee = owner) and page front matter; CODEOWNERS, teams and Project board dropped.
- Done: removed `.github/CODEOWNERS`; `scripts/github/setup.mjs` now only creates labels, one issue per page, and the branch rule (one approval + CI); guide, CONTRIBUTING, CHANGELOG and plan updated.
- Next: run `labels`, `issues`, `protect`; tag v0.1; start writing chapter 3.3.

## 2026-09-18 — GitHub set-up prepared (B. Pacheco with Claude)
- Site published at https://genomicdatainfrastructure.github.io/system-architecture/.
- Done: CODEOWNERS switched to GitHub teams (`sysarch-*`); `scripts/github/setup.mjs` creates labels, the "System architecture" Project, one issue per page and the branch rule on `main`; step-by-step guide and request to org owners in `planning/github-setup.md`.
- Next: send the team request to the org owners; run the set-up script; tag v0.1; then start writing chapter 3.3.

## 2026-09-18 — Preparing publication on GitHub (B. Pacheco with Claude)
- Done: target set to GenomicDataInfrastructure/system-architecture (D-010); site config, README, CHANGELOG, REUSE.toml, LICENSES, code of conduct and REUSE check workflow added. Merge with the template repository simulated: REUSE compliant, build passes.
- Next: first commit, merge with the remote template (`-X ours`), remove template Docker files, push; enable GitHub Pages (source: GitHub Actions) and branch protection; confirm copyright holder in REUSE.toml.

## 2026-09-18 — Phase 0: Docusaurus skeleton (B. Pacheco with Claude)
- Decided: D-005 to D-009 (structure, target state, technology neutrality, draft IA citation, generated traceability).
- Done: Docusaurus 3.10 site; 12 arc42 chapters as placeholder pages, each listing the questions it must answer and the governance sections to implement; 6 reader guides (draft); glossary from governance section III (draft); ADR-0001 and ADR template; governance section catalogue (155 sections) in `src/data/governance.json`; source register; generated traceability, document status and sources pages; page metadata box; CODEOWNERS, PR and issue templates, CI (check + build) and Pages deploy workflows; README and CONTRIBUTING.
- Next: first commit; GitHub set-up (see CONTRIBUTING, "One-time GitHub set-up"); assign owners per chapter; start writing with chapter 3 (context and scopes) and 8.1/8.2 (data protection by design, controllers and processors). Open questions left: Q-003, Q-005, Q-006, Q-008.

## 2026-09-18 — Plan drafted (B. Pacheco with Claude)
- Done: read the governance master document and the draft HealthData@EU implementing regulation; checked arc42 guidance for large systems (FAQ J-1); found candidate GDI / B1MG / B1MG+ sources; drafted `planning/architecture-plan.md`; created `AGENTS.md` (AI-tool agnostic contributor guide) and moved the files into the repository.
- Next: answer open questions Q-001 to Q-008 in `planning/decisions.md`; then Phase 0 (repository, Docusaurus skeleton, governance ID catalogue, source register).
