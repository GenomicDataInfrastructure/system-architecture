---
title: "2.3 Technical constraints"
sidebar_position: 3
slug: /constraints/technical
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Iulia Maria Sabau (ICDG)", "Dylan Spalding (CSC)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.1", "II.2", "II.3", "III", "V.1.2", "V.1.3", "VI.1.1", "VI.1.2", "VI.1.5", "VI.2.1", "VI.2.2", "VI.3.1", "VI.3.2", "VI.3.3", "VI.4.4", "VII.2.1", "VII.3.1", "VIII.2.2", "VIII.3.2", "VIII.3.3", "VIII.8.1", "VIII.8.2", "VIII.8.4"]
last_reviewed:
---

<InShort>

- Personal data stay in a federated infrastructure, as a rule in the country they come from. The exception is research, where streaming or temporary pooling may be allowed. Users analyse the data in secure processing environments, and can download only non-personal results.
- All countries use common data models, one central data catalogue, one user portal and one access request form for each type of use. The technical requirements must stay compatible with the European Health Data Space.
- Each Member Country chooses its own tools, as long as they meet the common requirements. Which concrete standards the system must use is still to be worked out.

</InShort>

A row is one constraint: what the system must have or use, its source, and what follows for the design.

The rows come from the <Acronym id="1+MG" /> Data Governance <Cite id="dg" />, called "the governance" here. It is not law: its rules apply once the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts them <GovRef id="III" />, and bind the other parties through the agreements they sign <GovRef id="V.1.2" />. Technical rules that a legal act sets are in [2.1](/constraints/legal).

## Where data are held and analysed {#data-and-analysis}

