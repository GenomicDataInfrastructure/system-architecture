---
title: Page recipes
slug: /handbook/recipes
sidebar_position: 3
hide_page_meta: true
---

# Page recipes

Each chapter of arc42 has its own kind of page. This page says, for each kind, **what a good page contains**, which headings to use, and where to find guidance and examples. The arc42 documentation for each chapter is at `https://docs.arc42.org/section-N/`. Real-world examples are at [arc42.org/examples](https://arc42.org/examples).

Every page, whatever its kind, starts the same way:

```md
<InShort>

- Key message 1, in plain language.
- Key message 2.
- Key message 3 (optional).

</InShort>
```

The box with owner, reviewers, audiences and governance references is generated from the front matter. Don't write it by hand.

| Pages | Recipe |
|---|---|
| Chapter overview pages (`index.md` of each chapter or responsible party) | [Chapter overview](#chapter-overview) |
| 1.1, 1.3 | [Requirements and stakeholders](#requirements-and-stakeholders) |
| 1.2, 10, and the appendix page *Quality scenarios* | [Quality goals and quality scenarios](#quality-goals-and-quality-scenarios) |
| 2.x, and the appendix page *Legal and organisational analysis* | [Constraints](#constraints) |
| 3.1, 3.2 | [Context](#context) |
| 4 | [Solution strategy](#solution-strategy) |
| 5.x.y | [Building block](#building-block) |
| 6.x | [Runtime scenario](#runtime-scenario) |
| 7.x | [Deployment](#deployment) |
| 8.x | [Crosscutting concept](#crosscutting-concept) |
| 9 (ADRs) | [Architecture decision record](#architecture-decision-record) |
| 11, and the appendix page *Open questions and assumptions* | [Risks, technical debt and open questions](#risks-and-technical-debt) |
| 12, reader guides, national profile template | [Reference pages](#reference-pages) |

## Fit with arc42

Every page must cover what arc42 asks for its section, or say why not (decision D-024). Before you write (step 5 of the [page choreography](/handbook/choreography)), read the arc42 documentation for your section at `https://docs.arc42.org/section-N/`: its *content*, *motivation* and *form*, and the tips and FAQ entries it links to ([faq.arc42.org](https://faq.arc42.org)). Each recipe below starts from that guidance, and says where we depart from it.

arc42 may be customised (FAQ K-1). These departures are agreed, and don't need to be explained again in a pull request:

| Where | arc42 | What we do, and why |
|---|---|---|
| The whole document | One arc42 per system; very large systems are split into modules linked together (FAQ J-1) | One arc42 for the Genome EDIC. Chapter 5 is split by responsible party and chapter 7 by level, and each Member Country describes its choices in a national implementation profile (decisions D-005, D-018, D-036). |
| Every page | Cross-references are free; chapter 4 often points to the decisions behind the strategy | Pages name other chapters, linking the chapter overview, never a single page of another chapter, and never an ADR: links between pages go stale when pages move. Claims cite their source. An ADR names the chapters it changes (decision D-038). |
| Every page | Only the sections | An *In short* box, and a box with owner, reviewers, status and governance references. These help readers who aren't architects, and make review and traceability visible. |
| 1.3 | A table *role · contact · expectations* | Contacts are roles, not named people: the Genome EDIC CC and each 1+MG NCP. The site is public. 1.3 covers the stakeholders of the system only. What readers need from the documentation is in the reader guides, and who decides on the architecture is not a section of 1.3. |
| Chapter 2 | Organisational and political constraints, technical constraints, conventions (FAQ C-2-2) | Pages by source: legal (2.1), governance (2.2), organisational (2.3), technical (2.4). The conventions (terminology, diagram notation, ADRs) are in this handbook, and the chapter overview links to them. |
| 3.1 | The system as one black box; no internal components in the context view, except for large heterogeneous systems (FAQ C-3-3) | The system is shown with its European and national parts, so that the diagram shows which responsible party handles each exchange. 3.1 also shows the three responsible parties (the Genome EDIC, the Member Country, the User Organisation) and who belongs to each, because responsibility in the Genome EDIC doesn't follow the system boundary (decisions D-018, D-036, D-037). |
| 3.2 | Technical context; for information systems, often better in the deployment view (FAQ C-3-2) | Kept short: the channels and standards of each exchange. Hosting and networks are in chapter 7. |
| Chapter 10 | All quality scenarios in section 10.2, unless they are in written and easily accessible requirements documentation (tip 10-1) | Chapter 10 shows the quality tree and a selection of scenarios. The complete list is on the appendix page *Quality scenarios*, one click away from the tree. We have more than 100 scenarios, "way too many to digest all-at-once" (FAQ C-1-7; decision D-053). |
| Chapter 11 | Risks and technical debt, ordered by priority | The same. The appendix page *Open questions and assumptions* also lists what is not decided yet and what is assumed, alphabetically within each group (decisions D-023, D-054, D-057). |
| Chapter 12 | A table *term · definition* | One heading per term, so that each term has a stable anchor for links (decision D-022). The acronyms are a table. |

---

## Chapter overview

**Purpose:** orient the reader and send them to the right sub-page. Keep it under one screen.

**Headings:**

1. *In short*
2. One diagram that shows how the sub-pages fit together. For 5 and 5.x, this is the level-1 or level-2 building block diagram (a C4 container diagram). See [Diagrams](/handbook/diagrams).
3. **Pages in this chapter:** one line per sub-page, saying what question it answers.

For **5, 5.1, 5.2 and 5.3**, also give the reason for the decomposition: arc42 describes each level as a *white box* with an overview diagram, the reason for the decomposition, the building blocks and their important interfaces (docs.arc42.org/section-5).

**Avoid:** repeating the content of the sub-pages.

## Requirements and stakeholders

**Purpose:** say what the system must do (1.1) and who cares about it (1.3).

**1.1 headings:** how to read the page (the keywords, and that the governance prevails); the 3 to 5 major functions (arc42 FAQ C-1-1); then requirements by lifecycle phase (inclusion, access, use) and those across the lifecycle, as a table *ID · requirement · type of use · source · detail*; then the requirements from the EHDS. 1.1 shows its rows from the data file with `<Requirements ids="REQ-IN-1 REQ-AC-4 …" columns="short" />` (decision D-051; 1.1 switches to it after #251 is merged). Retired IDs are listed only on the appendix page *Requirements*.

**1.1 rows:** a short extract that *refers to* the requirements documents (the 1+MG Data Governance and the EHDS), not a copy of them. About 15 to 20 essential rows, one requirement per row, with the system as subject, in one of four patterns (ISO/IEC/IEEE 29148, EARS):

- `The system shall <capability>.`
- `The system shall let <actor> <action>.`
- `When <trigger>, the system shall <response>.`
- `Where <condition>, the system shall <response>.`

*Shall* is mandatory, *should* recommended (only where the governance itself says "should"), *may* optional. Duties of organisations stay in the governance and in 3.3: write what the system must do to support them, and leave out duties with no consequence for the system. Leave procedural detail (stages, committee rules) to the chapter 6 scenario the row links to, and deadlines and other thresholds to chapter 10, as quality scenarios. Every row cites its source (`<GovRef>`, or the EHDS article); quote a short fragment where the exact words carry the meaning.

**The complete list** is the appendix page *Requirements* (decision D-049); 1.1 links it as the complete reference. A row shown on 1.1 is the same row as on the complete list: same identifier, same text.

**Complete list, headings** (decision D-050): how to read the page; then five headings in this order: the three lifecycle phases in the order of the governance overview (*Data inclusion*, *Data access*, *Data use*), then *Across the lifecycle* (the aspects relevant for all processes, governance V) and *Requirements from the EHDS*. Under each, sub-headings follow the steps of the chapter 6 scenarios. Under the EHDS, the sub-headings follow the condition that triggers the rows (for example "the Genome EDIC is an authorised participant in HealthData@EU"), and each sub-heading states its condition in its first sentence. At the end, a section *Retired identifiers*, shown with `<RetiredRequirements />`.

**Complete list, placement** (decision D-050). The prefix of a row's ID fixes its top-level heading: `IN` *Data inclusion*, `AC` *Data access*, `US` *Data use*, `GN` *Across the lifecycle*, `EH` *Requirements from the EHDS*. A row moves only between the sub-headings of that heading; `npm run check` rejects a row whose prefix doesn't match its heading. A new row is placed by these rules, in this order:

1. A row from the EHDS, or one that applies only in an EHDS role, goes under *Requirements from the EHDS*.
2. A row that applies the same way in every phase goes under *Across the lifecycle*.
3. Any other row goes under the phase in which the system acts.

**Complete list, data** (decision D-051): the rows live in `src/data/requirements.yaml`, not in the page. The page keeps its prose and headings; under each sub-heading, `<Requirements heading="Data access > The access request" />` shows the rows of that sub-heading, and `<RetiredRequirements />` lists the retired IDs. Edit rows in the YAML file only, and keep its format: one entry per row, a blank line between entries, lists written as `[a, b]`. `npm run check` validates it (IDs, sources, building blocks, open questions and risks). The table links glossary terms and acronyms on their first mention in each table, and the sections, open questions and risks that the rows cite count for the page's traceability and its metadata box, so the front matter lists only the sections that the prose cites. A pull request that changes rows is reviewed by the owner and the reviewers of the pages that show them; those pages keep their status (decision D-051).

**Complete list, fields:** the table shows *ID · requirement · actor · type of use · type of dataset · building block · source · detail*, from these fields of each entry:

- `id`, and `heading`: the page heading and sub-heading, as "Data access > The access request".
- `requirement`: one requirement, in plain words, with the system as subject and *shall*, *should* or *may*; glossary terms word for word.
- `actor`: the governance actors whose responsibility the row supports; `[]` for none.
- `type_of_use` and `type_of_dataset`: `All`, or the ones the row applies to.
- `building_block`: the titles, without number, of the chapter 5 pages that deliver the row. Leave the list empty (`[]`) and the table shows "none yet"; don't write "none yet" in the file.
- `sources`: `governance` (section IDs), `ehds` (articles of the EHDS) and `draft_act` (articles of the draft HealthData@EU implementing act).
- `detail`: what to look for; `chapters`: where to look, as keys: `constraints`, `context`, `building-blocks`, `runtime`, `deployment`, `concepts`, `quality` (chapters 2, 3, 5, 6, 7, 8 and 10).
- `open_points`: the IDs of the [open questions, risks and technical debt](#risks-and-technical-debt) the row depends on.

**Requirement IDs:** `REQ-<phase>-<n>`, where the phase is `IN` (inclusion), `AC` (access), `US` (use), `GN` (across the lifecycle: rows that apply the same way in every phase) or `EH` (from the EHDS): for example REQ-AC-4. An ID is never changed, and never reused once retired. Other pages cite requirements by ID, for example in the *governance requirements* of a building block.

**Changing the list** (decisions D-050, D-051):

- *Add* a requirement: place it by the rules above, and give it the prefix of its heading and the next free number of that prefix (retired numbers are not free). Put it among the rows of its sub-heading.
- *Reword* a row: change `requirement`; the ID stays.
- *Move* a row to another sub-heading of the same top-level heading: change `heading`; the ID stays. A row that must change its top-level heading gets a new ID with the new prefix, and the old ID goes under `retired:` with the note "moved to REQ-…".
- *Split* a row: when both parts stay, they take the IDs REQ-AC-7a and REQ-AC-7b, and REQ-AC-7 goes under `retired:` with the note "split into REQ-AC-7a and REQ-AC-7b". If only one part stays, it keeps REQ-AC-7, and the other part becomes a new row with the next free number.
- *Retire* a row: delete it from `requirements:` and add its ID under `retired:` with a `note` that says where its content went (another ID, or the chapter). `npm run check` rejects a retired ID that is used again.

**1.3 headings:** a table *stakeholder · role in the governance · what they expect from the architecture · where the page answers it*. Then how to contact each group.

**arc42:** 1.1 briefly states the goals and the 3 to 5 most important requirements, and links to the rest (FAQ C-1-1). 1.3 lists everyone who must know the architecture, be convinced of it, work with it, or take decisions about it, with their expectations of the architecture *and* its documentation (docs.arc42.org/section-1). Search broadly: auditors and developers of external interfaces are often forgotten (FAQ C-1-3). Expectations should be confirmed with the stakeholders themselves (tip 1-20).

**Tip:** keep requirements at the level of "what", not "how". The "how" belongs in chapters 4 to 8.

## Quality goals and quality scenarios

**Purpose:** 1.2 names the 3 to 5 most important quality goals. Chapter 10 makes them measurable: it gives the overview, with a selection of quality scenarios. The complete list of scenarios is the appendix page *Quality scenarios* (decision D-053).

**1.2 headings:**

1. **The top five quality goals:** a table *quality goal · what it means · example of a test · why it is a goal*, shown with `<QualityGoals />`. Below it, one sentence names the qualities that matter but are not top goals, and sends readers to chapter 10.
2. **When goals conflict:** one short rule per conflict. The title says which goal wins; then the conflict in one sentence, and one example, with its scenario where there is one. About 500 words at most.

**Quality goal IDs:** `QG-<n>`, in order of priority: QG-1 wins over QG-2 when they conflict. Chapter 4 names the goal each approach serves by its ID, and chapter 10 groups its scenarios under the goals.

**Quality goals, data** (decision D-053): the goals live in `src/data/quality-goals.yaml`, not in the pages. The table of 1.2 and the names of the goals in the quality tree come from it. Each goal has these fields:

- `id` and `name`.
- `characteristics`: the characteristics of ISO/IEC 25010 that the goal belongs to.
- `meaning`: what the goal means for the system, in two or three short sentences.
- `tests`: one example of a test, in one sentence that names its scenario. Chapter 10 shows that scenario first among those of the goal.
- `motivation`: why it is a goal, in parts that the table shows one after another. The label of each part says what it is: `principle` (a governance principle; always the first part), `governance` (what else the governance asks for, and what the system does to meet it), `law` or `proposal` (of a project deliverable, not adopted by the Genome EDIC). The table doesn't show the labels, so the text of a proposal starts with "A proposal". What is assumed beyond these sources is an [assumption](#risks-and-technical-debt) that lists the page in its `affects` (decision D-057).

When you rename a goal, change its headings in chapter 10 and in the complete list too. `npm run check` rejects a heading that doesn't match.

**10 headings:**

1. **Quality tree:** from the quality goals down to the qualities under each (the branches of the tree), with a link to every scenario in the complete list, shown with `<QualityTree />`.
2. **Selected quality scenarios:** under one heading per quality goal, and one for the other qualities: in a few sentences, what the scenarios of the goal test, then a table with three of them. The table follows the short form of arc42 (docs.arc42.org/section-10), without the context: *ID · scenario (title, priority) · source and stimulus · measure*, shown with `<QualityScenarios goal="QG-1" ids="QS-32 QS-4 QS-10" columns="short" />`. It leaves out the environment, the response and the basis of the measure. So the text above the tables tells readers that the complete list has the full scenario, names the source of each measure, and says where it is only a draft or a proposal.
3. **Other qualities**, under the same heading as the scenarios: one line for each quality that is not a top goal, with the reason and the place of its scenarios. Then a table with three of these scenarios.

**Which scenarios chapter 10 shows:** three for each goal, and three for the other qualities. The first is the example that 1.2 gives for the goal (the field `tests`); the others show another side of the goal, for example a change or a failure. When 1.2 changes its example, change the selection in the same pull request: `npm run check` rejects an example that chapter 10 doesn't show.

**Complete list** (the appendix page *Quality scenarios*): how to read the page; then *Common targets*, one table for each kind of value; then, under one heading per quality goal, and one for the other qualities, one table per refinement (branch of the quality tree), with the columns *ID · scenario (title, priority) · source · stimulus · environment · response · measure (with its basis)*, shown with `<QualityScenarios goal="QG-1" />`. Then the retired IDs, shown with `<RetiredScenarios />`. A scenario shown in chapter 10 is the same scenario as in the complete list: same identifier, same text.

**Quality scenario IDs:** `QS-<n>`, never changed and never reused once retired.

**Quality scenarios, data** (decision D-051): the scenarios live in `src/data/quality-scenarios.yaml`. Each scenario has the fields `id`, `goal` (the QG ID, or `other`), `refinement` (its branch of the tree), `title`, `priority` (high, medium or low), `source`, `stimulus`, `environment`, `response`, `measure` and `basis`. The basis (the governance section or source the measure comes from) is shown in the measure cell. What the governance and the law leave open stands at the end of the measure as "Proposed target: …", until the architecture taskforce has validated it; the basis then ends with "Proposed target: …" too, and says where the proposal comes from. "Target to be agreed" is only for a proposal that has to wait for another decision (decision D-059). A value that several scenarios share is a common target: it stands once under *Common targets* on the appendix page, and a scenario gives the figure with the name in brackets, for example "60 exports (common sample)". When it changes, change the table and every scenario that names it. The optional field `open_points` lists the IDs of the [open questions and assumptions](#risks-and-technical-debt) the scenario depends on. The tables show the assumptions (decision D-057), but not the open questions: the text says in words what is open, without a link (decision D-054).

- *Add* a scenario at the end of the file, with the next number (retired numbers are not free).
- *Move* a scenario to another goal or refinement: change `goal` or `refinement`; the ID stays.
- *Remove* a scenario: delete it from `scenarios:` and add its ID under `retired:` with a `note` that says where its content went (another QS ID, or why it was dropped). `npm run check` rejects a retired ID that is used again, or that chapter 10 still shows.

Example scenario: *"A User runs a subject-level query (stimulus) against the national discovery endpoint in normal operation (environment). The endpoint returns only counts at or above the agreed threshold, and logs the query (response). 100 % of test queries below the threshold return no count (measure)."*

**arc42:** keep 1.2 short: the top 3 to 5 quality goals. Chapter 10 gives a quality overview (a quality tree, using ISO/IEC 25010 or the arc42 quality model) and quality scenarios: usage, change, and failure scenarios, each with a measurable response (docs.arc42.org/section-10). It keeps all scenarios in section 10.2; we keep the complete list in the appendix (see [Fit with arc42](#fit-with-arc42)).

## Constraints

**Purpose:** list what limits our freedom, and what each limit means for the design.

**Headings:** one table per page: *constraint · source (legal act, governance section, standard) · consequence for the architecture*.

Example row: *"Personal data may not be downloaded by Users" · <GovRef id="II.2" /> (federated principle) · "Personal data are analysed only in an SPE; Users can download only non-personal results."*

**Constraints only** (decision D-046): say what the design must respect and cite its source, not how the architecture meets it. Mechanisms, components and our own rules go to chapters 4 to 8; note moved text on the page issue of the page that will hold it. Where the source leaves a point open, say so, and record it as an [open question](#risks-and-technical-debt).

**arc42:** anything that limits the freedom of design, implementation or the development process, as a table with explanations (docs.arc42.org/section-2). Types: organisational and political, technical, and conventions (FAQ C-2-2). Say what each constraint costs or rules out (tip 2-2): that is the *consequence* column.

**Avoid:** explaining the law; describing the solution. One line per constraint, with a link to the source.

## Context

**Purpose:** show what is inside the system, what is outside, and what crosses the boundary.

**Headings:**

1. **Context diagram** (a C4 system context diagram, see [Diagrams](/handbook/diagrams)): the system in the middle as one box, the people, organisations and external systems around it, one arrow per exchange. For 3.1, also a diagram of the responsible parties and who belongs to each.
2. **Table of partners:** *actor or external system · responsible party it talks to · what it sends · what it receives · governance section*.
3. For 3.2 only: **channels and protocols** per interface.
4. For 3.1 only: **which governance actor belongs to which responsible party**, and where the system boundary cuts across them.

**arc42:** 3.1 shows the system as a black box, and every communication partner with its domain inputs and outputs. Combine a diagram with a table, keep it at overview level, and group similar partners. 3.2 maps those exchanges to technical channels (docs.arc42.org/section-3, FAQ C-3-1 and C-3-2). Don't show internal components in the context view (FAQ C-3-3); for our agreed exception, see [Fit with arc42](#fit-with-arc42).

## Solution strategy

**Purpose:** the few fundamental choices, and why.

**Headings:** a table *goal or constraint · approach we chose · chapter where it is detailed*. Then, for each major choice, one short paragraph with the reason and its source.

**arc42:** the fundamental decisions (technology, decomposition, how the quality goals are reached, organisation), kept compact. Link each approach to the quality goals of 1.2, and always give the reason (docs.arc42.org/section-4).

## Building block

**Purpose:** describe one component as a black box, clearly enough that two countries implementing it would build compatible things.

**Headings:**

1. **Responsibility:** what it does, in two or three sentences.
2. **Operated by:** the governance actor and its responsible party (the Genome EDIC, the Member Country or the User Organisation). Say when a 1+MG IT infrastructure provider operates it on the actor's behalf.
3. **Interfaces:** a table *interface · provided or required · partner · standard or protocol · data exchanged*.
4. **Data it handles:** personal data? Which categories? Stored, or only passed through? Which retention?
5. **Quality and security needs:** link to the relevant quality scenarios and concepts in chapter 8.
6. **Governance requirements:** for each `GovRef`, one line on how this component meets it.
7. **Differences per type of dataset** (1+MG compliant, 1+MG cohort, externally governed), where there are any. See [8.12 Types of dataset](/concepts/dataset-types).
8. **Reference implementation:** the matching GDI Starter Kit component (Member Country) or GDI central service (Genome EDIC). A country that uses other tools must meet the interfaces above (decisions D-007, D-020).
9. **Open points:** what is not decided yet, in words. Each has its [entry](#risks-and-technical-debt).

**arc42:** each building block is described as a *black box*: purpose and responsibility, interfaces, quality and performance characteristics, location (for us, the reference implementation), the requirements it fulfils, and open issues (docs.arc42.org/section-5). The headings above follow that template.

**Avoid:** presenting a product as the requirement. The requirement is the function and its interfaces; the product is the reference implementation.

## Runtime scenario

**Purpose:** show step by step how actors and building blocks work together for one lifecycle step. These pages let legal, ELSI and DPO readers check that the governance is implemented.

**Headings:**

1. **Trigger and outcome:** what starts the scenario, and what is true at the end.
2. **Actors and building blocks involved,** with their responsible party.
3. **Sequence diagram** (UML notation, see [Diagrams](/handbook/diagrams)). Each participant is an actor or a building block, with its responsible party in brackets: for example *1+MG User Portal (Genome EDIC)* or *1+MG Data Host (Member Country)*.
4. **Steps:** a table *# · step · actor · building block · responsible party · governance section · personal data involved?*
5. **Alternatives and exceptions:** refusal, withdrawal of consent, errors.
6. **Data protection notes:** what is minimised, logged, or checked in this scenario, with links to chapter 8.
7. **Differences per type of use** (research, policy development, QM, healthcare reuse), where there are any.
8. **Differences per type of dataset** (1+MG compliant, 1+MG cohort, externally governed), where there are any: who reviews, who decides, who is controller. See [8.12 Types of dataset](/concepts/dataset-types).

**Tip:** the steps table is the traceability backbone. Every governance responsibility in `governance_refs` should appear in at least one row.

**arc42:** only the architecturally relevant scenarios: important uses, critical external interfaces, operation, and error handling. Keep them schematic (docs.arc42.org/section-6).

## Deployment

**Purpose:** where the building blocks run, and who operates what.

**Headings:**

1. **Deployment diagram** (a C4 deployment diagram, see [Diagrams](/handbook/diagrams)), with the central, national and local levels.
2. **Nodes:** a table *node · hosted by · building blocks deployed · security zone*.
3. For 7.2: **deployment patterns.** For each pattern: when it fits (national situation), pros, cons, and an example country, if one is willing to be named.
4. **Trust boundaries and network connections** between responsible parties and between operators.

**arc42:** the infrastructure in levels (level 1: locations and environments; level 2: inside selected nodes), and which building blocks run where, with the reasons (docs.arc42.org/section-7). Say which environments each level needs (for example test and production) where it matters.

## Crosscutting concept

**Purpose:** one rule or mechanism that applies across components and scenarios.

**Headings:**

1. **The problem:** why this concept is needed, in plain language.
2. **The rule:** what every component must do. Use "must" and "should" consistently.
3. **How it works:** mechanism, standards, diagram if useful.
4. **Where it applies:** the chapters where it applies (5, 6, 7), each linked to its overview (decision D-038).
5. **Legal and governance basis:** GDPR articles, governance sections, EHDS articles.
6. **Open points:** what is not decided yet, in words. Each has its [entry](#risks-and-technical-debt).

For **8.1 (data protection by design and by default)**, add a table *GDPR principle (Art. 5 and Art. 25) · mechanisms · pages*. For **8.2 (controllers and processors)**, add a table *processing operation · lifecycle phase · controller(s) · processor(s) · building block · legal basis*.

**arc42:** only the essential concepts, and how they work. Link each concept to its building blocks, and the building blocks back to it (docs.arc42.org/section-8).

## Architecture decision record

Use the [ADR template](/decisions/template). One decision per ADR. Keep it under one page. State the options you rejected, and why. Under *Consequences*, name the chapters the decision changes, each linked to its overview. Architecture pages don't link back to ADRs (decision D-038).

**When to write one:** only when the answer to an open question, or the mitigation of a risk, changes the architecture: its structure, interfaces, components or deployment, with real options to choose between. Record the [question or risk](#risks-and-technical-debt) first. A legal reading of the governance, a governance choice, or the order of delivery is not an ADR: it stays an open question or a risk, and the page it concerns explains it (decision D-034).

**How it is reviewed:** an ADR has its own evaluation and review flow, separate from the review rounds of the pages. The flow is still to be defined by the taskforce; until then, no ADR is proposed for acceptance.

**Who accepts it:** the taskforce recommends the ADR; it stays *Proposed* while it is evaluated. The GDI Management Board reviews it at a cross-pillar meeting, and the ADR becomes *Accepted* after that review (decision D-030). The monthly taskforce meeting lists the proposed ADRs that are ready for the Management Board.

**Tracking issue:** every ADR has its `[page]` issue, like every page, for tracking. Create it in the same pull request that adds the ADR, with `scripts/github/setup.mjs issues` ([page issues](https://github.com/GenomicDataInfrastructure/system-architecture/blob/main/CONTRIBUTING.md#page-issues)). When an ADR's title changes, rename its issue to `[page] <new title>` first, so that the script doesn't create a second one. Name the issue in the pull request description, not on the page (decision D-023).

**arc42:** only architecturally significant decisions, with context, decision, status (proposed, accepted, deprecated, superseded) and consequences. Give the criteria, the rejected alternatives and the date (docs.arc42.org/section-9).

## Risks, technical debt and open questions {#risks-and-technical-debt}

What could go wrong, what we owe, and what is not decided yet are kept as data, one entry each (decisions D-023, D-048, D-054):

| What | File | Shown on |
|---|---|---|
| **Risks:** what could go wrong and harm the system or its users, for example national readiness | `src/data/risks.yaml` | [Chapter 11](/risks) |
| **Technical debt:** shortcuts taken on purpose, to be paid back later | `src/data/technical-debt.yaml` | [Chapter 11](/risks) |
| **Open questions:** what is not decided yet | `src/data/open-questions.yaml` | The appendix page [Open questions and assumptions](/appendix/open-questions) |
| **Assumptions:** rules that the system needs, where the governance gives only the aim (decision D-057) | `src/data/assumptions.yaml` | The same page |

Every pull request that raises a question, a risk or a piece of technical debt adds its entry, and lists the pages it could affect.

**arc42:** a list of risks and technical debt, ordered by priority, with measures to reduce them (docs.arc42.org/section-11). The open questions are our addition (see [Fit with arc42](#fit-with-arc42)).

**An entry:**

```yaml
  - id: dataset-type-choice
    title: Who chooses the type of a dataset
    group: architecture
    affects: [/concepts/dataset-types, /context/business]
    issue: 85
    what_is_open: |-
      … <GovRef id="II.1" />
    why_it_matters: |-
      …
```

- `id`: short, and never changed, so that links keep working when the title changes.
- `group`, for open questions only: `governance` (the governance says itself that a point is still to be defined, discussed or clarified), `architecture` (the governance doesn't answer, but the architecture needs an answer) or `dependencies` (outside work we depend on).
- `affects`: the addresses of the pages the entry could affect. The metadata box of each page and the entry itself show the link between them. Pages that show rows from other data files count automatically for the entries that those rows name (decision D-051).
- `issue`: the number of its GitHub issue.
- **An open question** then has `what_is_open`, `why_it_matters` and, where it helps, `how_it_will_be_explored`.
- **A risk** has `what_could_happen`, `probability` (low, medium or high), `impact` (low, medium or high, and why), `mitigation` and `owner`.
- **A piece of technical debt** has `what_we_owe`, `why_we_took_it`, `impact` (low, medium or high, and why) and `how_to_pay_it_back`.
- **An assumption** has `what_is_assumed`, `what_the_sources_say`, `what_depends_on_it` and `who_confirms_it`. Its title is the rule itself, in a few words. It needs no GitHub issue, because the assumptions are reviewed together.

The comment at the top of each file explains the format. Keep open questions in alphabetical order of their title within their group, so that pull requests rarely add entries at the same place. Order risks and technical debt by priority, highest first. For risks, this means by impact, then by probability; a probability that is still to be assessed counts as lower than medium.

**Its GitHub issue.** Every entry has an issue, opened with the *Open point* or *Risk* template: titled `[open-point] <title>` or `[risk] <title>`, with the label `open-point` or `risk` and `chapter-11`. Dependencies are open points: they use `[open-point]` and the *Dependency* group of the template. Technical debt has no template yet (decision D-032).

**Is it an assumption?** The text implements the governance and the law, and says so by citing them (decision D-057). If the rule follows from the words of the section without another decision, cite the section, and record nothing. If the section gives only the aim, or says "should", or if another reader could decide otherwise, the rule is an assumption. The page or the row still states it as a rule of the system, without "we", "our reading" or "the architecture proposes". The entry in `src/data/assumptions.yaml` says what the section says, and what is assumed on top of it. A row names the entry in its `open_points`. One entry holds the rules that are confirmed together. When an assumption is confirmed, its entry goes; when it is not, the entry says which rows and pages change.

**On the pages, an open question** is said in words, without a link to its entry: the metadata box has the link. On the page that owns the answer (the page whose content changes when the question is settled), mark it in a box:

```md
:::caution[Open point]
The governance doesn't say who chooses the type of a dataset.
:::
```

**A risk or a piece of technical debt** is marked in a box that links to its entry, on the page that owns the answer. Other pages link to the entry only where a sentence depends on it.

```md
:::caution[Risk]
The central services may have no operator between the end of GDI and the start of the Genome EDIC. See [chapter 11](/risks#gdi-end-gap).
:::
```

The old address of a question (`/risks#dataset-type-choice`) still opens it in the appendix, for bookmarks and GitHub issues. Don't use it on a page: `npm run check` warns about each link to an open question.

**Rules:**

- One box per point, on the page that owns the answer.
- Only the entry links to the GitHub issue, not the pages.
- When a point is settled (an ADR, a new governance version, or a finished piece of work), remove its entry, and update the pages that it lists. `npm run check` and `npm run build` fail while a page still links to a removed entry.
- If two pull requests add entries at the same place, Git reports a conflict: keep both entries.
- `npm run check` rejects an entry with a missing or unknown field, a page address that doesn't exist, and a box whose point has no entry. It warns when a page links to an open question, when a page names an entry that doesn't list the page, and when a risk or a piece of technical debt is boxed on more than one page.

## Reference pages

- **Glossary:** governance definitions are quoted word for word (decision D-016). Architecture terms are marked "architecture term".
- **Reader guides:** each question links to the page that answers it. Add questions as pages are written. Remove none without asking the architecture lead.
- **National implementation profile template:** keep it to one page per country: national actors, deployment pattern, and a table *common requirement · how the country meets it · evidence*.

**arc42:** the glossary holds the important domain and technical terms, so that everyone understands them the same way, without synonyms (docs.arc42.org/section-12). For our agreed departure, see [Fit with arc42](#fit-with-arc42).
