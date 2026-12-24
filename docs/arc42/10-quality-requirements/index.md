---
title: "10. Quality requirements"
sidebar_label: "10. Quality requirements"
sidebar_position: 10
slug: /quality
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Jonas Hagberg (SU)", "Alexandru Mahmoud (UL)", "Kjell Petersen (UiB, specialist)"]
status: draft
wave: 2
audience: [policy, security, implementer]
governance_refs: ["I", "II.2", "V.1.1", "V.1.2", "V.1.3", "VII.5.1", "VII.5.5", "VIII.3.4"]
open_points: [healthdata-eu-act, identity-federation-dependency, quality-targets]
last_reviewed:
---

<InShort>

- This chapter makes the five quality goals of chapter 1 measurable. Each goal is broken down into the qualities it covers, and each quality into scenarios: one situation, what the system must do, and how a test or an audit checks it. The chapter shows the quality tree and a selection of scenarios. The complete list is on the *Quality scenarios* page, in the appendix.
- Protection of data subjects comes first. Where a protective check cannot run, the system discloses nothing, even if a service is then unavailable.
- Where a source sets a figure, the scenario uses it. Where no source sets one, the target is still to be agreed and is tracked as an open point. We add only pass marks such as 0 for "never" and 100 % for "always".

</InShort>

