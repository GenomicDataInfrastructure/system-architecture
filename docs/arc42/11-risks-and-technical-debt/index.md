---
title: "11. Risks and technical debt"
sidebar_label: "11. Risks and technical debt"
sidebar_position: 11
slug: /risks
owner: TBD
reviewers: []
status: placeholder
wave: 6
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs:
  - "I"
  - "II.1"
  - "II.2"
  - "II.4"
  - "III"
  - "V.1.1"
  - "V.1.2"
  - "V.1.3"
  - "V.2.2"
  - "V.2.4"
  - "VI.1.1"
  - "VI.1.3"
  - "VI.1.5"
  - "VI.3.1"
  - "VI.3.2"
  - "VI.4.1"
  - "VI.4.2"
  - "VI.4.4"
  - "VII.1.1"
  - "VII.1.2"
  - "VII.1.3"
  - "VII.2.1"
  - "VII.2.2"
  - "VII.2.3"
  - "VII.3.1"
  - "VII.3.3"
  - "VII.3.5"
  - "VII.4.1"
  - "VII.4.2"
  - "VII.4.3"
  - "VII.4.6"
  - "VII.4.7"
  - "VII.4.8"
  - "VII.5.1"
  - "VII.5.2"
  - "VII.5.3"
  - "VII.5.4"
  - "VII.5.5"
  - "VIII.1.2"
  - "VIII.2.1"
  - "VIII.2.2"
  - "VIII.3.1"
  - "VIII.3.2"
  - "VIII.3.3"
  - "VIII.3.4"
  - "VIII.4.5"
  - "VIII.5.1"
  - "VIII.5.2"
  - "VIII.5.3"
  - "VIII.7.1"
  - "VIII.7.2"
  - "VIII.8.1"
  - "VIII.8.2"
  - "VIII.8.3"
  - "VIII.8.4"
  - "VIII.9.1"
  - "VIII.11.1"
  - "VIII.11.2"
  - "VIII.11.3"
  - "VIII.11.4"
last_reviewed:
toc_max_heading_level: 4
---

<InShort>

- This page lists what is still open: points the governance itself leaves open, questions it doesn't answer, and outside work the architecture depends on. It also records the risks and the technical debt of the architecture.
- Each entry says what is open, why it matters, and where it is tracked. The page that will hold the answer marks the point in a box; other pages that depend on it list it in their header. The table at the end shows which pages depend on which entry.
- Risks and technical debt are added as they are found. This page is completed in writing wave 6.

</InShort>

## Open points and open questions {#open-points}

