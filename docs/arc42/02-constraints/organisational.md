---
title: "2.3 Organisational constraints"
sidebar_position: 3
slug: /constraints/organisational
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Iulia Maria Sabau (ICDG)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.4", "III", "V.1.1", "V.1.2", "V.1.3", "V.1.4", "V.2.1", "V.2.3", "V.2.4", "V.2.5", "VI.1.1", "VI.1.2", "VI.1.3", "VI.1.4", "VI.1.5", "VI.2.1", "VI.2.2", "VI.2.3", "VI.3.3", "VI.4.1", "VI.4.2", "VI.4.3", "VI.4.4", "VI.4.5", "VI.4.6", "VII.1.2", "VII.1.3", "VII.1.4", "VII.2.6", "VII.4.1", "VII.4.3", "VII.4.6", "VII.4.7", "VII.5.2", "VII.5.4", "VII.5.5", "VII.5.6", "VIII.1.3", "VIII.2.1", "VIII.2.2", "VIII.3.2", "VIII.3.3", "VIII.3.4", "VIII.4.1", "VIII.4.4", "VIII.4.5", "VIII.5.1", "VIII.5.2", "VIII.5.4", "VIII.7.2", "VIII.8.3", "VIII.11.3"]
last_reviewed:
---

<InShort>

- Each Genome EDIC Member Country needs a 1+MG National Coordination Point, accredited IT infrastructure, expertise, and tools for data subjects. No dataset is included without signed agreements, an ethics assessment and informed data subjects.
- The Genome EDIC Assembly of Members decides for all countries: policies, data models and minimum requirements. Each Member Country decides how it organises itself, and makes sure that conflicts of interest are mitigated.
- Every IT infrastructure provider is externally audited, works towards certification, or both. One that pools data from other Member Countries must be certified. How providers are accredited is open.

</InShort>

A row is one constraint: who is bound and to what, its source, and what follows for the design. A name with an arrow (→) has an entry with the longer analysis on the appendix page [Legal and organisational analysis](/appendix/legal-and-organisational-analysis).

## What each Member Country must put in place

