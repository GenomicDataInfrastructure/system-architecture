---
title: "2.2 Governance principles"
sidebar_position: 2
slug: /constraints/governance-principles
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rob Hooft (Health-RI)", "Dylan Spalding (CSC)"]
status: in-review
wave: 1
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.1", "II.2", "II.3", "II.4", "III", "V.1.1", "V.1.2", "V.1.3", "V.1.4", "V.2.1", "V.2.2", "V.2.4", "V.2.6", "V.2.7", "VI.1.1", "VI.1.2", "VI.2.1", "VI.2.2", "VI.3.2", "VI.3.3", "VI.4.2", "VI.4.3", "VI.4.4", "VII.2.1", "VII.2.2", "VII.3.1", "VII.4.1", "VII.4.2", "VII.4.3", "VII.5.1", "VII.5.4", "VII.5.5", "VII.5.6", "VIII.2.1", "VIII.2.2", "VIII.3.1", "VIII.3.2", "VIII.3.3", "VIII.3.4", "VIII.5.1", "VIII.8.1", "VIII.8.2", "VIII.8.4", "VIII.9.1", "VIII.11.1"]
last_reviewed: 2026-12-11
---

<InShort>

- The 1+MG Data Governance sets eight principles in three groups. Compliant: GDPR-compliant, secure and EHDS-proof (fitting the European Health Data Space). Flexible and scalable: continuous improvement, implementation freedom and scalable. Homogeneous data that remains federated: virtual cohort (the data behave, as far as possible, as one single cohort for Users) and federated.
- Because the system is federated, Users never download personal data. They analyse the data in secure processing environments, where possible in the Member Country where the data are.
- Each Member Country chooses how to build its part, as long as it meets the common requirements and provides the common functions. Homogeneity towards the User stays the guiding principle.

</InShort>

## The principles at a glance

On this page, "the governance" means the <Acronym id="1+MG" /> Data Governance master document, version 2025-12 <Cite id="dg" />. Its rules for the secondary use of data become the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) once the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts them <GovRef id="III" />.

