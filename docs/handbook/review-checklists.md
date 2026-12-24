---
title: Review checklists
slug: /handbook/review-checklists
sidebar_position: 6
hide_page_meta: true
---

# Review checklists

Use the general checklist for every review. Add the specialist checklist when the page's issue has a `needs-…` label.

Comment in the pull request. Suggest concrete wording where you can (GitHub's *suggestion* feature). Mark each comment as **must fix** or **nice to have**.

## General review (every page)

- [ ] **Correct:** every claim matches its source; the governance references point to the right sections.
- [ ] **Complete:** every question in the page's scope note is answered, or moved to another page with an issue.
- [ ] **Traceable:** `governance_refs` lists every governance section the page implements, and the page cites them where they apply.
- [ ] **Consistent:** responsible parties, actors and terms match the glossary and neighbouring pages. The page doesn't contradict an approved page or an ADR.
- [ ] **Both axes covered:** where the page's content differs per type of use or per type of dataset (1+MG compliant, 1+MG cohort, externally governed), it says so. Nothing assumes a single path.
- [ ] **Cross-references:** other parts of the architecture are named by chapter, with a link to the chapter overview; no links to single pages of other chapters, nor to ADRs; claims cite their source (decision D-038).
- [ ] **Readable:** a non-specialist understands the *In short* box. Sentences are short. The first mention of each glossary term links to its glossary entry, and the first use of each acronym is linked with `<Acronym>`. Diagrams have a sentence saying what they show.
- [ ] **Diagrams:** each follows the [diagram rules](/handbook/diagrams): the notation is right and named in the legend, the section and the *Last edited* date are up to date, the alt text says what the diagram shows, and it reads well in dark mode and on a phone.
- [ ] **Fits arc42:** the page covers what arc42 asks for its section (see the [recipe](/handbook/recipes)), or the pull request explains the departure.
- [ ] **Honest about gaps:** the page says in words what is open, and nothing undecided is presented as decided. The metadata box shows every open question, risk and piece of technical debt that could affect the page. New ones have their entry in this pull request. Points are boxed only where this page owns the answer.
- [ ] **Interfaces first:** components are described by function, interfaces and standards; the reference implementation (GDI Starter Kit or GDI central service) is named, and not presented as the only option (decisions D-007, D-020).
- [ ] **Front matter:** `owner`, `reviewers`, `audience`, `wave` and `governance_refs` are right.

## Data protection officer (`needs-dpo`)

- [ ] For each processing operation on the page, the controller, joint controllers and processors are named, and they match 8.2.
- [ ] The legal basis is stated, or linked, for each dataset or processing step.
- [ ] Data minimisation: only the data needed for the purpose is processed, and the page says how.
- [ ] Defaults are privacy-protective (data protection by default, GDPR Art. 25(2)).
- [ ] Data subjects' rights (information, objection, withdrawal of consent, rectification, erasure) can be exercised, and their effect on data in use is described.
- [ ] Logging supports accountability without collecting more personal data than needed.
- [ ] The page gives enough information for a DPIA, or says where to find it.

## Security advisor (`needs-security`)

- [ ] Trust boundaries between responsible parties, and between operators, are clear, and each crossing is authenticated and encrypted.
- [ ] Authentication and authorisation of natural persons and organisations are described, or linked to 8.4.
- [ ] Logging, monitoring and incident handling are covered, or linked to 8.5 and 6.5.
- [ ] Security requirements are measurable (link to chapter 10 scenarios).
- [ ] The page is consistent with the ISMS and certification requirements (8.3) and the HealthData@EU connection requirements.
- [ ] Nothing on the page would help an attacker (no secrets, internal hostnames or unpatched details).

## Legal expert (`needs-legal`)

- [ ] Every legal act cited is correct, and its status (adopted or draft) is stated.
- [ ] Responsibilities match the governance and the legal acts. No actor gets a task that the law gives to another.
- [ ] Access decisions are attributed to the right actor: the 1+MG Data Holder for 1+MG compliant data, the Genome EDIC CC for 1+MG cohort data (decision on behalf of the Genome EDIC, the controller).
- [ ] Contracts and agreements (terms of use, data use agreement, data processing agreements) are named where they apply.
- [ ] Draft or undecided legal points are marked as such.

## ELSI specialist (`needs-elsi`)

- [ ] The purposes of use are limited to those allowed by the governance, and excluded uses are not enabled.
- [ ] Transparency towards data subjects and the public is described (what is published, when, by whom).
- [ ] Reaching back to data subjects and incidental findings follow the governance.
- [ ] Fair access: the procedure is the same for all Users of the same type of use.
- [ ] The wording is respectful and neutral towards data subjects and patient groups.

## Implementer (for chapters 5 to 8)

- [ ] Two teams in different countries could build compatible components from this page.
- [ ] Interfaces name a standard or protocol and the data exchanged.
- [ ] Non-functional needs (performance, availability, scale) are stated or linked.
- [ ] The reference implementation named (GDI Starter Kit component or GDI central service) is correct.
