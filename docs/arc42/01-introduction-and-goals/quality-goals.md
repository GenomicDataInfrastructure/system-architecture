---
title: "1.2 Quality goals"
sidebar_position: 2
slug: /introduction/quality-goals
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Jonas Hagberg (SU)", "Alexandru Mahmoud (UL)", "Kjell Petersen (UiB, specialist)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.2", "III", "V.1.3", "V.2.4", "VII.2.3", "VII.4.1", "VII.4.3", "VII.4.6", "VII.5.1", "VIII.1.2", "VIII.3.4"]
last_reviewed:
---

<InShort>

- Five quality goals matter most for the architecture, in this order: protection of data subjects; verifiable trust across the federation; homogeneity towards the User; fit with national and EHDS infrastructures; and scalability, which means growth without redesign.
- Each goal follows from one or more principles of the governance. When two goals conflict, the earlier one wins. Legal duties are constraints: no goal is weighed against them.
- Each goal has one example of a test. Chapter 10 has more tests, with a proposed target where the governance and the law give no figure, and the qualities that are not top goals.

</InShort>

## The top five quality goals

The five goals group the principles of the governance <GovRef id="I" /> <GovRef id="II.2" /> by kind of quality. [Chapter 2](/constraints) sets the same principles out as constraints. The number of a goal is its priority: QG-1 comes first, because the governance gives the protection of [data subjects](/glossary#data-subject) "the highest priority" when a disclosure is in doubt <GovRef id="VII.5.1" />. The order of the other goals is an assumption: the governance doesn't rank its principles.

In the table, the line under each name gives the kind of quality, in the terms of the ISO/IEC 25010:2023 product quality model <Cite id="iso-25010" />. Each example of a test is a quality scenario of [chapter 10](/quality). The last column says which principle of the governance the goal follows from, and which other sections or laws. A sentence that starts with "A proposal" comes from a project deliverable that the [Genome EDIC](/glossary#genome-edic) has not adopted.

<QualityGoals />

Some answers that shape these goals are still open: how Users are authenticated and authorised across the [responsible parties](/glossary#responsible-party); what each exchange between parts run by different organisations requires; how [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) are accredited <GovRef id="III" />; the metadata standard of the catalogues; and how the system connects to HealthData@EU, whose technical requirements are still a Commission draft <Cite id="hdeu-ia-draft" />.

[Chapter 10](/quality) says why these qualities matter but are not top goals: availability and recovery, the timeliness of procedures, long-term reproducibility, data quality, transparency and inclusivity, the quality and maturity of software and metadata, the confidentiality of access requests, and the cost of operation.

## When goals conflict

These rules apply the priority of the goals where two of them conflict, and implement the sections of the governance that they name. They rank design choices only: no goal is weighed against a legal duty ([chapter 2](/constraints)).

- **Protection before evidence (QG-1 over QG-2).** Complete, central logs would make misuse easier to prove, but logs hold personal data too, which must be limited to what is necessary (GDPR Art. 4(1), 5(1)(c)) <Cite id="gdpr" />. Example: each [subject-level search](/glossary#subject-level-data-discovery) is logged <GovRef id="VII.2.3" />, and the log says who searched and with which criteria, but not which records matched ([QS-63](/appendix/quality-scenarios#qs-63)). When an access request follows, the search runs again, to give the national actors the list of records and data subjects. This is an assumption: the governance expects the list from the first search <GovRef id="VII.2.3" />. To avoid "parallel book-keeping" <GovRef id="VIII.1.2" />, evidence stays, as a rule, where it is produced, and is linked through interfaces. What may be shared about a suspected breach or a barred User is open ([chapter 11](/risks#revocation-sharing)).
- **Protection before availability (QG-1 over availability, not a top goal).** When a protective check can't run, the service that depends on it stops, and nothing is disclosed; a record without readable information on the data subject's choice is left out. Example: when the consent check fails, discovery returns no count ([QS-4](/appendix/quality-scenarios#qs-4)). The rule implements the principle "If in doubt, no data should be disclosed" <GovRef id="VII.5.1" />, and data protection by design and by default (GDPR Art. 25) <Cite id="gdpr" />, as B1MG+ advises <Cite id="b1mgplus-d2.9" />.
- **Protection before homogeneity (QG-1 over QG-3).** One pooled copy of all data, finer counts in discovery or a central index of personal data would make the system more uniform for the User, but data stay federated <GovRef id="II.2" />. [Chapter 2](/constraints) gives the conditions for temporary [pooling](/glossary#pooling) for [research](/glossary#research) <GovRef id="VIII.3.4" />. Example: discovery must have built-in safeguards in line with the data protection impact assessment <GovRef id="VII.2.3" />. To meet this, it returns no count below a minimum ([QS-37](/appendix/quality-scenarios#qs-37)).
- **Trust before smoothness (QG-2 over QG-3).** Checks of identity and status, and authorisation by each 1+MG IT infrastructure provider <GovRef id="V.1.3" />, add friction, but are never skipped. Example: with single sign-on, each provider still authorises and logs each access.
- **Trust limits freedom (QG-2 over QG-4).** A country is free in how it implements its part "as long as" it satisfies the requirements <GovRef id="II.2" />. Example: a national component joins the federation only once it passes the common tests that B1MG+ proposes <Cite id="b1mgplus-d2.10" /> ([QS-51](/appendix/quality-scenarios#qs-51)).
- **Homogeneity before national variety (QG-3 over QG-4).** Countries choose their software, not what the User sees <GovRef id="I" />. Example: catalogue entries follow one metadata model, whatever software a country runs ([QS-88](/appendix/quality-scenarios#qs-88)). Whether a country may add requirements beyond the common minimum is open.
- **Replaceable parts before central services (QG-4 over QG-5).** Central services favour scalability: capacity is added in one place, for all countries. The governance puts a task at central level where this is more efficient, so that countries don't repeat the same work, and gives flexibility "as much as possible for the national implementation" <GovRef id="I" />. So no central service takes away a choice that the governance leaves to the countries. Example: the information portal for data subjects is national, and may be shared with the country's EHDS implementation <GovRef id="V.2.4" /> ([QS-115](/appendix/quality-scenarios#qs-115)).
- **Protection before throughput (QG-1 over QG-5).** Automation for scale never replaces a human protective check: access reviews <GovRef id="VII.4.1" /> <GovRef id="VII.4.6" /> stay wherever the governance requires them, and output control <GovRef id="II.2" /> always runs. Example: even on the fast track for [healthcare reuse](/glossary#healthcare-reuse), a request needs two reviewers <GovRef id="VII.4.3" /> ([QS-172](/appendix/quality-scenarios#qs-172)).
