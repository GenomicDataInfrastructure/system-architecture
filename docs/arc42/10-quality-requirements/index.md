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
governance_refs: ["II.2", "II.3", "V.1.1", "VI.1.1", "VII.4.1", "VII.4.3", "VII.5.1", "VII.5.3", "VII.5.5", "VIII.1.3", "VIII.8.4"]
last_reviewed:
---

<InShort>

- This chapter shows how the quality goals of chapter 1 are tested: a quality tree of all quality scenarios, and three scenarios for each goal. The complete list is the appendix page *Quality scenarios*.
- A scenario is one situation, with the test or audit that checks what the system must do. Where the governance and the law give no figure, it has a proposed target, which is not agreed yet.
- Other qualities, such as availability, matter but are not top goals: the chapter says why.

</InShort>

**Tests, not promises.** Most quality scenarios <Cite id="arc42" /> are written as tests that can be run again, with test records, faults caused on purpose (*fault injection*) or an audit sample. The tests look at the interfaces, so they apply equally to the [reference implementation](/glossary#reference-implementation) and to any other tool a [Genome EDIC Member Country](/glossary#genome-edic-member-country) chooses.

**Targets.** Where the governance or the law gives a figure, the scenario uses it. Where a source gives only a rule, "never" becomes 0 and "always" becomes 100 %: these pass marks are an assumption. Where the governance and the law leave a figure open, the scenario has a *proposed target*. It comes from a guideline of an EU project or body, from an EU rule for another system, from a recognised standard or from the practice of a comparable service, or it is a judgement; the complete list says which. A name in brackets, such as *common sample*, is one of the [common targets](/appendix/quality-scenarios#common-targets) that several scenarios share.

:::caution[Open point]
The proposed targets are not agreed yet: the architecture taskforce validates them first. The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) must adopt a risk and quality management policy framework, which should also guide how risks to business continuity and to the performance of the services are handled <GovRef id="V.1.1" />. Who sets the targets is open. It is assumed that they are set in this framework and in service level agreements, informed by quality of service metrics and stress tests <Cite id="gdi-d5.5" />.
:::

## Quality tree

The tree shows the qualities under each goal, most of them named after the ISO/IEC 25010:2023 product quality model <Cite id="iso-25010" />, and the scenarios that test each. Used as a checklist <Cite id="arc42" /> for the kinds of quality that [chapter 1](/introduction) names, the tree shows three gaps: integrity and resistance have no scenario under QG-1, only under QG-2, and modularity has none under QG-4.

<QualityTree />

## Selected quality scenarios

A *national node* is what a Member Country runs for the system, at one or several organisations: its catalogue, discovery, access request handling and SPEs. Under each heading below, a table shows three scenarios in short form: the situation (*source and stimulus*) and the test (*measure*). The [complete list](/appendix/quality-scenarios) has the full scenario under the same identifier, names its assumptions and where each figure comes from, and says where a source is only a proposal, or a Commission implementing act that is still a draft, not law <Cite id="hdeu-ia-draft" /> <Cite id="ehds-spe-ia-draft" /> <Cite id="ehds-label-ia-draft" /> <Cite id="ehds-templates-ia-draft" />. The priority of a scenario (high, medium or low) ranks it within its goal only.

### QG-1 Protection of data subjects, by design and by default

The scenarios of this goal test where personal data are processed, what leaves a [secure processing environment (SPE)](/glossary#secure-processing-environment-spe), what each actor gets to see, and whether the choices and rights of [data subjects](/glossary#data-subject) apply every time. They also test how the system implements the principle "If in doubt, no data should be disclosed" <GovRef id="VII.5.1" />: when a protective check can't run, nothing is disclosed; a record without readable information on the data subject's choice is left out. Where an opt-out applies, a record that says "no objection" can be used.

<QualityScenarios goal="QG-1" ids="QS-32 QS-4 QS-10" columns="short" />

### QG-2 Verifiable trust across the federation

The scenarios of this goal test whether every [central, national and local](/glossary#central-national-and-local-level) part proves that it meets the minimum requirements, before it joins and at regular intervals; whether credentials stolen from one part give access beyond that part's role; whether a [1+MG Data Host](/glossary#1mg-data-host) releases data only on an authentic and current decision; and whether every access to personal data traces to a person. It is open whether working towards certification, without an audit, is enough as proof.

<QualityScenarios goal="QG-2" ids="QS-62 QS-51 QS-74" columns="short" />

### QG-3 Homogeneity towards the User

The scenarios of this goal test the system as the [User](/glossary#user) sees it: one registration, one catalogue, one access request, one answer and one cohort across countries, with results that mean the same wherever the analysis runs.

<QualityScenarios goal="QG-3" ids="QS-91 QS-83 QS-88" columns="short" />

### QG-4 Fits national and EHDS infrastructures, and follows changing rules

The scenarios of this goal test that a Member Country can replace a reference component with its own tool, or with a service of its national <Acronym id="EHDS" /> implementation, as long as it meets the same requirements <GovRef id="II.2" />. They also test the fit with [HealthData@EU](/glossary#healthdataeu), and that new data models, requirements, timeframes and HealthData@EU releases go into operation without rebuilding components, except for breaking changes.

<QualityScenarios goal="QG-4" ids="QS-100 QS-105 QS-121" columns="short" />

### QG-5 Scalability: grow without redesign

The scenarios of this goal test that the federation grows in countries, datasets, Users and access requests without redesign, and without more manual work per access request.

<QualityScenarios goal="QG-5" ids="QS-137 QS-133 QS-148" columns="short" />

### Other qualities

These qualities matter, but are not top goals. Each line says why, and names its scenarios or their group in the quality tree.

- **Availability and recovery.** In [healthcare reuse](/glossary#healthcare-reuse), time may be critical <GovRef id="VII.4.3" />; most other secondary use can tolerate a short outage. So the scenarios focus where an outage costs most: healthcare reuse, and sign-in, which depends on one [identity federation](/glossary#identity-federation), a risk ([chapter 11](/risks#identity-federation-dependency)). They also test that the results of discovery and of analyses across countries say which parts did not answer, and that a failure loses no access request, decision or dataset version. For longer outages, two [common targets](/appendix/quality-scenarios#service-levels) propose the time within which the central services and the national nodes must be back. Which organisations fall under the NIS2 Directive is open. Group: *Reliability: availability, fault tolerance and recovery*.
- **Timeliness of procedures.** People, not the system, meet the deadlines of the governance <GovRef id="VII.4.1" /> <GovRef id="VII.5.3" /> and of the <Acronym id="GDPR" /> (Art. 12(3)) <Cite id="gdpr" />; the system tracks them and adds no manual delay. Scenarios: [QS-44](/appendix/quality-scenarios#qs-44) and [QS-45](/appendix/quality-scenarios#qs-45) under QG-1, [QS-140](/appendix/quality-scenarios#qs-140) under QG-5.
- **Long-term reproducibility.** It concerns [research](/glossary#research) and healthcare reuse only, after a project has ended: analyses can then be re-run with the same software for up to 10 years <GovRef id="VIII.8.4" />. Group of the same name.
- **Data quality.** It is a property of the data, not of the system: for [quality management in healthcare](/glossary#quality-management-in-healthcare), for example, the clinical and phenotypic data must be of the highest quality <GovRef id="II.3" />. The system carries the quality labels <GovRef id="VI.1.1" /> and the dataset versions. Scenarios: [QS-88](/appendix/quality-scenarios#qs-88) and [QS-202](/appendix/quality-scenarios#qs-202) under QG-3.
- **Transparency and inclusivity.** The governance asks for them as specific functions, which the list of [requirements](/appendix/requirements) covers, such as a register of access requests and approvals <GovRef id="VII.5.5" />, and information for data subjects in their country's official languages <GovRef id="VIII.1.3" />. Groups: *Interaction capability: transparency to the public* and *inclusivity*.
- **Software and metadata quality and maturity.** These are inputs for QG-2, QG-4 and QG-5, not goals of their own. Project deliverables propose how to track them <Cite id="gdi-d5.5" /> <Cite id="b1mgplus-m4.6" />. Group: *Software quality and maturity*.
- **Confidentiality of access requests.** It protects what Users disclose about their projects and methods in an access request <GovRef id="VII.4.1" />, not data subjects, so it is outside QG-1. Scenario: [QS-216](/appendix/quality-scenarios#qs-216).
- **Cost of operation.** It matters to ministries, but no principle of the governance names it <GovRef id="II.2" />. QG-4 (reuse of national and EHDS services) and QG-5 (no added manual work per request) help keep it down. Group: *Cost-efficiency of operation*.

<QualityScenarios goal="other" ids="QS-152 QS-212 QS-161" columns="short" />
