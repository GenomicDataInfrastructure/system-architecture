---
title: "10. Quality requirements"
sidebar_label: "10. Quality requirements"
sidebar_position: 10
slug: /quality
owner: TBD
reviewers: []
status: draft
wave: 6
audience: [policy, security, implementer]
governance_refs: ["I", "II.2", "V.1.1", "V.1.2", "V.1.3", "VII.5.1"]
open_points: [healthdata-eu-act, quality-targets]
last_reviewed:
---

<InShort>

- This chapter makes the five quality goals of chapter 1 measurable. Each goal is broken down into the qualities it covers, and each quality into scenarios: one situation, what the system must do, and how a test or an audit checks it.
- Protection of data subjects comes first. Where a protective check cannot run, the system discloses nothing, even if a service is then unavailable.
- Where a source sets a figure, the scenario uses it. Where no source sets one, the target is still to be agreed and is tracked as an open point. We invent no thresholds.

</InShort>

This chapter holds the quality requirements of the Genome EDIC system: how well the system must do its work, and how we check it. [Chapter 1](/introduction) names the five most important quality goals, QG-1 to QG-5, in order of priority. This chapter doesn't repeat them. It breaks each goal down into the qualities it covers, and makes each quality measurable with quality scenarios <Cite id="arc42" />. Qualities that matter but are not top goals, such as availability and long-term reproducibility, are under *Other qualities*.

