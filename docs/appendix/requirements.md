---
title: "Requirements"
sidebar_position: 2
slug: /appendix/requirements
owner: "Bruno Pacheco (LNDS)"
reviewers: []
status: draft
wave: 2
audience: [implementer, policy, legal, dpo, security]
governance_refs: ["IV", "V", "VI", "VII", "VII.1.3", "VII.4.3", "VII.5.4", "VIII", "VIII.1.2"]
open_points: [dpbdd-infrastructure-requirements, governance-version-2, healthdata-eu-act]
last_reviewed:
---

<InShort>

- This page lists every requirement on the Genome EDIC system that comes from the 1+MG Data Governance (version 2025-12) and from the European Health Data Space (EHDS), including the Commission's draft implementing act on HealthData@EU, which is not adopted yet.
- The rows follow the data lifecycle: bringing data in (inclusion), finding and requesting them (access) and analysing them (use). Then come the rows that apply in every phase, and then the EHDS requirements. Under the lifecycle headings, the sub-headings follow the steps of the scenarios in chapter 6; under the EHDS, each sub-heading gives the condition that makes its rows apply.
- Chapter 1 shows a short extract of this list, with the same identifiers and text.

</InShort>

## How to read this page

The requirements come from the 1+MG Data Governance, version 2025-12 <Cite id="dg" />, and the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" />, including the Commission's draft implementing act on HealthData@EU <Cite id="hdeu-ia-draft" />, which is not adopted yet ([chapter 11](/risks#healthdata-eu-act)). Where a row differs from the section it cites, the section applies. Please report the difference to the page owner named at the top of the page. The requirements overview in [chapter 1](/introduction) is an extract of this list: the rows that shape the architecture.

This page lists every responsibility in the governance that the system must support, following the overview tables of the governance <GovRef id="IV" />, and the EHDS requirements that apply to the system. Many of these responsibilities are duties of organisations, for example of the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) or the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc). The system does not carry out those duties. Each row says what the system does to support the duty. Duties with no consequence for the system are left out.

