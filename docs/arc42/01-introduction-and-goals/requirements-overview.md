---
title: "1.1 Requirements overview"
sidebar_position: 1
slug: /introduction/requirements
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Dylan Spalding (CSC)", "Kjell Petersen (UiB)"]
status: draft
wave: 2
audience: [policy, legal, elsi, implementer]
governance_refs: ["II.2", "II.3", "V.1.3", "V.2.2", "V.2.6", "VI.1.1", "VI.1.3", "VI.1.4", "VI.1.5", "VI.2.1", "VI.2.2", "VI.3.1", "VI.3.2", "VI.3.3", "VI.4.1", "VI.4.2", "VI.4.4", "VII.1.2", "VII.1.3", "VII.1.4", "VII.2.1", "VII.2.3", "VII.2.4", "VII.3.1", "VII.3.2", "VII.3.4", "VII.4.1", "VII.4.3", "VII.4.4", "VII.4.6", "VII.5.2", "VII.5.3", "VII.5.4", "VII.5.5", "VIII.1.2", "VIII.2.1", "VIII.2.2", "VIII.3.3", "VIII.3.4"]
open_points: [identity-link-interfaces, healthcare-professional-check, national-information-flow, data-use-agreement-signatory, repeated-consent, catalogue-metadata, commission-spe, data-streaming, pooling-decision, healthdata-eu-connection, ehds-access-applications, healthdata-eu-act, genome-edic-operational, healthcare-reuse-ehds, dataset-type-choice, authorised-participant-remit]
last_reviewed:
---

<InShort>

- This page lists the most important requirements on the system, in short "shall" sentences. They follow the data: bringing data in (inclusion), finding and requesting them (access), and analysing them (use). A last group comes from the European Health Data Space.
- The complete list is on the *Requirements* page, in the appendix. Only that list has the requirements that apply in every phase, such as logging and the rights of data subjects.
- Each row names the section it comes from, and the chapter that describes it in detail.

</InShort>

## How to read this page

The requirements come from the <Acronym id="1+MG" /> Data Governance <Cite id="dg" /> and the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" />. This page lists the most important requirements that shape the architecture. For the complete reference, see [Requirements](/appendix/requirements).

