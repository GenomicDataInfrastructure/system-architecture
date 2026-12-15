---
title: Page choreography
slug: /handbook/choreography
sidebar_position: 2
hide_page_meta: true
---

# Page choreography

These are the steps from picking up a page to getting it approved. Each step says **who** does it, **what** they do, **where** it is recorded, and **when it is done**. The timings are suggestions for a typical page. Chapter overview pages go faster; runtime scenarios and crosscutting concepts take longer.

```mermaid
flowchart LR
  A[1 Claim] --> B[2 Reviewers] --> C[3 Kick-off] --> D[4 Sources] --> E[5 Examples]
  E --> F[6 Outline + draft PR] --> G[7 Write] --> H[8 Self-check] --> I[9 Review] --> J[10 Approve and merge] --> K[11 Follow-up]
```

| # | Step | Who | Typical effort |
|---|---|---|---|
| 1 | Claim the page | Owner | 5 min |
| 2 | Agree reviewers | Architecture lead, with the owner | 1 day |
| 3 | Kick-off | Owner + reviewers | 30 min |
| 4 | Gather sources | Owner | 1–3 hours |
| 5 | Look for examples and best practices | Owner | 1–2 hours |
| 6 | Outline and open a draft pull request | Owner | 1 hour |
| 7 | Write | Owner | 0.5–2 days |
| 8 | Self-check | Owner | 30 min |
| 9 | Review | Reviewers + specialists | 5 working days maximum |
| 10 | Approve and merge | Reviewer | 10 min |
| 11 | Follow-up | Owner | 15 min |

---

## 1. Claim the page

**Who:** the owner.

1. Check the [writing order](/handbook/writing-order): the waves this page depends on should be at least *in review*.
2. Open the page's issue: search for `[page] <page title>`, or filter by `label:page`.
3. **Assign the issue to yourself.**
4. On a new branch, set `owner: "Your Name (Institution)"` in the page's front matter (decision D-029).

**Done when:** the issue has an assignee.

## 2. Agree reviewers

**Who:** the architecture lead assigns them; the owner records them.