The data protection by design and by default characterisation that the governance announces <GovRef id="VIII.1.2" /> may add requirements ([chapter 11](/risks#dpbdd-infrastructure-requirements)). The governance is a "living document" that will be further discussed and revised (GDI D2.4, section 6) <Cite id="dg" />. A later version may change rows ([chapter 11](/risks#governance-version-2)).

**Headings.** The rows sit under five headings. The first three follow the order of the governance overview <GovRef id="IV" />: *Data inclusion*, *Data access* and *Data use*. Then come *Across the lifecycle*, for what the overview treats as relevant for all processes, and *Requirements from the EHDS*. Under the first four, the sub-headings follow the steps of the lifecycle scenarios in [chapter 6](/runtime). Under the EHDS, each sub-heading names the condition that makes its rows apply.

**Keywords.** Each row is one requirement on the system:

- **shall**: mandatory;
- **should**: recommended, used only where the source itself says "should": the governance or, for an EHDS row, a recital of the EHDS;
- **may**: optional.

**Identifiers.** Each row has an identifier, so that other pages can refer to it. The prefix gives the heading the row sits under: REQ-IN (*Data inclusion*), REQ-AC (*Data access*), REQ-US (*Data use*), REQ-GN (*Across the lifecycle*) and REQ-EH (*Requirements from the EHDS*). A row keeps its identifier when it is reworded. It may move to another sub-heading, but never to another heading. So the numbers under a sub-heading are not in order. A row split in two takes the suffixes a and b. The identifier of a removed row is never reused: see [Retired identifiers](#retired-identifiers).

**Columns.**

- *ID*: the identifier of the row.
- *Requirement*: what the system must do. The system is always the subject.
- *Actor*: the governance actor whose responsibility the row supports, for example the [1+MG Data Provider](/glossary#1mg-data-provider), the 1+MG NCP or the [User](/glossary#user). Some rows under *Requirements from the EHDS* also, or only, name an EHDS actor: the [health data access body](/glossary#health-data-access-body) or the [health data holder](/glossary#health-data-holder). A few rows name the [data subject](/glossary#data-subject) whose right the row serves.
- *Type of use*: the types of use the row applies to: [research](/glossary#research), [policy development](/glossary#policy-development), [quality management in healthcare](/glossary#quality-management-in-healthcare) (<Acronym id="QM" />) and [healthcare reuse](/glossary#healthcare-reuse). The governance marks rules that apply only to some types of use.
- *Type of dataset*: the types of dataset the row applies to: [1+MG cohort datasets](/glossary#1mg-cohort-datasets), [1+MG compliant datasets](/glossary#1mg-compliant-datasets) and [externally governed datasets](/glossary#externally-governed-datasets).
- *Building block*: the building block in [chapter 5](/building-blocks) that delivers the row. "None yet" shows a gap: chapter 5 has no building block for this row so far.
- *Source*: the governance section, the EHDS article, or the article of the Commission's draft implementing act on HealthData@EU, that the row comes from. A draft article is always marked "draft implementing act".
- *Detail*: where the row is described, and the open points it depends on. Most rows point to the lifecycle scenarios of chapter 6 for the steps, or to [chapter 8](/concepts) for the concepts; some point to other chapters. Deadlines and other thresholds are left to [chapter 10](/quality), as quality scenarios. Each open point links its entry in chapter 11.

## Data inclusion

These rows cover how data enter the Genome EDIC, mostly from governance chapter VI <GovRef id="VI" />: the conditions for inclusion and the choice of the type of dataset, harmonisation and metadata, [data subjects](/glossary#data-subject)' choices and [key-coded identifiers](/glossary#key-coded-identifier), and the compliance check before a dataset is published. Most rows support the 1+MG Data Providers, the [1+MG Data Holders](/glossary#1mg-data-holder) and the 1+MG NCPs, who prepare and check each dataset before Users can find it.

### Conditions for inclusion and the type of dataset

<Requirements heading="Data inclusion > Conditions for inclusion and the type of dataset" />

### Harmonisation and metadata

<Requirements heading="Data inclusion > Harmonisation and metadata" />

### Data subjects' choices and key-coded identifiers

<Requirements heading="Data inclusion > Data subjects' choices and key-coded identifiers" />

### Compliance check, publication and hosting

<Requirements heading="Data inclusion > Compliance check, publication and hosting" />

## Data access

These rows cover how Users find data and obtain access, mostly from governance chapter VII <GovRef id="VII" />: the registration of [User Organisations](/glossary#user-organisation) and Users, the central data catalogue, [subject-level data discovery](/glossary#subject-level-data-discovery), the access request, its review by the [1+MG DAC](/glossary#1mg-dac) and the national reviewers, the decision and the [data use agreement](/glossary#data-use-agreement), and informing data subjects. Healthcare reuse requests have their own sub-heading, because they need no formal access decision and no new contract for each request: access rests on the framework data use agreement that the User Organisation signs when it registers, and the 1+MG DAC still checks each request <GovRef id="VII.1.3" /> <GovRef id="VII.4.3" /> <GovRef id="VII.5.4" />.

### Registration of User Organisations and Users

<Requirements heading="Data access > Registration of User Organisations and Users" />

### Information and support for Users

<Requirements heading="Data access > Information and support for Users" />

### Central data catalogue

<Requirements heading="Data access > Central data catalogue" />

### Subject-level data discovery

<Requirements heading="Data access > Subject-level data discovery" />

### The access request

<Requirements heading="Data access > The access request" />

### Routing the request to reviewers

<Requirements heading="Data access > Routing the request to reviewers" />

### Assessments, opinions, vetoes and mediation

<Requirements heading="Data access > Assessments, opinions, vetoes and mediation" />

### Healthcare reuse requests

<Requirements heading="Data access > Healthcare reuse requests" />

### Decision and data use agreement

<Requirements heading="Data access > Decision and data use agreement" />

### Informing data subjects and collecting their answers

<Requirements heading="Data access > Informing data subjects and collecting their answers" />

## Data use

These rows cover what happens once access is granted, mostly from governance chapter VIII <GovRef id="VIII" />: making data available under the data use agreement, processing in the secure processing environment (<Acronym id="SPE" />), changes to data in use, healthcare reuse with the treating healthcare professional, reaching back to data subjects and 1+MG Data Providers, transparency, results, archiving and [incidental findings](/glossary#incidental-findings). Most rows support the Users, the Genome EDIC CC and the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider).

### Making data available under the data use agreement

<Requirements heading="Data use > Making data available under the data use agreement" />

### Processing in the SPE

<Requirements heading="Data use > Processing in the SPE" />

### Breaches, revocation and bars

<Requirements heading="Data use > Breaches, revocation and bars" />

### Changes to data in use

<Requirements heading="Data use > Changes to data in use" />

### Healthcare reuse: individual records and the treating healthcare professional

<Requirements heading="Data use > Healthcare reuse: individual records and the treating healthcare professional" />

### Reaching back to data subjects and 1+MG Data Providers

<Requirements heading="Data use > Reaching back to data subjects and 1+MG Data Providers" />

### Transparency on data use

<Requirements heading="Data use > Transparency on data use" />

### Results, publications, IP and enriched data

<Requirements heading="Data use > Results, publications, IP and enriched data" />

### Archiving

<Requirements heading="Data use > Archiving" />

### Incidental findings and variant observations

<Requirements heading="Data use > Incidental findings and variant observations" />

## Across the lifecycle

These rows apply the same way in every phase, and carry the prefix REQ-GN. They cover security, identity, logging and compliance, and the information and rights of data subjects, mostly from the general aspects of the governance <GovRef id="V" />.

### Security, identity, logging and compliance

<Requirements heading="Across the lifecycle > Security, identity, logging and compliance" />

### Data subjects: information and rights

<Requirements heading="Across the lifecycle > Data subjects: information and rights" />

## Requirements from the EHDS

These rows apply only where the Genome EDIC, or an organisation in a [Genome EDIC Member Country](/glossary#genome-edic-member-country), has a role under the EHDS <Cite id="ehds" />, for example as an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu); each sub-heading states the condition that triggers its rows. Some rows cite the Commission's draft implementing act on HealthData@EU <Cite id="hdeu-ia-draft" />, and some rest on the draft alone. One row also draws on the Commission's draft implementing act on the requirements for secure processing environments <Cite id="ehds-spe-ia-draft" />. Both drafts may still change before they are adopted ([chapter 11](/risks#healthdata-eu-act)).

### Connection to HealthData@EU

These rows apply where the Genome EDIC is, or applies to become, an authorised participant in [HealthData@EU](/glossary#healthdataeu) (EHDS Art. 75(4) and 75(6)) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > Connection to HealthData@EU" />

### Dataset descriptions and the data quality and utility label

These rows apply where a 1+MG Data Provider or 1+MG Data Holder is also a [health data holder](/glossary#health-data-holder) under the EHDS (Art. 60 and 78), or where the Genome EDIC, as an authorised participant in HealthData@EU, connects its catalogue to the EU dataset catalogue (Art. 77 and 79) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > Dataset descriptions and the data quality and utility label" />

### Access applications through HealthData@EU

These rows apply where the Genome EDIC is an authorised participant in HealthData@EU and receives, through HealthData@EU, health data access applications for its data, on which it decides within its remit (EHDS Art. 67(3) and 68(5)) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > Access applications through HealthData@EU" />

### National roles for health data access bodies

These rows apply where an organisation that uses the system has a role towards a [health data access body](/glossary#health-data-access-body): a 1+MG Data Holder or 1+MG Data Provider that is a health data holder or a trusted health data holder, or a [Genome EDIC national entity](/glossary#genome-edic-national-entities) that performs tasks for the health data access body (EHDS Art. 50, 55, 60 and 72) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > National roles for health data access bodies" />

### SPEs that serve EHDS data permits

These rows apply where a 1+MG SPE serves a health data access body or a trusted health data holder, to give access to data under an EHDS [data permit](/glossary#data-permit) or to produce the response to an approved health data request, or where it serves an access approval of the Genome EDIC as authorised participant (EHDS Art. 68, 69, 72, 73 and 74) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > SPEs that serve EHDS data permits" />

### The SPE of the Commission

These rows apply where the Genome EDIC, as an authorised participant in HealthData@EU that issued an access approval, puts data in the secure processing environment provided by the Commission, where it is a joint controller and the Commission is processor (EHDS Art. 68(8) and 75(9)) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > The SPE of the Commission" />

### Results and findings under the EHDS

These rows apply where Users are [health data users](/glossary#health-data-user) under the EHDS, because they process data under a data permit, an approved health data request or an access approval of the Genome EDIC as authorised participant (EHDS Art. 61) <Cite id="ehds" />.

<Requirements heading="Requirements from the EHDS > Results and findings under the EHDS" />

## Retired identifiers

These identifiers are never reused. Each entry says where its content went.

<RetiredRequirements />
