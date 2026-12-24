---
title: "8.12 Types of dataset"
sidebar_position: 12
slug: /concepts/dataset-types
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rob Hooft (Health-RI)", "Wasiu Akanni (DKFZ)"]
status: draft
wave: 2
audience: [policy, legal, dpo, implementer]
governance_refs: ["II.1", "II.4", "III", "VI.1.2", "VI.1.3", "VI.1.5", "VI.2.2", "VI.4.3", "VI.4.4", "VI.4.5", "VI.4.6", "VII.1.3", "VII.2.1", "VII.2.2", "VII.2.4", "VII.3.1", "VII.3.2", "VII.4.3", "VII.4.4", "VII.4.5", "VII.4.6", "VII.4.7", "VII.5.1", "VII.5.4", "VII.5.5", "VIII.2.1", "VIII.2.2", "VIII.3.1", "VIII.3.3", "VIII.3.4"]
open_points: [dataset-type-choice, genome-edic-operational, joint-controllership, commission-spe, dataset-multiple-types, national-veto, external-inclusion-criteria, external-only-projects, genome-of-europe-governance, pooling-decision, direct-routing-to-data-holders, healthcare-review-time]
last_reviewed:
---

<InShort>

- The governance defines three types of dataset: 1+MG compliant, 1+MG cohort and externally governed. The type decides who takes the access decision, and who is controller for it.
- For 1+MG compliant datasets, a 1+MG Data Holder in the country decides. For 1+MG cohort datasets, the Genome EDIC CC decides, after the national reviewers the Member Country names have had the chance to review it, and after a review by the 1+MG DAC; the Genome EDIC is controller. Externally governed datasets are listed in the catalogue, labelled as external, and can be used in a 1+MG SPE; access to them follows their own rules, outside the 1+MG Data Governance.
- Every dataset states its type in the catalogue, and the system supports all three types. For Users, the procedure is the same for both 1+MG types.

</InShort>

## The problem