The governance names eight principles, in three groups <GovRef id="II.2" />. They come from the 1+MG Declaration and from principles of scalability. For the [Genome EDIC](/glossary#genome-edic) system they are constraints: every design must respect them. The responsible working groups and committees still have to turn them into concrete rules and technical requirements, data and metadata models included <GovRef id="II.1" />. The table gives the main consequences of each principle for the design; chapters [5](/building-blocks) to [8](/concepts) will show how the system meets them.

| Principle | What it means for the design | Source |
|---|---|---|
| [GDPR-compliant](#gdpr-compliant) | Data protection by design and by default; a [controller](/glossary#controller) for every phase; access only for the four types of use; tools for [data subjects](/glossary#data-subject)' rights | <GovRef id="II.2" />, <GovRef id="II.3" />, <GovRef id="V.2.1" /> |
| [Secure](#secure) | Common minimum requirements, security included, for every [Genome EDIC national entity](/glossary#genome-edic-national-entities); an external audit and/or work towards certification for every [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider); one coherent federation | <GovRef id="II.2" />, <GovRef id="V.1.2" />, <GovRef id="V.1.3" /> |
| [EHDS-proof](#ehds-proof) | Metadata, access request forms and [secure processing environments](/glossary#secure-processing-environment-spe) (<Acronym id="SPE">SPEs</Acronym>) that fit the European Health Data Space (<Acronym id="EHDS" />), so that the system can connect to [HealthData@EU](/glossary#healthdataeu) | <GovRef id="II.2" />, <GovRef id="V.1.1" /> |
| [Continuous improvement](#continuous-improvement) | Scope, conditions, minimum requirements and workflows that Member Countries keep refining; for [research](/glossary#research) and [healthcare reuse](/glossary#healthcare-reuse), analyses that can be re-run up to 10 years after a project; backward compatibility | <GovRef id="II.2" />, <GovRef id="II.1" />, <GovRef id="VIII.8.4" /> |
| [Implementation freedom](#implementation-freedom) | Common requirements and common functions; each [Genome EDIC Member Country](/glossary#genome-edic-member-country) chooses its tools, and which organisation takes which role | <GovRef id="II.2" />, <GovRef id="I" /> |
| [Scalable](#scalable) | Central tasks where that is more efficient; one access request form for all 1+MG data; structured requests; harmonised, machine-readable <Acronym id="ELSI" /> metadata (such as consent and allowed uses) | <GovRef id="II.2" />, <GovRef id="I" />, <GovRef id="VII.3.1" />, <GovRef id="VI.1.1" /> |
| [Virtual cohort](#virtual-cohort) | Common data models; one catalogue and one portal; as far as possible, one cohort for the [User](/glossary#user) | <GovRef id="II.2" />, <GovRef id="VI.1.1" />, <GovRef id="VII.2.1" />, <GovRef id="VII.3.1" /> |
| [Federated](#federated) | Personal data held by [1+MG Data Hosts](/glossary#1mg-data-host), and analysed in 1+MG SPEs, where possible in the Member Country where the data are; download of non-personal results only; for research, data streaming or temporary [pooling](/glossary#pooling) as an exception, chosen nationally | <GovRef id="II.2" />, <GovRef id="VIII.2.2" />, <GovRef id="VIII.3.3" />, <GovRef id="VIII.3.4" /> |

## Compliant

### GDPR-compliant

The infrastructure must comply with the General Data Protection Regulation (<Acronym id="GDPR" />) by design and by default (Art. 25) <Cite id="gdpr" />. The governance adds that it should do so in accordance with recognised ethical standards, and make it easy for data subjects to exercise their rights <GovRef id="II.2" />.

- **Data protection by design and by default in every component.** The Assembly of Members adopts the technical and organisational measures for it. They apply to all actors in, contributing to or involved in the 1+MG infrastructure, organisations and Users alike <GovRef id="VI.1.1" /> <GovRef id="I" />. The [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) should drive tools and services built this way <GovRef id="V.1.2" />.
- **A controller for every phase.** Each phase of the data lifecycle has its own controller or controllers, each with its own legal basis <GovRef id="II.1" /> (GDPR Art. 4(7), 6, 9). Several points on roles are still open, among them whether 1+MG IT infrastructure providers, sub-processors in the use phase, are also controllers <GovRef id="VIII.2.1" /> <GovRef id="VIII.3.3" />, and whether the Genome EDIC is [joint controller](/glossary#joint-controllers) with the [1+MG Data Holder](/glossary#1mg-data-holder) <GovRef id="VII.2.2" /> <GovRef id="VII.5.5" />.
- **Every data subject counts as identifiable.** The governance assumes this by principle, even where it may not be true or the person may be deceased <GovRef id="III" />. So the system handles all data on data subjects as personal data.
- **Access only for the four types of use:** [research](/glossary#research), [policy development](/glossary#policy-development), [quality management in healthcare](/glossary#quality-management-in-healthcare) and [healthcare reuse](/glossary#healthcare-reuse) <GovRef id="II.3" />. The data access review checks that the chosen type of use fits the project <GovRef id="VII.4.1" /> <GovRef id="VII.4.3" />. Screening the data for secondary findings, to find people who could benefit from a treatment, is outside the governance <GovRef id="II.4" />.
- **Ethical review.** For research and policy development, the Genome EDIC CC calls on an additional review committee for vulnerabilities when the [1+MG DAC](/glossary#1mg-dac) finds that a project may affect vulnerable subjects or groups, or may lead to discrimination <GovRef id="VII.4.2" />. If in doubt, no data are disclosed <GovRef id="VII.5.1" />.
- **As little data as possible, for as short a time as possible** (GDPR Art. 5(1)(c), 5(1)(e)). The 1+MG Data Host releases only the data that the [data use agreement](/glossary#data-use-agreement) covers <GovRef id="VIII.3.3" />. Users must agree to an access scheme that requires a yearly confirmation that access is still needed <GovRef id="VIII.3.1" />; who confirms, and what happens when no one does, is open. They can ask to pause access for a [sleeping period](/glossary#sleeping-period) <GovRef id="VIII.3.2" />.
- **Tools for data subjects' rights.** Each Member Country provides these tools, ideally a national portal <GovRef id="V.2.4" />: see [2.3](/constraints/organisational). The Genome EDIC CC provides the interfaces between the central information database (what data subjects can learn about the use of their data) and the national portals <GovRef id="V.2.2" />.
- **Rights change the data, and Users follow the change.** When a data subject's rectification, erasure, objection or withdrawal of consent (GDPR Art. 7(3), 16, 17, 21) changes a dataset, the affected dataset gets a new version <GovRef id="V.2.6" />. Users are told of the change <GovRef id="V.2.2" /> (GDPR Art. 19). They must accept it, unless a stable (fixed) dataset is justified and announced early <GovRef id="V.2.7" />. Data subjects are told about such limits before they consent or object <GovRef id="V.2.2" />.

### Secure

IT infrastructure and processes must be vetted for appropriate levels of security, so that the infrastructure in the different Member Countries can form a coherent federation <GovRef id="II.2" />. Some providers may also fall under the NIS2 Directive: see [2.1](/constraints/legal).

- **Common security rules.** Every Genome EDIC national entity implements the minimum requirements for audit and certification that the Genome EDIC CC derives from the security policies of the Assembly of Members <GovRef id="V.1.1" /> <GovRef id="V.1.2" />: see [2.3](/constraints/organisational).
- **Every 1+MG IT infrastructure provider is audited by an external body, and/or works towards certification.** This is the minimum <GovRef id="V.1.3" />: [2.3](/constraints/organisational) gives the rules, and what is open.
- **Measures that match the high risk** (GDPR Art. 32). 1+MG IT infrastructure providers must implement secure storage and processing, reliable authentication and authorisation of each person and of their status (for example as an employee of a [User Organisation](/glossary#user-organisation)), access logging, encryption, and reduction of the identifiability of tabular data <GovRef id="V.1.3" />.
- **Revoke at once, and warn the others.** On a suspected breach of purpose limitation or confidentiality, the 1+MG SPE provider at once revokes the User's access and informs the Genome EDIC CC and, where applicable, other affected SPE providers <GovRef id="VIII.3.3" />. If the data use agreement is violated, the Genome EDIC CC can withdraw the right to use the data, and bar the User and/or User Organisation for a period that depends on the infringement; the details of penalties are still to be worked out <GovRef id="VIII.3.2" />.

:::caution[Risk]
Reporting a suspected breach to other SPE providers, and keeping a record of barred Users, is processing of personal data about Users that may need a data protection impact assessment (<Acronym id="DPIA" />). See [chapter 11](/risks#revocation-sharing).
:::

### EHDS-proof

It should be possible to integrate the system seamlessly into the EHDS, staying compatible with it while adding functionality that the EHDS alone can't provide <GovRef id="II.2" /> <Cite id="ehds" />.

- **Metadata that fit the EU dataset catalogue.** The ELSI metadata models must allow integration into the EHDS data catalogue, and may go beyond it <GovRef id="VI.1.1" />. The central data catalogue must be interoperable with the EU dataset catalogue of the EHDS, and should comprise at least the same information <GovRef id="VII.2.1" />.
- **Data models that consider datasets of high impact.** The Commission may set minimum specifications for such datasets (EHDS Art. 80). The Assembly of Members must consider them when it adopts the data models <GovRef id="VI.1.1" />, and curated datasets should comply with them <GovRef id="VI.2.1" />. So the design must be able to follow new versions of the data models: it can't treat them as final.
- **An access request form that fits the EHDS form.** The form of the 1+MG User Portal must integrate into the central EHDS data access request form, and may ask for more <GovRef id="VII.3.1" />.
- **SPEs that meet the EHDS rules.** 1+MG SPEs should be compatible with the EHDS requirements for SPEs and for [authorised participants in HealthData@EU](/glossary#authorised-participant-in-healthdataeu), and suited to serve as SPEs for [health data access bodies](/glossary#health-data-access-body) (<Acronym id="HDAB">HDABs</Acronym>) <GovRef id="VIII.3.2" /> <GovRef id="VIII.3.3" />. These requirements are in [2.1](/constraints/legal).
- **Policies that consider the EHDS implementing acts.** The Assembly of Members should consider the compatibility of its policies with the implementing acts under EHDS Art. 75 <GovRef id="V.1.1" />. The Genome EDIC CC must consider the requirements for the Genome EDIC and its national entities to take part in the EHDS <GovRef id="V.1.2" />. So the policies, and the rules that the system implements, may change when an implementing act is adopted: the design must be able to follow such a change without redesign. Several acts are still drafts <Cite id="hdeu-ia-draft" /> <Cite id="ehds-spe-ia-draft" />.
- **A data use agreement, not a [data permit](/glossary#data-permit):** see [2.1](/constraints/legal). The Genome EDIC CC issues the data use agreement <GovRef id="VII.5.5" />, and signs a data processing agreement <GovRef id="VIII.2.1" /> (GDPR Art. 28(3)). For [1+MG compliant datasets](/glossary#1mg-compliant-datasets), whether the Genome EDIC may sign the data use agreement on behalf of the 1+MG Data Holders is still open.
- **Each healthcare reuse request is reviewed, but needs no formal access decision** <GovRef id="VII.4.3" /> <GovRef id="VII.5.4" />: see [2.3](/constraints/organisational). For the other uses, who decides depends on the type of dataset ([chapter 3](/context)).
- **Stricter than the EHDS where 1+MG needs it.** The 1+MG rules may go further than the EHDS, for example where they prefer federation to pooling data in the SPE provided by the European Commission. The technical requirements must stay compatible with the EHDS <GovRef id="V.1.3" />.

## Flexible and scalable

### Continuous improvement

Member Countries keep defining the scope, conditions, minimum requirements and workflows together <GovRef id="II.2" />. The Assembly of Members decides on the principles, the rules and the minimum requirements <GovRef id="I" />.

- **Changes must not break reproducibility.** For research and healthcare reuse, 1+MG IT infrastructure providers must make sure that analyses can be re-run with the same software up to 10 years after a project. This includes archiving analysis environments and keeping the system backward-compatible <GovRef id="VIII.8.4" />.
- **One source of truth for information about the system.** The Genome EDIC CC is the single source of truth for all relevant information across the federated system, including a self-hosted documentation system <GovRef id="V.1.2" />. Dataset metadata come from the [1+MG Data Providers](/glossary#1mg-data-provider) <GovRef id="VI.3.2" />, and the Genome EDIC CC publishes them only after the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) has confirmed compliance <GovRef id="VI.4.2" />. Where the authoritative copy of these metadata is kept, and whether the central data catalogue stores or harvests them, is open <GovRef id="VI.4.2" /> <GovRef id="VI.4.4" />.

### Implementation freedom

Member Countries choose how they fit the infrastructure into their national infrastructure, as long as they meet the requirements and implement the common functions <GovRef id="II.2" />. The governance gives national implementation as much flexibility as possible, while homogeneity towards the User stays the guiding principle <GovRef id="I" />. It doesn't say whether a country may add requirements for SPEs and other components beyond the common minimum <GovRef id="VIII.3.3" />.

**Each country distributes the national roles.** One organisation can hold several roles <GovRef id="III" />; the Member Country then makes sure that conflicts of interest are mitigated <GovRef id="V.1.4" />. The details, and what each country decides, are in [2.3](/constraints/organisational).

### Scalable

Implementations and procedures should scale to large data volumes and many Users <GovRef id="II.2" />.

- **Do centrally what every country would otherwise repeat.** The Genome EDIC CC takes on tasks that are more efficient at central level <GovRef id="I" />, such as the central data catalogue <GovRef id="VII.2.1" />, the 1+MG User Portal <GovRef id="VII.3.1" /> and a central initial review <GovRef id="VII.4.1" />. The data themselves remain in the countries <GovRef id="I" />.
- **One access request form for all 1+MG data.** The 1+MG User Portal captures each request in one form, specific to the type of use, with structured information <GovRef id="VII.3.1" />. [Externally governed datasets](/glossary#externally-governed-datasets) are in the central data catalogue too, labelled as external <GovRef id="VII.2.1" />, but Users apply for them outside the Genome EDIC Secondary Use Framework, and the Genome EDIC takes no responsibility for these requests <GovRef id="VII.3.1" />.
- **Metadata that machines can read.** The Assembly of Members adopts minimum ELSI metadata models that allow a harmonised, machine-readable description of the data, the Users and the types of use <GovRef id="VI.1.1" />, so that workflows can be automated or semi-automated <GovRef id="VI.1.2" />. Member Countries should help 1+MG Data Providers generate metadata automatically <GovRef id="VI.3.3" />.
- **Compute and storage that scale.** 1+MG SPE providers should plan for high-performance computing, to attract Users <GovRef id="VIII.3.3" />. For research and healthcare reuse, the archiving strategies of the Genome EDIC CC and the Genome EDIC national entities must strive to avoid several copies of datasets derived from the same core data <GovRef id="VIII.8.2" />.

## Homogeneous data that remains federated

### Virtual cohort

The data should behave, as much as possible, as one single cohort <GovRef id="II.2" />.

- **Common data models.** 1+MG Working Group 3 determines the data and metadata models <GovRef id="II.1" />, and the Assembly of Members adopts them, with ontologies (shared vocabularies) and quality labels <GovRef id="VI.1.1" />. 1+MG Data Providers transform their data into these models <GovRef id="VI.2.2" />.
- **One catalogue and one portal.** Users find all data in one central data catalogue, offered through the 1+MG User Portal, whatever the country or the type of dataset <GovRef id="VII.2.1" />. The procedure differs per type of use and per type of dataset <GovRef id="II.1" /> <GovRef id="VII.3.1" />, and national and local review workflows may differ <GovRef id="VI.3.2" />.
- **Analysis across countries.** SPEs should allow efficient analysis of data from several 1+MG Data Providers and Member Countries, ideally federated across the national SPEs <GovRef id="VIII.3.3" />.
- **Fair access.** The Genome EDIC Secondary Use Framework sets conditions of procedural fairness, such as justified refusals and appeals <GovRef id="VI.4.3" />. The Assembly of Members implements a right to redress for User Organisations <GovRef id="VII.5.6" />.

### Federated

Personal data are held in a federated IT infrastructure. Users can only download non-personal results of analysis or aggregation <GovRef id="II.2" />. The governance follows the principle that the data remain in the countries <GovRef id="I" />, with streaming or temporary pooling for research as an exception <GovRef id="VIII.3.4" />. It brings data together across borders not physically, but by harmonising data, IT infrastructure and data governance <GovRef id="II.3" />. SPEs must be provided at national level, so that the data stay in their Member Country where possible <GovRef id="VIII.3.3" /> <GovRef id="I" />. A Member Country must have the relevant 1+MG IT infrastructure locally, or have access to it <GovRef id="III" />; whether it may use an SPE run in another Member Country is open.

- **Analysis runs in a 1+MG SPE** or, where applicable, in the SPE provided by the European Commission under the EHDS <GovRef id="VIII.2.2" />. When that applies is open. All 1+MG SPEs must meet the same minimum requirements <GovRef id="VIII.3.3" />.
- **Users must not export personal data** <GovRef id="VIII.2.2" />: these are not supposed to leave the 1+MG IT infrastructure, but to remain in the 1+MG SPEs <GovRef id="VIII.3.2" />. Who checks outputs before they leave an SPE, and how, also when results from several SPEs are combined, is open. Users must report certain [incidental findings](/glossary#incidental-findings) to the Genome EDIC, where a flag shows that the data subject agreed and the country returns such findings <GovRef id="VIII.11.1" /> and, where it is lawful, transfer enriched or improved data to the Genome EDIC or 1+MG Data Holders <GovRef id="VIII.9.1" />. For personal data, the legal basis of this report and of this transfer is still open.
- **Pooling is an exception, chosen nationally.** For research, each Member Country may keep its data federated only. It may instead allow "data streaming" (not defined further) or temporary pooling, where the purpose can't be achieved otherwise, or other ways would be too complicated to implement. Its choice is recorded as ELSI metadata in the dataset descriptions, and passed to the 1+MG Data Providers, as it may matter to data subjects when they decide to have their data included <GovRef id="VIII.3.4" />. An SPE that pools data from other Member Countries must be certified <GovRef id="V.1.3" />. For 1+MG compliant datasets, the 1+MG Data Holder now chooses. Still open: whether this moves to the country, and pooling for other uses.
- **Own data and tools come in.** Users may bring their own data and software into the SPE, data obtained through an HDAB included, after sufficient documentation and a security review by its provider <GovRef id="VIII.3.1" />. They may not link records without explicit permission <GovRef id="VIII.2.2" />. The provider must take measures to limit the privacy risk of linkage, and Users must accept them <GovRef id="VIII.3.3" /> <GovRef id="VIII.3.1" />. Where the access request didn't plan for these data, Users get access to the combined data only after this risk has been addressed <GovRef id="VIII.5.1" />. How HDABs deal with this risk is still to be explored jointly <GovRef id="VIII.3.1" />.
- **Reproducibility without download.** For research and healthcare reuse, as Users can't download personal data, the data must stay available through the Genome EDIC and its national entities, so that analyses can be run again <GovRef id="VIII.8.1" /> <GovRef id="VIII.8.2" />.