These rows apply to the personal data of [data subjects](/glossary#data-subject), for every type of use.

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Federated data.** Personal data are held in a federated IT infrastructure and, as a rule, remain in the countries. They come together across borders by harmonising data, IT infrastructure and governance, not by moving them to one place. | <GovRef id="II.2" /> <GovRef id="I" /> <GovRef id="II.3" /> | The design must work with data in many places: a central store of these data is ruled out. For [research](/glossary#research), streaming or temporary [pooling](/glossary#pooling) may be allowed, which can bring data into another Member Country: see [2.2](/constraints/organisational#access-and-use). |
| **Analysis in a secure processing environment.** [Users](/glossary#user) process 1+MG data in a 1+MG [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) or, where applicable, in the SPE that the European Commission provides under the European Health Data Space (<Acronym id="EHDS" />). All 1+MG SPEs must meet the same minimum requirements. | <GovRef id="VIII.2.2" /> <GovRef id="VIII.3.3" /> | Every analysis must run in such an SPE. Who provides the SPEs is in [2.2](/constraints/organisational#member-country). When 1+MG data may be processed in the Commission's SPE is open; what the EHDS asks for it is in [2.1](/constraints/legal#healthdata-eu). |
| **Only non-personal results leave.** Users can download only non-personal results of analysis or aggregation, and must not export personal data. | <GovRef id="II.2" /> <GovRef id="VIII.2.2" /> | An SPE must hold personal data back, and let only non-personal results out to Users. What Users must report or hand over is in [2.2](/constraints/organisational#access-and-use). Who checks outputs before they leave, and how, also when results from several SPEs are combined, is open; under a [data permit](/glossary#data-permit), the EHDS says who ([2.1](/constraints/legal#ehds-data-permits)). |

## Common models, catalogue and form {#common-models}

These rows make the data of all countries usable together. They apply to [1+MG compliant](/glossary#1mg-compliant-datasets) and [1+MG cohort datasets](/glossary#1mg-cohort-datasets), and the row on the catalogue also to [externally governed datasets](/glossary#externally-governed-datasets).

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Common data models.** [1+MG Data Providers](/glossary#1mg-data-provider) transform their data into the data models and standards that the Assembly of Members adopts. The minimum specifications that the Commission may set for datasets of high impact (EHDS Art. 80 <Cite id="ehds" />) must be considered in these models, and curated datasets should comply with them. | <GovRef id="VI.2.2" /> <GovRef id="VI.1.1" /> <GovRef id="VI.2.1" /> | Every dataset must be in the adopted models, at least for its 1+MG minimum dataset, before it is included. The models may change, so the design must be able to follow new versions. |
| **Machine-readable metadata.** 1+MG Data Providers describe their data in the format that the Assembly of Members adopts. The minimum <Acronym id="ELSI" /> metadata models must allow a harmonised, machine-readable description of the data, the Users and the types of use. | <GovRef id="VI.1.1" /> <GovRef id="VI.1.2" /> <GovRef id="VI.1.5" /> <GovRef id="VI.3.2" /> <GovRef id="VI.3.3" /> | Components must be able to read consent and allowed uses from the metadata, so that workflows can be automated, at least in part. Member Countries should help 1+MG Data Providers generate metadata automatically. |
| **One catalogue and one portal.** Users find all data in one central data catalogue, offered through the 1+MG User Portal, whatever the country. Externally governed datasets can be found there too, clearly labelled as external. | <GovRef id="VII.2.1" /> | The central catalogue and the portal must be the entry point for Users. Where its metadata come from is in [2.2](/constraints/organisational#who-decides-what). |
| **Access request form.** The 1+MG User Portal captures each request for 1+MG data in one form, specific to the type of use, with structured and free-text information. | <GovRef id="VII.3.1" /> | One form must cover all 1+MG data that a project needs, from all countries. How this form fits the EHDS is in the next group. |

## Fit with the European Health Data Space {#ehds-fit}

It should be possible to integrate the system seamlessly into the EHDS, with functions that the EHDS alone can't provide <GovRef id="II.2" />. The 1+MG rules may be stricter than the EHDS, for example where they prefer federation to pooling, but the technical requirements must stay compatible with it <GovRef id="V.1.3" />. These rows apply to the whole system. What the law itself requires, and of whom, is in the four groups on the EHDS in [2.1](/constraints/legal#ehds-general).

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Fit with the EU dataset catalogue.** The ELSI metadata must allow integration into the EHDS data catalogue, and may go beyond it. The central data catalogue must be interoperable with the EU dataset catalogue, and should hold at least the same information. | <GovRef id="VI.1.1" /> <GovRef id="VII.2.1" /> | The 1+MG metadata models must include what the EU dataset catalogue needs. Which 1+MG metadata profile does this is open. |
| **Fit with the EHDS application form.** The access request form of the 1+MG User Portal must integrate into the central EHDS form. It may go beyond it for additional assessments, or where the EHDS form is less structured. | <GovRef id="VII.3.1" /> | The form must be able to follow the EHDS templates, which are still a **draft** <Cite id="ehds-templates-ia-draft" />. |
| **SPEs that fit the EHDS.** 1+MG SPEs should be compatible with the requirements for [authorised participants in HealthData@EU](/glossary#authorised-participant-in-healthdataeu), and suited to serve [health data access bodies](/glossary#health-data-access-body). An SPE that is to be usable in the EHDS must comply with its rules for SPEs. | <GovRef id="VIII.3.3" /> <GovRef id="VIII.3.2" /> <GovRef id="V.1.3" /> | The design of an SPE must take the EHDS rules in [2.1](/constraints/legal#ehds-data-permits) into account from the start. Those on security and federation are partly still a **draft** <Cite id="ehds-spe-ia-draft" />. |

## Security measures {#security}

This row applies to every [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider), central, national or local. Audit, certification and accreditation are in [2.2](/constraints/organisational#audit-certification-accreditation).

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Measures that match the high risk.** Every 1+MG IT infrastructure provider implements technical and organisational measures that reflect the high risk of its operations. They include secure storage and processing environments, reliable authentication and authorisation, access logging, encryption and, in accordance with the policies of the Assembly of Members, reduced identifiability of tabular data. | <GovRef id="V.1.3" /> | Every part that holds or processes data must have these measures. Authentication must cover the person and their status, for example as an employee of a [User Organisation](/glossary#user-organisation). |

## Reproducibility {#reproducibility}

These rows apply to research and [healthcare reuse](/glossary#healthcare-reuse) only. Under a data permit, the EHDS sets when the data in the SPE must be deleted ([2.1](/constraints/legal#ehds-data-permits)).

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Analyses that can be run again.** 1+MG IT infrastructure providers must make provisions so that analyses can be re-run with the same software up to 10 years after a project. This includes archived analysis environments and a backward-compatible system. | <GovRef id="VIII.8.4" /> | Software, analysis environments and interfaces must stay usable for that time, also when the system changes. |
| **Data kept for reproducibility.** Users have the right to the archiving of the data behind results used for a publication or for the protection of intellectual property, where reproducibility needs it. As Users can't download these data, they must remain available through the [Genome EDIC](/glossary#genome-edic) and its [national entities](/glossary#genome-edic-national-entities). Users archive their own data themselves. | <GovRef id="VIII.8.1" /> <GovRef id="VIII.8.2" /> <GovRef id="VIII.8.4" /> | The system must be able to make the exact data of an analysis available again for a re-run. Referencing versioned datasets is preferred to storing copies, and the archiving strategies must strive to avoid several copies of the same core data. |

## Standards and tools {#standards}

**Standards.** The governance leaves the concrete standards, data models and technical requirements to the working groups and committees <GovRef id="II.1" />. The governance and the legal acts in [2.1](/constraints/legal) name few so far, each for a limited case:

- HealthDCAT-AP, for the dataset descriptions that [health data holders](/glossary#health-data-holder) provide under the EHDS and, where relevant, for those of the Genome EDIC as an authorised participant in HealthData@EU ([2.1](/constraints/legal#ehds-health-data-holders));
- the FAIR Data Point, as an example of how the metadata of a dataset reach the central data catalogue <GovRef id="VI.4.4" />;
- ISO 27001, NIST or similar, for the certification of risk management systems ([2.2](/constraints/organisational#audit-certification-accreditation)).

**Tools.** The freedom of each Member Country ([2.2](/constraints/organisational#who-decides-what)) includes its tools. For example, it may use its own tools to describe data, if the result meets the requirements for inclusion <GovRef id="VI.3.1" />. So the design must rest on interfaces, not on products.

:::caution[Open point]
Which concrete standards, technical requirements and security measures each component must meet. The working groups and committees still have to work them out <GovRef id="II.1" />.
:::
