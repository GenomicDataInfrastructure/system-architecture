---
title: "Quality scenarios"
sidebar_position: 3
slug: /appendix/quality-scenarios
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Alexandru Mahmoud (UL)", "Jonas Hagberg (SU)", "Rob Hooft (Health-RI)", "Jack Broeren (Health-RI)", "Giacinto Donvito (CNR)"]
status: draft
wave: 2
audience: [policy, security, implementer]
governance_refs: ["VII.3.4", "VII.4.1", "VII.4.4", "VII.4.5", "VII.4.8", "VII.5.3", "VII.5.5", "VIII.4.3", "VIII.8.3"]
open_points: [quality-targets, healthdata-eu-act]
last_reviewed:
---

<InShort>

- This page lists every quality scenario of the Genome EDIC system. A scenario describes one situation, what the system must do, and how a test or an audit checks it.
- The scenarios are grouped under the five quality goals, the most important goal first. Scenarios on other topics come last. Chapter 10 gives the overview.
- Where the governance and the law give no figure, a scenario has a proposed target. The proposals are not agreed yet: the architecture taskforce validates them first. Figures that many scenarios share stand together under *Common targets*.

</InShort>

## How to read this page

This is the complete list of the scenarios that test the [Genome EDIC system](/glossary#genome-edic-system). [Chapter 10](/quality) says what the scenarios of each goal test, and why they are written as tests.

**Finding a scenario.** Search this page for a number or a word, such as *objection* or *credentials*. The scenarios are grouped by quality goal, QG-1 to QG-5, which [chapter 1](/introduction) describes. Scenarios for qualities that matter but are not top goals come last, under *Other qualities*. Each table holds the scenarios for one quality, for example *Security: confidentiality*, or for a few that belong together. Chapter 10 shows all qualities in a tree, with links to their scenarios.

**Columns.** They follow arc42, a template for describing software architecture <Cite id="arc42" />.

- **Scenario:** a short title, and its priority: high, medium or low. Compare priorities only within one goal.
- **Source:** who or what starts the situation, for example a [User](/glossary#user), the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc), a [1+MG Data Host](/glossary#1mg-data-host), an attacker or a failing component. This is not the source of a figure: that is under *Measure*.
- **Stimulus:** what happens, for example a request, a change, an attack or a fault.
- **Environment:** the state of the system at that moment, for example normal operation, peak load, degraded operation or a test environment.
- **Response:** what the system does.
- **Measure:** how a test or an audit checks the response. After it comes its *basis*: where the figure comes from, or why no figure is set yet. Then come the *assumptions* that the scenario rests on, if any.

**Figures.** A figure in a measure has one of three origins:

- A source sets it, for example the 12 working days for objections in [QS-32](#qs-32). The basis names the source.
- It is a *pass mark*: where a source gives a rule but no figure, "never" becomes 0, and "always" becomes 100 %. This also holds where the basis doesn't explain a 0 or a 100 %. That the pass marks are this strict is an assumption, and so are some of the rules that they test. The appendix page [Open questions and assumptions](/appendix/open-questions) lists these assumptions, so that they can be reviewed.
- It is a *proposed target*: see *Targets* below.

**References.** <Acronym id="DG" /> stands for the 1+MG Data Governance, not for a Directorate-General: *DG VII.1.3* is its section VII.1.3. Codes such as *OPR-7* are the numbers of items in the source named next to them. Some sources are deliverables of projects, such as B1MG+, GDI and TEHDAS2: what a basis takes from them is a proposal or guidance. It is not binding, and the Genome EDIC has not adopted it.

**Targets.** *Proposed target* marks what the governance and the law leave open: a figure, a list or a method. The basis says where the proposal comes from: a guideline of an EU project or body, an EU rule for another system, a recognised standard, the practice of a comparable service or, where none of these helps, a *judgement*, which has no source of its own. A name in brackets after a figure, such as *common sample*, is one of the [common targets](#common-targets): the basis then says *common targets*, and the tables below give the origin. *Target to be agreed* marks the few points where a proposal has to wait for another decision. Who sets the targets is an open question.

**Drafts.** Some scenarios rest on Commission implementing acts that are still drafts, not law, and may change. Their basis says so: search this page for *draft* to find them.

**Identifiers.** The numbers don't run in sequence on this page, because the scenarios are grouped by goal and quality. The numbers of removed scenarios are never used again: see [Retired scenarios](#retired-scenarios).

## Common targets {#common-targets}

Many scenarios need the same kind of figure, for example how often an audit is repeated, or how fast an access ends. They share one value: a national node, which means everything that a Member Country runs for the system, then plans one yearly audit, not one for each scenario. A scenario gives the figure with its name in brackets. When a common target changes, it changes in every scenario that names it.

All values are proposals. Which working days count, those of the Genome EDIC CC or of each country, is open.

### Time to act {#time-to-act}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **End of access** | 1 hour from the recorded decision, registry change, alert or report to the end of every session and access, at every node. A planned end takes effect at once. | The recommended default lifetime of access tokens in research infrastructures (AARC-G081, section 4) <Cite id="aarc-g081" />. |
| **Changed choice** | 24 hours from recording a consent, withdrawal, objection or preference to its effect on discovery, invitations and every later release of data. Revoking the consent to a treating healthcare professional counts at once. | TEHDAS2 D8.1, section 5.7.1, accepts a daily update for the opt-out <Cite id="tehdas2-d8.1" />. The exception follows <GovRef id="VIII.4.3" />. |
| **Daily synchronisation** | 24 hours for each new, changed or withdrawn dataset description to reach the central data catalogue. | Practice of the Dutch [national health data catalogue](https://health-ri.atlassian.net/wiki/spaces/FSD/pages/950075393/5.+Metadata+harvesting) and of the [BBMRI-ERIC Directory](https://zenodo.org/records/10894111) of biobanks. |
| **Automatic message** | 15 minutes from one system to the next, repeats included. | The [connector of HealthData@EU](https://op.europa.eu/en/publication-detail/-/publication/bc31917d-b62b-11f1-81de-01aa75ed71a1) (release 8) makes up to 5 attempts, with a time-out of 60 seconds. The 15 minutes are a judgement. |
| **Working step** | 1 working day for a step that a person must take "immediately" or "without undue delay". | The governance gives this time for passing on or confirming information <GovRef id="VII.4.4" /> <GovRef id="VII.4.5" /> <GovRef id="VII.4.8" /> <GovRef id="VII.5.3" />. For other steps it is a judgement. |
| **Larger task** | 5 working days for a task of several steps by people. | A judgement, by analogy with the 5 working days for the initial assessment of the [1+MG DAC](/glossary#1mg-dac) <GovRef id="VII.4.1" />. |
| **Incident message** | 24 hours in total, from the moment the first node or the Genome EDIC CC is aware, to the first message to everybody who must know. Details follow later. | TEHDAS2 D7.4, OPR-20 <Cite id="tehdas2-d7.4" />; the early warning of NIS2, Art. 23(4)(a) <Cite id="nis2" />. |
| **Reminder** | When half of a period has passed, and again when a quarter of it is left. | The [test portal of HealthData@EU](https://op.europa.eu/en/publication-detail/-/publication/03c1ba79-b62c-11f1-81de-01aa75ed71a1) (release 8) reminds at half of the time; the [help desk of EGI](https://docs.egi.eu/internal/helpdesk/features/quality-of-support-levels/), a federation of computing centres, warns when 75 % has passed. |
| **Answer limit** | 15 working days for the answer to a question, or the message that there is none. | The rule of the Commission for letters from the public, Decision (EU) 2024/3083 <Cite id="ec-good-administration" />. |

### Records {#records}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Record retention** | 10 years after the end of the project, or until its last archiving period ends if that is later. Without a project: 10 years after the decision. | The governance gives 10 years as an example for archives <GovRef id="VIII.8.3" />. The Finnish data permit authority keeps requests for statistics [for 10 years](https://findata.fi/en/about-findata/our-privacy-policy/), but applications for data permits permanently. |
| **SPE log retention** | 5 years from the event, or until 1 year after the [data permit](/glossary#data-permit) or [data use agreement](/glossary#data-use-agreement) ends if that comes sooner. Never less than 1 year. Longer only where national law asks for it, or for an audit or investigation under way. | The Commission's draft act on SPEs, Art. 16(4), gives this rule for data permits; it is a draft, not law <Cite id="ehds-spe-ia-draft" />. TEHDAS2 D7.4, OPR-18, recommends 5 years too <Cite id="tehdas2-d7.4" />; at least 1 year is the law (<Acronym id="EHDS" /> Art. 73(1)(e)) <Cite id="ehds" />. |
| **Deletion delay** | 1 month after the end of a retention or archiving period, and 3 months for copies in backups. | The model agreement of SURF, the IT cooperative of Dutch education and research (EOSC-ENTRUST D14.3, table 6.2.1) <Cite id="eosc-entrust-d14.3" />. The 3 months are a judgement. |

### Audits and tests {#audits-and-tests}

Where a scenario names a test, an audit or a sample without an interval or a size, the row for this kind of check applies. A test of an outage, a restore or an incident is a *drill*. A test at high load, or with test users, is a *load or user test*. Every other test with test data is a *common test run*, also one with faults caused on purpose.

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Audit interval** | Once a year, by auditors who are independent of the audited work: own staff or external auditors. One yearly audit covers all scenarios that name this interval. | TEHDAS2 D7.4, OPR-7 <Cite id="tehdas2-d7.4" />; ENISA guidance, points 2.2.3 and 2.3.4 <Cite id="enisa-nis2-guidance" />. |
| **External audit** | At least every 3 years, and after a significant change or a serious security incident. A report is current for 3 years, as long as no critical finding is open; a certificate until its end date. | TEHDAS2 D7.4, OPR-7 <Cite id="tehdas2-d7.4" />: the usual cycle of an ISO/IEC 27001 certificate. |
| **Common sample** | 60 items chosen at random for each audited provider, or all of them if there are fewer. Where the check is automatic: all items. | A calculation: with 0 errors in 60 items, fewer than 5 % of all items are wrong, with 95 % confidence. |
| **Common test run** | At admission, at each new version of the interface or component, and at least every 3 months, with synthetic test data. A new version is a release that changes an interface or a safeguard; a routine patch does not count. | B1MG+ D2.10, AC7 and AC8, for admission and regular intervals <Cite id="b1mgplus-d2.10" />; ENISA guidance, point 6.5.2, for a new version <Cite id="enisa-nis2-guidance" />. The 3 months follow the CIS Controls, safeguard 7.5: automatic scans of internal systems <Cite id="cis-controls" />. |
| **Load or user test** | Before the service opens, and at each major release. | A judgement: the same times as for the check of accessibility ([QS-214](#qs-214)). |
| **Penetration test** | At admission, after each major change, and once a year, by testers who do not run the system. | CIS Controls, safeguards 18.2 and 18.5 <Cite id="cis-controls" />; ENISA guidance, point 6.5.2 <Cite id="enisa-nis2-guidance" />. |
| **Drill** | Once a year: containment of an incident, recovery and restore. | ENISA guidance, points 3.5.5, 4.1.4 and 4.3.4 <Cite id="enisa-nis2-guidance" />. |
| **Vulnerability scan** | Automatic, at least once a week. | ENISA guidance, point 6.7.3 <Cite id="enisa-nis2-guidance" />. |

### Corrections {#corrections}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Time to correct a vulnerability** | Critical or high (a score of 7.0 or more in the <Acronym id="CVSS" />): 14 days after a fix is available. If it is already used in attacks: protected or closed within 1 working day. | Cyber Essentials, United Kingdom, for the 14 days and the score <Cite id="cyber-essentials" />. The 1 working day is a judgement. |
| **Time to correct a finding** | After a failed test or an audit: action plan within 15 working days. Critical finding: function switched off within 1 working day, corrected within 2 months. All others: 3 months. Critical means that data could be disclosed, a choice of a [data subject](/glossary#data-subject) ignored, or access given without a right. | Implementing Regulation (EU) 2026/2083 on MyHealth@EU, Art. 8 and 12, gives the 15 working days and the 2 months to national contact points <Cite id="myhealth-eu-ia-2026-2083" />. The rest is a judgement. |
| **Reporting period** | Every 3 months, with one figure for each calendar month where uptime is reported. | In GDI, the nodes report their readiness every quarter (GDI D5.5, section 3) <Cite id="gdi-d5.5" />. |
| **Failed files** | For each node and reporting period: at most 5 % of files fail the submission checks, at most 5 % lack necessary metadata (or 1 file each, where fewer than 20 were submitted), at most 1 % arrive damaged, at most 0.1 % of stored files are found damaged. In what is published or provided: 0. | A judgement: no source found. |

### Service levels {#service-levels}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Central availability** | 99.5 % of each calendar month, planned maintenance not counted, in at least 11 of any 12 months. | TEHDAS2 D6.4, R15.3.3 <Cite id="tehdas2-d6.4" />. The 11 of 12 months are a judgement. |
| **Node availability** | 99 % of each calendar month, planned maintenance not counted, in at least 11 of any 12 months. | TEHDAS2 D5.3, section 10.1 <Cite id="tehdas2-d5.3" />. The 11 of 12 months are a judgement. |
| **Planned maintenance** | At most 4 hours with 5 working days of notice, or 12 hours with 10 working days of notice. Central services: outside 08:00 to 18:00 Brussels time on working days. | Implementing Regulation (EU) 2022/1463 on the once-only system, Art. 27(2), for the notice <Cite id="once-only-ia-2022-1463" />. The hours follow the Commission's [service level arrangement](https://ec.europa.eu/digital-building-blocks/sites/download/attachments/615481586/OOTS-CS-Query-Service-SLA-v1.0.pdf) for the query service of that system, section 3.2. |
| **Outage** | No answer for 5 minutes in a row. | The Commission counts [the query service of its once-only system](https://ec.europa.eu/digital-building-blocks/sites/download/attachments/615481586/OOTS-CS-Query-Service-SLA-v1.0.pdf) as unavailable after 300 seconds. |
| **Answer time** | Normal load: 95 % of requests within 2 seconds, 99 % within 5 seconds. Peak load: 95 % within 5 seconds. | TEHDAS2 D6.4, R15.3.1 <Cite id="tehdas2-d6.4" />. |
| **Normal and peak load** | Normal load: the busiest hour of the last 3 months, at least 50 requests at the same moment (160 for central services at the planned size). Peak load: twice the normal load. | TEHDAS2 D6.4, R15.3.1 <Cite id="tehdas2-d6.4" />, for the 50, the formula behind the 160 and the factor of two. The busiest hour is a judgement. |
| **Planned size** | 27 Member Countries with one national node each, 1,000 datasets, 500 User Organisations, 5,000 registered Users, 500 of them at the same time. | A judgement. For comparison: Finland counts [about 5,000 users](https://findata.fi/en/annual-report-2024/) in its secure environments. |
| **Request test volume** | 10 times the access requests of a normal month, and at least 1,000 test requests in one run, all under review at the same time, in a test environment that mirrors production. | A judgement: no source found. |
| **Central recovery time** | 4 hours after a failure, 24 hours after the loss of a whole site, 1 hour for the service that confirms authorisations to the <Acronym id="SPE" />s. | The HealthData@EU platform plans 2 hours (section 6.8.1) <Cite id="hdeu-platform-r8" />; [OpenAthens](https://www.openathens.net/app/uploads/2026/06/OA0002_OA_SLA_DOCUMENT_ACCESSIBILTY_CHECKED_v2.pdf), a sign-in service in the United Kingdom, 4 hours. The 24 hours and the 1 hour are a judgement. |
| **Node recovery time** | 1 working day after a failure; 5 working days after an attack or the loss of a whole site. The identity link and the choices of data subjects: always 1 working day. For lost datasets, see [QS-212](#qs-212). | [EGI](https://documents.egi.eu/document/31), a federation of computing centres, asks a site to explain an outage of more than 24 hours. The other times are a judgement. |
| **Loss of data** | 0 for access requests, assessments, decisions, agreements, logs, identity links, choices of data subjects, dataset versions and stored files. At most 1 hour for other data of a central service. At most 24 hours for the work of Users in an SPE. | The 0 follows <GovRef id="VII.5.5" /> for access requests, assessments and decisions, and GDI D2.2 for stored files <Cite id="gdi-d2.2" />; elsewhere it is a judgement, and so is the 1 hour. The HealthData@EU platform plans 5 minutes for databases and 24 hours for files <Cite id="hdeu-platform-r8" />. |

### Protection {#protection}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Minimum count** | Subject-level data discovery: 10 persons; a result of 0 to 9 shows as "fewer than 10". Exports from an SPE: 5 persons. The same numbers hold for the difference between two results. The <Acronym id="DPIA" /> may set another number, with its reasons. | Discovery: a judgement, close to the practice of [PCORnet](https://pmc.ncbi.nlm.nih.gov/articles/PMC5961824/), a research network in the United States that hides counts under 11. Exports: practice of [Genomics England](https://re-docs.genomicsengland.co.uk/airlock_rules/) and of [FinnGen](https://docs.finngen.fi/working-in-the-sandbox/quirks-and-features/how-to-download-results-from-your-ivm/sandbox-download-requests-rules-and-examples-for-minimum-n) (5). |

### Versions and users {#versions-and-users}

| Name | Proposed target | Where it comes from |
|---|---|---|
| **Reference analyses** | Four analyses: counts and descriptive statistics by group; allele frequency; survival curve with hazard ratio; genome-wide association study with meta-analysis. On synthetic test data. For a single dataset, only the analyses that it has data for; for a single tool, only those that it supports. | <GovRef id="VII.3.4" />; GDI D6.3, section 4.1.2 <Cite id="gdi-d6.3" />; GDI D8.1, section 5.2 <Cite id="gdi-d8.1" />. |
| **Transition period** | 12 months with two versions, from the day the central services support the new version; at most one breaking version a year. The decision that adopts the version can set another date; a date set by law, or an urgent security fix, comes first. | By analogy with EHDS Art. 105, which gives one year for each change of the main characteristics of the health data for primary use <Cite id="ehds" />. One breaking version a year is a judgement. |
| **Date of a new EU act** | By the date from which the act applies: 26 March 2029 for the implementing acts under EHDS Art. 70, 73(5), 75(12), 77(4) and 78(6). If an act applies at once: as soon as possible for what it binds, and within the transition period for the rest. | EHDS Art. 105 <Cite id="ehds" />, for the date. The rule for an act that applies at once is a judgement. |
| **Task success** | At least 80 % of all test users who do the task complete it, with the number of test users stated. | A test of tax pages by the [Government of Canada](https://design.canada.ca/research-summaries/taxfiling-research-summary.html) aimed at 80 %, or 20 points more than before; the [EU guideline on package leaflets](https://health.ec.europa.eu/system/files/2016-11/2009_01_12_readability_guideline_final_en_0.pdf) asks for 16 of 20 readers (annex, section 5). |

## QG-1 Protection of data subjects, by design and by default {#qg-1}

<QualityScenarios goal="QG-1" />

## QG-2 Verifiable trust across the federation {#qg-2}

<QualityScenarios goal="QG-2" />

## QG-3 Homogeneity towards the User {#qg-3}

<QualityScenarios goal="QG-3" />

## QG-4 Fits national and EHDS infrastructures, and follows changing rules {#qg-4}

<QualityScenarios goal="QG-4" />

## QG-5 Scalability: grow without redesign {#qg-5}

<QualityScenarios goal="QG-5" />

## Other qualities

<QualityScenarios goal="other" />

## Retired scenarios

These scenario numbers are no longer used, and are never given to a new scenario.

<RetiredScenarios />
