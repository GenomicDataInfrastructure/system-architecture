---
title: "1.1 Requirements overview"
sidebar_position: 1
slug: /introduction/requirements
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rob Hooft (Health-RI)", "Griet De Clercq (VIB)", "Daniel Ciurea (ICDG)"]
status: draft
wave: 2
audience: [policy, legal, elsi, implementer]
governance_refs: ["II.2", "II.3", "V.1.3", "V.2.2", "V.2.6", "VI.1.1", "VI.1.3", "VI.1.4", "VI.1.5", "VI.2.1", "VI.2.2", "VI.3.1", "VI.3.2", "VI.3.3", "VI.4.1", "VI.4.2", "VI.4.4", "VII.1.2", "VII.1.3", "VII.1.4", "VII.2.1", "VII.2.3", "VII.2.4", "VII.3.1", "VII.3.2", "VII.3.4", "VII.4.1", "VII.4.3", "VII.4.4", "VII.4.6", "VII.4.8", "VII.5.2", "VII.5.3", "VII.5.4", "VII.5.5", "VIII.1.2", "VIII.2.1", "VIII.2.2", "VIII.3.3", "VIII.3.4", "VIII.5.1"]
last_reviewed:
---

<InShort>

- This page lists the most important requirements on the system, in short "shall" sentences. They follow the data: bringing data in (inclusion), finding and requesting them (access), and analysing them (use). A last group comes from the European Health Data Space.
- The complete list is on the *Requirements* page, in the appendix. Only that list has the requirements that apply in every phase, such as logging and the rights of data subjects.

</InShort>

## How to read this page

The requirements come from the <Acronym id="1+MG" /> Data Governance <Cite id="dg" /> and the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" />. The complete list, with a full reading guide, is the appendix page [Requirements](/appendix/requirements).

