---
title: "1.2 Quality goals"
sidebar_position: 2
slug: /introduction/quality-goals
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Jonas Hagberg (SU)", "Alexandru Mahmoud (UL)", "Kjell Petersen (UiB, specialist)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.2", "II.3", "V.1.1", "V.1.3", "V.2.4", "VI.1.1", "VII.2.3", "VII.3.1", "VII.5.1", "VII.5.3", "VII.5.5", "VIII.3.3", "VIII.3.4"]
open_points: [identity-and-authorisation, trust-boundary-requirements, catalogue-metadata, healthdata-eu-connection, accreditation]
last_reviewed:
---

<InShort>

- Four quality goals matter most for the architecture, in this order: data protection, security and data subjects' rights; homogeneity for the User; freedom for each country to implement its part; and scalability, so that the system serves more countries, Users and data without being redesigned.
- Each goal comes from the governance principles. Where goals pull in different directions, the protection of data subjects comes first.
- Chapter 10 will make each goal measurable with test scenarios. Until then, this page says how we will know a goal is met.

</InShort>

## The quality goals

The governance names eight principles <GovRef id="II.2" />, described in [chapter 2](/constraints). The four quality goals below group them, categorised according to the ISO/IEC 25010 quality model <Cite id="arc42" /> <Cite id="iso-25010" />; those terms are in the last line of each cell.

This page lists only the top quality goals, as arc42 asks of this section; [chapter 10](/quality) lists all quality requirements, including those of lesser importance <Cite id="arc42" />.

Each goal has an identifier, QG-1 to QG-4, which also gives its priority: QG-1 comes first. The priority decides which goal wins when two conflict. [Chapter 4](/solution-strategy) and [chapter 10](/quality) refer to the goals by these identifiers.