[Users](/glossary#user) often need data from several countries at once. For the access decision, the governance describes two alternative scenarios: the legal responsibility is at national level, or it lies with the [Genome EDIC](/glossary#genome-edic) legal entity <GovRef id="II.1" />. It also allows datasets that don't follow the 1+MG Data Governance at all <GovRef id="VII.2.1" />.

If the system doesn't know which case applies to a dataset, it can't send an access request to the right reviewers, name the right [controller](/glossary#controller), or tell the User what to expect.

## The three types

The glossary gives the governance definitions word for word. In short:

| Type | What it means | Who decides on access | Controller for the access decision |
|---|---|---|---|
| [1+MG compliant datasets](/glossary#1mg-compliant-datasets) | Made available under the 1+MG Data Governance, with the legal responsibility for the access decision at national level | A [1+MG Data Holder](/glossary#1mg-data-holder) in the [Member Country](/glossary#genome-edic-member-country) <GovRef id="VII.5.4" /> | The 1+MG Data Holder <GovRef id="III" /> |
| [1+MG cohort datasets](/glossary#1mg-cohort-datasets) | Made available under the 1+MG Data Governance, with the legal responsibility for the access decision at the Genome EDIC | The [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc), which adopts and documents the decision <GovRef id="VII.5.5" /> | The Genome EDIC <GovRef id="III" /> |
| [Externally governed datasets](/glossary#externally-governed-datasets) | Can be found in the catalogue if they meet inclusion criteria on quality and <Acronym id="ELSI" />, but are not made available under the 1+MG Data Governance <GovRef id="III" /> | Their own data provider, or a [health data access body](/glossary#health-data-access-body) under the <Acronym id="EHDS" /> <GovRef id="VII.3.1" /> | Outside the 1+MG Data Governance |

A note on words: in its sections on discovery and access requests, the governance calls the providers of externally governed datasets "[1+MG Data Providers](/glossary#1mg-data-provider)" <GovRef id="VII.2.1" /> <GovRef id="VII.3.1" />. By the governance's definitions, they don't act as 1+MG Data Providers for these datasets <GovRef id="III" />. This documentation calls them providers of externally governed datasets.

For both 1+MG types, the legal basis for the disclosure is consent, or a legislative act at country, regional or Union level that explicitly mandates the sharing <GovRef id="III" />; for 1+MG compliant data the act must provide for the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) <GovRef id="VI.1.2" />. The information and consent at inclusion name the controller for the disclosure, so the type is fixed before inclusion <GovRef id="VI.1.5" />. [8.6](/concepts/legal-basis-and-consent) gives the details.

## The rule

1. **Every dataset must state its type** in the catalogue, and with whom the data access application is shared. For 1+MG cohort datasets, the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) provides this information <GovRef id="VI.4.4" />; for 1+MG compliant datasets, the 1+MG Data Holder does <GovRef id="VI.4.5" />.
2. **The Member Country chooses the type** of its datasets. The governance asks each Member Country to decide on a national strategy for the responsibility of downstream data disclosure, and to nominate, where applicable, its 1+MG Data Holders <GovRef id="VI.1.3" />. The architecture reads this as the choice between the two 1+MG types; the level of that choice (country, 1+MG Data Provider or dataset) remains open.
3. **The system must support both decision paths for every dataset,** and one access request may cover datasets of both types.
4. **For Users, the procedure must be the same for both 1+MG types.** The Genome EDIC CC remains their one-stop shop and tells them the outcome <GovRef id="VII.5.5" />.
5. **Externally governed datasets must not enter the 1+MG review.** For them, inclusion means only a listing in the central catalogue, labelled as external <GovRef id="VII.2.1" />; they should meet inclusion criteria on quality and ELSI <GovRef id="III" />. The Genome EDIC CC lets the User contact the data provider of these datasets directly, or sends them to the EU dataset catalogue <GovRef id="VII.3.1" />. A 1+MG [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) must let the User, the data provider or a health data access body import the data, after documentation and a security review by the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) <GovRef id="VIII.3.1" /> <GovRef id="VIII.3.3" />. In the SPE, they are handled like the User's own data.

Until the Genome EDIC is operational, only externally governed datasets can be accessed through the system.

## How it works in each phase

This table is the one place for the rules per type of dataset and per phase; other pages link here.

| Phase | 1+MG compliant datasets | 1+MG cohort datasets | Externally governed datasets |
|---|---|---|---|
| **Inclusion and catalogue** | The 1+MG Data Provider includes the data, as controller for the inclusion <GovRef id="VI.2.2" /> <GovRef id="VI.4.3" />. The 1+MG NCP checks them and sends the metadata to the Genome EDIC catalogue <GovRef id="VI.4.4" />. The 1+MG Data Holder receives the data and holds them legally for secondary use, as controller <GovRef id="VI.4.5" />; a [1+MG Data Host](/glossary#1mg-data-host) that is not the 1+MG Data Holder is its [processor](/glossary#processor), and signs a data processing agreement <GovRef id="VI.4.6" /> | Same inclusion and checks. The Genome EDIC holds the data legally; a 1+MG Data Host in the country holds them on its behalf, as its processor <GovRef id="III" /> <GovRef id="VI.4.6" /> | Inclusion means only a listing: they can be found in the central Genome EDIC data catalogue, which the Genome EDIC CC runs, clearly labelled as external <GovRef id="VII.2.1" />. They should meet inclusion criteria on quality and ELSI <GovRef id="III" />. Who sets and checks the criteria is open |
| **Discovery** ([research](/glossary#research), [policy development](/glossary#policy-development), <Acronym id="QM" /> in healthcare) | [Subject-level data discovery](/glossary#subject-level-data-discovery) is already processing of personal data. The User states the purpose and the search criteria first <GovRef id="VII.2.4" />. The [User Organisation](/glossary#user-organisation) and the 1+MG Data Holder, as controller for the disclosure, are [joint controllers](/glossary#joint-controllers) <GovRef id="VII.1.3" />. The 1+MG Data Holder performs the data protection impact assessment (<Acronym id="DPIA" />); the Genome EDIC may prepare it where it is joint controller <GovRef id="VII.2.2" />. Whether it is, is open ([8.2](/concepts/roles)) | Same, with the Genome EDIC as controller for the disclosure <GovRef id="VII.1.3" />. The Genome EDIC CC performs the DPIA <GovRef id="VII.2.2" /> | Found in the catalogue, labelled as external <GovRef id="VII.2.1" />. No subject-level discovery under the 1+MG Data Governance |
| **Access request** | Submitted through the Genome EDIC CC <GovRef id="VII.3.1" />, which routes it to the [1+MG DAC](/glossary#1mg-dac) and, through the 1+MG NCP, to each 1+MG Data Holder concerned <GovRef id="VII.3.2" /> <GovRef id="VII.4.4" />. Whether it may also go straight to the 1+MG Data Holder is open | Submitted through the Genome EDIC CC <GovRef id="VII.3.1" />, which routes it to the 1+MG DAC and, through the 1+MG NCP, to the national reviewers the Member Country names <GovRef id="VII.3.2" /> <GovRef id="VII.4.4" /> <GovRef id="VII.4.7" />; for [healthcare reuse](/glossary#healthcare-reuse), see the last row | The User is sent to the data provider or to the EU dataset catalogue <GovRef id="VII.3.1" /> |
| **Review** (research, policy development, [QM in healthcare](/glossary#quality-management-in-healthcare)) | By an internal or external [Local DAC](/glossary#local-dac) (data access committee) without conflicts of interest, as the 1+MG Data Holder organises it, considering the opinion of the 1+MG DAC <GovRef id="VII.4.6" /> | By the national reviewers the Member Country names (1+MG Data Providers, Local DACs or another body it finds suitable) <GovRef id="VII.4.7" />, and by the 1+MG DAC. A national veto is possible where applicable <GovRef id="VII.5.1" /> | Outside the 1+MG Data Governance |
| **Decision** (research, policy development, QM in healthcare) | The 1+MG Data Holder, as controller <GovRef id="VII.5.4" />. Whether the Genome EDIC is joint controller with it is open <GovRef id="VII.2.2" /> <GovRef id="VII.5.5" /> ([8.2](/concepts/roles) proposes it). The system collects the decisions, and informs stakeholders through the 1+MG NCP <GovRef id="VII.5.4" /> | The Genome EDIC CC: it adopts and documents the decision, based on the opinions of the national reviewers <GovRef id="VII.4.7" /> and the 1+MG DAC, and informs stakeholders through the 1+MG NCP <GovRef id="VII.5.5" />. The Genome EDIC is controller <GovRef id="III" /> | Outside the 1+MG Data Governance |
| **Data protection impact assessment (<Acronym id="DPIA" />)** | The 1+MG Data Holder: a principal DPIA of the disclosure procedure with regular updates and prior consultation before the first access, and a specific DPIA for a disclosure with high risk <GovRef id="VII.5.4" />; supported by the Genome EDIC CC <GovRef id="VII.5.5" /> | The Genome EDIC, through the Genome EDIC CC, with prior consultation <GovRef id="VII.5.5" /> | Outside the 1+MG Data Governance |
| **Use** | In a 1+MG SPE <GovRef id="II.1" />, or, where applicable, in the SPE provided by the European Commission <GovRef id="VIII.2.2" />; when that applies is open. For research, the Member Country may allow temporary [pooling](/glossary#pooling) in a certified SPE, or "data streaming", where the purpose can't be achieved in a federated way, or would be too complicated to implement that way <GovRef id="VIII.3.4" />. For 1+MG compliant datasets, who decides on pooling is open. The governance doesn't define "data streaming". The User Organisation is controller for the downstream use <GovRef id="VII.1.3" />. The Genome EDIC is its processor, and the SPE providers are the Genome EDIC's sub-processors <GovRef id="VIII.2.1" />; [8.2](/concepts/roles) sets out the chain of agreements | Same | Imported into a 1+MG SPE, under the dataset's own rules, after documentation and a security review by the 1+MG IT infrastructure provider <GovRef id="VIII.3.1" /> <GovRef id="VIII.3.3" />. There they are handled like the User's own data: where the project also uses 1+MG data, the User Organisation is controller for their use <GovRef id="VII.1.3" /> <GovRef id="VIII.3.1" />. For a project that uses only externally governed data, on what basis the User gets an SPE, and who is controller, is open. After linkage, the Genome EDIC's sub-processors take measures to reduce the risk of identification <GovRef id="VIII.3.1" /> <GovRef id="VIII.3.3" /> |
| **Healthcare reuse** | No formal access decision per request: access rests on the framework [data use agreement](/glossary#data-use-agreement) of the User Organisation <GovRef id="VII.5.4" />. One member of the 1+MG DAC checks the plausibility of the request, in principle within 1 working day, or up to 3 in justified cases; this timeframe is to be reviewed once there is experience with it. A co-reviewer checks the request too, so that two people check it; the Genome EDIC CC agrees with the 1+MG Data Holder who the co-reviewer is <GovRef id="VII.4.3" />. The 1+MG NCP informs the 1+MG Data Holder of the request and of the outcome at once <GovRef id="VII.4.5" /> | Same: no access decision per request <GovRef id="VII.4.3" /> <GovRef id="VII.5.4" />. At least two people check the request <GovRef id="VII.4.3" />. The 1+MG NCP channels the information to the national stakeholders after the 1+MG DAC's check <GovRef id="VII.4.5" /> | Not applicable |

## Data not related to individuals

The three types are all data about individuals. The governance doesn't cover access to data not related to individuals, such as reference genomes (standard sequences used for comparison) or pre-computed statistics like allele frequencies (how often each variant of a gene occurs in a population); a separate data governance is expected from the Genome of Europe project <GovRef id="II.4" />. If the system offers such data, for example allele frequencies derived from Genome of Europe data, the rules for access to them are not known yet. Where a [health data holder](/glossary#health-data-holder) under the EHDS holds such data, and they are non-personal, it must give access to them through a trusted open database (EHDS Art. 60(5)) <Cite id="ehds" />.

Genome of Europe is the first project that collects genomes explicitly for 1+MG, to generate data for the Genome EDIC (GDI D1.6, section 1) <Cite id="gdi-d1.6" />. Access to its subject-level datasets follows the project's own rules: in the system, they are externally governed datasets. Whether they meet the inclusion criteria for the catalogue is open.

## Where it applies

These parts of the architecture ask *what differs per type of dataset?* and build on this page:

- **Concepts:** [8.2 Controllers, processors and responsibilities](/concepts/roles), [8.6 Legal basis, consent and objection](/concepts/legal-basis-and-consent), [8.10 Metadata and semantic interoperability](/concepts/metadata-and-interoperability).
- **Elsewhere in the architecture:** the requirements (the most important ones in [chapter 1](/introduction); the complete list, with the types of dataset each one applies to, in the [appendix](/appendix/requirements)); the [responsible parties](/glossary#responsible-party) and the system boundary ([chapter 3](/context)); the User Portal and central data catalogue, access request management, and access review and decision support ([chapter 5](/building-blocks)); data inclusion, registration of the User Organisation, the data access request, review and decision, the data use agreement and healthcare reuse ([chapter 6](/runtime)).

## Legal and governance basis

- **Governance:** three lifecycle phases, each with its own controller(s), and two scenarios for the access decision <GovRef id="II.1" />; the definitions of the three types <GovRef id="III" />; the Member Country's national strategy for the responsibility of downstream disclosure <GovRef id="VI.1.3" />, taken before inclusion because it becomes part of the consent <GovRef id="VI.1.5" />; why externally governed datasets were added <GovRef id="VII.2.1" />. The sections cited in the tables above give each responsibility.
- **<Acronym id="GDPR" />:** the controller (Art. 4(7)) and the data protection impact assessment (Art. 35) <Cite id="gdpr" />. [8.2](/concepts/roles) gives the controllers and processors of every processing operation.
- **EHDS:** for data made available under the EHDS, the User finds them in the EU dataset catalogue (Art. 79) and applies to a health data access body, or through [HealthData@EU](/glossary#healthdataeu) for cross-border data (Art. 67) <GovRef id="VII.3.1" /> <Cite id="ehds" />.

:::caution[Open points]
- **At which level the type of a dataset is chosen.** The Member Country decides the national strategy for downstream disclosure <GovRef id="VI.1.3" />. Whether it chooses once for the country, per 1+MG Data Provider or per dataset, and whether it may nominate no 1+MG Data Holder at all, is open.
- **Whether one dataset can be of more than one type,** for example part of it disclosed as 1+MG compliant data and part as 1+MG cohort data. The governance doesn't say.
- **When a national veto applies** to 1+MG cohort data ("where applicable") <GovRef id="VII.5.1" />: to be detailed in [chapter 6](/runtime).
- **Who sets and checks the inclusion criteria** on quality and ELSI for externally governed datasets <GovRef id="III" />.
:::