Each row is one functional requirement: what the [Genome EDIC system](/glossary#genome-edic-system) does. "Shall" means mandatory. Some rows rest on an assumption, for example a "shall" where the governance says "should". The complete list names the assumption in each of these rows, and the appendix page [Open questions and assumptions](/appendix/open-questions) explains them. [Chapter 2](/constraints) gives the constraints, which limit the system. The column *Detail* names the chapters that describe a topic, or will when they are written: [chapter 6](/runtime) has the steps, [chapter 8](/concepts) the concepts. [Chapter 10](/quality) says how well the system must work. The quality scenarios (QS) that test it are on the appendix page *Quality scenarios*, for example QS-140 for the deadlines.

A source marked "draft" is the Commission's draft implementing act on [HealthData@EU](/glossary#healthdataeu) <Cite id="hdeu-ia-draft" />. It is not adopted yet, and may still change.

An identifier never changes, and this page is an extract, so the numbers have gaps and are not in order.

## The five most important requirements

The system serves the goals described in [chapter 1](/introduction). These five requirements shape the architecture most, because the others depend on them. The binding text is in the rows named in brackets.

1. **Common data and metadata models.** Every [1+MG Data Provider](/glossary#1mg-data-provider) uses the same models, so that data from different countries can be analysed together (REQ-IN-1, REQ-IN-19).
2. **Find every dataset, and apply once.** One catalogue shows [Users](/glossary#user) every dataset, whatever its country and type. One access request covers all the 1+MG data a project needs (REQ-AC-2, REQ-AC-4).
3. **Rules that depend on the type of use.** The four types of use are [research](/glossary#research), [policy development](/glossary#policy-development), [quality management in healthcare](/glossary#quality-management-in-healthcare) (<Acronym id="QM" />) and [healthcare reuse](/glossary#healthcare-reuse) <GovRef id="II.3" />. Each has its own request form and rules. Healthcare reuse has no search over individual records ([subject-level data discovery](/glossary#subject-level-data-discovery)), and no formal access decision for each request. The governance describes streaming and [pooling](/glossary#pooling) for research only (REQ-AC-3, REQ-AC-4, REQ-AC-133, REQ-US-5a).
4. **National review for each dataset, and a decision by its controller.** For research, policy development and QM in healthcare, each access request goes to the [1+MG DAC](/glossary#1mg-dac) and to the national reviewers of each dataset. The [controller](/glossary#controller) for the disclosure of each dataset decides (REQ-IN-2, REQ-AC-5, REQ-AC-133).
5. **Personal data stay in the [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />).** Users analyse them there, and can download only non-personal results (REQ-US-1).

## Data inclusion

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-IN-1 | The system shall let 1+MG Data Providers transform their data into the common data models. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.2.1" /> <GovRef id="VI.2.2" /> | data inclusion ([chapter 6](/runtime)); data models ([chapter 8](/concepts)) |
| REQ-IN-19 | The system shall let 1+MG Data Providers describe each dataset with the common metadata models, including a quality label. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.3.1" /> <GovRef id="VI.3.2" /> <GovRef id="VI.3.3" /> | metadata models and the quality label ([chapter 8](/concepts)) |
| REQ-IN-2 | The system shall let the [Genome EDIC Member Country](/glossary#genome-edic-member-country) record the type of each of its datasets: [1+MG cohort dataset](/glossary#1mg-cohort-datasets) or [1+MG compliant dataset](/glossary#1mg-compliant-datasets). | All | <GovRef id="VI.1.3" /> | types of dataset ([chapter 8](/concepts)); the level at which the type is chosen is open |
| REQ-IN-3 | The system shall keep the current consent preferences and objections of each [data subject](/glossary#data-subject) with their data, in machine-readable form. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.1.4" /> <GovRef id="VI.1.5" /> | data inclusion ([chapter 6](/runtime)); consent ([chapter 8](/concepts)) |
| REQ-IN-5 | When data are included, the system shall replace direct identifiers with [key-coded identifiers](/glossary#key-coded-identifier). | All | <GovRef id="VI.4.1" /> <GovRef id="VII.5.2" /> | key-coded identifiers ([chapter 8](/concepts)); the interfaces to the link between identity and key-coded identifiers are open |
| REQ-IN-30 | The system shall publish a dataset in the central data catalogue only after its [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) has confirmed that its data and metadata meet the 1+MG and national requirements. | All | <GovRef id="VI.4.2" /> <GovRef id="VI.4.4" /> | the compliance check ([chapter 6](/runtime)). 1+MG NCP: 1+MG National Coordination Point. |

## Data access

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-AC-1 | The system shall let the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) vet each [User Organisation](/glossary#user-organisation) that registers, and record the scope of access it is vetted for. | All | <GovRef id="VII.1.2" /> | registration of the User Organisation ([chapter 6](/runtime)) |
| REQ-AC-2 | The system shall let Users find all datasets, whatever their country and type, with [externally governed datasets](/glossary#externally-governed-datasets) labelled as external. | All | <GovRef id="VI.3.1" /> <GovRef id="VII.2.1" /> | data discovery ([chapter 6](/runtime)); types of dataset ([chapter 8](/concepts)) |
| REQ-AC-3 | When a User runs a subject-level data discovery, the system shall return only the number of matching records. | Research, policy development, QM in healthcare | <GovRef id="VII.2.1" /> <GovRef id="VII.2.3" /> <GovRef id="VII.2.4" /> | discovery ([chapter 6](/runtime)); output control ([chapter 8](/concepts)). A number below the minimum set in the data protection impact assessment is never returned (QS-37). Returning only a count, with this minimum, implements the built-in safeguards of <GovRef id="VII.2.3" />, and no personal data are transmitted to the User <GovRef id="VII.2.4" />. |
| REQ-AC-4 | The system shall let Users request all the 1+MG data a project needs with one access request, on the form for its type of use. | All | <GovRef id="VII.3.1" /> | the access request ([chapter 6](/runtime)) |
| REQ-AC-5 | When an access request is valid, the system shall send it to the 1+MG DAC and, through the 1+MG NCPs, to the national reviewers of each dataset. | Research, policy development, QM in healthcare | <GovRef id="VII.3.1" /> <GovRef id="VII.3.2" /> <GovRef id="VII.4.4" /> <GovRef id="VII.4.6" /> | review and decision ([chapter 6](/runtime)); deadlines (QS-140). National reviewers: the bodies that the country names or, for 1+MG compliant datasets, the [1+MG Data Holder](/glossary#1mg-data-holder) with its [Local DAC](/glossary#local-dac). |
| REQ-AC-133 | The system shall let the 1+MG Data Holder, for 1+MG compliant datasets, and the Genome EDIC CC, for 1+MG cohort datasets, take the access decision and set its conditions. | Research, policy development, QM in healthcare | <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" /> | review and decision ([chapter 6](/runtime)); the controller of each processing ([chapter 8](/concepts)) |
| REQ-AC-7a | When an access decision is taken, the system shall send it to the User, the User Organisation and the 1+MG NCPs, with its conditions or the reasons for a rejection. | Research, policy development, QM in healthcare | <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" /> | review and decision ([chapter 6](/runtime)) |
| REQ-AC-7b | When an access request is approved, in whole or in part, the system shall produce one [data use agreement](/glossary#data-use-agreement) that covers all the data approved in the request. | Research, policy development, QM in healthcare | <GovRef id="VII.5.5" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.2.2" /> | the data use agreement ([chapter 6](/runtime)) |
| REQ-AC-8 | When an access request is approved, the system shall send the project information, with a lay summary, to the 1+MG NCPs and 1+MG Data Holders concerned. | Research, policy development, QM in healthcare | <GovRef id="V.2.2" /> <GovRef id="VII.5.3" /> <GovRef id="VIII.1.2" /> | transparency ([chapter 6](/runtime)); timing (QS-45) |
| REQ-AC-87 | For healthcare reuse, the system shall let a User ask for more detailed data step by step in the same access request, with a justification for each step. | Healthcare reuse | <GovRef id="VII.3.1" /> <GovRef id="VII.3.4" /> <GovRef id="VIII.5.1" /> | the access request ([chapter 6](/runtime)): statistical results first, then individual records, then information on individual patients that goes beyond the data in the system (QS-181) |
| REQ-AC-91 | When a User submits a healthcare reuse request, the system shall check that the User still belongs to the User Organisation and is a licensed healthcare professional or staff under medical secrecy. | Healthcare reuse | <GovRef id="VII.1.3" /> <GovRef id="VII.1.4" /> <GovRef id="VII.4.3" /> <GovRef id="VII.4.8" /> | identity and authorisation ([chapter 8](/concepts)): only persons whom the User Organisation has authorised under its framework data use agreement; a check in real time (QS-76). How the check works is open. |
| REQ-AC-92 | The system shall send each step of a healthcare reuse request to the 1+MG DAC, and let the step go ahead only where the 1+MG DAC has approved it. | Healthcare reuse | <GovRef id="VII.4.3" /> <GovRef id="VIII.5.1" /> | review ([chapter 6](/runtime)). Access rests on the framework data use agreement that the User Organisation signs when it registers <GovRef id="VII.1.3" />, without a formal access decision for each request <GovRef id="VII.5.4" /> ([chapter 2](/constraints)). |
| REQ-AC-94 | The system shall release the outcome of each step of a healthcare reuse request only after at least two people have checked that step. | Healthcare reuse | <GovRef id="VII.4.3" /> | review ([chapter 6](/runtime)). For 1+MG compliant datasets, one of the two is agreed with the 1+MG Data Holder (QS-172). |

## Data use

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-US-1 | The system shall let Users analyse personal data only in an SPE, and download only non-personal results. | All | <GovRef id="II.2" /> <GovRef id="VIII.2.2" />; EHDS Art. 61(4), Art. 73(2) <Cite id="ehds" /> | processing in the SPE ([chapter 6](/runtime)): a 1+MG SPE or, where applicable, the SPE of the Commission; output control, the check of every export ([chapter 8](/concepts)) |
| REQ-US-3a | Where access rests on a data use agreement, the system shall make available in the SPE, to authorised Users, only the data that the agreement covers. | All | <GovRef id="VIII.3.3" /> | processing in the SPE ([chapter 6](/runtime)) |
| REQ-US-28 | The system shall let a User analyse data from several Genome EDIC Member Countries together, by federated analysis across their SPEs. | All | <GovRef id="VIII.3.3" /> | federated analysis ([chapter 8](/concepts)): the analysis runs in the SPE of each country, and the data stay there |
| REQ-US-5a | Where the Genome EDIC Member Country or, for pooling 1+MG compliant datasets, the 1+MG Data Holder allows it, the system shall let Users stream or temporarily pool data for research, where other ways cannot achieve the purpose or would be too complicated. | Research | <GovRef id="V.1.3" /> <GovRef id="VIII.3.4" /> | processing in the SPE ([chapter 6](/runtime)); otherwise the data stay federated ([chapter 8](/concepts)). Open: what streaming means, and whether the decision on pooling for 1+MG compliant datasets moves from the 1+MG Data Holder to the country. |
| REQ-US-3b | When a User is suspected of breaching purpose limitation or confidentiality, the system shall let the 1+MG SPE provider revoke the User's access. | All | <GovRef id="VIII.3.3" /> | security incidents ([chapter 6](/runtime)); time to revoke (QS-80). Purpose limitation: use only for the approved purpose. 1+MG SPE provider: the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) that runs the SPE. |
| REQ-US-13 | When a data subject's request changes the data, such as a correction, the system shall create a new version of the dataset and tell the Users who work with it. | All | <GovRef id="V.2.2" /> <GovRef id="V.2.6" /> | data subject rights ([chapter 6](/runtime)); dataset versioning ([chapter 8](/concepts)) |
| REQ-US-11 | The system shall publish statistics on access, and a public register of access requests and approved projects. | All | <GovRef id="VII.5.5" /> <GovRef id="VIII.1.2" /> | transparency ([chapter 6](/runtime)) |

## Requirements from the EHDS

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-EH-2 | Where the [Genome EDIC](/glossary#genome-edic) is an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu), the system shall publish to the EU dataset catalogue the metadata of 1+MG cohort datasets and 1+MG compliant datasets only. | All | <GovRef id="VI.4.2" /> <GovRef id="VII.2.1" /> <GovRef id="VII.3.1" />; EHDS Art. 2(2)(y), Art. 79(1), Art. 79(2), recital 86 <Cite id="ehds" />; the draft implementing act Art. 4(1)(c), Art. 4(1)(d), Art. 5(3)(d) <Cite id="hdeu-ia-draft" /> | metadata ([chapter 8](/concepts)); whether 1+MG compliant datasets are within the remit of the Genome EDIC is open |
| REQ-EH-3 | Where the Genome EDIC is an authorised participant in HealthData@EU, the system shall receive the access applications that come through HealthData@EU, and put them through the same review as other access requests. | Research, policy development, QM in healthcare | <GovRef id="VII.3.1" /> <GovRef id="VII.3.2" /> <GovRef id="VII.4.1" />; EHDS Art. 67(2)(d), Art. 67(3), Art. 68(5), Art. 75(6) <Cite id="ehds" />; the draft implementing act Art. 4(1)(a), Art. 4(1)(b) <Cite id="hdeu-ia-draft" /> | connection to HealthData@EU ([chapter 8](/concepts)); whether healthcare reuse can go through HealthData@EU is open |