This chapter gives an overview of the quality requirements of the [Genome EDIC system](/glossary#genome-edic-system): how well the system must do its work, and how we check it. [Chapter 1](/introduction) names the five most important quality goals, QG-1 to QG-5, in order of priority. This chapter doesn't repeat them. It breaks each goal down into the qualities it covers, and makes each quality measurable with quality scenarios <Cite id="arc42" />. Qualities that matter but are not top goals, such as availability and long-term reproducibility, are under *Other qualities*.

The complete list of scenarios is in the appendix: [Quality scenarios](/appendix/quality-scenarios). This chapter links to every scenario from the quality tree, and shows a selection.

When two goals conflict, the goal with the higher priority wins, following the rules in chapter 1. The protection of [data subjects](/glossary#data-subject) comes first: the governance gives it the highest priority when reviewers disagree on a disclosure <GovRef id="VII.5.1" />, and we apply that order to every design choice. Legal duties under the <Acronym id="GDPR" />, the <Acronym id="EHDS" /> and the NIS2 Directive are not weighed against the goals. They are constraints, described in [chapter 2](/constraints).

**How to read a scenario.** Each scenario describes one situation and the response we expect: who or what starts the situation (*source*), the event (*stimulus*), what the system does (*response*), and how a test or an audit checks the response (*measure*). These parts follow arc42 <Cite id="arc42" />. The complete list explains each of them. It also gives the *environment*, which is the state of the system at that moment, and the basis of each measure: the source that sets the figure, or why no figure is set yet.

We use the three kinds of scenario that arc42 suggests <Cite id="arc42" />. Usage scenarios show the system at work. Change scenarios show the system being changed, for example by a new data model or a new [Genome EDIC Member Country](/glossary#genome-edic-member-country). Failure scenarios show a component that fails or is attacked.

The scenarios are written as tests, not as promises. "Never" becomes "0 in every test run", and "always" becomes "100 % of an audit sample". They test what happens at the interfaces. So they apply in the same way to the [reference implementation](/glossary#reference-implementation) and to any other tool a Member Country chooses for its part, as long as it meets the same requirements <GovRef id="II.2" />.

Each scenario has a priority: high, medium or low. It ranks scenarios within a goal. It doesn't change the order of the goals.

**Targets.** Where a source sets a figure, the measure gives it, and the complete list names the source: the governance, the EHDS, the GDPR, the NIS2 Directive or, marked as a draft, a Commission draft implementing act. Where no source sets one, the measure says *Target to be agreed*. We add only pass marks such as the 0 and the 100 % explained above: they turn a rule, or a design choice of our own, into a test. We expect the targets to be set in the risk and quality management policy framework that the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) must adopt <GovRef id="V.1.1" />, and in service level agreements, informed by the quality of service metrics and stress tests of the nodes <Cite id="gdi-d5.5" />.

:::caution[Open point]
Many scenarios have no target yet, because no source sets a figure. Until the targets are set, their measure says *Target to be agreed*.
:::

Some scenarios rest on Commission implementing acts that are still drafts, not law: the act for [HealthData@EU](/glossary#healthdataeu) <Cite id="hdeu-ia-draft" />, the act on the requirements for secure processing environments <Cite id="ehds-spe-ia-draft" />, the act on the data quality and utility label <Cite id="ehds-label-ia-draft" /> and the act on the templates for health data access applications, data permits and health data requests <Cite id="ehds-templates-ia-draft" />. The complete list says so for each of them, and we check them again once the acts are adopted.

## Quality tree

The quality tree shows how each goal breaks down. Under each goal are the qualities it covers, most of them named after the characteristics of the ISO/IEC 25010:2023 product quality model <Cite id="iso-25010" />. Next to each quality are the identifiers of the scenarios that test it, such as QS-1. Each identifier links to its scenario in the complete list. The tree is generated from the scenarios, so it shows only the qualities that have at least one scenario. To use it as a checklist <Cite id="arc42" />, compare it with the characteristics that chapter 1 names for each goal: a characteristic with no branch here is not tested yet. At present these are integrity and resistance under QG-1, and modularity under QG-4.

<QualityTree />

## Selected quality scenarios

For each goal, the text says what its scenarios test, and the table shows a few of them: the scenarios behind the examples that chapter 1 gives. Each identifier links to the full scenario in the complete list, which also names the source of each measure and says where that source is only a draft or a proposal.

### QG-1 Protection of data subjects, by design and by default

The scenarios of this goal test four things. As a rule, personal data stay with the [1+MG Data Hosts](/glossary#1mg-data-host) in their country; for research only, a Member Country may allow them to be streamed, or [pooled](/glossary#pooling) for a time in a certified [secure processing environment (SPE)](/glossary#secure-processing-environment-spe) <GovRef id="V.1.3" /> <GovRef id="VIII.3.4" />. Users can download only non-personal results <GovRef id="II.2" />. Each actor gets only the data its task needs, under [key-coded identifiers](/glossary#key-coded-identifier). Consent preferences, objections and the rights of data subjects apply every time, at every node.

Where a protective check can't run, the system discloses nothing (*fail closed*). The governance states this principle for disagreements on a disclosure: "If in doubt, no data should be disclosed" <GovRef id="VII.5.1" />. We apply it to every protective check, and to every record where the information on the data subject's choice is missing or can't be read: the system leaves that record out. (Where an opt-out applies, a record that says "no objection" can be used.) That extension is our own design rule. It follows from data protection by design and by default (GDPR Art. 25) <Cite id="gdpr" />, and from the advice of the risk management framework proposed for the Genome EDIC to design systems so that errors can't happen (B1MG+ D2.9, sections 5.5 and 5.6) <Cite id="b1mgplus-d2.9" />. Where consent is the legal basis, there is one more reason to leave such a record out: the controller must be able to demonstrate the consent (GDPR Art. 7(1)) <Cite id="gdpr" />.

<QualityScenarios goal="QG-1" ids="QS-4 QS-10 QS-32 QS-41" columns="short" />

The complete list has [all scenarios of QG-1](/appendix/quality-scenarios#qg-1).

### QG-2 Verifiable trust across the federation

The scenarios of this goal test that every [central, national and local](/glossary#central-national-and-local-level) part proves it meets the same minimum requirements, with an external audit and/or work towards certification <GovRef id="V.1.2" /> <GovRef id="V.1.3" /> and with automated tests of its interfaces, before it joins and at regular intervals <Cite id="b1mgplus-d2.10" />, and that a breach at one node gives no access to another <Cite id="b1mgplus-d2.10" />. They also test that a 1+MG Data Host releases data only on an authentic and current decision, and that every access to personal data traces to a person and, for a [User](/glossary#user), to a [User Organisation](/glossary#user-organisation). It is open whether working towards certification, without an audit, is enough as proof.

<QualityScenarios goal="QG-2" ids="QS-51 QS-62 QS-68 QS-74" columns="short" />

The complete list has [all scenarios of QG-2](/appendix/quality-scenarios#qg-2).

### QG-3 Homogeneity towards the User

The scenarios of this goal test the system as the User sees it: one registration, one catalogue, one access request, one decision and one cohort across countries, whatever country holds the data and whatever software runs there. Homogeneity towards the user is the guiding principle of the governance <GovRef id="I" />.

<QualityScenarios goal="QG-3" ids="QS-83 QS-88 QS-91" columns="short" />

The complete list has [all scenarios of QG-3](/appendix/quality-scenarios#qg-3).

### QG-4 Fits national and EHDS infrastructures, and follows changing rules

The scenarios of this goal test that a Member Country can replace a reference component with its own tool, or with a service of its national EHDS implementation, as long as it satisfies the requirements and implements the common functionalities <GovRef id="II.2" />. The conformance tests are how the architecture proposes to check this <Cite id="b1mgplus-d2.10" />. They also test that new data models, minimum requirements, review timeframes and HealthData@EU releases go into operation by configuration or a new interface version and, except for breaking changes (changes that older software can't handle), without rebuilding components.

<QualityScenarios goal="QG-4" ids="QS-100 QS-105 QS-121" columns="short" />

The complete list has [all scenarios of QG-4](/appendix/quality-scenarios#qg-4).

### QG-5 Scalability: grow without redesign

The scenarios of this goal test that the federation grows in countries, datasets, Users and access requests without redesign <GovRef id="II.2" />, and without more manual work per access request <GovRef id="VII.5.5" />. The capacity and response-time measures have no targets yet: they wait for the stress tests of the nodes.

<QualityScenarios goal="QG-5" ids="QS-133 QS-137 QS-144" columns="short" />

The complete list has [all scenarios of QG-5](/appendix/quality-scenarios#qg-5).

### Other qualities

These qualities matter, but are not top goals: availability and business continuity, long-term reproducibility of analyses, timeliness of procedures, transparency and inclusivity towards data subjects and the public, the quality and maturity of software, the confidentiality of access requests, and the cost of operation. Timeliness of procedures is tested where the system carries the deadline, as in [QS-44](/appendix/quality-scenarios#qs-44), [QS-45](/appendix/quality-scenarios#qs-45) and [QS-140](/appendix/quality-scenarios#qs-140); people meet the deadlines of the review itself. In our assessment, most secondary use can wait out a short outage. The availability scenarios focus where an outage costs most: [healthcare reuse](/glossary#healthcare-reuse), the [identity federation](/glossary#identity-federation) that all sign-in depends on, which is a risk ([chapter 11](/risks#identity-federation-dependency)), and the independence of the nodes from each other. They also test that a failure loses no stored records or access requests, that nodes and SPEs keep their uptime at the agreed levels, and that a node that falls under the NIS2 Directive recovers from a significant incident with its records ready for reporting.

<QualityScenarios goal="other" ids="QS-152 QS-156 QS-161" columns="short" />

The complete list has [all scenarios of the other qualities](/appendix/quality-scenarios#other-qualities).