Each row is one requirement on the [Genome EDIC system](/glossary#genome-edic-system):

- **shall**: mandatory;
- **should**: recommended, used only where the source itself says "should";
- **may**: optional.

The rows are functional requirements: what the system does. What limits it is in [chapter 2](/constraints), as constraints. How well it must work, such as deadlines, is in [chapter 10](/quality), as quality scenarios. The lifecycle scenarios of [chapter 6](/runtime) give the steps.

Each row has an identifier, so that other pages can refer to it. An identifier never changes, and this page is an extract, so the numbers have gaps and are not in order. The column *Type of use* follows the governance, which marks rules that apply only to some types of use.

## The five most important requirements

The system serves the goals described in [chapter 1](/introduction). These five requirements shape the architecture most, because the others depend on them. Each one summarises the rows named in brackets; the binding text is in the rows.

1. **Common data and metadata models.** The system shall let each [1+MG Data Provider](/glossary#1mg-data-provider) transform and describe its data with the common data and metadata models, so that data from different countries can be analysed together (REQ-IN-1, REQ-IN-19).
2. **Find every dataset, and apply once.** The system shall let [Users](/glossary#user) find every dataset, whatever its country and type ([chapter 8](/concepts)), and request all the 1+MG data a project needs with one access request. [Externally governed datasets](/glossary#externally-governed-datasets) are labelled as external, and follow their own access procedure (REQ-AC-2, REQ-AC-4).
3. **Rules that depend on the type of use.** The system shall apply the rules of each of the four types of use <GovRef id="II.3" />: [research](/glossary#research), [policy development](/glossary#policy-development), [quality management in healthcare](/glossary#quality-management-in-healthcare) (<Acronym id="QM" />) and [healthcare reuse](/glossary#healthcare-reuse). Each has its own request form, and the rules differ. For example, healthcare reuse has no [subject-level data discovery](/glossary#subject-level-data-discovery) and no formal access decision for each request, and the governance describes streaming and [pooling](/glossary#pooling) data for research only (REQ-AC-3, REQ-AC-4, REQ-AC-133, REQ-US-5a).
4. **National review for each dataset, and a decision by its controller.** For research, policy development and quality management in healthcare, the system shall send each access request to the [1+MG DAC](/glossary#1mg-dac) and to the national reviewers of each dataset, and let the [controller](/glossary#controller) for the disclosure of each dataset take the decision. Healthcare reuse follows a shorter procedure, described under [Data access](#data-access) (REQ-IN-2, REQ-AC-5, REQ-AC-133).
5. **Personal data stay in the secure processing environment.** The system shall let Users analyse personal data only in a secure processing environment (<Acronym id="SPE" />), and download only non-personal results (REQ-US-1).

## Data inclusion

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-IN-1 | The system shall let 1+MG Data Providers transform their data into the common data models. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.2.1" /> <GovRef id="VI.2.2" /> | data inclusion ([chapter 6](/runtime)); the common data models ([chapter 8](/concepts)) |
| REQ-IN-19 | The system shall let 1+MG Data Providers describe each dataset with the common metadata models, including a quality label. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.3.1" /> <GovRef id="VI.3.2" /> <GovRef id="VI.3.3" /> | metadata models and the quality label ([chapter 8](/concepts)) |
| REQ-IN-2 | The system shall let the [Genome EDIC Member Country](/glossary#genome-edic-member-country) record the type of each of its datasets: [1+MG cohort dataset](/glossary#1mg-cohort-datasets) or [1+MG compliant dataset](/glossary#1mg-compliant-datasets). | All | <GovRef id="VI.1.3" /> | types of dataset ([chapter 8](/concepts)); the level at which the type is chosen is open |
| REQ-IN-3 | The system shall keep the current consent preferences and objections of each [data subject](/glossary#data-subject) with their data, in machine-readable form. | All | <GovRef id="VI.1.1" /> <GovRef id="VI.1.4" /> <GovRef id="VI.1.5" /> | data inclusion ([chapter 6](/runtime)); consent ([chapter 8](/concepts)) |
| REQ-IN-5 | When data are included, the system shall replace direct identifiers with [key-coded identifiers](/glossary#key-coded-identifier). | All | <GovRef id="VI.4.1" /> <GovRef id="VII.5.2" /> | key-coded identifiers ([chapter 8](/concepts)); the interfaces to the link between identity and key-coded identifiers are open |
| REQ-IN-30 | The system shall publish a dataset in the central data catalogue only after its [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) has confirmed that its data and metadata meet the 1+MG and national requirements. | All | <GovRef id="VI.4.2" /> <GovRef id="VI.4.4" /> | the compliance check ([chapter 6](/runtime)) |

## Data access

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-AC-1 | The system shall let the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) vet each [User Organisation](/glossary#user-organisation) that registers, and record the scope of access it is vetted for. | All | <GovRef id="VII.1.2" /> | registration of the User Organisation ([chapter 6](/runtime)) |
| REQ-AC-2 | The system shall let Users find all datasets, whatever their country and type, with externally governed datasets labelled as external. | All | <GovRef id="VI.3.1" /> <GovRef id="VII.2.1" /> | data discovery ([chapter 6](/runtime)); types of dataset ([chapter 8](/concepts)) |
| REQ-AC-3 | When a User runs a subject-level data discovery, the system shall return only the number of matching records. | Research, policy development, QM in healthcare | <GovRef id="VII.2.1" /> <GovRef id="VII.2.3" /> <GovRef id="VII.2.4" /> | discovery ([chapter 6](/runtime)); output control ([chapter 8](/concepts)). A number below the minimum set in the data protection impact assessment is never returned ([chapter 10](/quality)). The governance does not say directly that the User sees only a count, and it names no minimum: both are the architecture's reading of <GovRef id="VII.2.3" /> and <GovRef id="VII.2.4" />. |
| REQ-AC-4 | The system shall let Users request all the 1+MG data a project needs with one access request, on the form for its type of use. | All | <GovRef id="VII.3.1" /> | the access request ([chapter 6](/runtime)) |
| REQ-AC-5 | When an access request is valid, the system shall send it to the 1+MG DAC and, through the 1+MG NCPs, to the national reviewers of each dataset. | Research, policy development, QM in healthcare | <GovRef id="VII.3.1" /> <GovRef id="VII.3.2" /> <GovRef id="VII.4.4" /> <GovRef id="VII.4.6" /> | review and decision ([chapter 6](/runtime)); the national reviewers are the 1+MG Data Providers, Local DACs or other bodies that the country names or, for 1+MG compliant datasets, the 1+MG Data Holder with its Local DAC; deadlines ([chapter 10](/quality)) |
| REQ-AC-133 | The system shall let the [1+MG Data Holder](/glossary#1mg-data-holder), for 1+MG compliant datasets, and the Genome EDIC CC, for 1+MG cohort datasets, take the access decision and set its conditions. | Research, policy development, QM in healthcare | <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" /> | review and decision ([chapter 6](/runtime)); the controller of each processing ([chapter 8](/concepts)) |
| REQ-AC-7a | When an access decision is taken, the system shall send it to the User, the User Organisation and the 1+MG NCPs, with its conditions or the reasons for a rejection. | Research, policy development, QM in healthcare | <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" /> | review and decision ([chapter 6](/runtime)) |
| REQ-AC-7b | When an access request is approved, in whole or in part, the system shall produce one [data use agreement](/glossary#data-use-agreement) that covers all the data approved in the request. | Research, policy development, QM in healthcare | <GovRef id="VII.5.5" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.2.2" /> | the data use agreement ([chapter 6](/runtime)) |
| REQ-AC-8 | When an access request is approved, the system shall send the project information, with a lay summary, to the 1+MG NCPs and 1+MG Data Holders concerned. | Research, policy development, QM in healthcare | <GovRef id="V.2.2" /> <GovRef id="VII.5.3" /> <GovRef id="VIII.1.2" /> | transparency ([chapter 6](/runtime)); timing ([chapter 10](/quality)) |

**Healthcare reuse** follows a shorter procedure:

- There is no formal access decision for each request. Access rests on the framework data use agreement that the User Organisation signs when it registers <GovRef id="VII.1.3" /> <GovRef id="VII.5.4" />.
- At least two people still check each request, and it goes ahead only if their check is positive. Both are in the 1+MG DAC or, for 1+MG compliant datasets, one is there and one is agreed with the 1+MG Data Holder <GovRef id="VII.4.3" />.
- The User starts with statistical data, and asks for more detailed information step by step <GovRef id="VII.3.1" /> <GovRef id="VII.3.4" />.
- The system must be able to check in real time that the User is a licensed healthcare professional, or staff under medical secrecy, authorised under that agreement <GovRef id="VII.1.3" /> <GovRef id="VII.1.4" />. How this check works is open.

The rows for healthcare reuse are in the complete list. [Chapter 6](/runtime) describes the steps.

## Data use

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-US-1 | The system shall let Users analyse personal data only in an SPE, and download only non-personal results. | All | <GovRef id="II.2" /> <GovRef id="VIII.2.2" />; EHDS Art. 61(4), Art. 73(2) <Cite id="ehds" /> | processing in the SPE ([chapter 6](/runtime)): a 1+MG SPE or, where applicable, the SPE of the Commission; output control ([chapter 8](/concepts)) |
| REQ-US-3a | Where access rests on a data use agreement, the system shall make available in the SPE, to authorised Users, only the data that the agreement covers. | All | <GovRef id="VIII.3.3" /> | processing in the SPE ([chapter 6](/runtime)) |
| REQ-US-28 | The system shall let a User analyse data from several Genome EDIC Member Countries together, by federated analysis across their SPEs. | All | <GovRef id="VIII.3.3" /> | federated analysis ([chapter 8](/concepts)): the analysis runs in the SPE of each country, and the data stay there. The governance asks for tools for federated analysis, and says that SPEs "should" allow efficient analysis across countries: the "shall" is the architecture's choice. |
| REQ-US-5a | Where the Genome EDIC Member Country allows it, the system shall let Users stream or temporarily pool data for research that federated analysis cannot serve. | Research | <GovRef id="V.1.3" /> <GovRef id="VIII.3.4" /> | processing in the SPE ([chapter 6](/runtime)); otherwise the data stay federated ([chapter 8](/concepts)). Open: what streaming means, and who decides on pooling for 1+MG compliant datasets. |
| REQ-US-3b | When a User is suspected of breaching purpose limitation or confidentiality, the system shall let the 1+MG SPE provider revoke the User's access. | All | <GovRef id="VIII.3.3" /> | security incidents ([chapter 6](/runtime)); purpose limitation means that the User may use the data only for the approved purpose; the 1+MG SPE provider is the 1+MG IT infrastructure provider that runs the SPE; time to revoke ([chapter 10](/quality)) |
| REQ-US-13 | When a data subject's request changes the data, such as a correction, the system shall create a new version of the dataset and tell the Users who work with it. | All | <GovRef id="V.2.2" /> <GovRef id="V.2.6" /> | data subject rights ([chapter 6](/runtime)); dataset versioning ([chapter 8](/concepts)) |
| REQ-US-11 | The system shall publish statistics on access, and a public register of access requests and approved projects. | All | <GovRef id="VII.5.5" /> <GovRef id="VIII.1.2" /> | transparency ([chapter 6](/runtime)). The governance says "should" for the register of approved projects <GovRef id="VIII.1.2" />: the "shall" is the architecture's choice. |

## Requirements from the EHDS

These rows apply only once the [Genome EDIC](/glossary#genome-edic) is an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu) and connected to it (EHDS Art. 75(4)) <Cite id="ehds" />. What it must meet before that, including the compliance check, is in [chapter 2](/constraints), and the design is in [chapter 8](/concepts). Some rows cite the Commission's draft implementing act on [HealthData@EU](/glossary#healthdataeu) <Cite id="hdeu-ia-draft" />. It is not adopted yet, and may still change.

| ID | Requirement | Type of use | Source | Detail |
|---|---|---|---|---|
| REQ-EH-2 | Where the Genome EDIC is an authorised participant in HealthData@EU, the system shall publish to the EU dataset catalogue the metadata of 1+MG cohort datasets and 1+MG compliant datasets only. | All | <GovRef id="VI.4.2" /> <GovRef id="VII.2.1" /> <GovRef id="VII.3.1" />; EHDS Art. 2(2)(y), Art. 79(1), Art. 79(2), recital 86 <Cite id="ehds" />; the draft implementing act Art. 4(1)(c), Art. 4(1)(d), Art. 5(3)(d) <Cite id="hdeu-ia-draft" /> | metadata ([chapter 8](/concepts)); whether 1+MG compliant datasets are within the remit of the Genome EDIC is open |
| REQ-EH-3 | Where the Genome EDIC is an authorised participant in HealthData@EU, the system shall receive the access applications that come through HealthData@EU, and put them through the same review as other access requests. | Research, policy development, QM in healthcare | <GovRef id="VII.3.1" /> <GovRef id="VII.3.2" /> <GovRef id="VII.4.1" />; EHDS Art. 67(2)(d), Art. 67(3), Art. 68(5), Art. 75(6) <Cite id="ehds" />; the draft implementing act Art. 4(1)(a), Art. 4(1)(b) <Cite id="hdeu-ia-draft" /> | connection to HealthData@EU ([chapter 8](/concepts)); whether healthcare reuse can go through HealthData@EU is open |