1. The architecture lead assigns **one to three reviewers** per page from the taskforce, in the taskforce's assignment sheet, so that the load is spread and every page has someone who knows the subject. At least one should have written or reviewed a neighbouring page (same chapter or same responsible party).
2. Check the page's `audience`. If it includes `dpo`, `security`, `legal` or `elsi`, and the page makes claims in that area, a specialist reviews it too: add them to the assignment and the matching `needs-…` label to the issue.
3. In the issue, add a *Review assignment* section that names the owner and each reviewer with their affiliation, and **assign the issue to the reviewers** who have a GitHub account, next to the owner. Reviewers then find their pages under *Assigned to me* and on the [taskforce board](https://github.com/orgs/GenomicDataInfrastructure/projects/12) (decision D-032).
4. Set `reviewers` in the front matter, by name and affiliation: `reviewers: ["Rob Hooft (Health-RI)", "Wasiu Akanni (DKFZ)"]`; mark a specialist with "specialist" after the affiliation (decision D-029).

**Done when:** the reviewers are assigned on the issue, and have confirmed.

## 3. Kick-off

**Who:** the owner and the reviewers. A 30-minute call, or an exchange in the issue.

Agree on:

- **Scope:** which questions under *What this page must answer* are in, and which are out or belong to another page;
- **Key messages:** the two or three things a reader must take away. These become the *In short* box;
- **Open points:** anything that needs a decision from the architecture lead or the working group.

Write a short **scope note** as a comment in the issue: in scope, out of scope, key messages, open points.

**Done when:** the scope note is in the issue.

## 4. Gather sources

**Who:** the owner. See [Sources, examples and best practices](/handbook/sources-and-examples) for where to look.

1. **Read the governance sections** listed in the page's `governance_refs`. The [traceability page](/appendix/traceability) gives their titles. Find them by section number in the [published governance](https://zenodo.org/records/19096953) (the annex of GDI D2.4). Note, for each section, the responsibilities that affect the architecture.
2. **Check the legal acts** that apply to the page: the EHDS, the GDPR, the draft HealthData@EU implementing act, and NIS2 where relevant.
3. **Search the GDI, B1MG and B1MG+ deliverables** and other sources the page mentions.
4. **Add every source you will cite** to `src/data/sources.json`, with status `candidate` until the taskforce has checked it.
5. **List the sources in the issue** (one line each: what it says that matters for this page).

**Done when:** the source list is in the issue and the new sources are in `sources.json`.

## 5. Look for examples and best practices

**Who:** the owner.

1. Read the [page recipe](/handbook/recipes) for this type of page, and **check the page against arc42**: the arc42 documentation for its section (`https://docs.arc42.org/section-N/`), and the tips and FAQ entries it links to. Note in the issue what the page takes from it. If the page departs from arc42 in a way the recipe doesn't already list, say why (decision D-024).
2. Look for **one or two comparable solutions**: how other European health or research data infrastructures solve the same problem.
3. Note in the issue what you will reuse, and what doesn't fit Genome EDIC (and why).

**Done when:** examples and best practices are noted in the issue, even if the note is "none found".

## 6. Outline and open a draft pull request

**Who:** the owner.

1. Replace the placeholder content with the **headings from the recipe** and a first *In short* box.
2. Set `status: draft`.
3. Open a **draft pull request** that says `Refs #<issue number>`. A comment on the pull request links its **preview**, a rendered copy of the whole site with your page in it, updated on every push. Ask the reviewers for a quick look at the outline: 10 minutes, comments only.

Early feedback on the outline is cheaper than rewriting a finished page.

**Done when:** the reviewers have seen the outline (or 2 working days have passed).

## 7. Write

**Who:** the owner. Follow the [page recipe](/handbook/recipes) and the writing rules in `CONTRIBUTING.md`.

- **Start with the diagram or the table,** then explain it. Readers look at the picture first.
- **Cite as you go.** Each claim that comes from the governance gets `<GovRef id="…" />`, and each claim from another source gets `<Cite id="…" />`. List every governance section you implement in `governance_refs`.
- **Name the responsible party and the actor** for every component and every step.
- **Say what is not decided,** and what could go wrong. Record each open point, risk or piece of technical debt as an entry in [chapter 11](/risks), in this pull request, with its issue ([recipe](/handbook/recipes#risks-and-technical-debt)). List every entry the page depends on in `open_points`. Mark a point in a `:::caution[Open point]`, `:::caution[Risk]` or `:::caution[Technical debt]` box only if this page owns its answer; elsewhere, link to the entry inline only where a sentence depends on it (decisions D-023, D-048).
- **Link, don't repeat.** If another page explains something, link to it.

If you use an AI assistant, give it `AGENTS.md`, the page file, and the sources you gathered. Check every claim and every citation it produces against the source. You remain the author.

**Done when:** every question in scope is answered.

## 8. Self-check

**Who:** the owner.

- [ ] The *In short* box has at most three bullets that a non-specialist understands.
- [ ] Every question in the scope note is answered, or explicitly moved to another page.
- [ ] `governance_refs` lists every governance section the page implements.
- [ ] **Fits arc42:** the page covers what arc42 asks for its section, or the pull request says why not.
- [ ] Other chapters are named by chapter, linked to their overview, and no page links to a single page of another chapter or to an ADR (decision D-038); `npm run check` shows no warning for the page.
- [ ] Every responsible party, actor and governance term matches the glossary. Its first mention on the page links to its glossary entry, and the first use of each acronym is linked with `<Acronym>`.
- [ ] Open points, risks and technical debt are marked on the page, each linked to its entry in chapter 11, and each entry names its issue.
- [ ] `npm run check` and `npm run build` pass. You checked the page in the local preview (`npm start`).
- [ ] **Reader test:** give the page to someone outside the subject, or to an AI assistant with no other context, together with the questions from the page's reader guides. Fix what they got wrong.

**Done when:** all boxes are ticked.

## 9. Review

**Who:** the owner starts it; the reviewers and specialists do it.

1. Set `status: in-review`, mark the pull request *Ready for review*, and change `Refs` to `Closes #<issue number>`.
2. Request the reviewers on the pull request: those named in `reviewers` who have a GitHub account. Open one review task per reviewer (`[review]` issue, *Review task* template). The architecture lead sends the others a Word export ([review rounds](/handbook/drafting-roles#review-rounds); decision D-043).
3. Reviewers read the page in the pull request's preview (the link is in the preview comment), or in a Word export of the same version if they don't use GitHub, use the [review checklists](/handbook/review-checklists), and comment within **5 working days**.
4. When the round's review date has passed, the owner answers every comment: either changes the text, or explains why not. Not before, even if every reviewer has already answered: the page doesn't change while reviewers may still be reading it ([review rounds](/handbook/drafting-roles#review-rounds); decision D-033).
5. **Two review rounds at most.** If owner and reviewer still disagree, the architecture lead decides. A disagreement the review doesn't settle is recorded as an open point in [chapter 11](/risks); it becomes an ADR only if its answer changes the architecture (decision D-034).

**Done when:** every review conversation is resolved.

## 10. Approve and merge

**Who:** the architecture lead adds the close-out commit; the reviewers approve the page's pull request.

1. After the last review round of the page, the architecture lead adds a **close-out commit** to the page's branch. It changes no text. It sets `status: approved` and `last_reviewed: <date>`, and adds the page's owner and reviewers to `CONTRIBUTORS.md`.
2. The page's reviewers **approve its pull request** on GitHub. This is their approval of the page, with its date. A reviewer who doesn't use GitHub approves by e-mail, and the architecture lead says so on the pull request. Each approval closes the reviewer's review task.
3. The architecture lead merges the page's pull request into `main`, with a merge commit that has a `Co-authored-by:` line for each reviewer of the page (decisions D-040, D-042). This closes the page issue.

**Done when:** the page's pull request is merged. The page shows *Approved* on the site, and its reviewers are in `CONTRIBUTORS.md`.

## 11. Follow-up

**Who:** the owner.

- **New questions or gaps** found while writing: open an issue for each (template *Page task* or *Reader question*). If it is an open point, a risk or technical debt, it also gets an entry in chapter 11.
- **Open questions and risks** raised during writing or review: make sure each has a chapter 11 entry. Propose an ADR only when the answer to one of them, or the mitigation of a risk, changes the architecture (decision D-034).
- **Reader guides:** if the page answers a question that isn't in the guides yet, add it to the matching guide.
- **Tell the taskforce** in the regular meeting or channel that the page is approved, so that pages in the next wave can build on it.

**Done when:** the follow-up issues exist.