When two goals conflict, the goal with the higher priority wins, following the rules in chapter 1. The protection of [data subjects](/glossary#data-subject) comes first: the governance gives it the highest priority <GovRef id="VII.5.1" />. Legal duties under the <Acronym id="GDPR" />, the <Acronym id="EHDS" /> and the NIS2 Directive are not weighed against the goals. They are constraints, described in [chapter 2](/constraints).

**How to read a scenario.** Each scenario describes one situation and the response we expect. The columns follow the parts of a quality scenario in arc42, and keep its names *Source* and *Stimulus* <Cite id="arc42" />.

- **Source:** who or what starts the situation, for example a [User](/glossary#user), a [1+MG Data Host](/glossary#1mg-data-host), an attacker or a failing component. This is not the source of a figure: that is under *Measure*.
- **Stimulus:** the event: a request, a change, an attack or a fault.
- **Environment:** the state of the system at that moment, for example normal operation, peak load, degraded operation or a test environment.
- **Response:** what the system does.
- **Measure:** how a test or an audit checks the response, and its basis: the source that sets the figure, or why no figure is set yet.

We use the three kinds of scenario that arc42 suggests <Cite id="arc42" />. Usage scenarios show the system at work. Change scenarios show the system being changed, for example by a new data model or a new [Genome EDIC Member Country](/glossary#genome-edic-member-country). Failure scenarios show a component that fails or is attacked.

The scenarios are written as tests, not as promises. "Never" becomes "0 in every test run", and "always" becomes "100 % of an audit sample". They test what happens at the interfaces. So they apply in the same way to the [reference implementation](/glossary#reference-implementation) and to any other tool a Member Country chooses for its part, as long as it meets the same requirements <GovRef id="II.2" />.

Each scenario has a priority: high, medium or low. It ranks scenarios within a goal. It doesn't change the order of the goals.

**Targets.** Where a source sets a figure, the measure gives it and names the source: the governance, the EHDS, the GDPR, the NIS2 Directive or, marked as a draft, the HealthData@EU implementing act. Where no source sets one, the measure says *Target to be agreed*. We don't invent thresholds. The targets will come from the quality of service metrics and stress tests of the nodes <Cite id="gdi-d5.5" />, from service level agreements, and from the risk and quality management framework that the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) must adopt <GovRef id="V.1.1" />. Until they are set, the targets are an open point in [chapter 11](/risks#quality-targets).

Some scenarios rest on the implementing act for [HealthData@EU](/glossary#healthdataeu). That act is a Commission draft, not law <Cite id="hdeu-ia-draft" />. These scenarios say so, and we check them again once the act is adopted ([chapter 11](/risks#healthdata-eu-act)).

**IDs.** Each scenario has an ID, QS-1, QS-2 and so on, numbered in order. An ID is never reused. When a scenario is removed, its number is retired, and a new scenario takes the next free number. The retired numbers are listed at the end of this chapter, with what became of each.

## Quality tree

The quality tree shows how each goal breaks down. Under each goal are the qualities it covers, most of them named after the characteristics of the ISO/IEC 25010:2023 product quality model <Cite id="iso-25010" />. Under each quality are the scenarios that test it. The tree also works as a checklist: a quality with no scenario is not tested yet <Cite id="arc42" />.

<QualityTree />

## Quality scenarios

### QG-1 Protection of data subjects, by design and by default

These scenarios test four things. Personal data stay with the 1+MG Data Hosts. Only non-personal results leave a [secure processing environment (SPE)](/glossary#secure-processing-environment-spe). Each actor gets only the data its task needs, under [key-coded identifiers](/glossary#key-coded-identifier). Consent preferences, objections and the rights of data subjects apply every time, at every node.

Where a protective check can't run, the system discloses nothing (*fail closed*). The governance states this principle for disagreements on a disclosure: "If in doubt, no data should be disclosed" <GovRef id="VII.5.1" />. We apply it to every protective check. That extension is our own design rule, derived from data protection by design and by default <Cite id="gdpr" /> and the risk management framework proposed for the Genome EDIC <Cite id="b1mgplus-d2.9" />.

<QualityScenarios goal="QG-1" />

### QG-2 Verifiable trust across the federation

These scenarios test that every [central, national and local](/glossary#central-national-and-local-level) part proves it meets the same minimum requirements, through conformance tests and external audits <GovRef id="V.1.2" /> <GovRef id="V.1.3" />, and that a breach at one node gives no access to another <Cite id="b1mgplus-d2.10" />. They also test that a 1+MG Data Host releases data only on an authentic and current decision, and that every access to personal data traces to a person and a [User Organisation](/glossary#user-organisation).

<QualityScenarios goal="QG-2" />

### QG-3 Homogeneity towards the User

These scenarios test the system as the User sees it: one registration, one catalogue, one access request, one decision and one cohort across countries, whatever country holds the data and whatever software runs there. Homogeneity towards the user is the guiding principle of the governance <GovRef id="I" />.

<QualityScenarios goal="QG-3" />

### QG-4 Fits national and EHDS infrastructures, and follows changing rules

These scenarios test that a Member Country can replace a reference component with its own tool, or with a service of its national EHDS implementation, as long as it passes the same conformance tests <GovRef id="II.2" />. They also test that new data models, minimum requirements, review timeframes and HealthData@EU releases go into operation by configuration or a new interface version, without rebuilding components.

<QualityScenarios goal="QG-4" />

### QG-5 Scalability: grow without redesign

These scenarios test that the federation grows in countries, datasets, Users and access requests without redesign, and without manual work growing at the same pace <GovRef id="II.2" />. The capacity and response-time measures have no targets yet: they wait for the stress tests of the nodes ([chapter 11](/risks#quality-targets)).

<QualityScenarios goal="QG-5" />

### Other qualities

These qualities matter, but are not top goals: availability and business continuity, long-term reproducibility of analyses, timeliness of procedures, transparency and inclusivity towards data subjects and the public, and the cost of operation. Timeliness of procedures is tested where the system carries the deadline, as in QS-44, QS-45 and QS-140; people meet the deadlines of the review itself. Most secondary use can wait out a short outage, so availability is tested where an outage costs most: [healthcare reuse](/glossary#healthcare-reuse), the single [identity federation](/glossary#identity-federation) that all sign-in depends on, and the independence of the nodes from each other.

<QualityScenarios goal="other" />

## Retired scenarios

These scenario numbers are no longer used, and are never given to a new scenario.

<RetiredScenarios />
