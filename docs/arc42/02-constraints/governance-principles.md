---
title: "2.2 Governance principles"
sidebar_position: 2
slug: /constraints/governance-principles
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rob Hooft (Health-RI)", "Dylan Spalding (CSC)"]
status: in-review
wave: 1
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.1", "II.2", "II.3", "II.4", "III", "V.1.1", "V.1.2", "V.1.3", "V.1.4", "V.2.1", "V.2.2", "V.2.4", "V.2.6", "V.2.7", "VI.1.1", "VI.1.2", "VI.2.2", "VI.3.2", "VI.3.3", "VI.4.2", "VI.4.3", "VI.4.4", "VII.2.1", "VII.3.1", "VII.4.1", "VII.4.2", "VII.4.3", "VII.4.7", "VII.5.1", "VII.5.4", "VII.5.5", "VII.5.6", "VIII.2.1", "VIII.2.2", "VIII.3.1", "VIII.3.2", "VIII.3.3", "VIII.3.4", "VIII.8.1", "VIII.8.2", "VIII.8.4"]
last_reviewed:
---

<InShort>

- The governance sets eight principles in three groups. Compliant: GDPR-compliant, secure and EHDS-proof (fitting the European Health Data Space). Flexible and scalable: continuous improvement, implementation freedom and scalable. Homogeneous data that remains federated: virtual cohort (the data behave, as far as possible, as one single cohort for Users) and federated.
- Because the system is federated, Users never download personal data. They analyse the data in secure processing environments, where possible in the Member Country where the data are.
- Each Member Country chooses how to build its part, as long as it meets the common requirements and provides the common functions. Homogeneity towards the User stays the guiding principle.

</InShort>

## The principles at a glance

