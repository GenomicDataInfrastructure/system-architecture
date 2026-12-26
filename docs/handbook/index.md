---
title: Taskforce handbook
slug: /handbook
sidebar_position: 0
hide_page_meta: true
---

# Taskforce handbook

This handbook is for the members of the system architecture taskforce: the people who write and review the pages of this site. Readers of the architecture don't need it.

| I want to… | Read |
|---|---|
| Know which pages to write first | [Writing order](/handbook/writing-order) |
| Know what to do, step by step, from picking up a page to getting it approved | [Page choreography](/handbook/choreography) |
| Know what a good page of a given type contains | [Page recipes](/handbook/recipes) |
| Draw or edit a diagram | [Diagrams](/handbook/diagrams) |
| Find sources, examples and best practices | [Sources, examples and best practices](/handbook/sources-and-examples) |
| Review a page | [Review checklists](/handbook/review-checklists) |
| Know how pages are drafted with AI assistance, and which roles review them | [Drafting and review roles](/handbook/drafting-roles) |

## Roles

| Role | Who | Does what |
|---|---|---|
| **Owner** | One taskforce member per page | Writes the page, finds the sources, organises the review, and answers reviewers' comments. Is an assignee of the page's GitHub issue, named as owner in its *Review assignment*, and the `owner` in its front matter. |
| **Reviewer** | One to three taskforce members per page, assigned by the architecture lead | Checks that the page is correct, complete and readable, then approves the pull request. Listed in `reviewers` by name and affiliation, and an assignee of the page's issue. |
| **Specialist reviewer** | A DPO, security advisor, legal expert or ELSI specialist, when needed | Checks the page against their own requirements, using the matching [review checklist](/handbook/review-checklists). Listed in `reviewers` with `specialist`, and requested with a `needs-…` label. |
| **Architecture lead** | Coordinates the taskforce | Plans the waves, assigns the owner and reviewers of each page, settles disagreements, keeps pages consistent, decides when an open question or risk needs an ADR, chairs the monthly meeting, keeps the minutes, and tags releases. |

A person can own some pages and review others. Nobody reviews their own page.

## Where things are recorded

- **The page's GitHub issue** holds the plan and the discussion: the review assignment (owner and reviewers, all assignees), the sources found, open questions.
- **The [taskforce board](https://github.com/orgs/GenomicDataInfrastructure/projects/12)** shows every page and ADR of the active waves, the pull requests and the action points, with their wave, status, review round and due date. It holds every open issue and the wave pull requests, and has one view per use: *Overview*, *Review meeting* (pages and pull requests in review, by wave), *Review board* (the active waves by status), *Action points*, *Management Board* (ADRs and points for the cross-pillar meeting, marked in the *Management Board* field), *Open points and risks*, *Specialist reviews*, *All pages*, *Roadmap* and *My work*.
- **Action points** from taskforce meetings are GitHub issues with the label `action`, assigned to whoever does them, with a due date; they are on the board too. Close the issue when the action is done.
- **The page's front matter** holds its current state: `owner`, `reviewers` (names and affiliations), `status`, `wave`, `governance_refs`, `last_reviewed`.
- **Open questions, risks and technical debt** are entries in data files, each with the pages it could affect ([recipe](/handbook/recipes#risks-and-technical-debt)). The appendix page [Open questions and assumptions](/appendix/open-questions) and [chapter 11](/risks) show them.
- **The pull request** holds the review: comments, changes and approvals.

The [Document status](/appendix/document-status) and [Writing order](/handbook/writing-order) pages are generated from the front matter, so they are always up to date.

## Meetings and decisions {#meetings}

- **The GDI Architecture Taskforce meeting** takes place once a month, in the monthly slot of GDI Pillar II, from 14:00 to 15:00 CET. The first one was on 4 November 2026. The January 2027 meeting is postponed to avoid the holidays; its date, still to be set, is the same as that of the Pillar II meeting, which is postponed too. It reviews the status of the taskforce; it is for discussing and unblocking, not for approving pages.
- **The taskforce reports to Pillar II:** the architecture lead gives the taskforce's status at the Pillar II meeting (decision D-044).
- **The agenda** is shared with its links two working days before: status per wave, pull requests ready for a decision, proposed ADRs, open questions, actions.
- **Minutes** of every taskforce meeting go into one rolling minutes document, kept by the architecture lead and shared with the taskforce after each meeting. Participants add their names to its attendance: meetings sent to the mailing list don't record who attended. Each action point becomes an issue with the label `action` (decision D-032).
- **The meeting invitation** carries a standing agenda and links to the important documents:
  0. Welcome, attendance, minutes of the last meeting
  1. Status per wave
  2. Pull requests ready for a decision
  3. Proposed ADRs, and which go to the GDI Management Board
  4. Open questions and risks
  5. Action points and next meeting

  The links: the rolling minutes and the meeting folder (Google Drive), the [taskforce board](https://github.com/orgs/GenomicDataInfrastructure/projects/12), the [open action points](https://github.com/GenomicDataInfrastructure/system-architecture/issues?q=is%3Aissue+is%3Aopen+label%3Aaction), the pull requests, and [your pages to review](https://github.com/GenomicDataInfrastructure/system-architecture/issues?q=is%3Aissue+is%3Aopen+label%3Apage+assignee%3A%40me).
- **Pages are approved in pull requests,** by their reviewers: one pull request per page, whose close-out commit also adds them to `CONTRIBUTORS.md` ([page choreography](/handbook/choreography), step 10).
- **Review tasks:** each reviewer has one `[review]` issue per page and round, on the [task backlog](https://github.com/orgs/GenomicDataInfrastructure/projects/12/views/4) of the taskforce board, next to the action points (decision D-043).
- **Architecture decisions** are recommended by the taskforce as ADRs. The GDI Management Board reviews them at its cross-pillar meetings ([page recipes](/handbook/recipes#architecture-decision-record); decision D-030).