The page that will hold the answer to an open point marks it in an *Open point* box, and links to its entry below. Other pages that depend on it list it in their header, and link to it only where a sentence depends on it. When a point is settled, its entry is removed and the pages that depend on it are updated: the [table at the end](#pages-per-entry) lists them.

### Open in the governance {#open-in-the-governance}

The governance is a "living document" <Cite id="dg" />. In these sections, it says itself that a point is still to be defined, discussed or clarified.

#### Accreditation of 1+MG IT infrastructure providers {#accreditation}

- **What is open:** the IT infrastructure of a [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) must be accredited for service provision in the [Genome EDIC](/glossary#genome-edic). The details are still to be defined, jointly with 1+MG Working Group 5 and <Acronym id="GDI" /> Pillar II <GovRef id="III" />. The governance already asks that each provider is audited by an external body against the minimum requirements of the Genome EDIC CC, and/or works towards certification (ISO 27001, NIST or similar), and that an SPE that pools data from other Member Countries is certified <GovRef id="V.1.3" />. How accreditation relates to them is not settled. Nor does the governance say whether working towards certification, without an external audit, is enough. Nor does it say how the minimum requirements of the Genome EDIC CC relate to ISO 27001 and similar standards: whether they repeat its controls, or only add what it doesn't cover. Nor does it say who checks that SPEs meet the EHDS requirements for authorised participants <GovRef id="VIII.3.3" />. It says only that the Genome EDIC CC must consider the requirements for EHDS participation <GovRef id="V.1.2" />, and that compatibility of technical requirements "will have to be ensured" <GovRef id="V.1.3" />. Nor does it say what the certification "in accordance with ISO27001, NIST or similar" must be <GovRef id="V.1.3" />: which edition of ISO/IEC 27001; which NIST document; what counts as "similar"; whether the certificate must cover the SPE service itself; and who may issue it. B1MG+ names the NIST Cybersecurity Framework 2.0 next to ISO 27001 as an industry standard for a risk-based approach <Cite id="b1mgplus-d2.8" />; that framework may be adopted voluntarily, and its text describes no certification <Cite id="nist-csf-2.0" />. Nor does the governance say whether this certification is an approved certification mechanism under the GDPR (Art. 42), which a controller or processor may use as an element to demonstrate the security of processing and the guarantees of a processor (GDPR Art. 28(5), 32(3)) <Cite id="gdpr" />. Until the Genome EDIC CC provides the minimum requirements for the auditing and certification framework <GovRef id="V.1.2" />, the architecture can't say which certificates the system accepts before pooling.

  *Input from the projects.* GDI defined a compliance framework for its nodes: common standard operating procedures, staff training records, and compliance assessments that each node carries out on itself, with a report and an action plan. How often a node assesses itself is still to be agreed. These are self-assessments, not the audit by an external body that the governance asks for <GovRef id="V.1.3" />. No GDI node was operational in October 2025, so GDI moved the first assessment to 2026 <Cite id="gdi-ms13" />. The preparatory document of an expert workshop of B1MG+ describes the SPE as accredited by the Genome EDIC on the basis of an audit of its adherence to the SPE requirements <Cite id="b1mgplus-ms17" />, and the B1MG+ overview of policies foresees a quality management policy that defines audit requirements and a quality certification for secure processing environments <Cite id="b1mgplus-m2.1" />. Both are working documents of the project, not decisions.

  *What TEHDAS2 says.* TEHDAS2 D7.4 notes that the EHDS does not mandate ISO/IEC 27001 or 27002. It asks SPE operators for an information security management system in line with the state of the art, with ISO/IEC 27001 as an example, and proposes FitSM, an open standard for IT service management, as a lightweight way to coordinate the operation and the compliance reporting of SPEs. It adds that the documentation each Member State produces should let Member States recognise each other's SPEs as compliant <Cite id="tehdas2-d7.4" />. This is guidance. The governance asks more of an SPE that pools data: certification <GovRef id="V.1.3" />. How evidence produced for one regime can be reused for the other is not set.
- **Why it matters:** the coherent federation of the infrastructures of the Member Countries rests on it, and it decides which services a provider may run.
- **Tracked in:** [issue #93](https://github.com/GenomicDataInfrastructure/system-architecture/issues/93).

#### Automated answers to consent requests {#automated-consent-answers}

- **What is open:** whether the consenting app may answer consent requests automatically for a [data subject](/glossary#data-subject), based on preferences they set, and under which safeguards <GovRef id="VII.5.5" />. The [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) should offer modular tools to the [Genome EDIC Member Countries](/glossary#genome-edic-member-country): an information portal, a consenting app and an identification management service. The tools should allow automated answers to consent requests, subject to suitable safeguards <GovRef id="VII.5.5" />. The governance says that automated answers "must be verified as a principle" at the next closed workshop of the 1+MG partners, and that the implementation still needs a <Acronym id="DPIA" /> and a prior consultation of the data protection authorities <GovRef id="VII.5.5" />. The safeguards are not defined.
- **Why it matters:** it decides whether the consenting app may answer for the data subject, and which safeguards it needs so that the consent obtained is valid.
- **Tracked in:** [issue #274](https://github.com/GenomicDataInfrastructure/system-architecture/issues/274).

#### Checking that a User is a licensed healthcare professional {#healthcare-professional-check}

- **What is open:** for healthcare reuse, the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) checks that the [User](/glossary#user)'s status as a healthcare professional hasn't changed <GovRef id="VII.4.3" />. Ideally, each [Genome EDIC Member Country](/glossary#genome-edic-member-country) provides a database of licensed healthcare professionals for this check. Whether and how this can be done is still under discussion, and other approaches are to be explored <GovRef id="VII.4.3" />. One alternative the governance names is a confirmation by the User Organisation. It warns that this may be clumsy, as it needs active feedback, and harder where the User is a self-employed healthcare professional <GovRef id="VII.4.3" />. The User Organisation confirms within 1 working day, or through reliable authorisation tools <GovRef id="VII.4.8" />. For the EHDS, no information is available yet on how the continued validity of a User's credentials will be checked <GovRef id="VII.4.8" />.
- **Why it matters:** acting under professional secrecy is the main safeguard for access in healthcare <GovRef id="VII.4.3" />. The identity and access services must be able to check it.
- **Tracked in:** [issue #99](https://github.com/GenomicDataInfrastructure/system-architecture/issues/99).

#### Content of the 1+MG publication policy {#publication-policy}

- **What is open:** Users must publish their findings, unless there are good reasons not to, or the report is protected; these cases are "to be specified in a publication policy" <GovRef id="VIII.7.1" />. The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) must adopt the policy and make it public <GovRef id="VIII.7.2" />. The policy also covers the publication embargo, which lets the Genome EDIC CC check publications; the governance doesn't give its length <GovRef id="VIII.7.1" />.
- **Why it matters:** the system records publications, the reasons for not publishing and embargoes, and supports the check during the embargo. It can't apply rules that are not written yet.
- **Tracked in:** [issue #276](https://github.com/GenomicDataInfrastructure/system-architecture/issues/276).

#### Data from countries that are not members of the Genome EDIC {#non-member-country-data}

- **What is open:** the governance only considers 1+MG compliant and 1+MG cohort data from Genome EDIC Member Countries. Models for including data from other countries "could be considered", subject to a decision of the Member Countries <GovRef id="II.4" />. Until then, the architecture treats such data as externally governed: 1+MG Data Providers must be based in a full member country <GovRef id="III" />.
- **Why it matters:** it decides whether data from such countries can ever follow the 1+MG paths, and so what the catalogue and access request management must support for them.
- **Tracked in:** [issue #134](https://github.com/GenomicDataInfrastructure/system-architecture/issues/134).

#### How applicants that come through HealthData@EU are registered {#ehds-applicant-registration}

- **What is open:** in the 1+MG procedure, a [User Organisation](/glossary#user-organisation) registers in the User registry, and the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) vets it, before any access request <GovRef id="VII.1.2" /> <GovRef id="VII.1.3" />. The <Acronym id="EHDS" /> has no formal registration of health data users before an application <GovRef id="VII.1.2" />. The governance says it is "to be found out" how health data users and applicants are registered for access applications under the EHDS; registration may take place as part of the access application <GovRef id="VII.1.3" />.
- **Why it matters:** an application forwarded through [HealthData@EU](/glossary#healthdataeu) may come from an organisation that isn't registered. The User Organisation registry and access request management must know whether, when and by whom it is registered and vetted.
- **Tracked in:** [issue #279](https://github.com/GenomicDataInfrastructure/system-architecture/issues/279).

#### How HDABs deal with the privacy risk of linking external data {#hdab-linkage-risk}

- **What is open:** Users may bring data obtained through [health data access bodies](/glossary#health-data-access-body) (<Acronym id="HDAB">HDABs</Acronym>) into a 1+MG SPE <GovRef id="VIII.3.1" />. Linking external data can increase the risk to the privacy of data subjects. The governance says that it is "not (yet) clear how HDABs deal with increased risks to the privacy of data subjects when linking in external data", and that this "will have to be explored jointly" <GovRef id="VIII.3.1" /> <GovRef id="VIII.3.3" />. The EHDS and TEHDAS2 answer part of this. An applicant describes in the application the datasets it already holds and intends to bring into the secure processing environment (EHDS Art. 67(2)(f)) <Cite id="ehds" />. The TEHDAS2 guideline for data users is not consistent on this: it first says that combining EHDS data with data obtained by other means is not permitted, then that it may be permitted if the data permit explicitly authorises it <Cite id="tehdas2-d7.1" />. TEHDAS2 D7.2 says that, when data are linked, direct and quasi-identifiers are determined again for the whole linked dataset, and that linkage is done under the supervision or responsibility of the health data access body <Cite id="tehdas2-d7.2" />. Both TEHDAS2 documents are guidance.
- **Why it matters:** the import into SPEs, and the measures against linkage risk, must work for data from HDABs too, under the EHDS rules. In the architecture's reading, the reverse case needs the same care: 1+MG data brought into an SPE that serves a [data permit](/glossary#data-permit) must be covered by that permit.
- **How it will be explored:** the architecture proposes to align the risk assessment of data and tools brought into 1+MG SPEs with the subgroup on SPEs of the EHDS Community of Practice <Cite id="tehdas2-d7.4" />, the Member States' HDAB grantees <Cite id="eosc-entrust-ehds-workshop" />, and the implementers of 1+MG SPEs. This is the architecture's proposal; the governance names no partners.
- **Tracked in:** [issue #240](https://github.com/GenomicDataInfrastructure/system-architecture/issues/240).

#### Legal basis and route for returning incidental findings {#incidental-findings}

- **What is open:** the legal basis for a User to return incidental findings to a [data subject](/glossary#data-subject) is "not entirely ensured yet". It is to be discussed with the data protection authorities <GovRef id="VIII.11.1" />. The system reaches only the entity mandated nationally to inform data subjects <GovRef id="VIII.11.2" />; the governance doesn't predetermine how findings then flow to the data subject, and leaves the national communication chain to each country <GovRef id="VIII.11.3" /> <GovRef id="VIII.11.4" />. Under the EHDS, the health data access body is the gateway for significant findings. For 1+MG, the governance says that the roles and responsibilities for communicating findings have to be further investigated, also in view of national laws on significant findings passed for the EHDS <GovRef id="VIII.11.3" />.
- **Why it matters:** it decides whether, and how, the system supports returning findings, and which national body receives them.
- **Tracked in:** [issue #103](https://github.com/GenomicDataInfrastructure/system-architecture/issues/103).

#### Penalties for breaches of the data use agreement {#penalties}

- **What is open:** the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) has the power to revoke access legally if the conditions of the [data use agreement](/glossary#data-use-agreement) were violated, and to prohibit future access by the User and/or the User Organisation for a period that depends on the infringement. The details on potential penalties "will be worked out as part of the EDIC contractual and procedural framework" <GovRef id="VIII.3.2" />.
- **Why it matters:** access management and the data use agreement must carry the penalties, and the SPE providers must know when a bar applies. See also [Sharing reports of suspected breaches and bars of Users](#revocation-sharing).
- **Tracked in:** [issue #232](https://github.com/GenomicDataInfrastructure/system-architecture/issues/232).

#### Repeated consent or objection for each new use {#repeated-consent}

- **What is open:** it is "still to be clarified" whether data subjects must be asked again for consent, or given another chance to object, for healthcare reuse and for recruitment into clinical studies <GovRef id="VII.5.3" />. The governance reasons that consent is specific, so each new project in research, policy development or quality management in healthcare would need new consent, while for healthcare reuse and recruitment into clinical studies the initial consent seems enough. It says these considerations are the subject of an upcoming closed workshop of the 1+MG partners, and may be updated after it <GovRef id="VII.5.2" />.
- **Why it matters:** it decides whether these uses need an extra step with the data subject before data are disclosed.
- **Tracked in:** [issue #102](https://github.com/GenomicDataInfrastructure/system-architecture/issues/102).

#### Returning enriched or improved personal data {#enriched-data-return}

- **What is open:** Users must transfer enriched or improved data to the Genome EDIC or the 1+MG Data Holders, if the lawfulness of the transfer can be established. For personal data, the governance calls this "only a hypothetical assumption" so far <GovRef id="VIII.9.1" />.
- **Why it matters:** it decides whether the system needs a route that brings personal data back from a User's SPE to the Genome EDIC or a 1+MG Data Holder, and under which controller.
- **Tracked in:** [issue #135](https://github.com/GenomicDataInfrastructure/system-architecture/issues/135).

#### Review times of the 1+MG DAC {#healthcare-review-time}

- **What is open:** the [1+MG DAC](/glossary#1mg-dac) should finish its first assessment of a healthcare reuse request within 1 working day, or up to 3 working days in justified cases. The governance says that this timeframe must be reviewed once there is experience with the process <GovRef id="VII.4.3" />. For research, policy development and quality management in healthcare, the 1+MG DAC should finish its initial assessment in principle within 5 working days. This timeframe, too, must be reviewed once there is experience with the review process. The review may be paused while the technical feasibility of the request is checked <GovRef id="VII.4.1" />.
- **Why it matters:** access request management must support the deadlines, record the review time for each type of use, including suspensions, so that the timeframes can be reviewed, and let them change without a software change.
- **Tracked in:** [issue #100](https://github.com/GenomicDataInfrastructure/system-architecture/issues/100).

#### Special provisions for healthcare Users who need data on individual patients {#healthcare-individual-patients}

- **What is open:** for [healthcare reuse](/glossary#healthcare-reuse), a User may study individual records of data subjects, de-identified as far as possible, or reach out to the treating healthcare professional, where needed and approved by the [1+MG DAC](/glossary#1mg-dac) <GovRef id="VIII.3.1" /> <GovRef id="VIII.5.1" />. The governance says that "special provisions will have to be foreseen" so that healthcare Users can gather information on individual data subjects, as rare diseases may require <GovRef id="VIII.3.1" />. It doesn't say what these provisions are.
- **Why it matters:** the SPE, and the access request for healthcare reuse, in which Users ask for more detailed information step by step <GovRef id="VII.3.1" />, must support work on individual patients, under safeguards that are not defined yet.
- **Tracked in:** [issue #280](https://github.com/GenomicDataInfrastructure/system-architecture/issues/280).

#### Users and User Organisations from third countries {#third-country-users}

- **What is open:** the 1+MG initiative is open to third countries beyond the EEA in principle: data could be made available to Users from third countries, subject to suitable safeguards and a thorough risk assessment, if the use is of general interest. But neither Users nor Genome EDIC members from third countries are considered in the governance <GovRef id="II.4" />. The architecture proposes a default until the Member Countries decide: the User Organisation registry records each organisation's country, and organisations from third countries are not registered for 1+MG compliant and 1+MG cohort datasets. The GDI User Portal today has no registration of User Organisations: Users sign in individually and apply under each externally governed dataset's own procedure <Cite id="gdi-userportal-docs" />, so the default doesn't change what GDI offers now.
- **Why it matters:** the User Organisation registry ([chapter 5](/building-blocks)) and registration ([chapter 6](/runtime)) must know whether to accept organisations from third countries, and which safeguards apply if they do.
- **Tracked in:** [issue #146](https://github.com/GenomicDataInfrastructure/system-architecture/issues/146).

#### What the Genome EDIC must publish about access applications as authorised participant {#access-register-ehds}

- **What is open:** the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) keeps a public register of access requests and approvals with general information only: the category of purpose, the categories and countries of the User Organisations, the countries from which data are requested, the category of reason for a rejection, and the time to decision. Details of applications are not published, for confidentiality <GovRef id="VII.5.5" />. Specific information on each use is published only once access is approved, in the register of all authorised projects <GovRef id="VIII.1.2" />. [Health data access bodies](/glossary#health-data-access-body) must publish more: each access application and health data request without undue delay after it is received, and each data permit, approved request and refusal, with its justification, within 30 working days (<Acronym id="EHDS" /> Art. 57(1)(j)) <Cite id="ehds" />. The governance notes that the EHDS duties are more detailed, and would keep to the minimum "if this will be possible to maintain as an authorised participant" <GovRef id="VII.5.5" />. The Commission's draft templates for health data access applications tell the applicant that the application will be made public, and that the health data access body or the authorised participant decides what is withheld from the public version (draft Annex I, general instruction 3, and point 8.3) <Cite id="ehds-templates-ia-draft" />. This points to publication of applications for authorised participants too; the act is a draft, not adopted.
- **Why it matters:** it decides what the public registers store and show, and whether pending applications and refusals, which the governance keeps confidential, must be published. See also [Which EHDS rules bind the access decisions of the Genome EDIC as authorised participant](#authorised-participant-duties).
- **Tracked in:** [issue #270](https://github.com/GenomicDataInfrastructure/system-architecture/issues/270).

#### Whether healthcare reuse can be offered under the EHDS {#healthcare-reuse-ehds}

- **What is open:** the governance says it is "not yet clear" whether [healthcare reuse](/glossary#healthcare-reuse) will be considered at all under the <Acronym id="EHDS" />. Its mechanisms don't suit the speed of access that healthcare needs, nor the search for similar patients, and they don't cover direct contact with health data holders. The consequences "will have to be found out". Healthcare reuse may then be offered only under the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf), outside the EHDS, and not as an authorised participant <GovRef id="VII.3.4" />. Elsewhere the governance says that healthcare reuse "will likely not be pursued" under the EHDS mechanisms <GovRef id="VII.1.4" />, that the EHDS timeframes don't suit healthcare <GovRef id="VII.4.3" />, and that the national information flows for healthcare reuse have no equivalent in the EHDS <GovRef id="VII.4.5" />.
- **Why it matters:** it decides whether healthcare reuse requests can come through HealthData@EU and the EHDS application form, or stay on a 1+MG path of their own, with their own form, fast review and vetting of healthcare professionals.
- **Tracked in:** [issue #273](https://github.com/GenomicDataInfrastructure/system-architecture/issues/273).

#### Whether the 1+MG NCP can also be the health data access body {#ncp-as-hdab}

- **What is open:** the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) is the knowledge repository for nationally relevant conditions, and the one contact point for questions of the 1+MG Data Providers <GovRef id="VI.1.4" />. The governance says the 1+MG NCP "may or may not" be a [health data access body](/glossary#health-data-access-body) (<Acronym id="HDAB" />) under the <Acronym id="EHDS" />, and that joining the functions will make sense for many countries. But "it is not yet clear how much flexibility will be given in the EHDS", so this information role may stay specific to the Genome EDIC <GovRef id="VI.1.4" />.
- **Why it matters:** it decides whether a Genome EDIC Member Country can run one national node for both roles, and share tasks such as the check of metadata and quality labels, which the HDAB performs under the EHDS <GovRef id="VI.4.4" />. See also [How the system connects to HealthData@EU](#healthdata-eu-connection).
- **Tracked in:** [issue #278](https://github.com/GenomicDataInfrastructure/system-architecture/issues/278).

#### Whether valid access requests may go straight to 1+MG Data Holders {#direct-routing-to-data-holders}

- **What is open:** the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) sends a valid access request to the [1+MG DAC](/glossary#1mg-dac) and to the affected [1+MG NCPs](/glossary#1mg-national-coordination-point-1mg-ncp). The same task names an option to send it, where applicable, "straight to the responsible 1+MG Data Holders". In the published text this option is followed by the marker "[proposed suggestion: do not include this option]" <GovRef id="VII.3.1" />. The justification leans towards the 1+MG NCP: a [1+MG Data Holder](/glossary#1mg-data-holder) could in theory be contacted directly, but it is likely more efficient and reliable if the 1+MG NCP still organises this <GovRef id="VII.3.1" />, and channelling every request through the 1+MG NCP keeps a national overview <GovRef id="VII.3.2" />. The proposal to drop the option is not confirmed.
- **Why it matters:** access request management routes every valid request. If the option stays, the system needs a direct route from the Genome EDIC CC to each 1+MG Data Holder, next to the route through the 1+MG NCP, and the 1+MG NCP may lose its national overview of requests.
- **Tracked in:** [issue #272](https://github.com/GenomicDataInfrastructure/system-architecture/issues/272).

#### Which EHDS rules bind the access decisions of the Genome EDIC as authorised participant {#authorised-participant-duties}

- **What is open:** which EHDS rules on access decisions bind the Genome EDIC when it decides, as [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu), on access applications that reach it through HealthData@EU.

  *What the EHDS says.* Access applications for the data of an authorised participant reach it through HealthData@EU, and it decides on them within its remit, in accordance with chapter IV of the EHDS (EHDS Art. 67(3), 68(5)) <Cite id="ehds" />. Most rules of that chapter are written for [health data access bodies](/glossary#health-data-access-body). The EHDS leaves the minimum criteria for authorised participants to implementing acts (EHDS Art. 75(12)) <Cite id="ehds" />.

  *What the governance says.* The Genome EDIC expects to take part in the <Acronym id="EHDS" /> as one authorised participant <GovRef id="VII.2.1" />. Decision making under the Genome EDIC Secondary Use Framework is not subject to the EHDS <GovRef id="VII.4.1" />. The Genome EDIC has its own legal framework and can't issue data permits <GovRef id="VIII.3.2" />. It should be free in how it reaches its access decisions, if it meets the quality and timeframes of the EHDS <GovRef id="VII.4.2" />. But the governance leaves parts open. Implementing acts may set criteria for the decision, such as the exclusion of conflicts of interest <GovRef id="VII.4.1" />. The EHDS seems to ask for missing information where the governance rejects an incomplete request, "so workflows will be different" <GovRef id="VII.3.1" />. The advance confirmation by the [User Organisation](/glossary#user-organisation) still has to be aligned with those planning the EHDS <GovRef id="VII.3.5" />. Penalties can be aligned with the EHDS "if required" <GovRef id="VIII.3.2" />.

  *What the draft act says.* The draft HealthData@EU implementing act sets conditions for joining and staying connected. It asks only third countries and international organisations to show that they comply with chapter IV, and it leaves the decisions on applications to the EHDS (draft Art. 4(2), 15, 16) <Cite id="hdeu-ia-draft" />.

  *What TEHDAS2 says.* The guideline for health data holders compares the roles under the EHDS. For an authorised participant it lists metadata management, application processing and the issuance of access approvals as key duties. It says that the EHDS does not require an authorised participant to operate a secure processing environment, and does not specify its part in data preparation or whether it may charge fees <Cite id="tehdas2-d6.1" />. This is guidance, not binding.

  So none of them says which of these rules bind the access decisions of the Genome EDIC:

  - the purposes and prohibited uses (EHDS Art. 53, 54);
  - the assessment criteria, the completion of incomplete applications and the justification of a refusal (Art. 68(1), (2), (4), (9));
  - stricter national measures for genomic data (Art. 51(4));
  - the opt-out, which names only data permits and health data requests (Art. 71(3));
  - the exclusion of a health data user by a health data access body (Art. 63(3));
  - the requirements for secure processing environments (Art. 73 and the implementing act under Art. 73(5)). Art. 73(1) names health data access bodies and data permits, and the Commission's draft of that act, which is not adopted, covers SPEs run by or for a health data access body, a trusted health data holder or the Union health data access service (draft Art. 1, 2) <Cite id="ehds-spe-ia-draft" />. Neither names the SPE an authorised participant uses for its own access approvals. The governance says that the Genome EDIC SPEs will need to comply with the EHDS rules for SPEs if they are to be usable in the EHDS, in particular where the Genome EDIC becomes an authorised participant <GovRef id="V.1.3" />, and that each SPE should be compatible with the requirements for authorised participants in the EHDS <GovRef id="VIII.3.3" />. What is open is whether these rules apply by law or only through the governance;
  - the eligibility of applicants established in a third country (Art. 91), which names only health data access bodies and the Union health data access service;
  - whether health data requests for anonymised statistics (Art. 69) reach authorised participants at all: the EHDS forwards only access applications to them (Art. 67(3)). The Commission's draft template for health data requests foresees a response generated with data made available by or through an authorised participant (draft Annex III, general instruction 4) <Cite id="ehds-templates-ia-draft" />; the act is a draft, not adopted.
- **Why it matters:** access request management, the review and the records of decisions must know which EHDS steps apply to applications that come through HealthData@EU. If they all apply, the Genome EDIC runs a second workflow next to the 1+MG one. See also [How the system connects to HealthData@EU](#healthdata-eu-connection), [The draft HealthData@EU implementing act](#healthdata-eu-act) and [Whether the Genome EDIC CC may reject access requests with obvious mistakes](#obvious-mistakes-rejection).
- **Tracked in:** [issue #269](https://github.com/GenomicDataInfrastructure/system-architecture/issues/269).

#### Who decides on pooling for 1+MG compliant datasets {#pooling-decision}

- **What is open:** for research, the governance lets each Member Country choose whether its data may be streamed or temporarily pooled with data from other countries, where the purpose can't be achieved in a federated way <GovRef id="VIII.3.4" />. For [1+MG compliant datasets](/concepts/dataset-types), it says that the decision now rests with each [1+MG Data Holder](/glossary#1mg-data-holder), and that it could be taken at country level instead, to reduce complexity <GovRef id="VIII.3.4" />. Two related questions have no answer in the governance: whether pooling is possible for uses other than research, and who judges that a purpose can't be achieved in a federated way.
- **Why it matters:** the catalogue must show, for each dataset, whether pooling is allowed, and the secure processing environments must respect that choice.
- **Tracked in:** [issue #91](https://github.com/GenomicDataInfrastructure/system-architecture/issues/91).

#### Who informs data subjects after an access decision {#national-information-flow}

- **What is open:** after a positive access decision, the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) informs the data subjects about the project, and collects consent or objections where needed <GovRef id="VII.5.3" />. The governance says that this information flow may not have to go through the 1+MG NCP, and could be organised otherwise at national level: "to be discussed" <GovRef id="VII.5.3" />.
- **Why it matters:** it decides which national component informs data subjects and collects their answers, and how it connects to the Genome EDIC.
- **Tracked in:** [issue #101](https://github.com/GenomicDataInfrastructure/system-architecture/issues/101).

#### Who signs the data use agreement for 1+MG compliant datasets {#data-use-agreement-signatory}

- **What is open:** the Genome EDIC CC issues the [data use agreement](/runtime/use/data-use-agreement) for each approved request, after approval by the 1+MG Data Holders for 1+MG compliant data. The governance says that it should be discussed and decided whether the Genome EDIC will be mandated to sign on behalf of the 1+MG Data Holders <GovRef id="VII.5.5" />.
- **Why it matters:** access request management and the agreement templates <GovRef id="VIII.2.1" /> depend on who signs, and so do the User Organisation's counterparties.
- **Tracked in:** [issue #136](https://github.com/GenomicDataInfrastructure/system-architecture/issues/136).

### Open in the architecture {#open-in-the-architecture}

The governance doesn't answer these questions, but the architecture needs an answer.

#### How ADRs are evaluated and reviewed {#adr-review-flow}

- **What is open:** the architecture taskforce decided on 4 November 2026 that ADRs have their own evaluation and review flow, separate from the review rounds of the pages ([ADR-0001](/decisions/0001-record-architecture-decisions)). The flow is not defined yet: who evaluates a proposed ADR, against which criteria, in how many rounds, and how it reaches the GDI Management Board.
- **Why it matters:** until the flow exists, no ADR can be proposed for acceptance.
- **Tracked in:** no issue yet; to be opened by the architecture lead.

#### How data subjects and controllers sign consent records and receipts {#consent-signatures}

- **What is open:** the architecture asks that the [data subject](/glossary#data-subject) and the [controller](/glossary#controller) both sign each consent record and each consent receipt electronically (REQ-GN-46). Neither the governance, the GDPR nor the <Acronym id="EHDS" /> asks for a signature. The GDPR asks the controller to be able to demonstrate the consent (Art. 7(1)), but doesn't say how <Cite id="gdpr" />. The EU regulation on electronic identification and trust services (eIDAS) says what an electronic signature is worth. It can't be refused as evidence for the sole reason that it is electronic, or that it is not a *qualified* signature, the type with the strictest requirements. A qualified signature has the same legal effect as a handwritten one (Art. 25(1), 25(2)). Where an organisation signs in its own name, it uses an electronic *seal*, which shows where the data come from and that they were not changed (Art. 3(24), 3(25)). With a qualified seal, the regulation presumes both (Art. 35(2)) <Cite id="eidas" />. Still to be decided:
  - which type of signature data subjects use, and which type of seal controllers use;
  - what happens where a data subject can't sign electronically, or doesn't want to. Each Member State must provide a European Digital Identity Wallet, with which natural persons can make a qualified signature free of charge. But its use is voluntary, and people who don't use it must not be put at a disadvantage (eIDAS Art. 5a(1), 5a(5)(g), 5a(15)) <Cite id="eidas" />;
  - who signs for children, and for adults who can't give consent themselves;
  - whether a refusal or a withdrawal needs a signature too: it must be as easy to withdraw consent as to give it (GDPR Art. 7(3)) <Cite id="gdpr" />;
  - whether an answer that the consenting app gives automatically can count as signed by the data subject (see [Automated answers to consent requests](#automated-consent-answers));
  - how a controller signs where it must not learn who the data subject is. For example, the [User Organisation](/glossary#user-organisation) is controller for the use <GovRef id="VII.1.3" />, but never learns the identity (REQ-GN-16f);
  - who runs the service that signs, seals and checks: each controller, each [Genome EDIC Member Country](/glossary#genome-edic-member-country), or the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) for all;
  - how long the signed records are kept. The signatures must stay verifiable for that time, but records that show who a data subject is can't be kept longer than necessary (GDPR Art. 5(1)(e)) <Cite id="gdpr" />.
- **Why it matters:** every country that asks for consent needs this step in its data subject services. Where consent is the legal basis, the governance asks for a consent for each new project in research, policy development or quality management in healthcare <GovRef id="VII.5.2" />, so a data subject may have to sign many times. An advanced or qualified signature can also identify who signed (eIDAS Art. 26) <Cite id="eidas" />. So the signed records must be kept apart from the data, which are held under [key-coded identifiers](/glossary#key-coded-identifier): a record that holds both the signature and the key-coded identifier can show whose data these are. The signed records may go only to those who are allowed to know who the data subject is. See also [Interfaces to the link between identity and key-coded identifiers](#identity-link-interfaces) and [Repeated consent or objection for each new use](#repeated-consent).
- **Tracked in:** [issue #315](https://github.com/GenomicDataInfrastructure/system-architecture/issues/315).

#### How far the Genome EDIC monitors the national nodes {#federated-monitoring}

- **What is open:** the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) must introduce controls for adherence monitoring beyond audits and certifications where necessary <GovRef id="V.1.2" />. The governance doesn't say which controls, whether they include automated tests or monitoring of a node in production, or how far Member Countries agree to them. B1MG+ proposes central test runs at regular intervals <Cite id="b1mgplus-d2.10" /> and a federated monitoring and feedback system, and notes that the countries need to decide to what extent nodes come under federated monitoring <Cite id="b1mgplus-d2.9" />. These are project proposals, not adopted. The governance doesn't say who takes that decision.
- **Why it matters:** the conformance scenarios of [chapter 10](/quality) (QS-51, QS-52) assume that a central conformance test suite runs against every node, also in production. If that is not agreed, another form of evidence is needed.
- **Tracked in:** [issue #297](https://github.com/GenomicDataInfrastructure/system-architecture/issues/297).

#### How the EHDS opt-out reaches data held in the system {#ehds-opt-out}

- **What is open:** the <Acronym id="EHDS" /> leaves the opt-out mechanism to each Member State (EHDS Art. 71(2)); a Member State may have it exercised through the [health data access bodies](/glossary#health-data-access-body) (EHDS Art. 58(2)) <Cite id="ehds" />. The EHDS doesn't say how the opt-outs reach a [health data holder](/glossary#health-data-holder), or who leaves the data out: the health data holder, or the health data access body when it prepares the data. Data in the system are held under [key-coded identifiers](/glossary#key-coded-identifier), so finding an opted-out [data subject](/glossary#data-subject) needs the national link between identity and key-coded identifier; a health data holder is not obliged to keep or acquire additional information only for this (EHDS Art. 71(8)). The governance has no rule for the EHDS opt-out.

  *What TEHDAS2 says.* The TEHDAS2 guideline on the opt-out, which is not binding, says that who applies it may vary with the national model. It adds that an opt-out counts from the moment it is recorded in the national system, that the status may be read at a regular cut-off instead of in real time, and that the national register should be able to give the list of opted-out persons as it stood on the date of a permit. A Member State may make the opt-out granular: for certain data types (the guideline names genomic data as an example), per health data holder or per purpose. An opt-out made in one Member State does not carry over automatically to data held in another; a person may need to opt out in each country. The opt-out reaches pseudonymised data (in the governance's terms, data under key-coded identifiers) only where the entity that applies it can identify the person with means reasonably available to it. Only the health data access body and, where needed, the health data holder that prepares the data see who opted out (and supervisory authorities where their tasks require it); health data users don't. An objection under the GDPR and an EHDS opt-out are separate, and are recorded and applied separately <Cite id="tehdas2-d8.1" />.
- **Why it matters:** the rows that apply the opt-out (REQ-EH-53, REQ-EH-105, QS-33) need to know where the opt-out status comes from, and at which step the data are left out. The status may differ per country, per kind of data and per purpose, and it has a date. Whether the opt-out also applies to access approvals of the Genome EDIC is a separate question: see [Which EHDS rules bind the access decisions of the Genome EDIC as authorised participant](#authorised-participant-duties). See also [Interfaces to the link between identity and key-coded identifiers](#identity-link-interfaces).
- **Tracked in:** [issue #294](https://github.com/GenomicDataInfrastructure/system-architecture/issues/294).

#### How the system connects to HealthData@EU {#healthdata-eu-connection}

- **What is open:** the governance expects the Genome EDIC to take part in the European Health Data Space (<Acronym id="EHDS" />) as one authorised participant, with a central catalogue that is interoperable with the EU dataset catalogue <GovRef id="VII.2.1" />. Access applications for data made available under the EHDS go through the EU dataset catalogue <GovRef id="VII.3.1" />. It doesn't say through which part of the system these exchanges run, or whether a country's 1+MG NCP node and its national contact point for secondary use under the EHDS are the same node <Cite id="ehds" />. In the design of HealthData@EU that TEHDAS2 D7.3 describes (Release 4), a national contact point runs a dispatcher and an eDelivery access point, and exchanges messages only with the central platform, never directly with another Member State; the infrastructure carries no datasets with electronic health data <Cite id="tehdas2-d7.3" />. Whether an authorised participant connects the same way is to be confirmed with the Commission.
- **Why it matters:** it decides which building blocks talk to [HealthData@EU](/glossary#healthdataeu), in the European part and in each national part. The answer also depends on the draft implementing act ([The draft HealthData@EU implementing act](#healthdata-eu-act)).
- **Tracked in:** [issue #156](https://github.com/GenomicDataInfrastructure/system-architecture/issues/156).

#### How Users are authenticated and authorised {#identity-and-authorisation}

- **What is open:** the User Organisation confirms that its [Users](/glossary#user) act on its behalf, and keeps that information up to date <GovRef id="VII.1.3" />. For healthcare reuse, a User's status as a healthcare professional is checked <GovRef id="VII.4.3" />. In the SPE, a User works within the rights of the [data use agreement](/glossary#data-use-agreement) <GovRef id="VIII.3.1" />. The governance doesn't say which [identity federation](/glossary#identity-federation) or federations authenticate Users, which level of assurance they must give <Cite id="b1mg-m4.1" />, or how the rights in a data use agreement reach each SPE. Nor does it say whether access rights stay managed centrally once granted, or whether each node manages them. GDI left this open and prefers management at each node, which needs a common interface for access management <Cite id="gdi-d3.6" />. Users must be authenticated by identity and by their status as employee or affiliate of a User Organisation <GovRef id="V.1.3" />: a sign-in service that also accepts accounts of general providers, such as Google or GitHub, gives an identity but no proof of affiliation (read 2026-12-18) <Cite id="gdi-userportal-docs" />.

  *Guidance and other acts.* No binding source gives a level of assurance. TEHDAS2 D7.4 recommends a high level of assurance for the electronic identification of users of sensitive data, and multi-factor authentication for the remote desktop interface of an SPE <Cite id="tehdas2-d7.4" />; the TEHDAS2 guideline for data users says that multi-factor authentication is required to enter an SPE <Cite id="tehdas2-d7.1" />. D7.4 also proposes to turn each permit into a machine-actionable access permit that links users, data and project, and names the Passports and Visas of the Global Alliance for Genomics and Health as an existing way to do it; the EHDS does not mandate them <Cite id="tehdas2-d7.4" />. All of this is guidance. B1MG+ notes that the Genome EDIC or a 1+MG NCP would have to meet the requirements for relying parties under the Regulation on electronic identification and trust services, as amended in 2024, if it accepts the European Digital Identity Wallet for access management <Cite id="b1mgplus-d2.8" />. Whether the system must accept the wallet, or will, is not settled.
- **Why it matters:** every building block that serves Users depends on it, across the three responsible parties. See also [Checking that a User is a licensed healthcare professional](#healthcare-professional-check) and the risk [All sign-in depends on one identity federation](#identity-federation-dependency).
- **Tracked in:** [issue #152](https://github.com/GenomicDataInfrastructure/system-architecture/issues/152).

#### Interfaces to the link between identity and key-coded identifiers {#identity-link-interfaces}

- **What is open:** each Genome EDIC Member Country enables the link between a data subject's identity and their [key-coded identifiers](/glossary#key-coded-identifier) <GovRef id="V.2.4" />, and the Genome EDIC CC offers an identification management service <GovRef id="VII.5.5" />. Where the link is held is a national choice ([3.1](/context/business)). The interfaces between the national data subject services and the service that holds the link are not defined. Nor are the interfaces to two further links: from project-specific identifiers to the identity of the data subject and a way to contact them, which the national information chain to data subjects needs <GovRef id="VIII.5.2" />; and, for healthcare reuse, from the key-coded identifier to the identifier that the treating healthcare professional uses, so that the 1+MG NCP can tell the professional which data subject is concerned <GovRef id="VIII.4.5" />. Nor is who generates key-coded identifiers, or whether data are linked across countries; SPE providers must limit the risk to privacy that linkage brings <GovRef id="VIII.3.3" />. GDI decided not to pursue linking records of the same person across countries: linking is done only within each national node, with the linking keys national law allows, and each country chooses its linking technology. A small risk remains that the same person appears in the data of two countries, and it can't be fully excluded within one country either <Cite id="gdi-d6.3" />. This is a position of the project, not a rule of the governance.
- **Why it matters:** data subjects' rights, reaching back to data subjects and incidental findings all need the link, in countries that hold it in different places; so does reaching the treating healthcare professional in healthcare reuse. In a federated analysis across national SPEs, duplicate persons in different countries are difficult to detect <Cite id="gdi-d6.3" />. Inside one SPE, the governance names removing duplicates as a step to limit the privacy risk of linkage <GovRef id="VIII.3.3" />.
- **Tracked in:** [issue #153](https://github.com/GenomicDataInfrastructure/system-architecture/issues/153).

#### Legal basis for sharing additional data on data subjects {#additional-data-legal-basis}

- **What is open:** Users may ask [1+MG Data Providers](/glossary#1mg-data-provider) for additional data on [data subjects](/glossary#data-subject) beyond the data available in the Genome EDIC, if the providers agree: updated or new data, or clarifications <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" />. Generating such data, for example from biosamples, "needs its own legal basis" and must be transparent to data subjects, with a possibility to object where applicable <GovRef id="VIII.5.1" />. Sharing data that a data subject didn't know could be shared requires informing the data subject again, and probably their consent, as the legal basis for this sharing <GovRef id="VIII.5.2" />. The governance doesn't settle the legal basis.
- **Why it matters:** it decides whether the system must record renewed information and consent, or the absence of an objection, before additional data reach a User, and whether the national information chain carries these requests. See also [Who informs data subjects after an access decision](#national-information-flow).
- **Tracked in:** [issue #275](https://github.com/GenomicDataInfrastructure/system-architecture/issues/275).

#### Metadata standard and federation of the catalogues {#catalogue-metadata}

- **What is open:** the Genome EDIC CC gives the metadata models and standards, and runs the central data catalogue <GovRef id="VI.3.1" />. 1+MG Data Providers document their data <GovRef id="VI.3.2" />, and the 1+MG NCP checks them and sends the metadata to the central catalogue <GovRef id="VI.4.4" />, which must be interoperable with the EU dataset catalogue <GovRef id="VII.2.1" />. Which 1+MG profile describes datasets, how national catalogues feed the central one, how a dataset's type is recorded in its metadata, and which metadata element holds the address for requesting access to an externally governed dataset, and who sets it, are not set yet. GDI chose HealthDCAT-AP itself for the description of 1+MG datasets, and took the dataset description out of the 1+MG Harmonised Minimal Datamodel in version 1.1 <Cite id="gdi-d8.2" />. This is a choice of the project; adopting the metadata models is for the Genome EDIC Assembly of Members <GovRef id="VI.1.1" /> (see [Data and metadata models from 1+MG Working Group 3](#data-models)). Nor does the governance say where the authoritative copy of a dataset's metadata is kept, or whether the central data catalogue stores the metadata or harvests them: it says only that the Genome EDIC CC publishes them after the 1+MG NCP's compliance confirmation <GovRef id="VI.4.2" />, and names the FAIR Data Point as an example of how they are transmitted <GovRef id="VI.4.4" />. Under the EHDS, the Commission has set the minimum metadata elements that health data holders provide for dataset descriptions (EHDS Art. 77(4)): Implementing Regulation (EU) 2026/2098 of 18 September 2026 <Cite id="ehds-ia-2026-2098" />. Health data holders express these elements with the definitions, structure, cardinalities and controlled vocabularies of the HealthDCAT-AP profile. The regulation applies from 26 March 2029. It also applies, where relevant, to authorised participants in HealthData@EU (Art. 1(2)) <Cite id="ehds-ia-2026-2098" />. Two of its elements name the health data holder (Custodian) and, where access to the dataset is restricted or non-public, the health data access body. What the Genome EDIC enters there for the datasets it offers as authorised participant is not set. This sets the base profile for EHDS dataset descriptions; the 1+MG profile on top of it, and the federation of the catalogues, remain open.
- **Why it matters:** every national catalogue must feed one central catalogue, and through it HealthData@EU. See also [Reference catalogue software may not follow the common metadata models](#starter-kit-fdp-schemas).
- **Tracked in:** [issue #155](https://github.com/GenomicDataInfrastructure/system-architecture/issues/155).

#### Reference genome and processing pipelines of the included genomic data {#reference-genome-and-pipelines}

- **What is open:** the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts the data models and ontologies <GovRef id="VI.1.1" />. The governance doesn't say against which reference genome included genomic data are aligned, with which processing pipelines, who decides when a new reference genome or pipeline version applies, whether data are then processed again, and who pays for it. GDI recommends agreed pipelines and one reference genome, and a technical committee that decides if and when datasets are updated and whether the old data are kept for reproducibility <Cite id="gdi-d6.3" />. This is a project recommendation, not adopted.
- **Why it matters:** a federated analysis gives one result only if the data mean the same at every node (QS-83, QS-86). The cost of processing data again falls on the [1+MG Data Provider](/glossary#1mg-data-provider), on the infrastructure or on the User, depending on the choice. Keeping old versions affects archiving (QS-161, QS-162; [Archiving strategy for reproducibility](#archiving-strategy)).
- **Tracked in:** [issue #298](https://github.com/GenomicDataInfrastructure/system-architecture/issues/298).

#### Role of 1+MG IT infrastructure providers in the use phase {#it-provider-role}

- **What is open:** in the use phase, the governance makes the Genome EDIC a processor for the User Organisation, with the SPE providers as its sub-processors <GovRef id="VIII.2.1" />. Elsewhere it calls the 1+MG IT infrastructure provider the controller for the technical and organisational measures <GovRef id="VIII.3.3" />. [8.2](/concepts/roles) proposes a reading that keeps both: sub-processor for the data the User analyses, and controller for the SPE provider's own platform processing, such as User accounts and security logs. An expert workshop of B1MG+ voted for this split by a large majority in the scenario that follows the Genome EDIC Secondary Use Framework (11 of 12 voters); in a generic repository scenario, opinions were divided (5 of 11) <Cite id="b1mgplus-ms17" />. The point stays open until the legal specialist and the Genome EDIC confirm a reading.
- **Why it matters:** it decides which agreements the SPE providers sign, and who answers for the security of the SPE.
- **Tracked in:** [issue #137](https://github.com/GenomicDataInfrastructure/system-architecture/issues/137).

#### Roles the governance doesn't assign to supporting services {#unassigned-roles}

- **What is open:** the governance doesn't give a GDPR role to some actors for some processing operations: the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) when it checks data before inclusion <GovRef id="VI.4.4" />, and its role in the national information chain when it informs data subjects after an access decision, where the controller for the disclosure carries the transparency duty <GovRef id="VII.5.3" /> <GovRef id="VIII.1.2" /> (who informs is itself open: see [Who informs data subjects after an access decision](#national-information-flow)); the Genome EDIC when it registers and vets User Organisations and their Users <GovRef id="VII.1.1" /> <GovRef id="VII.1.2" />; the central information database and portal components <GovRef id="V.2.2" />; reaching back to data subjects to recruit them into research <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" />; the exchange between a User and a treating healthcare professional for healthcare reuse, which the governance places outside the activities based on the Genome EDIC Secondary Use Framework, because the professional does not act as a Genome EDIC national entity, while the Genome EDIC CC builds the option into the 1+MG User Portal and should make the exchange as secure as possible <GovRef id="VIII.5.3" /> (no controller or processor is named for the channel that carries the exchange); and the national service that links key-coded identifiers to identities. An expert workshop of B1MG+ voted on roles for two of them, in a scenario where the Genome EDIC is sole controller for the disclosure. Participants agreed that the 1+MG NCP acts as processor of the 1+MG Data Providers when it checks data conformity (9 of 10 voters), and that the service that key-codes identities is processor of the Genome EDIC (9 of 13). They did not agree with the organisers' proposal that this service becomes joint controller with the Genome EDIC where a law gives it the task as controller (1 of 13 in favour, 8 against, 4 undecided); the report says this case needs further analysis <Cite id="b1mgplus-ms17" />. This is input, not a decision.
- **Why it matters:** each of these operations processes personal data, so each needs a controller and, where a processor acts, an agreement (<Acronym id="GDPR" /> Art. 5(2), 24 and 28) <Cite id="gdpr" />. [8.2](/concepts/roles) lists them.
- **Tracked in:** [issue #147](https://github.com/GenomicDataInfrastructure/system-architecture/issues/147).

#### SPE access for projects that use only externally governed data {#external-only-projects}

- **What is open:** [externally governed datasets](/concepts/dataset-types) "will be made available to Users in the 1+MG IT infrastructure" <GovRef id="III" />, and Users may bring them into a 1+MG secure processing environment (<Acronym id="SPE" />) after a security review <GovRef id="VIII.3.1" /> <GovRef id="VIII.3.3" />. But a User gets an SPE through the data use agreement that the Genome EDIC CC issues for an approved access request <GovRef id="VII.5.5" />. The governance doesn't say on what basis a User gets a 1+MG SPE for a project that uses only externally governed data: which request, which review, which agreement.
- **Why it matters:** until the Genome EDIC is operational, externally governed datasets are the only data the system offers ([The Genome EDIC must be operational](#genome-edic-operational)), so every project in that period is such a project. The access path to the SPE, the agreements and the controller for the processing must be defined for the first version of the system.
- **Tracked in:** [issue #181](https://github.com/GenomicDataInfrastructure/system-architecture/issues/181).

#### What an SPE logs about the work of Users {#spe-user-activity-logging}

- **What is open:** which activities of [Users](/glossary#user) a [secure processing environment](/glossary#secure-processing-environment-spe) logs beyond the minimum events: sign-in, access to data, import and export, release of outputs, and administrative changes. Where a [data permit](/glossary#data-permit) applies, the EHDS asks for identifiable logs of access to and activities in the SPE (EHDS Art. 73(1)(e)) <Cite id="ehds" />. TEHDAS2 D7.4, which is guidance, asks SPE operators to avoid unnecessary collection of detailed user behaviour. It reports that a duty to record user activity is contested, and that respondents to its consultation found exhaustive logging infeasible or too costly <Cite id="tehdas2-d7.4" />.
- **Why it matters:** identifiable logs are personal data about Users. The upper limit of what an SPE logs (QS-194) depends on the answer, and for SPEs that serve a data permit it must not fall below what EHDS Art. 73(1)(e) requires.
- **Tracked in:** [issue #299](https://github.com/GenomicDataInfrastructure/system-architecture/issues/299).

#### What each crossing of a trust boundary requires {#trust-boundary-requirements}

- **What is open:** the Genome EDIC Assembly of Members sets the minimum requirements <GovRef id="V.1.1" />, the Genome EDIC CC sets the minimum requirements for audits and certification <GovRef id="V.1.2" />, and each 1+MG IT infrastructure provider is audited or certified against them <GovRef id="V.1.3" />. SPE providers take technical and organisational measures <GovRef id="VIII.3.3" />. What each crossing of a [trust boundary](/glossary#trust-boundary) between operators requires (authentication of the systems and persons involved, encryption, logging) is not set in these requirements yet.
- **Why it matters:** each operator must know what it has to do at its borders; [chapter 5](/building-blocks) and [chapter 7](/deployment) draw the crossings.
- **Tracked in:** [issue #154](https://github.com/GenomicDataInfrastructure/system-architecture/issues/154).

#### When 1+MG data may be processed in the SPE of the European Commission {#commission-spe}

- **What is open:** Users must process 1+MG data in a 1+MG SPE or, "where applicable", in the SPE provided by the European Commission under the EHDS <GovRef id="VIII.2.2" />. The governance doesn't say when that applies. It prefers federation to pooling data in the Commission's SPE <GovRef id="V.1.3" />.
- **Why it matters:** if it applies, 1+MG data leave the system for an SPE that the Genome EDIC doesn't run, and the [data use agreement](/runtime/use/data-use-agreement), controllers and audits must cover that. Under the EHDS, whoever puts data into the Commission's SPE is joint controller with the other participants that do so, and the Commission is processor (EHDS Art. 75(9)) <Cite id="ehds" />.
- **Tracked in:** [issue #109](https://github.com/GenomicDataInfrastructure/system-architecture/issues/109).

#### When a national veto applies to 1+MG cohort datasets {#national-veto}

- **What is open:** the 1+MG DAC takes into account a national veto on [1+MG cohort datasets](/concepts/dataset-types), "where applicable" <GovRef id="VII.5.1" />. The governance says who may veto: [1+MG Data Providers](/glossary#1mg-data-provider) and/or [Local DACs](/glossary#local-dac), as the Member Country determines, within 10 working days and with a justification <GovRef id="VII.4.7" />. The 1+MG DAC then seeks consensus, if needed with a national mediation body. Without consensus, the data concerned are not released <GovRef id="VII.5.1" /> <GovRef id="VII.5.2" />. It doesn't say in which cases a veto applies, what counts as an insufficient justification, or how silence is treated. It also doesn't say from when the 10 working days count. For 1+MG compliant data, the clock starts when the 1+MG Data Holder receives the request, and the 15 working days rest on the assumption that the national level can review the request, based on the opinion of the 1+MG DAC, within 10 days <GovRef id="VII.4.6" />. For 1+MG cohort data, no starting point is given <GovRef id="VII.4.7" />. This is to be detailed in [6.2.4 Review and decision](/runtime/access/review-and-decision).
- **Why it matters:** access request management must collect and record vetoes, and the 1+MG DAC must be able to mediate them <GovRef id="VII.5.1" />.
- **Tracked in:** [issue #104](https://github.com/GenomicDataInfrastructure/system-architecture/issues/104).

#### Whether a Member Country may add requirements beyond the common minimum requirements {#national-extra-requirements}

- **What is open:** the governance sets the same minimum requirements for all SPEs, "to provide a coherent service" <GovRef id="VIII.3.3" />. It lets the 1+MG requirements be more stringent than the EHDS <GovRef id="V.1.3" />; this concerns the common 1+MG rules, not national ones. It lets a Genome EDIC Member Country keep its data to federated use only <GovRef id="VIII.3.4" />. It doesn't say whether a Member Country may require more than the common minimum requirements from SPEs and other components, or whether it must accept SPEs accredited in other Member Countries (see [Accreditation of 1+MG IT infrastructure providers](#accreditation) and [Who decides on pooling for 1+MG compliant datasets](#pooling-decision)). For making data available, it asks Member Countries to strive to modify unnecessarily restrictive national conditions <GovRef id="VI.4.1" />.
- **Why it matters:** national extras would break the common interfaces and the coherent service, and Users would meet different rules per country. Where 1+MG or national rules go further than the EHDS, a User refused under them may ask a health data access body for the same source data held by the 1+MG Data Provider <GovRef id="III" /> <GovRef id="VI.1.3" />.
- **Tracked in:** [issue #235](https://github.com/GenomicDataInfrastructure/system-architecture/issues/235).

#### Whether a Member Country may use an SPE run in another Member Country {#spe-in-another-country}

- **What is open:** a Genome EDIC Member Country must have the relevant 1+MG IT infrastructure locally, or have access to it <GovRef id="III" />. The governance also says that the operation of a secure IT infrastructure must be provided in the country <GovRef id="I" />, and that data are supposed to remain in the Member Country where possible <GovRef id="VIII.3.3" />. For research, a Member Country that chooses federated use only keeps its data with the national 1+MG SPE provider or providers <GovRef id="VIII.3.4" />. It doesn't say whether the SPE that a Member Country provides may be run in another Member Country, for example where countries collaborate on IT infrastructure.
- **Why it matters:** small Member Countries may not run an SPE of their own. An SPE in another country holds data from outside that country, which may make it fall under the certification required for SPEs that pool data from other Member Countries <GovRef id="V.1.3" />. See also [Whether a Member Country may add requirements beyond the common minimum requirements](#national-extra-requirements) and [Accreditation of 1+MG IT infrastructure providers](#accreditation).
- **Tracked in:** [issue #228](https://github.com/GenomicDataInfrastructure/system-architecture/issues/228).

#### Whether one dataset can be of more than one type {#dataset-multiple-types}

- **What is open:** for example, whether part of a dataset can be disclosed as 1+MG compliant data and part as 1+MG cohort data. The governance doesn't say.
- **Why it matters:** the catalogue and access request management must know the type of every dataset in a request.
- **Tracked in:** [issue #105](https://github.com/GenomicDataInfrastructure/system-architecture/issues/105); related to [issue #85](https://github.com/GenomicDataInfrastructure/system-architecture/issues/85).

#### Whether the Cyber Resilience Act applies to the software of the system {#cra-applicability}

- **What is open:** B1MG+ found that the applicability of the Cyber Resilience Act to the 1+MG IT infrastructure can't be determined yet: it depends on whether software is placed on the market, and the analysis has to be repeated before tools are developed or put into use <Cite id="b1mgplus-d2.8" />. B1MG+ worked from the June 2025 version of the governance. No component of the central services or of the [reference implementation](/glossary#reference-implementation) has been assessed.
- **Why it matters:** a component in scope needs a manufacturer that meets the obligations of the Act, among them the handling of vulnerabilities (Regulation (EU) 2024/2847, Art. 13) <Cite id="cra" />. QS-72 already asks for a software bill of materials, as a B1MG+ proposal <Cite id="b1mgplus-d2.10" />. See also [Which other EU acts apply to which part of the system](#other-eu-acts).
- **Tracked in:** [issue #300](https://github.com/GenomicDataInfrastructure/system-architecture/issues/300).

#### Whether the filter list of subject-level discovery is public {#discovery-filter-list}

- **What is open:** a subject-level discovery endpoint publishes the list of filters it accepts: ontology terms such as phenotypes and diagnoses. In Beacon v2, this is the `/filtering_terms` endpoint. The list is built from the data the node holds, so a rare term in it tells the [User](/glossary#user) that at least one record has that term. The governance asks for a <Acronym id="DPIA" /> of subject-level discovery that considers the results returned to the User <GovRef id="VII.2.2" />, and for a search engine with built-in safeguards <GovRef id="VII.2.3" />. It doesn't say whether the filter list is metadata, like the catalogue, or a discovery result under these safeguards.
- **Why it matters:** Beacon network clients read the list to learn what a node can be asked. A node that withholds it can't be queried without help. A node that publishes it shows the presence of a term below any count threshold its DPIA sets. The Beacon v2 reference implementation applies the same limit to the list as to the records: a node that returns counts only publishes an empty list, and fails the Beacon v2 verifier.
- **Tracked in:** [issue #128](https://github.com/GenomicDataInfrastructure/system-architecture/issues/128).

#### Whether the Genome EDIC CC may reject access requests with obvious mistakes {#obvious-mistakes-rejection}

- **What is open:** where the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) has the mandate, it rejects an access request with obvious mistakes, such as wrong or outdated documents, and informs the 1+MG NCP and/or the 1+MG Data Holders. Without the mandate, it at least tells the applicant that the request will likely be rejected <GovRef id="VII.3.1" />. The governance gives both options, and doesn't say whether the Genome EDIC CC will have the mandate, or who gives it. Its justification prefers rejection, because asking for more information delays the review <GovRef id="VII.3.1" />.
- **Why it matters:** access request management must know whether it closes such a request or only warns the applicant. For applications that come through HealthData@EU, the EHDS may require asking for the missing information instead: see [Which EHDS rules bind the access decisions of the Genome EDIC as authorised participant](#authorised-participant-duties).
- **Tracked in:** [issue #271](https://github.com/GenomicDataInfrastructure/system-architecture/issues/271).

#### Whether the Genome EDIC is joint controller with the 1+MG Data Holder {#joint-controllership}

- **What is open:** the governance names the [1+MG Data Holder](/glossary#1mg-data-holder) as controller for the disclosure of 1+MG compliant datasets <GovRef id="III" />. It also mentions, twice and conditionally, that the Genome EDIC may be joint controller with it: for subject-level data discovery <GovRef id="VII.2.2" />, and for the data protection impact assessment on disclosure <GovRef id="VII.5.5" />. It doesn't say when that is the case.
- **Why it matters:** joint controllers need an arrangement that sets out their responsibilities (<Acronym id="GDPR" /> Art. 26) <Cite id="gdpr" />, and data subjects must be told who is responsible. [8.2](/concepts/roles) sets out three options: the 1+MG Data Holder as sole controller, joint controllers for the disclosure, or joint controllers for subject-level discovery only. An expert workshop of B1MG+ voted for joint controllership for the disclosure (10 of 12 voters, in the scenario that follows the Genome EDIC Secondary Use Framework), by analogy with the *IAB Europe* judgment of the Court of Justice of the EU (C-604/22) <Cite id="b1mgplus-ms17" />; that is input, not a decision. 8.2 proposes it, with the 1+MG Data Holder alone taking the access decision; the point stays open until the legal specialist and the Genome EDIC confirm it. Who chooses the type of a dataset doesn't depend on it.
- **Tracked in:** [issue #138](https://github.com/GenomicDataInfrastructure/system-architecture/issues/138).

#### Whether tools offered for healthcare reuse are medical devices {#medical-device-tools}

- **What is open:** B1MG+ concluded that the data platform would seem to be outside the scope of the Medical Devices Regulation, with perhaps an exception for tools offered in [healthcare reuse](/glossary#healthcare-reuse) that support the interpretation of the data and influence a clinician's decision <Cite id="b1mgplus-d2.8" />. B1MG+ worked from the June 2025 version of the governance. Which tools the system offers for healthcare reuse is not settled, so no tool has been assessed.
- **Why it matters:** a tool in scope needs a conformity assessment and a manufacturer who takes that role. It decides which analysis tools an SPE may offer for healthcare reuse. See also [Which other EU acts apply to which part of the system](#other-eu-acts).
- **Tracked in:** [issue #301](https://github.com/GenomicDataInfrastructure/system-architecture/issues/301).

#### Which national nodes fall under NIS2 {#nis2-applicability}

- **What is open:** the NIS2 Directive, as transposed in each Member State, applies per organisation: to entities of the types listed in its annexes that are medium-sized or larger, and, regardless of size, to entities a Member State identifies and to public administration entities. Member States identify essential and important entities (NIS2 Art. 2, 3, 41) <Cite id="nis2" />. B1MG+ found that the Genome EDIC itself is not likely to be in scope, but that national nodes may be, because of a healthcare role or the IT services they provide, and recommended a node-by-node analysis <Cite id="b1mgplus-d2.8" />. That analysis has not been done. It must check each node's sector and size, whether it is a public body, and whether its Member State has listed it.
- **Why it matters:** a node in scope must meet the NIS2 risk-management measures (Art. 21) and report significant incidents to its computer security incident response team (<Acronym id="CSIRT" />) or competent authority (Art. 23), in addition to the governance's own reporting line. The security concept ([8.3](/concepts/security)) and the incident scenario ([6.5](/runtime/security-incident)) must cover both. See [2.1](/constraints/legal).
- **Tracked in:** [issue #148](https://github.com/GenomicDataInfrastructure/system-architecture/issues/148).

#### Which other EU acts apply to which part of the system {#other-eu-acts}

- **What is open:** some EU acts set rules for public sector bodies, and each has its own definition of one. The Regulation on electronic identification and trust services, as amended in 2024, requires Member States to accept the European Digital Identity Wallet, and notified electronic identification means from other Member States, for the online services of public sector bodies, where they require electronic identification for them (Art. 3(7), 5f(1), 6(1)) <Cite id="eidas" />. The Data Governance Act sets conditions for the re-use of protected data held by public sector bodies (Art. 2(17), Chapter II) <Cite id="dga" />. No one has assessed whether the [Genome EDIC](/glossary#genome-edic), a legal entity set up by a Commission decision with Member States as members <Cite id="dddp" />, is a public sector body or a body governed by public law under each definition, nor which [1+MG NCPs](/glossary#1mg-national-coordination-point-1mg-ncp), [1+MG Data Holders](/glossary#1mg-data-holder) and [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) are. Nor has anyone assessed whether the 1+MG system is a data space under the Data Act, whose participants that offer data or data services to other participants must meet essential interoperability requirements (Art. 33) <Cite id="data-act" />.

  *What B1MG+ found.* B1MG+ assessed further acts for the Genome EDIC and the 1+MG NCPs, on the June 2025 version of the governance <Cite id="b1mgplus-d2.8" />. It found that the interoperability requirements of the Data Act are likely to apply; that the amended Regulation on electronic identification and trust services applies indirectly, where the system uses its authentication mechanisms, electronic signatures, trust services or the wallet; and that it is unclear how the Data Governance Act and the Interoperable Europe Act apply, which depends on whether the Genome EDIC or its nodes are public sector bodies. None of these acts has been assessed against the published governance. For the Cyber Resilience Act and the Medical Devices Regulation, see [Whether the Cyber Resilience Act applies to the software of the system](#cra-applicability) and [Whether tools offered for healthcare reuse are medical devices](#medical-device-tools); for NIS2, see [Which national nodes fall under NIS2](#nis2-applicability).
- **Why it matters:** the answers decide which sign-in means the portals must accept, whether access conditions must be published through national single information points, and whether the data models, the metadata models and the interfaces between nodes must be described as the Data Act asks of participants in data spaces. The rows of [chapter 2](/constraints) on these acts say that the point has not been assessed.
- **Tracked in:** [issue #302](https://github.com/GenomicDataInfrastructure/system-architecture/issues/302).

#### Which working days count for the review deadlines {#working-day-calendar}

- **What is open:** the governance sets its review deadlines in working days: 5 for the initial assessment of the [1+MG DAC](/glossary#1mg-dac) <GovRef id="VII.4.1" />, 1 to 3 for healthcare reuse <GovRef id="VII.4.3" />, 15 or 25 for the [1+MG Data Holder](/glossary#1mg-data-holder) <GovRef id="VII.4.6" />, and 10 for a national veto <GovRef id="VII.4.7" />. It doesn't define a working day, or say whose calendar counts when the Genome EDIC CC, the 1+MG NCP and the national reviewers are in countries with different public holidays. For healthcare reuse, its justification notes that healthcare professionals sometimes need answers within 24 hours <GovRef id="VII.4.3" />; it doesn't say how this relates to a limit in working days.
- **Why it matters:** deadline tracking, reminders and the review statistics (QS-140, QS-156) need one rule for counting days at each review step. See also [Review times of the 1+MG DAC](#healthcare-review-time) and [When a national veto applies to 1+MG cohort datasets](#national-veto).
- **Tracked in:** [issue #303](https://github.com/GenomicDataInfrastructure/system-architecture/issues/303).

#### Who acts on a suspicious search in subject-level data discovery {#discovery-suspicious-search}

- **What is open:** a [1+MG Data Host](/glossary#1mg-data-host) that offers [subject-level data discovery](/glossary#subject-level-data-discovery) logs the searches and uses suitable measures to detect suspicious behaviour of the User <GovRef id="VII.2.3" />. The User agrees to terms of use: the search serves only to find out whether enough data are available for an access request <GovRef id="VII.2.4" />. The governance doesn't say who is told when a search looks suspicious, or what follows: whether the search is stopped, whether the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) is informed, and whether the User can be barred. For SPEs it does say: the provider revokes access technically, informs the Genome EDIC CC and the other affected SPE providers at once, and aligns with the Genome EDIC CC on what to tell the User and the User Organisation <GovRef id="VIII.3.3" />; the Genome EDIC CC can revoke access legally and bar the User <GovRef id="VIII.3.2" />. Whether the same applies to discovery is not said.
- **Why it matters:** detection helps only if someone acts on it. A pattern of searches spread over several 1+MG Data Hosts may show only when the searches are seen together; the DPIA of discovery must already consider results aggregated across 1+MG Data Hosts <GovRef id="VII.2.2" />. The discovery service, the 1+MG User Portal and logging ([chapter 8](/concepts)) need a notification path and a follow-up. See also [Sharing reports of suspected breaches and bars of Users](#revocation-sharing) and [Penalties for breaches of the data use agreement](#penalties).
- **Tracked in:** [issue #281](https://github.com/GenomicDataInfrastructure/system-architecture/issues/281).

#### Who checks outputs before they leave an SPE {#output-control-actor}

- **What is open:** Users can only download non-personal results of analysis or aggregation <GovRef id="II.2" />. The technical and organisational measures of 1+MG IT infrastructure providers include reducing the identifiability of tabular data <GovRef id="V.1.3" />. The governance doesn't say who checks outputs before they leave an SPE, by which rules, or how when results from several SPEs or 1+MG Data Hosts are combined. For subject-level data discovery, it asks that the DPIA considers that results returned to the User could aggregate information obtained across several 1+MG Data Hosts <GovRef id="VII.2.2" />. It notes that a federated SPE may require some alignment between SPE providers, organised by the Genome EDIC CC <GovRef id="VIII.3.2" />. Nor does it say by which test an output counts as non-personal; the EDPB's draft guidelines on anonymisation, a version for public consultation, offer one <Cite id="edpb-gl-02-2026" />. Nor does it say how a model trained on personal data is checked before it leaves an SPE: the EDPB holds that such a model is not anonymous in all cases, and that its anonymity is assessed case by case <Cite id="edpb-op-28-2024" />.

  *What the EHDS and its guidance say.* For SPEs under the EHDS, the health data access body reviews each download request (EHDS Art. 73(2)) <Cite id="ehds" />. TEHDAS2 D7.2 advises health data access bodies to set criteria for the privacy risk assessment for each type of result, with guidance for their staff and for data users; the example it names covers results based on genome data and machine learning models <Cite id="tehdas2-d7.2" />. It sets no thresholds: the k-values that health data access bodies reported ranged between 3 and 100. TEHDAS2 D7.4 warns that checking every output of open-ended research by review can be extremely difficult, and proposes training, automated feedback tools and keeping the exported outputs <Cite id="tehdas2-d7.4" />. This is guidance.

  *Exchanges between SPEs.* The governance prefers federated analysis across national SPEs <GovRef id="VIII.3.3" />, lets a Member Country keep its data to federated use only <GovRef id="VIII.3.4" />, and restricts what Users download <GovRef id="II.2" />. It doesn't say whether the intermediate results that SPEs exchange in a federated run must be non-personal, or how they are checked. In the architecture's reading, such statistics or model updates leave each national SPE for an aggregator, often many times in one run, so checking each exchange by hand is not practical. TEHDAS2 D7.4 separates federated analysis, where each SPE returns anonymous results, from federated learning, where SPEs exchange intermediate results such as model parameters or gradients. For federated learning it says that the anonymity of what is exchanged can't be fully guaranteed, that the exchange must stay inside a network of trusted SPEs, and that the User gets the final output only after a privacy risk assessment and approval of the disclosure <Cite id="tehdas2-d7.4" />. GDI warns that such transfers can leak sensitive information without safeguards <Cite id="gdi-d8.9" />, finds that differential privacy, homomorphic encryption and secure multi-party computation are not ready for broad use <Cite id="gdi-d8.6" />, and suggests agreeing in advance which federated methods the nodes enable <Cite id="gdi-d8.4" />. All of this is guidance.
- **Why it matters:** checks made SPE by SPE can fail both ways. Each part can pass while the combination reveals more. Or each SPE suppresses a small count, while the combined count would be safe to release. Output control ([chapter 8](/concepts)) and the use phase ([chapter 6](/runtime)) must cover combined results, and name who checks them. The scenario that keeps the personal data of a country with federated use only inside that country must say whether model updates count, and output control must say at which point it applies ([chapter 10](/quality)). The design can't rely on privacy-enhancing technologies to make exchanges between SPEs safe. No fixed threshold for output checks is to be expected from the EHDS guidance.
- **Tracked in:** [issue #239](https://github.com/GenomicDataInfrastructure/system-architecture/issues/239).

#### Who chooses the type of a dataset {#dataset-type-choice}

- **What is open:** for the access decision, the governance describes two scenarios: a decision at national level, for 1+MG compliant datasets, or by the Genome EDIC, for 1+MG cohort datasets <GovRef id="II.1" />. Who chooses between them is settled in part: each Genome EDIC Member Country decides on "a national strategy for the responsibility of downstream data disclosure" and nominates, where applicable, the 1+MG Data Holders in the country <GovRef id="VI.1.3" />. It does so before any data are included, because the choice becomes part of the consent for inclusion <GovRef id="VI.1.3" /> <GovRef id="VI.1.5" />. The governance doesn't say at which level the choice is made: for the whole country, per [1+MG Data Provider](/glossary#1mg-data-provider), or per dataset. Nor does it say whether "where applicable" lets a country nominate no 1+MG Data Holder and make all its data available as 1+MG cohort data. The architecture reads this as the Member Country choosing between the two 1+MG types.
- **Why it matters:** the type decides who takes the access decision, and who is controller for it.
- **Tracked in:** [issue #85](https://github.com/GenomicDataInfrastructure/system-architecture/issues/85).

#### Who confirms each year that access is still needed {#yearly-access-confirmation}

- **What is open:** [Users](/glossary#user) must agree to an access scheme that requires a yearly confirmation that access is still needed <GovRef id="VIII.3.1" />. The governance doesn't say who confirms (the User, the [User Organisation](/glossary#user-organisation), or both), through which tool, or what happens when the confirmation is missed: a [sleeping period](/glossary#sleeping-period), suspension or revocation. The User Organisation confirms each access request <GovRef id="VII.3.5" />, and the 1+MG User Portal handles requests for sleeping periods <GovRef id="VIII.3.2" />. Sleeping periods and reconfirmation don't apply under the <Acronym id="EHDS" /> <GovRef id="VIII.3.1" />.
- **Why it matters:** it is a step in the access lifecycle, and it decides what the access management tools do when no one confirms.
- **Tracked in:** [issue #230](https://github.com/GenomicDataInfrastructure/system-architecture/issues/230).

#### Who sets and checks the inclusion criteria for externally governed datasets {#external-inclusion-criteria}

- **What is open:** [externally governed datasets](/concepts/dataset-types) "should meet certain inclusion criteria on quality and ELSI" to be listed in the catalogue <GovRef id="III" />. Listing a dataset is the Genome EDIC CC's decision, as it runs the catalogue <GovRef id="VII.2.1" />, but the governance doesn't define the criteria, or say who sets and checks them, or who removes a listing. Nor is it clear whether Genome of Europe data, which GDI frames as primary use <Cite id="gdi-d3.4" />, fit them.
- **Why it matters:** until the Genome EDIC is operational, externally governed datasets are the only ones Users can get access to ([The Genome EDIC must be operational](#genome-edic-operational)).
- **Tracked in:** [issue #139](https://github.com/GenomicDataInfrastructure/system-architecture/issues/139).

### Dependencies {#dependencies}

Work outside this architecture that it depends on.

#### Archiving strategy for reproducibility {#archiving-strategy}

- **What is open:** Users have the right to have the data behind published results or IP claims archived, where reproducibility needs it, and they state the archiving periods they need <GovRef id="VIII.8.1" />. The [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) must develop, with the [Genome EDIC national entities](/glossary#genome-edic-national-entities), strategies for efficient archiving of data and software that avoid storing multiple copies of datasets. It must also provide the contractual implementation of the processing for reproducibility on behalf of the User Organisation <GovRef id="VIII.8.2" />. The governance sets the frame: data stay archived for a period after the analysis, "e.g., 10 years", even if a Member Country withdraws its data <GovRef id="VIII.8.3" />; [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) should reference versioned data rather than copy them, and must make sure that analyses can be re-run with the same software up to 10 years after a project <GovRef id="VIII.8.4" />. The strategies and the contractual implementation are still to be produced.
- **Why it matters:** the archive, dataset versioning and the SPEs must follow the strategy, and a re-run after the project ends needs the contract behind it. Until both exist, it is not set how long older dataset versions stay available, or under which agreement a User re-runs an archived analysis.
- **Tracked in:** [issue #277](https://github.com/GenomicDataInfrastructure/system-architecture/issues/277).

#### Characterisation of the IT infrastructure for data protection by design and by default {#dpbdd-infrastructure-requirements}

- **What is open:** the governance announces that detailed requirements for information management will come from a separate characterisation of data protection by design and by default of the IT infrastructure <GovRef id="VIII.1.2" />. This characterisation is not published yet.
- **Why it matters:** once published and adopted, it may add requirements and quality scenarios ([chapter 10](/quality)). See also [Implementation rules and technical requirements from the working groups and committees](#implementation-rules).
- **Tracked in:** [issue #285](https://github.com/GenomicDataInfrastructure/system-architecture/issues/285).

#### Data and metadata models from 1+MG Working Group 3 {#data-models}

- **What is open:** the governance requires minimum data and metadata models, but doesn't contain them. 1+MG Working Group 3 defines them <GovRef id="II.1" />, and the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts them, with the <Acronym id="ELSI" /> metadata models <GovRef id="VI.1.1" />. GDI has published a candidate data model: version 1.0 of the 1+MG Harmonised Minimal Datamodel (HMD), released in February 2025 with the experts of 1+MG Working Group 3, and a minor release 1.1 in December 2025 that leaves the description of datasets to HealthDCAT-AP. Further versions are in preparation <Cite id="gdi-d8.2" />. The specification is published online as a living document <Cite id="1mg-hmd" />. These are project outputs. Adopting the models is for the Genome EDIC Assembly of Members <GovRef id="VI.1.1" />, once the Genome EDIC is operational ([The Genome EDIC must be operational](#genome-edic-operational)). Still open: which version it adopts; the minimum ELSI metadata models, which are not part of the HMD yet <Cite id="gdi-d8.2" />, and for which B1MG+ has so far proposed candidate metadata, not a technical specification <Cite id="b1mgplus-m4.3" />; and the quality labels and quality metadata that describe the genomes, which the adopted models should include <GovRef id="VI.1.1" /> and which are not defined yet. As input for genome quality metadata, B1MG+ compared sequencing laboratories on 18 quality metrics and recommends documenting the alignment and filtering settings of each pipeline <Cite id="b1mgplus-d4.1" />; this is a project recommendation for somatic variant calling, not adopted.
- **Why it matters:** data inclusion, the central data catalogue and analysis across countries all depend on common models. Until the quality label and quality metadata are defined, their fields in the metadata models and the catalogue (REQ-IN-19) can't be fixed; see also [Specification of the EHDS data quality and utility label](#ehds-quality-label).
- **Tracked in:** [issue #94](https://github.com/GenomicDataInfrastructure/system-architecture/issues/94).

#### Data governance for data not related to individuals {#genome-of-europe-governance}

- **What is open:** the governance doesn't cover access to data not related to individuals, such as reference genomes or pre-computed statistics (for example allele frequencies). A separate data governance is expected from the Genome of Europe project <GovRef id="II.4" />.
- **Why it matters:** until the Genome EDIC is operational, the system offers such data for discovery; the rules for access to them are not known yet.
- **Tracked in:** [issue #140](https://github.com/GenomicDataInfrastructure/system-architecture/issues/140).

#### EHDS requirements for health data access applications {#ehds-access-applications}

- **What is open:** under the European Health Data Space (<Acronym id="EHDS" />), the requirements for health data access applications are still under discussion. The European Commission will set them in implementing decisions <GovRef id="VII.3.3" />. The access request form of the [1+MG User Portal](/building-blocks/genome-edic/user-portal-and-catalogue) must integrate into the EHDS form, "but may go beyond" it <GovRef id="VII.3.1" />. The governance expects that authorised participants may go beyond the EHDS form where their access decisions need it, and seeks a dialogue with those planning the EHDS on how the Genome EDIC can keep its standards within the EHDS <GovRef id="VII.3.3" />. It holds the Genome EDIC free to assess access requests with IT tools on structured information; whether health data access bodies have the same freedom to collect additional structured information "will have to be verified" with the Commission and the EHDS Board once the implementing acts are adopted <GovRef id="VII.3.1" />. The templates for the access application are due by implementing act by 26 March 2027 (EHDS Art. 70) <Cite id="ehds" />. The Commission published a draft of this act for feedback on 16 October 2026 (Ref. Ares(2026)9764418); it is not adopted <Cite id="ehds-templates-ia-draft" />. In the draft, applicants use the application template also to ask for the amendment of an access approval issued by an authorised participant in HealthData@EU, and the template reads the body that decides on access as the authorised participant where the data come from one (draft Art. 1(1); Annex I, general instruction 4). The draft would apply from 26 March 2029.
- **Why it matters:** the 1+MG access request form may have to change when these requirements are set. Under the EHDS, applications for data from authorised participants in HealthData@EU are forwarded to them automatically (EHDS Art. 67(3)); this applies to the Genome EDIC only once it is an authorised participant (EHDS Art. 75(4)) <Cite id="ehds" />.
- **Tracked in:** [issue #106](https://github.com/GenomicDataInfrastructure/system-architecture/issues/106).

#### How results of secondary use are made public under the EHDS {#ehds-results-publication}

- **What is open:** under the <Acronym id="EHDS" />, health data users make public the results or output of secondary use within 18 months of completing their processing in the secure processing environment, and health data access bodies publish the results that users communicate (EHDS Art. 61(4), 57(1)(j)(v)) <Cite id="ehds" />. When the governance was written, no further specifications had been published, and guidance was to come from the Joint Action TEHDAS2 <GovRef id="VIII.1.1" />. The governance adds that many elements, such as featured results, will still be defined at Member State level <GovRef id="VIII.1.2" />. TEHDAS2 has since put a draft guideline for data users on handling research outcomes out for consultation <Cite id="tehdas2-research-outcomes-draft" />. The draft HealthData@EU implementing act lets HealthData@EU exchange information on results (draft Art. 4(1)(b)) <Cite id="hdeu-ia-draft" />.
- **Why it matters:** the 1+MG User Portal collects summaries of results and publications <GovRef id="VIII.1.1" /> <GovRef id="VIII.7.1" />. To serve 1+MG and the EHDS with one record, it needs the format and channel that the EHDS guidance will set. See also [What the Genome EDIC must publish about access applications as authorised participant](#access-register-ehds).
- **Tracked in:** [issue #283](https://github.com/GenomicDataInfrastructure/system-architecture/issues/283).

#### Implementation rules and technical requirements from the working groups and committees {#implementation-rules}

- **What is open:** the governance sets principles and recommendations. Turning them into concrete implementation rules, technical requirements, and risk and quality management measures has to be worked out by the responsible working groups and committees <GovRef id="II.1" />. Detailed requirements for the IT infrastructure, for example, are to come from a separate characterisation of data protection by design and by default <GovRef id="VIII.1.2" />. The data and metadata models are one part of this ([Data and metadata models from 1+MG Working Group 3](#data-models)).
- **Why it matters:** the architecture can state the constraints, but not yet the concrete rules each component must meet.
- **Tracked in:** [issue #229](https://github.com/GenomicDataInfrastructure/system-architecture/issues/229).

#### Reference catalogue software may not follow the common metadata models {#starter-kit-fdp-schemas}

- **What is open:** the national catalogue of the <Acronym id="GDI" /> Starter Kit <Cite id="gdi-starter-kit" /> runs the stock FAIR Data Point. It loads the FAIR Data Point's own metadata schemas (version 1.0.0), not the GDI metadata shapes (`gdi-metadata`, version 1.1). The two disagree. The stock schema accepts the media type of a distribution only as text, and rejects the registered media type as a web address, which DCAT-AP 3.0 requires. A node on the defaults can't publish conformant distributions until it loads the GDI shapes itself.
- **Why it matters:** the national catalogues feed the central data catalogue, which must be interoperable with the EU dataset catalogue of the EHDS <GovRef id="VII.2.1" />. If each node fixes this by itself, the nodes run different schema versions.
- **Tracked in:** [issue #129](https://github.com/GenomicDataInfrastructure/system-architecture/issues/129).

#### Specification of the EHDS data quality and utility label {#ehds-quality-label}

- **What is open:** datasets made available through health data access bodies may carry a Union data quality and utility label; datasets collected and processed with public funding must carry one (<Acronym id="EHDS" /> Art. 78(1)-(3)) <Cite id="ehds" />. The governance asks the Genome EDIC CC for information on quality labels in line with the EHDS label <GovRef id="VI.3.1" />, and the [1+MG Data Providers](/glossary#1mg-data-provider) produce the label adopted by the Genome EDIC Assembly of Members <GovRef id="VI.3.2" />. The Commission sets the visual characteristics and technical specifications of the EHDS label by implementing act, by 26 March 2027 (EHDS Art. 78(6)) <Cite id="ehds" />. A draft was published for feedback in December 2026 <Cite id="ehds-label-ia-draft" />; the act is not adopted yet.
- **Why it matters:** the catalogue must capture and show the label in a form that the implementing act will set. Until then, the label's fields and display can't be fixed. See also [Metadata standard and federation of the catalogues](#catalogue-metadata).
- **Tracked in:** [issue #282](https://github.com/GenomicDataInfrastructure/system-architecture/issues/282).

#### Stable dataset in a later version of the governance {#stable-dataset-term}

- **What is open:** 1+MG has said in the architecture taskforce that a later version of the governance may speak of "passing a point of no return" instead of a "need for a stable dataset". The published version already asks Users to say early "the point at which" their data use no longer allows data subjects to exercise their rights <GovRef id="V.2.7" />. The pages follow the published version. This is not the "no return" flag for [incidental findings](/glossary#incidental-findings) <GovRef id="VIII.11.2" />.
- **Why it matters:** the term shapes how dataset versioning and the limits on data subjects' rights are described.
- **Tracked in:** [issue #231](https://github.com/GenomicDataInfrastructure/system-architecture/issues/231).

#### Targets for the quality scenarios {#quality-targets}

- **What is open:** many quality scenarios in [chapter 10](/quality) have no target yet, because neither the governance nor the <Acronym id="EHDS" /> gives a number: for example response times, availability, recovery times, or how often audits are repeated. For SPEs that serve data permits, the Commission's draft act on SPE requirements proposes an audit interval (draft Art. 17(4)) <Cite id="ehds-spe-ia-draft" />; it is a draft, not adopted, and the governance gives none. The draft HealthData@EU implementing act, too, asks for business continuity and disaster recovery arrangements without targets (draft Art. 9(1)(d)) <Cite id="hdeu-ia-draft" />. The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts a risk and quality management policy framework that covers, among others, business continuity and the performance of the services <GovRef id="V.1.1" />. The [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) provides the minimum requirements for an auditing and certification framework that ensures this framework, and the ELSI and security policies, are implemented; the [Genome EDIC national entities](/glossary#genome-edic-national-entities), such as 1+MG NCPs, 1+MG IT infrastructure providers and 1+MG Data Holders, must implement them <GovRef id="V.1.2" />. Neither section gives figures. The definition of [1+MG compliant local IT infrastructure](/glossary#1mg-compliant-local-it-infrastructure) adds that local IT infrastructure must meet the requirements for functionalities, security and performance that the Genome EDIC Assembly of Members sets out <GovRef id="III" />; it covers local IT infrastructure, not the central services, and gives no figures either. The architecture expects the targets to be set in that risk and quality management policy framework and in service level agreements, informed by the quality of service metrics and stress tests of the nodes <Cite id="gdi-d5.5" />. GDI had not set service level targets either: in August 2026, defining them, with reporting, escalation paths and the handling of service level violations, was still a planned activity (GDI D4.4, section 5) <Cite id="gdi-d4.4" />, and how often a node assesses its compliance was still to be agreed <Cite id="gdi-ms13" />. Until they are set, the scenarios say "target to be agreed".

  *Reference figures.* TEHDAS2 gives reference figures, as non-binding guidance for health data access bodies. For a national dataset catalogue: at least 99 % uptime outside scheduled maintenance, and answers to common search queries in a reasonable time, for example under one second <Cite id="tehdas2-d5.3" />. For the system that manages access applications: at least 99.5 % availability per calendar month outside planned maintenance, and 95 % of requests completed within 2 seconds under normal load <Cite id="tehdas2-d6.4" />. They are not targets for the Genome EDIC; they can serve as a starting point for the central data catalogue and the access procedure.
- **Why it matters:** without a target, a scenario can't be tested, and operators can't size or audit their services against it. See also [Implementation rules and technical requirements from the working groups and committees](#implementation-rules).
- **Tracked in:** [issue #286](https://github.com/GenomicDataInfrastructure/system-architecture/issues/286).

#### The draft HealthData@EU implementing act {#healthdata-eu-act}

- **What is open:** the architecture cites the Commission's draft implementing regulation on the technical requirements for [HealthData@EU](/concepts/ehds-integration), under EHDS Art. 75(12) <Cite id="hdeu-ia-draft" />. Its requirements for connecting to HealthData@EU and for security may still change before it is adopted. The requirements for secure processing environments come from a separate implementing act, under EHDS Art. 73(5) <Cite id="ehds" />. It too is a Commission draft, published for feedback on 23 November 2026; it is not adopted and may change <Cite id="ehds-spe-ia-draft" />. The draft on HealthData@EU leaves the details to technical documentation that the Commission will develop with the steering group: interfaces, message formats and protocols, metadata models, identity and access management, security controls such as encryption and logging, and release management (draft Art. 5) <Cite id="hdeu-ia-draft" />. That technical documentation is not adopted yet. The Commission already publishes the documentation of each release of the HealthData@EU central platform and infrastructure. TEHDAS2 D7.3 summarises Release 4 for health data access bodies, and says that its component names and functions are the current design, not legal obligations unless an implementing act says so <Cite id="tehdas2-d7.3" />.
- **Why it matters:** the Genome EDIC connects to HealthData@EU, and its secure processing environments should meet the EHDS rules.
- **Tracked in:** [issue #95](https://github.com/GenomicDataInfrastructure/system-architecture/issues/95).

#### The Genome EDIC must be operational {#genome-edic-operational}

- **What is open:** the paths for [1+MG compliant and 1+MG cohort datasets](/concepts/dataset-types) need the Genome EDIC: the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) is the one-stop shop for Users, and the [1+MG DAC](/glossary#1mg-dac) reviews access requests <GovRef id="III" />. The Genome EDIC can't be assumed to be in place before GDI ends, because of the administrative process to create an EDIC (GDI D3.4, section 1) <Cite id="gdi-d3.4" />. In August 2026, GDI still called it "the prospective Genome EDIC" (GDI D4.4, section 1) <Cite id="gdi-d4.4" />. Until it is operational, it is not decided who runs the central User Portal and catalogue; who is controller and processor for the central services and the SPEs; and which security baseline, incident reporting line and authority to revoke access apply, since the governance gives these to the Genome EDIC CC <GovRef id="V.1.2" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.2.2" /> <GovRef id="VIII.3.2" />.

  *The Statutes.* The Statutes of the Genome EDIC set, among other things, its members and observers, the tasks of members, their rights and obligations including budget contributions, voting rights, and the ownership of infrastructure and intellectual property (Decision (EU) 2022/2481, Art. 17(1)) <Cite id="dddp" />. Only the seat and name, the duration and winding-up, the liability regime and the host Member State's declaration are annexed to the Commission decision that sets up the Genome EDIC, which is published in the Official Journal (Art. 14(5)). The architecture can cite the rest only once it is public.
- **Why it matters:** until then, the system offers only externally governed datasets. [Chapter 4](/solution-strategy) describes how the system grows from there to the other two types. The processing in step 1 still needs a controller and processor for each step (<Acronym id="GDPR" /> Art. 5(2), 24 and 28) <Cite id="gdpr" />. Who owns and runs the central infrastructure and its software, and what members must contribute, are set in the Statutes, not in the governance; [chapter 2](/constraints), [chapter 3](/context) and [chapter 7](/deployment) may change when they are public.
- **Tracked in:** [issue #116](https://github.com/GenomicDataInfrastructure/system-architecture/issues/116).

#### Version 2.0 of the 1+MG Data Governance {#governance-version-2}

- **What is open:** a version 2.0 of the 1+MG Data Governance is being prepared. It is not yet approved or published. The architecture cites the published version 2025-12 <Cite id="dg" /> until version 2.0 is approved and published. Changes in version 2.0 may affect the terms and the responsibilities that the requirements rest on.
- **Why it matters:** when version 2.0 is published, the requirements, the glossary ([chapter 12](/glossary)) and the governance catalogue are updated, and the pages that cite a changed section are checked. See also [Stable dataset in a later version of the governance](#stable-dataset-term).
- **Tracked in:** [issue #284](https://github.com/GenomicDataInfrastructure/system-architecture/issues/284).

## Risks {#risks}

A risk is something that could go wrong and harm the system or its users: for example, a Member Country not ready in time. Each risk gets an entry here, in the format of the [page recipe](/handbook/recipes#risks-and-technical-debt), highest priority first.

#### GDI ends before the Genome EDIC is operational {#gdi-end-gap}

- **What could happen:** GDI ends in March 2027 (GDI D4.4, section 1) <Cite id="gdi-d4.4" />, and the Genome EDIC can't be assumed to be in place before then (GDI D3.4, section 1) <Cite id="gdi-d3.4" />. The central User Portal and catalogue, and the other central services that serve externally governed datasets, then have no operator, and no controller or security authority for them.
- **Probability:** medium.
- **Impact:** high: Users lose access to the externally governed datasets offered in step 1, and the work of GDI may not carry over to the Genome EDIC.
- **Mitigation:** agree before GDI ends who runs the central services in the gap, and on which agreements; record the roles of step 1 (see [The Genome EDIC must be operational](#genome-edic-operational)).
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #141](https://github.com/GenomicDataInfrastructure/system-architecture/issues/141).

#### Integrity of the central services {#central-services-integrity}

- **What could happen:** a wrong or tampered access decision, data use agreement or registration in the central services leads national nodes to release data to someone who has no right to them. A 1+MG Data Host releases data on the basis of the data use agreement that the Genome EDIC CC issues <GovRef id="VII.5.5" /> <GovRef id="VIII.3.3" />, and every country relies on the central services ([4. Solution strategy](/solution-strategy)).
- **Probability:** low.
- **Impact:** high: personal data from several countries could be disclosed without a valid decision.
- **Mitigation:** national nodes check that a decision or registration is authentic and current before they release data; every exchange between operators is authenticated and encrypted; central decisions are logged and auditable. To be designed in [8.3](/concepts/security) and in the trust-boundaries decision of wave 3.
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #149](https://github.com/GenomicDataInfrastructure/system-architecture/issues/149).

#### Member Countries not ready in time, or finding the common requirements too costly {#national-readiness}

- **What could happen:** the governance asks every Member Country for SPEs that meet common minimum requirements <GovRef id="VIII.3.3" />, external audit and/or certification of every 1+MG IT infrastructure provider <GovRef id="V.1.3" />, a certified SPE if it allows pooling <GovRef id="VIII.3.4" />, and data kept available for reproducibility <GovRef id="VIII.8.1" />. A country may find this too costly, or not be ready in time ([chapter 4](/solution-strategy)). Each national node also waits for prior consultations of its data protection authority: before data inclusion <GovRef id="VI.1.5" />, subject-level data discovery <GovRef id="VII.2.2" />, the first access granted by a 1+MG Data Holder <GovRef id="VII.5.4" />, and the information portal and consenting app <GovRef id="VII.5.5" />. Where the authority finds that the processing would infringe the GDPR, it advises within up to eight weeks, extendable by six, and may suspend these periods until it has the information it asked for (GDPR Art. 36(2)) <Cite id="gdpr" />.
- **Probability:** medium.
- **Impact:** medium: the country joins late or offers fewer data, and Users see an uneven federation.
- **Mitigation:** a reference implementation for the national level, within its limits ([The reference implementation of the national node is not ready for production](#reference-implementation-readiness)); shared SPEs where a country allows it; a national implementation profile that shows each country what it still needs; and prior consultations planned early in each country.
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #161](https://github.com/GenomicDataInfrastructure/system-architecture/issues/161).

#### Imports into SPEs bring in malicious code or unexpected data {#spe-imports}

- **What could happen:** Users import their own data and software into an SPE, and data from health data access bodies and providers of externally governed datasets <GovRef id="VIII.3.1" />. An import may carry malicious code, or data the User may not hold or link <GovRef id="VIII.2.2" />.
- **Probability:** medium.
- **Impact:** high: a breach of confidentiality, or easier identification of data subjects after linkage.
- **Mitigation:** the security review of each import by the 1+MG IT infrastructure provider <GovRef id="VIII.3.1" />, with its risk assessment aligned with the subgroup on SPEs of the EHDS Community of Practice, the HDAB grantees and the implementers of 1+MG SPEs ([How HDABs deal with the privacy risk of linking external data](#hdab-linkage-risk)); output control ([8.8](/concepts/output-control)); the requirements for crossing trust boundaries ([What each crossing of a trust boundary requires](#trust-boundary-requirements)).
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #162](https://github.com/GenomicDataInfrastructure/system-architecture/issues/162).

#### Sharing reports of suspected breaches and bars of Users {#revocation-sharing}

- **What could happen:** a 1+MG SPE provider that suspects a breach by a User informs the Genome EDIC CC and the other affected SPE providers <GovRef id="VIII.3.3" />, and the Genome EDIC CC can bar a User from future access <GovRef id="VIII.3.2" />. Reporting suspected breaches and keeping a record of barred Users is processing of personal data about Users. It may need a data protection impact assessment and, if high risk remains, prior consultation of the supervisory authority (GDPR Art. 35, 36) <Cite id="gdpr" />.
- **Probability:** medium.
- **Impact:** medium: the reporting and barring processes are delayed, or must change, before the system can use them.
- **Mitigation:** a DPIA for this processing; settle who is controller ([Role of 1+MG IT infrastructure providers in the use phase](#it-provider-role)) and how a bar reaches each SPE ([How Users are authenticated and authorised](#identity-and-authorisation)). See also [Penalties for breaches of the data use agreement](#penalties).
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #233](https://github.com/GenomicDataInfrastructure/system-architecture/issues/233).

#### All sign-in depends on one identity federation {#identity-federation-dependency}

- **What could happen:** Users sign in through an identity federation ([3.1](/context/business)). If it is unavailable, or its assurance is too weak, no User can work in the system, or the system can't trust who a User is.
- **Probability:** low.
- **Impact:** high: the whole system is unavailable to Users while the federation is down.
- **Mitigation:** availability and assurance requirements for the federation, and a fallback, to be set with [How Users are authenticated and authorised](#identity-and-authorisation); service level agreements between the operators of the central services and of the sign-in service, which GDI calls essential because the User Portal, the discovery network and the sign-in service are run by different organisations <Cite id="gdi-d4.3" />.
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #163](https://github.com/GenomicDataInfrastructure/system-architecture/issues/163).

#### The reference implementation of the national node is not ready for production {#reference-implementation-readiness}

- **What could happen:** the architecture names the GDI Starter Kit as the [reference implementation](/glossary#reference-implementation) of a national node. Its maintainers say that its components are for development and testing only, and should be used with synthetic data only (README, read 2026-12-18) <Cite id="gdi-starter-kit" />. It is also not a secure processing environment: it gives building blocks on which a national SPE can be built <Cite id="gdi-d8.1" />. A [Genome EDIC Member Country](/glossary#genome-edic-member-country) that plans its node on the reference implementation alone has no SPE and no components fit for personal data.
- **Probability:** high, until a production release exists (proposed).
- **Impact:** high: no personal data can be hosted or analysed on such a node (proposed).
- **Mitigation:** the common conformance tests apply to every implementation, the reference one included (QS-51, QS-104); each [national implementation profile](/glossary#national-implementation-profile) says which components are fit for production; the SPE follows the minimum requirements <GovRef id="VIII.3.3" /> <GovRef id="V.1.3" />, not the Starter Kit.
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #304](https://github.com/GenomicDataInfrastructure/system-architecture/issues/304).

#### A weakness in shared software is used at every node that runs it {#shared-software-vulnerability}

- **What could happen:** many nodes run the same tools, such as the [reference implementation](/glossary#reference-implementation). Someone who finds a weakness in a tool at one node can use it at the other nodes that run the same tool <Cite id="b1mgplus-d2.9" />. Containment between nodes (QS-68) does not help when each node has the same weakness.
- **Probability:** to be assessed by the architecture taskforce.
- **Impact:** high: personal data in several countries could be exposed at once.
- **Mitigation:** a software bill of materials for each interface and a coordinated vulnerability disclosure protocol (QS-72); hardening, patching and regular scans (QS-71); a shared risk register, so that a node that finds a weakness tells the others (QS-58).
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #305](https://github.com/GenomicDataInfrastructure/system-architecture/issues/305).

#### Users work around an SPE that hinders their work {#spe-workarounds}

- **What could happen:** where working in the SPE is too cumbersome, [Users](/glossary#user) note down what they see on the screen, or discuss the data outside the SPE, instead of using the official ways. No technical measure stops a User from reading the screen. TEHDAS2 calls the screen the weakest link of an SPE, and warns that obstacles lead users to find ways around them <Cite id="tehdas2-d7.4" />; this is guidance.
- **Probability:** medium.
- **Impact:** high: personal data leave the SPE without passing output control.
- **Mitigation:** training of Users before they get access; tools to work together inside the SPE; output control that is fast and predictable ([Who checks outputs before they leave an SPE](#output-control-actor)); each new restriction on Users is weighed against this risk.
- **Owner:** to be named by the architecture taskforce.
- **Tracked in:** [issue #306](https://github.com/GenomicDataInfrastructure/system-architecture/issues/306).

## Technical debt {#technical-debt}

_None recorded yet._ Technical debt is a shortcut taken on purpose, which must be paid back later: for example, a temporary manual step where the target design is automated. Each piece of debt gets an entry here, in the format of the [page recipe](/handbook/recipes#risks-and-technical-debt).

:::note[To be completed in wave 6]
The owner of this page reviews the risks and technical debt in writing wave 6, and adds national readiness and the risks of the dependencies above. Sources to start from: <Cite id="gdi-d3.4" />.
:::

## Pages that depend on each entry {#pages-per-entry}

Generated from the header of each page. When an entry is settled, check these pages.

<OpenPointPages />
