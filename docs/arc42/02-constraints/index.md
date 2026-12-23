---
title: "2. Constraints"
sidebar_label: "2. Constraints"
sidebar_position: 2
slug: /constraints
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Iulia Maria Sabau (ICDG)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["II.1", "II.2"]
last_reviewed:
---

<InShort>

- Constraints are what limits the freedom of the design: laws, the rules of the 1+MG Data Governance, how the countries and the Genome EDIC are organised, and technical requirements. Each page lists them in a table, with what each one means for the architecture.
- The chapter has four pages: legal (2.1), governance principles (2.2), organisational (2.3) and technical (2.4).
- How this documentation itself is written (terms, diagrams, decision records) is described in the handbook of the taskforce that writes it.

</InShort>

## Pages in this chapter

- [2.1 Legal and regulatory constraints](/constraints/legal): which laws apply or may apply, such as the <Acronym id="GDPR" />, the <Acronym id="EHDS" /> and, for some national nodes, the NIS2 Directive on cybersecurity, and what each requires from the architecture.
- [2.2 Governance principles](/constraints/governance-principles): what the eight principles of the 1+MG Data Governance, the recommendations for cross-border access to harmonised genomic and health data for secondary use, require from the design, and what they rule out <GovRef id="II.1" /> <GovRef id="II.2" />.
- [2.3 Organisational constraints](/constraints/organisational): what each [Genome EDIC Member Country](/glossary#genome-edic-member-country) must put in place, what must be in place before data are included, what the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) decides for all countries and each Member Country for itself, and the audit, certification and accreditation that apply to [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider). It also covers which countries and data the system serves, and decisions taken outside the [Genome EDIC](/glossary#genome-edic).
- [2.4 Technical constraints](/constraints/technical): which technical constraints, such as mandatory standards, limit the design.

What is inside and outside the system, and who is responsible for what, is in [chapter 3](/context).

## How the pages map to arc42

arc42, the documentation template this architecture follows, suggests, where it helps, three types of constraint: organisational and political, technical, and conventions (section 2, *Form*, and FAQ C-2-2) <Cite id="arc42" />. This chapter has one page each for the constraints from the law and from the governance principles, and one each for organisational and technical constraints. Each page holds mainly one type; some pages also hold constraints of another type, and the table names examples.

| arc42 type | Where it is |
|---|---|
| Organisational and political | 2.1, 2.2 and 2.3 |
| Technical | 2.4, and some constraints on the other pages, such as the EHDS security measures for secure processing environments and the technical documentation of HealthData@EU in 2.1, the governance principles *Federated* (analysis only in secure processing environments) and *EHDS-proof* (formats and interfaces that fit the EHDS) in 2.2, and the national link between a data subject's identity and their [key-coded identifiers](/glossary#key-coded-identifier) in 2.3 |
| Conventions | The [taskforce handbook](/handbook), for how the documentation is written; conventions for building the system, such as mandatory standards, are technical constraints (2.4) |

The writing conventions, in short:

- **Terms:** governance terms are used word for word and linked to the [glossary](/glossary) on first mention; the glossary marks architecture terms, legal terms and summaries ([self-check](/handbook/choreography#8-self-check)).
- **Diagrams:** a standard notation for structure (C4), one for runtime steps (UML sequence diagrams), or another where it explains better, named in each diagram's legend ([Diagrams](/handbook/diagrams)).
- **Architecture decisions:** open questions and risks are recorded first, in [chapter 11](/risks). An architecture decision record (<Acronym id="ADR" />) is written in [chapter 9](/decisions) only when the answer changes the architecture ([page recipes](/handbook/recipes#architecture-decision-record)), with the [ADR template](/decisions/template).