The <Acronym id="1+MG" /> Data Governance names eight principles, in three groups <GovRef id="II.2" />. The governance derives them from the 1+MG Declaration, which the countries of the 1+ Million Genomes initiative signed, and adds principles that let the system grow to large amounts of data and many [Users](/glossary#user). This page treats them as constraints on the [Genome EDIC](/glossary#genome-edic) system: every design must respect them.

This page states the constraints. [Chapter 5](/building-blocks) to [chapter 8](/concepts) show how the system meets them.

The table below describes what each data governance principle requires from the design. It gives the main consequences of each principle. The responsible working groups and committees still have to turn the principles into concrete rules and technical requirements <GovRef id="II.1" /> (see below).

| Principle | What it means for the design | Source |
|---|---|---|
| [GDPR-compliant](#gdpr-compliant) | Data protection by design and by default in every component. A controller for every phase of the data lifecycle. Access only for the four types of use. Tools that let [data subjects](/glossary#data-subject) exercise their rights. | <GovRef id="II.2" />, <GovRef id="II.3" />, <GovRef id="V.2.1" /> |
| [Secure](#secure) | Common minimum requirements, security included, set by the Genome EDIC CC and implemented by every Genome EDIC national entity. Each 1+MG IT infrastructure provider is, at minimum, audited against them by an external body and/or works towards a certification. Together, the infrastructures of the Member Countries form one coherent federation. | <GovRef id="II.2" />, <GovRef id="V.1.2" />, <GovRef id="V.1.3" /> |
| [EHDS-proof](#ehds-proof) | Metadata, access request forms and secure processing environments (<Acronym id="SPE">SPEs</Acronym>) that fit the European Health Data Space (<Acronym id="EHDS" />), so that the system can connect to [HealthData@EU](/glossary#healthdataeu). | <GovRef id="II.2" />, <GovRef id="V.1.1" /> |
| [Continuous improvement](#continuous-improvement) | Member Countries keep refining the scope, conditions, minimum requirements and workflows. For research and healthcare reuse, analyses must still run with the same software up to 10 years after a project, so the system stays backward-compatible. | <GovRef id="II.2" />, <GovRef id="II.1" />, <GovRef id="VIII.8.4" /> |
| [Implementation freedom](#implementation-freedom) | Common requirements and common functions. Each [Genome EDIC Member Country](/glossary#genome-edic-member-country) chooses its tools, and which organisation takes which role. | <GovRef id="II.2" />, <GovRef id="I" /> |
| [Scalable](#scalable) | Tasks done once, centrally, where that is more efficient. One access request form for all 1+MG data. Structured requests and harmonised, machine-readable ELSI metadata. | <GovRef id="II.2" />, <GovRef id="I" />, <GovRef id="VII.3.1" />, <GovRef id="VI.1.1" /> |
| [Virtual cohort](#virtual-cohort) | Common data models, one catalogue and one procedure, so that the data look like one cohort to the User. | <GovRef id="II.2" />, <GovRef id="VI.1.1" /> |
| [Federated](#federated) | Personal data are held by [1+MG Data Hosts](/glossary#1mg-data-host). They are analysed in 1+MG SPEs, where possible in the Member Country where the data are. Users can download only non-personal results. For research, a Member Country may also allow data streaming or temporary data pooling, where the purpose can't be achieved otherwise. | <GovRef id="II.2" />, <GovRef id="VIII.2.2" />, <GovRef id="VIII.3.3" />, <GovRef id="VIII.3.4" /> |

## Compliant

### GDPR-compliant

The infrastructure must comply with the General Data Protection Regulation (<Acronym id="GDPR" />) by design and by default (Art. 25) <Cite id="gdpr" />. The governance adds that it should do so in accordance with recognised ethical standards, and make it easy for data subjects to exercise their rights <GovRef id="II.2" />.

- **Data protection by design and by default in every component.** The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts technical and organisational measures for data protection by design and by default that apply to all actors in, contributing to or involved in the 1+MG infrastructure, organisations and Users alike <GovRef id="VI.1.1" /> <GovRef id="I" />. The [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) drives tools built this way <GovRef id="V.1.2" />. See [chapter 8](/concepts).
- **A controller for every phase.** Each phase of the data lifecycle has its own controller or controllers, each with its own legal basis <GovRef id="II.1" />. See [chapter 8](/concepts).
- **Access only for the four types of use.** The system gives access only for [research](/glossary#research), [policy development](/glossary#policy-development), [quality management in healthcare](/glossary#quality-management-in-healthcare) and [healthcare reuse](/glossary#healthcare-reuse), each with its own request form and review <GovRef id="II.3" /> <GovRef id="VII.3.1" />. The data access review checks that the chosen type of use fits the project <GovRef id="VII.4.1" /> <GovRef id="VII.4.3" />. Screening the data for secondary findings, to find people who could benefit from a treatment, is outside the governance <GovRef id="II.4" />.
- **Ethical review.** For research and policy development, the [1+MG DAC](/glossary#1mg-dac) calls on an additional review committee for vulnerabilities when a project may affect vulnerable subjects or groups, or may lead to discrimination <GovRef id="VII.4.2" />. If in doubt, no data are disclosed <GovRef id="VII.5.1" />.
- **As little data as possible, for as short a time as possible.** The 1+MG Data Host releases only the data that the data use agreement covers <GovRef id="VIII.3.3" />. Users must agree to an access scheme that requires a yearly confirmation that access is still needed, and can pause access for a [sleeping period](/glossary#sleeping-period) <GovRef id="VIII.3.1" />. Who confirms, and what happens when no one does, is still open (see below).
- **Tools for data subjects' rights.** Each Member Country provides the means to inform data subjects and to let them exercise their rights, ideally through a national portal <GovRef id="V.2.4" />. The Genome EDIC CC provides the interfaces between the central information database (what data subjects can learn about the use of their data) and the national portals <GovRef id="V.2.2" />. See [chapter 5](/building-blocks).
- **Rights change the data, and Users follow the change.** When a data subject's rectification, erasure, objection or withdrawal of consent changes a dataset, the affected dataset gets a new version <GovRef id="V.2.6" />. By default, Users must accept that the data change. Only where a stable dataset is justified, and announced early through the User Portal, does a User keep the version disclosed to them <GovRef id="V.2.7" />. Data subjects are told about such limits before they consent or object <GovRef id="V.2.2" />. Versioning keeps track of which version each User uses <GovRef id="V.2.6" />. The Assembly of Members adopts the policy on how rights are handled, including the limits the GDPR allows, for example where data can't be removed from a completed analysis <GovRef id="V.2.1" /> <Cite id="gdpr" />. See [chapter 8](/concepts).
- **Support for the data protection impact assessment (<Acronym id="DPIA" />).** [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) support the controllers in performing it <GovRef id="V.1.3" />.

### Secure

IT infrastructure and processes must be vetted for appropriate levels of security, so that the infrastructure in the different Member Countries can form a coherent federation <GovRef id="II.2" />. Some providers also fall under the NIS2 Directive: see [2.1](/constraints/legal).

- **Common security rules.** The Assembly of Members adopts the security policies and ensures that an information security management system (<Acronym id="ISMS" />) is implemented <GovRef id="V.1.1" />. The Genome EDIC CC turns them into minimum requirements for audit and certification, and the [Genome EDIC national entities](/glossary#genome-edic-national-entities) implement them <GovRef id="V.1.2" />.
- **Every 1+MG IT infrastructure provider is audited by an external body, and/or works towards certification.** Each 1+MG IT infrastructure provider is, at minimum, audited by an external body against the minimum requirements of the Genome EDIC CC, and/or works towards a certification such as ISO 27001 (the international standard for information security management) or NIST. Certification is mandatory for an SPE that pools data from other Member Countries <GovRef id="V.1.3" />. How providers are accredited is still to be defined <GovRef id="III" />.
- **Measures that match the high risk:** secure storage and processing, reliable authentication and authorisation of each person and of their status (for example as an employee of a [User Organisation](/glossary#user-organisation)), access logging, encryption, and reduction of the identifiability of tabular data <GovRef id="V.1.3" />. See [chapter 8](/concepts).
- **Revoke at once, and warn the others.** When a 1+MG SPE provider (a 1+MG IT infrastructure provider that runs an SPE) suspects that a User has breached purpose limitation or confidentiality, it technically revokes the User's access at once. It informs the Genome EDIC CC immediately, and the other affected SPE providers where applicable, ideally automatically <GovRef id="VIII.3.3" />. If the User has violated the data use agreement, the Genome EDIC CC can revoke the access legally. It can also bar the User and/or the User Organisation from future access, for a period that depends on the infringement <GovRef id="VIII.3.2" />. The details of penalties are still to be worked out (see below). See [chapter 6](/runtime).

:::caution[Risk]
Reporting a suspected breach to other SPE providers, and keeping a record of barred Users, is processing of personal data about Users that may need a DPIA. See [chapter 11](/risks#revocation-sharing).
:::

### EHDS-proof

It should be possible to integrate the system seamlessly into the EHDS, staying compatible with it while adding functionality that the EHDS alone can't provide <GovRef id="II.2" /> <Cite id="ehds" />.

- **Metadata that fit the EU dataset catalogue.** The <Acronym id="ELSI" /> metadata models, which describe for each dataset the consent and the uses allowed, must allow integration into the EHDS data catalogue, and may go beyond it <GovRef id="VI.1.1" />. The central data catalogue must be interoperable with the EU dataset catalogue of the EHDS, and should comprise at least the same information <GovRef id="VII.2.1" />. See [chapter 8](/concepts).
- **An access request form that fits the EHDS form.** The form of the 1+MG User Portal must integrate into the central EHDS data access request form, and may ask for more <GovRef id="VII.3.1" />.
- **SPEs that meet the EHDS rules.** SPEs should be compatible with the EHDS requirements for SPEs and for authorised participants in HealthData@EU (EHDS Art. 73 and Art. 75(6); see [2.1](/constraints/legal)) <GovRef id="VIII.3.3" />. 1+MG SPEs should also be suited to serve as SPEs for [health data access bodies](/glossary#health-data-access-body) (<Acronym id="HDAB">HDABs</Acronym>) <GovRef id="VIII.3.2" /> <GovRef id="VIII.3.3" />.
- **Policies that consider the EHDS implementing acts.** The Assembly of Members should consider the compatibility of its policies with the implementing acts under the EHDS <GovRef id="V.1.1" />, among them the draft HealthData@EU implementing act (EHDS Art. 75(12)) <Cite id="hdeu-ia-draft" /> and the act on SPE requirements (EHDS Art. 73(5)). The Genome EDIC CC must consider the requirements for taking part in the EHDS <GovRef id="V.1.2" />. See [chapter 8](/concepts).
- **A data use agreement, not a data permit.** The Genome EDIC is not a health data access body, and can't issue EHDS data permits (EHDS Art. 68) <Cite id="ehds" />. Under the 1+MG data governance, the type of use decides whether a formal access decision is needed: healthcare reuse needs none for each request, because approval is given once, when the User Organisation is vetted, and each request gets a plausibility check <GovRef id="VII.4.3" /> <GovRef id="VII.5.4" />. For the other types of use, the type of dataset defines who takes the decision ([chapter 8](/concepts)). Access then rests on a data use agreement, issued by the Genome EDIC CC <GovRef id="VII.5.5" />, and a data processing agreement <GovRef id="VIII.2.1" />. Who signs the data use agreement for 1+MG compliant datasets is still open (see below). See [chapter 6](/runtime).
- **Stricter than the EHDS where 1+MG needs it.** According to the governance, the 1+MG rules may go further than the EHDS. The 1+MG rules prefer federation to pooling data in the SPE provided by the European Commission under the EHDS. The EHDS asks health data access bodies to have SPEs audited regularly, including by third parties (EHDS Art. 73(3)). 1+MG asks every 1+MG IT infrastructure provider for, at minimum, an audit by an external body and/or working towards certification, and certification for an SPE that pools data from other Member Countries <GovRef id="V.1.3" />. Whether a Member Country may require more than the common minimum requirements is still open (see below).

## Flexible and scalable

### Continuous improvement

Member Countries keep defining the scope, conditions, minimum requirements and workflows together <GovRef id="II.2" />. The governance sets principles. Working groups and committees turn them into implementation rules and technical requirements: for example, 1+MG Working Group 3 (Standards) defines the data and metadata models <GovRef id="II.1" />. The Assembly of Members decides on the principles, adopts the rules and sets the minimum requirements for harmonisation <GovRef id="I" />. The Genome EDIC CC turns the security and risk policies into minimum requirements for audit and certification <GovRef id="V.1.2" />.

- **Changes must not break reproducibility.** For research and healthcare reuse, 1+MG IT infrastructure providers must make sure that analyses can be re-run with the same software up to 10 years after a project. This includes archiving analysis environments and keeping the system backward-compatible <GovRef id="VIII.8.4" />.
- **One source of truth for information about the system.** The Genome EDIC CC is the single source of truth for all relevant information across the federated system, including a self-hosted documentation system <GovRef id="V.1.2" />. The data themselves stay federated. Dataset metadata come from the [1+MG Data Providers](/glossary#1mg-data-provider) <GovRef id="VI.3.2" />. They make them available to the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp), which checks them and transmits them, with its compliance confirmation, for the central data catalogue <GovRef id="VI.4.3" /> <GovRef id="VI.4.4" />. The Genome EDIC CC publishes them only after that confirmation <GovRef id="VI.4.2" />.
- **This architecture follows the governance.** It is written against version 2025-12 of the governance <Cite id="dg" />. When the governance changes, the [traceability page](/appendix/traceability) shows which pages to review.

### Implementation freedom

Member Countries choose how they fit the infrastructure into their national infrastructure, as long as they meet the requirements and implement the common functions <GovRef id="II.2" />. The governance gives national implementation as much flexibility as possible, while the system stays homogeneous for the User <GovRef id="I" />.

- **Each country distributes the national roles.** One organisation can hold several roles <GovRef id="III" />, and countries should be as free as possible in how they distribute tasks <GovRef id="VIII.3.3" />. Where one organisation holds several roles, the Member Country mitigates conflicts of interest: for example, a 1+MG NCP that checks compliance must not assess its own IT infrastructure <GovRef id="V.1.4" />. Each Member Country records its choices in its [national implementation profile](/appendix/national-profile-template). See [chapter 3](/context).
- **Some choices are national by design.** For example, whether data may be pooled for research <GovRef id="VIII.3.4" />, or who reviews access requests for [1+MG cohort datasets](/glossary#1mg-cohort-datasets) <GovRef id="VII.4.7" />. Who decides on pooling for [1+MG compliant datasets](/glossary#1mg-compliant-datasets) is still open (see below). The choice is published with the dataset: pooling as ELSI metadata in the dataset descriptions <GovRef id="VIII.3.4" />.
- **Common minimum requirements, checked by audit or certification.** The freedom ends where the common requirements start. All SPEs meet the same minimum requirements <GovRef id="VIII.3.3" />. Genome EDIC national entities implement the minimum requirements of the Genome EDIC CC <GovRef id="V.1.2" />. 1+MG IT infrastructure providers are, at minimum, audited by an external body and/or work towards certification <GovRef id="V.1.3" />.

### Scalable

Implementations and procedures should scale to large data volumes and many Users <GovRef id="II.2" />.

- **Do centrally what every country would otherwise repeat.** The Genome EDIC CC takes on tasks that are more efficient at central level <GovRef id="I" />, such as the central data catalogue <GovRef id="VII.2.1" />, the 1+MG User Portal for access requests <GovRef id="VII.3.1" /> and a central initial review <GovRef id="VII.4.1" />. The data themselves remain in the countries <GovRef id="I" />.
- **One access request form for all 1+MG data.** The 1+MG User Portal captures access requests in "a single access request form for the entire data available in the Genome EDIC", specific to each type of use <GovRef id="VII.3.1" />. [Externally governed datasets](/glossary#externally-governed-datasets) are listed in the central data catalogue, labelled as external <GovRef id="VII.2.1" />. The Genome EDIC takes no responsibility for their access requests. Users apply directly to the 1+MG Data Provider, outside the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf), or through the EU dataset catalogue where the data are made available under the EHDS <GovRef id="VII.3.1" />.
- **Structured requests and IT support.** Structured information in access requests is "vital for scalability", and the governance strongly recommends IT support so that the Genome EDIC can scale <GovRef id="VII.3.1" />.
- **Metadata that machines can read.** The Assembly of Members adopts minimum ELSI metadata models that allow a harmonised, machine-readable description of the data, the Users and the types of use <GovRef id="VI.1.1" />. ELSI metadata help to automate or semi-automate workflows <GovRef id="VI.1.2" />. Member Countries should help 1+MG Data Providers generate metadata automatically, so that little is captured by hand <GovRef id="VI.3.3" />.
- **Compute and storage that scale.** 1+MG SPE providers should plan for high-performance computing, to attract Users <GovRef id="VIII.3.3" />. For research and healthcare reuse, the archiving strategies of the Genome EDIC CC and the Genome EDIC national entities must strive to avoid storing several copies of datasets derived from the same core data <GovRef id="VIII.8.2" />. During a sleeping period the data are not accessible, and could be kept in cheaper cold storage where that is more cost-effective <GovRef id="VIII.3.1" />.

## Homogeneous data that remains federated

### Virtual cohort

The data should behave, as much as possible, as one single cohort <GovRef id="II.2" />.

- **Common data models.** 1+MG Working Group 3 defines the data models, ontologies (shared vocabularies) and metadata models <GovRef id="II.1" />. The Assembly of Members adopts them, with quality labels <GovRef id="VI.1.1" />. 1+MG Data Providers transform their data into these models <GovRef id="VI.2.2" />. The 1+MG NCP checks that they do, before the data are made available <GovRef id="VI.4.4" />. See [chapter 5](/building-blocks) and [chapter 8](/concepts).
- **One catalogue, one portal, one procedure.** Users find all data in one central data catalogue <GovRef id="VII.2.1" /> and start from the 1+MG User Portal, whatever the country or the type of dataset. For 1+MG data they apply there; for externally governed datasets the portal sends them to the dataset's own procedure <GovRef id="VII.3.1" />.
- **Analysis across countries.** SPEs should allow efficient analysis of data from several 1+MG Data Providers and Member Countries, ideally federated across the national SPEs <GovRef id="VIII.3.3" />.
- **Fair access.** Every User of the same type of use goes through the same procedure. Refusals are justified, and there is a redress procedure <GovRef id="VI.4.3" /> <GovRef id="VII.5.6" />.

### Federated

Personal data are held in a federated IT infrastructure. Users can only download non-personal results of analysis or aggregation <GovRef id="II.2" />. The governance follows the principle that the data remain in the countries <GovRef id="I" />. SPEs are provided at national level, so that the data stay in their Member Country where possible <GovRef id="VIII.3.3" />. The governance doesn't foresee a permanent copy of all data in one place: where a Member Country allows pooling, it is temporary and for research only <GovRef id="VIII.3.4" />.

- **Analysis runs in a 1+MG SPE** or, where applicable, in the SPE provided by the European Commission under the EHDS <GovRef id="VIII.2.2" />. When that applies is open (see below). No download is possible, so each Member Country provides SPEs, and they all meet the same minimum requirements <GovRef id="VIII.3.3" />. See [chapter 5](/building-blocks) and [chapter 6](/runtime).
- **Only non-personal results leave the SPE.** Users must not export personal data <GovRef id="VIII.2.2" />. See [chapter 8](/concepts).
- **Pooling is an exception, chosen nationally.** Pooling means bringing data from several countries together in one SPE, for a time. For research, the governance lets each Member Country keep its data federated only. It may instead allow "data streaming" (which the governance doesn't define further) or temporary pooling with data from other countries, where the purpose of the research can't be achieved otherwise, or would be too complicated to implement in a federated way. The choice is recorded as ELSI metadata in the dataset descriptions, and passed to the 1+MG Data Providers, because it can matter to data subjects when they decide whether to have their data included <GovRef id="VIII.3.4" />. An SPE that pools data from other Member Countries must be certified <GovRef id="V.1.3" />. The governance describes this choice for research only. Who takes it for 1+MG compliant datasets is still open (see below).
- **Own data and tools come in.** Users may bring their own data and software into the SPE, after a security review. This includes data from HDABs and externally governed datasets <GovRef id="VIII.3.1" />. Linking such data with 1+MG data can make data subjects easier to identify. Users may not link records without permission <GovRef id="VIII.2.2" />, and the SPE provider takes steps to limit the risk after linkage <GovRef id="VIII.3.3" />. See [chapter 8](/concepts).
- **Reproducibility without download.** For research and healthcare reuse, as Users can't download personal data, the data must stay available through the Genome EDIC and its national entities, so that analyses can be run again <GovRef id="VIII.8.1" /> <GovRef id="VIII.8.2" />. See [chapter 6](/runtime).

## Where principles limit each other

Some principles limit each other. The governance sets how they are balanced.

- **Implementation freedom and virtual cohort.** Countries choose their own tools, yet Users should see one system. The governance gives national implementation as much flexibility as possible, but homogeneity towards the User stays the guiding principle <GovRef id="I" />. Each country must meet the requirements and implement the common functions <GovRef id="II.2" />.
- **Federated, and analyses that need pooled data.** Some analyses can't be done in a federated way. For research, the governance allows temporary pooling in a certified SPE, where the national choice allows it <GovRef id="VIII.3.4" /> <GovRef id="V.1.3" />. Each Member Country's choice is recorded as ELSI metadata in the dataset descriptions <GovRef id="VIII.3.4" />. Who decides for 1+MG compliant datasets is still open.
- **GDPR-compliant, and reproducibility.** A data subject's right to rectification or erasure can conflict with stable, archived datasets. The governance handles this with limits the GDPR allows <GovRef id="V.2.1" />, information to data subjects in advance <GovRef id="V.2.2" />, and versioning <GovRef id="V.2.6" /> <GovRef id="V.2.7" />. See [chapter 8](/concepts).
- **EHDS-proof, and stricter 1+MG rules.** 1+MG SPEs must meet the EHDS rules for SPEs to be usable in the EHDS, and the 1+MG requirements can be stricter. The technical requirements must stay compatible <GovRef id="V.1.3" />. Some EHDS requirements are still a draft (see below).

:::caution[Open points]
- **Who decides on pooling for 1+MG compliant datasets.** The recommendation lets each Member Country choose. Its justification says that for 1+MG compliant datasets the decision now rests with each [1+MG Data Holder](/glossary#1mg-data-holder), and that it could be taken at country level instead, to reduce complexity <GovRef id="VIII.3.4" />. See [chapter 11](/risks#pooling-decision).
- **When 1+MG data may be processed in the SPE of the European Commission,** "where applicable" <GovRef id="VIII.2.2" />. See [chapter 11](/risks#commission-spe).
- **Who signs the data use agreement for 1+MG compliant datasets:** whether the Genome EDIC is mandated to sign on behalf of the 1+MG Data Holders <GovRef id="VII.5.5" />. See [chapter 11](/risks#data-use-agreement-signatory).
- **How 1+MG IT infrastructure providers are accredited** is still to be defined <GovRef id="III" />. See [chapter 11](/risks#accreditation).
- **Who is controller or processor in each phase.** Two roles are still open: that of 1+MG IT infrastructure providers in the use phase <GovRef id="VIII.2.1" /> <GovRef id="VIII.3.3" />, and whether the Genome EDIC is joint controller with the 1+MG Data Holder. See [chapter 11](/risks#it-provider-role) and [chapter 11](/risks#joint-controllership).
- **Whether a Member Country may add requirements** beyond the common minimum requirements, for SPEs and other components <GovRef id="VIII.3.3" />. See [chapter 11](/risks#national-extra-requirements).
- **Who confirms each year that access is still needed,** and what happens when the confirmation is missed <GovRef id="VIII.3.1" />. See [chapter 11](/risks#yearly-access-confirmation).
- **"Stable dataset" may be renamed.** A later version of the governance may speak of "passing a point of no return" instead of a "need for a stable dataset". This page follows the published version <GovRef id="V.2.7" />. See [chapter 11](/risks#stable-dataset-term).
- **Penalties for breaches of the data use agreement** "will be worked out as part of the EDIC contractual and procedural framework" <GovRef id="VIII.3.2" />. See [chapter 11](/risks#penalties).
- **Where the authoritative copy of dataset metadata is kept,** and whether the central data catalogue stores or harvests them <GovRef id="VI.4.2" /> <GovRef id="VI.4.4" />. See [chapter 11](/risks#catalogue-metadata).
- **Concrete rules and technical requirements** still have to be worked out by the responsible working groups and committees <GovRef id="II.1" />. See [chapter 11](/risks#implementation-rules).
- **The data and metadata models** are not part of the governance: 1+MG Working Group 3 defines them, and the Assembly of Members adopts them <GovRef id="II.1" /> <GovRef id="VI.1.1" />. See [chapter 11](/risks#data-models).
- **The HealthData@EU implementing act is still a draft** <Cite id="hdeu-ia-draft" />, so the EHDS requirements for connecting to HealthData@EU may still change; the implementing act on SPE requirements (EHDS Art. 73(5)) is not published yet either. See [chapter 11](/risks#healthdata-eu-act).
:::