These rows apply to every [Genome EDIC Member Country](/glossary#genome-edic-member-country). Under the <Acronym id="1+MG" /> Data Governance <Cite id="dg" />, called "the governance" here, each government ensures that the national structures, people and tools are in place <GovRef id="I" />. Each country records how it meets them in its [national implementation profile](/glossary#national-implementation-profile) ([template](/appendix/national-profile-template)).

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **National point of contact.** The Member Country mandates a [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp): its point of contact for the [Genome EDIC](/glossary#genome-edic), the national stakeholders and the public. The 1+MG NCP must know national law well enough to advise [1+MG Data Providers](/glossary#1mg-data-provider). | <GovRef id="III" /> | The design can rely on a 1+MG NCP in every Member Country. |
| **Infrastructure, resources and expertise.** The Member Country has the relevant [1+MG IT infrastructure](/glossary#1mg-it-infrastructure-provider) locally, or access to it, and ensures the resources and expertise for its national tasks. Expertise in genomic and health data and secure IT must be provided in the country. | <GovRef id="III" /> <GovRef id="V.1.4" /> <GovRef id="I" /> <GovRef id="VIII.3.3" /> | The design must provide for [secure processing environments](/glossary#secure-processing-environment-spe) (<Acronym id="SPE">SPEs</Acronym>) at national level; whether a country may use one run in another Member Country is open. |
| **[→ Conflicts of interest](/appendix/legal-and-organisational-analysis#conflicts-of-interest).** The Member Country makes sure that any potential conflict of interest is mitigated: for example, a 1+MG NCP that confirms compliance must not assess its own work. | <GovRef id="V.1.4" /> <GovRef id="III" /> | The design can't assume one organisation per role: one organisation may hold several. |
| **[→ Compliance check before publication](/appendix/legal-and-organisational-analysis#compliance-check-before-publication).** The 1+MG NCP, or entities acting on its behalf, checks that data and metadata meet the 1+MG and the national requirements. The 1+MG NCP confirms compliance to the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) before a dataset is published. | <GovRef id="VI.4.4" /> <GovRef id="VI.4.2" /> | The design must keep the check at country level: the Genome EDIC has no access to the data. |
| **[→ Tools for data subjects](/appendix/legal-and-organisational-analysis#tools-for-data-subjects).** The Member Country provides tools to inform [data subjects](/glossary#data-subject), to obtain their consent or let them object where applicable, as a rule for each planned project, and to let them exercise their rights: ideally a national information portal. | <GovRef id="V.2.4" /> <GovRef id="I" /> <GovRef id="VII.5.2" /> <GovRef id="VII.5.5" /> | The design can't assume one portal for all: a country may use its own tools, or the modular tools that the Genome EDIC CC should offer, such as a consenting app. |
| **[→ Translation](/appendix/legal-and-organisational-analysis#translation).** The 1+MG NCP translates the information for data subjects, where applicable, into a language they understand, at least the official languages of the country. | <GovRef id="V.2.5" /> <GovRef id="VIII.1.3" /> | The design can't assume one language for data subjects. Central content is in English. |
| **[→ Identity link](/appendix/legal-and-organisational-analysis#identity-link).** The Member Country provides national IT that reliably links the identity of a data subject to their [key-coded identifiers](/glossary#key-coded-identifier). Genomic data and clinical, phenotypic and demographic data should be stored separately, ideally under different key-coded identifiers. | <GovRef id="VI.4.1" /> <GovRef id="VII.5.2" /> | The design must treat the link as national: where it sits is each country's choice. Its interfaces are open. |
| **[→ Reaching data subjects](/appendix/legal-and-organisational-analysis#reaching-data-subjects).** The 1+MG NCP and the 1+MG Data Providers must have an information chain to tell data subjects about a possible participation in observational studies and clinical trials. | <GovRef id="VIII.5.2" /> <GovRef id="VIII.5.1" /> | The design can't give [Users](/glossary#user) direct contact data of data subjects. The interfaces of the chain are open. |
| **[→ Reaching treating healthcare professionals](/appendix/legal-and-organisational-analysis#reaching-treating-healthcare-professionals).** For [healthcare reuse](/glossary#healthcare-reuse), the 1+MG NCP must have an information chain to tell a treating healthcare professional who has agreed to be contacted that a User needs more information on a data subject, named by the identifier the professional uses. The professional can answer in a secure exchange, within the patient's consent, or reject the request. | <GovRef id="VIII.4.4" /> <GovRef id="VIII.4.5" /> <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" /> <GovRef id="VIII.4.1" /> | The design can't give Users the identity or direct contact data of a professional or a data subject. The interfaces of the link between the two identifiers are open. |
| **[→ Chain for incidental findings](/appendix/legal-and-organisational-analysis#chain-for-incidental-findings).** The 1+MG NCP establishes, jointly with the Genome EDIC CC and relevant national entities, a communication chain that tells 1+MG Data Providers the requirements for [incidental findings](/glossary#incidental-findings). | <GovRef id="VIII.11.3" /> | The design can't predetermine one information flow: the route is agreed in each country. Roles and responsibilities are still to be investigated. |
| **Vetting of healthcare professionals.** For healthcare reuse, the Member Country enables the vetting of healthcare organisations and/or licensed healthcare professionals, acting under medical secrecy. | <GovRef id="VII.1.4" /> <GovRef id="VII.1.3" /> <GovRef id="VII.4.3" /> | The design must let the Genome EDIC verify this status when a User seeks access, and check in real time what a [User Organisation](/glossary#user-organisation) states about its professionals. How this is verified is open. |
| **Mediation and yearly review.** Except for healthcare reuse, the Member Country sets up a mediation body between the [1+MG DAC](/glossary#1mg-dac) and [Local DACs](/glossary#local-dac), and checks the quality of access reviews every year. | <GovRef id="VII.5.2" /> | The design must supply both tasks with each review's opinions, accuracy and timeframe. |
| **Archiving after a country withdraws its data.** The Member Country accepts that data used for [research](/glossary#research) stay archived for a period after the analysis (for example 10 years), even if it later withdraws them. The User Organisation is [controller](/glossary#controller) for the archive; the national entities that hold it are its [processors](/glossary#processor) or sub-processors. | <GovRef id="VIII.8.3" /> | The design can't end an archive when a country withdraws its data. |
| **National legal basis.** The Member Country aims for a legal basis, with suitable safeguards, that lets 1+MG Data Providers make data available, and strives to modify unnecessarily restrictive national conditions. | <GovRef id="VI.4.1" /> | The design can't assume such a law: without one, data enter on consent. |

## What must be in place before data are included

These rows apply to every dataset, before it enters the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf). Two more conditions are in [2.1](/constraints/legal): the legal basis for making the data available, and the data protection impact assessment with prior consultation of the data protection authority.

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **Signed agreements.** The 1+MG Data Provider has signed the agreement of the Genome EDIC CC and, where applicable, of the 1+MG NCP. For [1+MG compliant datasets](/glossary#1mg-compliant-datasets), the [1+MG Data Holder](/glossary#1mg-data-holder) has concluded an agreement with the Genome EDIC. | <GovRef id="VI.1.2" /> <GovRef id="VI.1.5" /> <GovRef id="VI.4.3" /> <GovRef id="VI.4.5" /> | The design can't include a dataset, or an extension of it with related data, that the signed agreement doesn't cover. |
| **Ethics assessment.** The 1+MG Data Provider ensures that a competent ethics body in its country has given a positive ethics assessment of the inclusion, unless one was obtained at a higher level, for example for a national law. | <GovRef id="VI.1.5" /> | The design can't assume one assessment per dataset: one may cover several, or all. |
| **Legal basis to hold the data.** The 1+MG Data Holder or the Genome EDIC, as applicable, has a legal basis to hold the data for later disclosure. Where legislation can't be that basis, the 1+MG Data Provider obtains the data subjects' consent to hold the data for healthcare for other patients, for being found and informed about clinical trials or observational studies, and for [subject-level data discovery](/glossary#subject-level-data-discovery). | <GovRef id="VI.1.2" /> <GovRef id="VI.1.5" /> | The design can't make a dataset available before this legal basis is in place. |
| **[→ Informed data subjects](/appendix/legal-and-organisational-analysis#informed-data-subjects).** The 1+MG Data Provider has informed the data subjects, also about their rights and their possible limits in later use, has obtained their consent, opt-in or opt-out as the legal basis requires, and has recorded their preferences and objections. | <GovRef id="VI.1.5" /> <GovRef id="V.2.3" /> | The design must keep these preferences and objections alongside the data, as <Acronym id="ELSI" /> metadata. |

## Who decides what

The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) is the governing level: it decides on the principles and the minimum requirements <GovRef id="I" />. Each Member Country decides how it implements the system nationally <GovRef id="I" />, so the design can't assume one answer for all countries. The appendix page [Legal and organisational analysis](/appendix/legal-and-organisational-analysis#who-decides-what) gives each decision in full.

**Decided by the Assembly of Members, for all countries:**

- The risk and quality management policy framework, the security and ELSI policies, and that an information security management system (<Acronym id="ISMS" />) is implemented <GovRef id="V.1.1" />.
- The scope of purposes, the technical and organisational measures (<Acronym id="TOM">TOMs</Acronym>), the data and metadata models and ontologies, and the minimum ELSI metadata models <GovRef id="VI.1.1" />.
- The standard policies on data subjects' rights, including any standard limitations <GovRef id="V.2.1" />.
- The right of User Organisations to redress procedures on access decisions <GovRef id="VII.5.6" />.
- The requirements on functionalities, security and performance for [1+MG compliant](/glossary#1mg-compliant-local-it-infrastructure) local IT infrastructure <GovRef id="III" />.
- The publication policy, whose content is open, and the legal framework for peer reviewers' access <GovRef id="VIII.7.2" />.

**Decided by each Member Country, for itself:**

- Who takes the legal responsibility for giving access to its data, and, where applicable, which organisations are its 1+MG Data Holders, before any data are included <GovRef id="VI.1.3" />. A 1+MG Data Holder whose dataset should also be available under the European Health Data Space (<Acronym id="EHDS" />) should be able to become its [health data holder](/glossary#health-data-holder). It is open at which level the type of a dataset is chosen.
- National conditions for including data, such as an opt-in or an opt-out <GovRef id="VI.1.4" />.
- Whether 1+MG Data Providers get support for transforming and documenting their data, and from which national entity <GovRef id="VI.2.3" /> <GovRef id="VI.3.3" />.
- Which organisation takes which national role, including who runs the IT infrastructure and who performs the compliance check <GovRef id="III" /> <GovRef id="VI.4.4" /> <GovRef id="VI.4.6" />. The choice should meet the requirements for data protection by design and by default.
- Who reviews access requests for [1+MG cohort datasets](/glossary#1mg-cohort-datasets), except for healthcare reuse <GovRef id="VII.4.7" />. For 1+MG compliant datasets, each 1+MG Data Holder determines how its access decision is taken <GovRef id="VII.4.6" />.
- Whether its data may be streamed or temporarily [pooled](/glossary#pooling) for research <GovRef id="VIII.3.4" />. For 1+MG compliant datasets, the decision on pooling now rests with the 1+MG Data Holder; whether it moves to country level is open.
- Whether national law obliges 1+MG Data Providers, or the original collectors of the data, to answer certain questions on the data <GovRef id="VIII.5.4" />. Without such a law, the design can't assume an answer from an original collector. A 1+MG Data Provider must respond to its 1+MG NCP when an access procedure needs a clarification <GovRef id="VII.2.6" />.

The governance itself assigns these tasks:

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **[→ Contracts and data use agreements](/appendix/legal-and-organisational-analysis#contracts-and-data-use-agreements).** The Genome EDIC CC provides the framework of contracts, and a standard template for each [data use agreement](/glossary#data-use-agreement): general conditions, which can't be negotiated, and flexible elements for the request. | <GovRef id="V.1.2" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.2.2" /> | The access request and the access decision must hold what fills the flexible elements: the requestor, the project, the data requested, any special conditions, the controller for the disclosure and the fees. |
| **Framework agreement for healthcare reuse.** For healthcare reuse, the User Organisation signs one framework data use agreement when it registers. | <GovRef id="VII.1.2" /> <GovRef id="VII.1.3" /> <GovRef id="VII.5.4" /> | Each request must work without a formal access decision and without a new contract: neither is needed. |
| **Hosting of datasets.** A [1+MG Data Host](/glossary#1mg-data-host) holds the datasets in 1+MG compliant local IT infrastructure. A 1+MG Data Provider may itself be the host of its data. | <GovRef id="III" /> <GovRef id="VI.4.6" /> | The host's infrastructure must meet the requirements for data protection by design and by default, quality and risk management included, and be connected to the communication infrastructure for data discovery. |
| **Data transformation.** The 1+MG Data Provider curates and transforms its data, as controller, with information, instructions and, where applicable, tools from the Genome EDIC CC. | <GovRef id="VI.2.1" /> <GovRef id="VI.2.2" /> <GovRef id="VI.2.3" /> | The design can't make data transformation a central task: the data may be in the national language and reflect the local situation. |

Where a project uses several SPEs, the Genome EDIC CC should coordinate their provision, and ensure that they offer what the data use agreement sets <GovRef id="VIII.3.2" />: the design should let it see whether each SPE does. Except for healthcare reuse, the Genome EDIC CC ensures that all national entities and external experts that review an access request through the 1+MG DAC have signed a confidentiality agreement <GovRef id="VII.4.1" />: the design must show an access request only to people bound by confidentiality.

## Membership and scope

These rows limit which countries, which data and which Users the system serves.

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **[→ Membership of the Genome EDIC](/appendix/legal-and-organisational-analysis#membership-of-the-genome-edic).** A Member State can be a member of the Genome EDIC only if it provides a financial or non-financial contribution; without one, it may join as an observer. Once the Genome EDIC is set up, other Member States may become members at any time. | Decision (EU) 2022/2481, Art. 11(3), 15(1) to 15(4), 17(1)(a) <Cite id="dddp" /> | The design can't assume a fixed set of Member Countries. Whether the Statutes will also allow members that are not Member States is open. |
| **Member Countries only.** 1+MG Data Providers must be based in a country that is a full member of the Genome EDIC. Healthcare reuse is currently envisaged only for Users in Genome EDIC Member Countries. | <GovRef id="II.4" /> <GovRef id="III" /> <GovRef id="VII.4.3" /> | The design can't include data from other countries, observer countries included, as 1+MG compliant or 1+MG cohort datasets. Models for including such data "could be considered", if the Member Countries so decide. |
| **Data not related to individuals.** The governance doesn't cover access to data not related to individuals, such as reference genomes or pre-computed statistics (for example allele frequencies). A separate data governance is expected from the Genome of Europe project. | <GovRef id="II.4" /> | The design can't fix the access rules for such data yet. The EHDS rule for such data is in [2.1](/constraints/legal). |

## Decided outside the Genome EDIC

These rows apply only if the Genome EDIC becomes an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu); the legal conditions are in [2.1](/constraints/legal). The implementing act on [HealthData@EU](/glossary#healthdataeu) is still a Commission **draft** <Cite id="hdeu-ia-draft" />.

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **[→ HealthData@EU steering group](/appendix/legal-and-organisational-analysis#healthdata-eu-steering-group).** The steering group takes the operational decisions on HealthData@EU: each Member State has one vote, and authorised participants may be invited as observers. In the **draft**, the group approves the technical documentation and the major releases with their timelines. | EHDS Art. 95(1), 95(2), 95(3), 95(5) <Cite id="ehds" />; draft act on HealthData@EU, Art. 6(3), 7(3) <Cite id="hdeu-ia-draft" /> | The design must be able to follow interfaces, releases and timelines that others set: the Genome EDIC has no vote on them. |
| **[→ Capacities of an authorised participant](/appendix/legal-and-organisational-analysis#capacities-of-an-authorised-participant).** In the **draft**, an authorised participant must meet minimum criteria, such as qualified expertise, documented governance, disaster recovery arrangements and named contacts. It may rely on service providers, but stays responsible for compliance. | Draft act on HealthData@EU, Art. 9(1), 9(2), 16(1)(b) <Cite id="hdeu-ia-draft" /> | The design can't shift this responsibility to a 1+MG IT infrastructure provider that runs parts of the connection. |

## Audit, certification and accreditation

These rows apply to the Genome EDIC CC, the [Genome EDIC national entities](/glossary#genome-edic-national-entities) and every 1+MG IT infrastructure provider.

| Constraint | Source | Consequence for the architecture |
|---|---|---|
| **[→ Policies and minimum requirements](/appendix/legal-and-organisational-analysis#policies-and-minimum-requirements).** The Genome EDIC CC implements the policies of the Assembly of Members in its own work, with external auditing or certification where applicable. It provides the minimum requirements for audit and certification, which the Genome EDIC national entities implement, and where necessary adds controls to monitor adherence. | <GovRef id="V.1.2" /> | The design can't exempt any part, central or national, or assume that audits and certificates are the only checks. The governance doesn't say which controls are added. |
| **[→ Secure platforms and their documentation](/appendix/legal-and-organisational-analysis#secure-platforms-and-their-documentation).** Every 1+MG IT infrastructure provider implements secure platforms in accordance with the risk and quality management policies. It documents its local operations, and provides information for the compliance controls of the Genome EDIC. | <GovRef id="V.1.3" /> | The design must let the Genome EDIC obtain this documentation and information from every provider. |
| **[→ External audit and certification](/appendix/legal-and-organisational-analysis#external-audit-and-certification).** Every 1+MG IT infrastructure provider is, at minimum, audited on risk management and data protection by suitable external entities, and/or strives for certification of its risk management system (ISO 27001, NIST or similar). It must obtain that certification if its SPE temporarily pools data from other Member Countries. | <GovRef id="V.1.3" /> | The design can't assume that every provider holds a certificate. Data from other Member Countries may be pooled only in an SPE whose provider holds one. |
| **Accreditation.** The IT infrastructure of every 1+MG IT infrastructure provider must be accredited for service provision in the Genome EDIC. | <GovRef id="III" /> | The design can't build on accreditation yet: its details are still to be defined. |
| **Audit of subcontracted infrastructure.** The Genome EDIC CC concludes (sub)processing agreements with all entities that provide the federated IT infrastructure for data use, and makes the relevant SPE audit reports available to Users and User Organisations. As processor for the User Organisation, the Genome EDIC audits that infrastructure, or checks the reports of third-party auditors. | <GovRef id="VIII.2.1" />; <Acronym id="GDPR" /> Art. 28(3)(h) <Cite id="gdpr" /> | The design can't treat these reports as a replacement for each controller's right to audit its processor. |

:::caution[Open points]
- How 1+MG IT infrastructure providers are accredited, how accreditation relates to audit and certification, and whether working towards certification without an external audit is enough.
- Whether a Member Country may add requirements beyond the common minimum requirements, for SPEs and other components <GovRef id="VIII.3.3" />.
:::
