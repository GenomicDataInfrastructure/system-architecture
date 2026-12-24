---
title: "1.2 Quality goals"
sidebar_position: 2
slug: /introduction/quality-goals
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Jonas Hagberg (SU)", "Alexandru Mahmoud (UL)", "Kjell Petersen (UiB, specialist)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.2", "II.3", "III", "V.1.1", "V.1.2", "V.1.3", "VI.1.1", "VII.1.1", "VII.1.3", "VII.2.3", "VII.4.1", "VII.4.3", "VII.4.6", "VII.5.1", "VII.5.3", "VII.5.5", "VIII.1.3", "VIII.3.3", "VIII.3.4", "VIII.7", "VIII.8.4"]
open_points: [identity-and-authorisation, trust-boundary-requirements, accreditation, pooling-decision, catalogue-metadata, healthdata-eu-connection, healthdata-eu-act, revocation-sharing, national-extra-requirements, identity-federation-dependency, nis2-applicability, healthcare-review-time, quality-targets]
last_reviewed:
---

<InShort>

- Five quality goals matter most for the architecture, in this order: protection of data subjects; verifiable trust across the federation; homogeneity towards the User; fit with national and EHDS infrastructures; and growth without redesign.
- Each goal rests on the governance principles. Where a goal adds a proposal of a project deliverable or a design rule of our own, the table says so. When two goals conflict, the one earlier in the list wins, so the protection of data subjects comes first. Legal duties are constraints, not goals: no goal is ever weighed against them.
- This page names only the top goals. Chapter 10 lists all quality requirements and turns each goal into scenarios that can be tested.

</InShort>

## The quality goals

The governance names eight principles that guide it <GovRef id="II.2" />. Its reading guide adds one more: homogeneity towards the user "remains the guiding principle" <GovRef id="I" />. [Chapter 2](/constraints) sets these principles out as constraints. The five quality goals below group them by kind of quality. Each goal cell names the characteristics of the ISO/IEC 25010:2023 product quality model that the goal belongs to <Cite id="iso-25010" />.

These are goals for the architecture, not for the project <Cite id="arc42" />. How many genomes are made available, or by when, is not a quality goal. This page names only the top goals, as arc42 asks of this section. [Chapter 10](/quality) lists all quality requirements, including those of lesser importance.

Each goal has an identifier, QG-1 to QG-5, which also gives its priority: QG-1 comes first. [Chapter 4](/solution-strategy) names the goal that each approach serves by this identifier, and chapter 10 groups its scenarios under the goals.

<QualityGoals />

The governance puts *EHDS-proof* under the heading "Compliant", with *GDPR-compliant* and *secure* <GovRef id="II.2" />. We place it in QG-4 because, as a quality, it is about connecting, co-existing and changing. Compliance with the EHDS as law is a constraint, set out in [chapter 2](/constraints).

Some answers that shape these goals are still open:

- QG-1 and QG-2: how Users are authenticated and authorised across the [responsible parties](/glossary#responsible-party) ([chapter 11](/risks#identity-and-authorisation)), what each crossing of a [trust boundary](/glossary#trust-boundary) requires ([chapter 11](/risks#trust-boundary-requirements)), and how [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) are accredited, and how accreditation relates to audit and certification ([chapter 11](/risks#accreditation)).
- QG-3: the metadata standard of the catalogues ([chapter 11](/risks#catalogue-metadata)).
- QG-4: how the system connects to HealthData@EU ([chapter 11](/risks#healthdata-eu-connection)). The technical requirements for that connection are in a Commission draft implementing act, not yet adopted <Cite id="hdeu-ia-draft" /> ([chapter 11](/risks#healthdata-eu-act)).

## When goals conflict

The identifier gives the priority: when two goals conflict, the goal with the lower number wins. The rules below apply this to the conflicts we can foresee. They rank design choices only. Legal duties under the GDPR, the EHDS and the NIS2 Directive are constraints ([chapter 2](/constraints)), and no goal is weighed against them.

- **Protection before evidence (QG-1 over QG-2).** Logs, breach reports and lists of barred Users are personal data too (GDPR Art. 4(1)). Evidence holds only what accountability needs, and is kept only as long as required (GDPR Art. 5(1)(c) and (e)) <Cite id="gdpr" />. The architecture proposes that the log of a subject-level search <GovRef id="VII.2.3" /> records that the search took place, not the records it matched, and that evidence is kept, as a rule, where it is produced. For example, access logs of an SPE that serves an EHDS [data permit](/glossary#data-permit) are kept for at least one year (EHDS Art. 73(1)(e)) <Cite id="ehds" />. The Commission's draft act on SPE requirements would also cap the period (draft Art. 16(4)) <Cite id="ehds-spe-ia-draft" />. What reports of breaches and bars may contain is still open ([chapter 11](/risks#revocation-sharing)).
- **Protection before availability.** When a protective check can't run, the system discloses nothing, even if Users must wait. Examples: the consent check or the link to the identity of data subjects is down, a decision can't be verified, or no one is available to review outputs. This is our own design rule. It follows from data protection by design and by default (GDPR Art. 25) <Cite id="gdpr" />, and from the advice to design systems so that errors can't happen, rather than rely on people <Cite id="b1mgplus-d2.9" />. It is in the spirit of the priority the governance gives to data subjects <GovRef id="VII.5.1" />.
- **Protection and trust before homogeneity (QG-1 and QG-2 over QG-3).** Homogeneity never means [pooling](/glossary#pooling) data, finer counts in discovery, or a central index of personal data. Data stay federated <GovRef id="II.2" />. For [research](/glossary#research), a Genome EDIC Member Country may allow temporary pooling where the purpose can't be achieved otherwise, or would be too complicated to implement <GovRef id="VIII.3.4" />, in an SPE that is certified <GovRef id="V.1.3" />. Who decides for 1+MG compliant datasets, and whether pooling is possible for the other uses, is open ([chapter 11](/risks#pooling-decision)). Discovery keeps the safeguards that the data protection impact assessment (<Acronym id="DPIA" />) sets, even where the User then sees less <GovRef id="VII.2.3" />.
- **Trust before smoothness (QG-2 over QG-3).** Checking a person's identity and status, and authorisation at each node <GovRef id="V.1.3" />, the check that only non-personal results leave an SPE <GovRef id="II.2" />, and revocation <GovRef id="VIII.3.3" /> add friction, and they stay. The system hides these checks from the User where it can, and never skips them. Single sign-on is acceptable only if each node still authorises and logs each access.
- **Trust limits freedom (QG-2 over QG-4).** A country is free in how it implements its part "as long as" it satisfies the requirements <GovRef id="II.2" />. A national component that can't pass the common tests that B1MG+ proposes <Cite id="b1mgplus-d2.10" />, or whose operator can't be audited or certified <GovRef id="V.1.3" /> <GovRef id="VIII.3.3" />, doesn't join the federation until it can. The 1+MG IT infrastructure must be accredited for service provision in the Genome EDIC <GovRef id="III" />. How is still open ([chapter 11](/risks#accreditation)).
- **Homogeneity before national variety (QG-3 over QG-4).** Countries choose their software, not the interfaces the User sees: the metadata model, the request form, the answer and the analysis interfaces <GovRef id="I" />. For example, every country's catalogue entries follow the same metadata model, while each country chooses the software that runs its catalogue. Whether a country may add requirements beyond the common minimum is open ([chapter 11](/risks#national-extra-requirements)).
- **Replaceable parts before central shortcuts (QG-4 over QG-5).** Central services are welcome where every country would otherwise repeat the same work <GovRef id="I" />, such as the registry of User Organisations <GovRef id="VII.1.1" />. But a central service is not added if it removes a national choice, ties the system to one product, or duplicates a service that a Member Country already runs for the EHDS.
- **Protection before throughput (QG-1 over QG-5).** Automation for scale never skips a human protective check. Routing, record keeping and deadline tracking are automated. The review by the [1+MG DAC](/glossary#1mg-dac) <GovRef id="VII.4.1" /> <GovRef id="VII.4.3" /> and the 1+MG Data Holders <GovRef id="VII.4.6" />, and output control <GovRef id="II.2" />, stay wherever the governance requires them, even when a deadline is at risk. Growth comes from taking the analysis to the data, not from central copies <GovRef id="II.2" />.

## How we will know a goal is met

[Chapter 10](/quality) turns each goal into quality scenarios, numbered QS-1, QS-2 and so on, each naming the goal it tests. arc42 asks for usage scenarios (how the system responds in operation) and change scenarios (what it takes to change or extend it), and advises adding failure scenarios (what happens when a part fails or is attacked) <Cite id="arc42" />. Most of our scenarios are written as tests that can be run again: tests of a node's interfaces, seeded test records, injected faults, and audit samples.

<QualityGoalTests />

Chapter 10 uses a number only where a source sets it. Where no adopted source sets one, the target is still to be agreed ([chapter 11](/risks#quality-targets)).

## Other qualities that matter

These qualities matter, but are not top goals of the architecture. Chapter 10 has scenarios for them where they shape the design.

- **Reliability and availability.** We assume that most secondary use can tolerate a short outage, so availability is not a top goal. It matters for [healthcare reuse](/glossary#healthcare-reuse), where the review is fast <GovRef id="VII.4.3" /> and the status of healthcare professionals must be verifiable in real time <GovRef id="VII.1.3" />. Our own design rule: an outage at one node does not stop the others. The risk and quality management policy framework of the Genome EDIC Assembly of Members should guide how risks to business continuity are handled <GovRef id="V.1.1" />. The [Genome EDIC national entities](/glossary#genome-edic-national-entities) implement the minimum requirements for audit and certification that ensure this framework is applied <GovRef id="V.1.2" />. Sign-in of Users depends on an [identity federation](/glossary#identity-federation), which is a risk ([chapter 11](/risks#identity-federation-dependency)), and which nodes fall under the NIS2 Directive is open ([chapter 11](/risks#nis2-applicability)).
- **Timeliness of procedures.** The governance and the EHDS set deadlines, for example to inform data subjects within one working day of a positive access decision, for research (except recruitment into clinical studies), [policy development](/glossary#policy-development) and [quality management in healthcare](/glossary#quality-management-in-healthcare) <GovRef id="VII.5.3" />. Under the EHDS, a [health data access body](/glossary#health-data-access-body) issues or refuses a data permit within three months of receiving a complete application, and may extend this by three more months where necessary (EHDS Art. 68(4)) <Cite id="ehds" />. People meet these deadlines; the system tracks them and adds no manual delay. The review time for healthcare reuse is open ([chapter 11](/risks#healthcare-review-time)).
- **Reproducibility over the long term.** For research and healthcare reuse, analyses can be re-run with the same software up to 10 years after a project, referring to dataset versions rather than copies <GovRef id="VIII.8.4" />.
- **Data quality.** For quality management in healthcare, the clinical and phenotypic data must be of the highest quality, because they inform treatment recommendations <GovRef id="II.3" />. The data models that the Genome EDIC Assembly of Members adopts should include quality labels and quality metadata that describe the genomes <GovRef id="VI.1.1" />. This is a property of the data; the architecture carries the labels and the versions.
- **Transparency and inclusivity.** A transparent register of access requests and approvals, and regularly published aggregate statistics on access <GovRef id="VII.5.5" />; information to data subjects in the official languages of their country <GovRef id="VIII.1.3" />; lay summaries of results <GovRef id="VIII.7" />.
- **Software and metadata quality and maturity.** The readiness of each node can be tracked in steps that map onto technology readiness levels (<Acronym id="TRL">TRLs</Acronym>), which the nodes report themselves each quarter, and each quality of service metric is linked to the level at which a node must produce it <Cite id="gdi-d5.5" />. Indicators for software and metadata quality are proposed <Cite id="b1mgplus-m4.6" />. These are inputs for QG-2, QG-4 and QG-5, not goals of their own.
- **Cost of operation.** This matters to ministries, but it is an operations concern. QG-4 (reuse of national and EHDS services) and QG-5 (manual work that doesn't grow with volume) help keep it down.