| ID | Quality goal | What it means | Motivation (governance principle) | Where it is addressed |
|---|---|---|---|---|
| QG-1 | **Data protection, security and data subjects' rights**<br/>*ISO/IEC 25010: security (confidentiality, integrity, accountability, authenticity)* | Users process personal data only for an approved purpose, in a secure processing environment (<Acronym id="SPE" />), and can't download them. Every other actor processes only the personal data its task needs, as the controller or processor named in [chapter 8](/concepts). Every access to personal data, including each subject-level search, is logged and traceable to a person and a [User Organisation](/glossary#user-organisation). Every node of the federation (each organisation that runs a part of the system) is audited by an external body against the same minimum requirements, and/or works towards certification. Data subjects are informed about each project; their consent preferences and objections decide which records a User can find and receive; and they can exercise their rights through a national portal. | GDPR-compliant, secure, federated <GovRef id="II.2" />. Technical and organisational measures that reflect the high risk <GovRef id="V.1.3" />, under a common risk management framework and information security management system (<Acronym id="ISMS" />) <GovRef id="V.1.1" />. Tools for data subjects' rights <GovRef id="V.2.4" />; information after each access decision <GovRef id="VII.5.3" />. | [chapter 4](/solution-strategy), [chapter 6](/runtime), [chapter 8](/concepts). How identity and authorisation work across the responsible parties is open ([chapter 11](/risks#identity-and-authorisation)), and so is what each trust boundary requires ([chapter 11](/risks#trust-boundary-requirements)). |
| QG-2 | **Homogeneity for the User**<br/>*ISO/IEC 25010: compatibility (interoperability); interaction capability* | A [User](/glossary#user) finds all data in one catalogue, applies once through one procedure, and analyses data from several countries as if they were one cohort. The system fits the European Health Data Space (<Acronym id="EHDS" />): its metadata, request form and SPEs can connect to HealthData@EU. | Virtual cohort, EHDS-proof, scalable <GovRef id="II.2" />. "Homogeneity towards the user" is the guiding principle <GovRef id="I" />. Common data models <GovRef id="VI.1.1" />, one access request <GovRef id="VII.3.1" />. | [chapter 4](/solution-strategy), [chapter 5](/building-blocks), [chapter 8](/concepts). The metadata standard of the catalogues is open ([chapter 11](/risks#catalogue-metadata)), and so is how the system connects to HealthData@EU ([chapter 11](/risks#healthdata-eu-connection)). |
| QG-3 | **Freedom to implement, and to change**<br/>*ISO/IEC 25010: flexibility (adaptability, replaceability); maintainability (modifiability)* | Each [Genome EDIC Member Country](/glossary#genome-edic-member-country) can use its own tools and organisations, as long as they meet the common interfaces and minimum requirements. Data models, request forms and minimum requirements can change without rebuilding the components. | Implementation freedom, continuous improvement <GovRef id="II.2" />. | [chapter 4](/solution-strategy), [national implementation profile](/appendix/national-profile-template) |
| QG-4 | **Scalability**<br/>*ISO/IEC 25010: flexibility (scalability); performance efficiency (capacity)* | The system keeps working, without being redesigned, as countries, datasets, Users and requests are added. Analyses across countries run efficiently, with high-performance computing where needed. | Scalable <GovRef id="II.2" />. SPEs that allow efficient analysis across countries <GovRef id="VIII.3.3" />. | [chapter 4](/solution-strategy), [chapter 5](/building-blocks), [chapter 7](/deployment) |

The goals are architecture goals, not project goals. How many genomes are made available, or by when, is not a quality goal.

How 1+MG IT infrastructure providers are accredited, and how accreditation relates to audit and certification, is still to be defined ([chapter 11](/risks#accreditation)).

## When goals conflict

- **Data protection before convenience.** Where homogeneity for the User would mean pooling data or showing more detail in a search, data protection wins. Data stay federated as a rule <GovRef id="II.2" />, and pooling is a national exception for research only <GovRef id="VIII.3.4" />. The governance gives the protection of data subjects the highest priority: if in doubt, no data are disclosed <GovRef id="VII.5.1" />. See [chapter 2](/constraints).
- **Homogeneity for the User before national variety.** Countries are free in how they implement, but not in the interfaces the User sees <GovRef id="I" />. For example, every country's catalogue entries follow the same metadata model, while each country chooses which software runs its catalogue.
- **Freedom before scalability.** A faster central shortcut that takes away a national choice is not taken. Scalability comes from doing centrally what every country would otherwise repeat, such as the User Organisation registry, behind common interfaces.

## How we will know a goal is met

[Chapter 10](/quality) will turn each goal into quality scenarios with a measurable response, numbered QS-1, QS-2 and so on, each naming the goal it tests. It is written in a later wave, and will set the targets. Until then, these are the indicators:

| Quality goal | How we will know | Inputs |
|---|---|---|
| QG-1 Data protection, security and data subjects' rights | Every release of results from an SPE passed output control and is logged with its reviewer. Every SPE session and every subject-level search is traceable to a person and a User Organisation <GovRef id="VII.2.3" />. Every node holds a current audit report against the minimum requirements of the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc), or works towards certification <GovRef id="V.1.3" />. A 1+MG Data Host releases only what the data use agreement covers. Data subjects are informed of each approved project within 1 working day, for the types of use that VII.5.3 covers. Tests show that a record whose data subject objected, or didn't consent, is neither counted in discovery nor released. A change that follows a data subject's request reaches a new dataset version and the Users concerned. | Acceptance criteria for central and local nodes <Cite id="b1mgplus-d2.10" />; the risk management framework that B1MG+ proposes for the Genome EDIC <Cite id="b1mgplus-d2.9" />, until the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts one <GovRef id="V.1.1" /> |
| QG-2 Homogeneity for the User | A User can find, request and analyse data from several countries without country-specific steps. Catalogue entries validate against the common metadata models. The register of access requests and approvals is published and complete <GovRef id="VII.5.5" />. | Data quality and distributed analysis requirements <Cite id="gdi-d6.3" /> |
| QG-3 Freedom to implement, and to change | A Member Country can replace a reference component with another tool that passes the same interface tests. A new version of a data model can be rolled out without rebuilding the components. | Indicators for software and metadata quality <Cite id="b1mgplus-m4.6" /> |
| QG-4 Scalability | Quality of service metrics, reported for each node, stay within agreed limits as nodes and Users are added. | Quality of service metrics and technology readiness levels (<Acronym id="TRL">TRLs</Acronym>) of the nodes <Cite id="gdi-d5.5" /> |

Four other qualities matter, but are not top goals of the architecture:

- **Data quality.** The clinical and phenotypic data must be of high quality, above all for quality management in healthcare, where they inform treatment recommendations <GovRef id="II.3" />. The Genome EDIC Assembly of Members adopts quality labels with the data models <GovRef id="VI.1.1" />. See [chapter 8](/concepts).
- **Software quality and maturity.** The <Acronym id="GDI" /> project measures the maturity of each node with technology readiness levels <Cite id="gdi-d5.5" />, and B1MG+ proposes indicators for software and metadata quality <Cite id="b1mgplus-m4.6" />.
- **Availability and business continuity.** Each node plans for backup, recovery and continuity under the risk framework <GovRef id="V.1.1" />; nodes in scope of the NIS2 Directive must do so under national law ([chapter 2](/constraints)).
- **Non-functional requirements of the GDI products.** The GDI project has its own non-functional requirements for its products. Chapter 10 will take over those that the architecture needs.
