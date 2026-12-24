---
title: "8.2 Controllers, processors and responsibilities"
sidebar_position: 2
slug: /concepts/roles
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rose Pasigna (LNDS)"]
status: draft
wave: 2
audience: [legal, dpo, implementer]
governance_refs: ["II.1", "III", "V.1.3", "V.2.2", "V.2.4", "V.2.5", "VI.1.2", "VI.1.4", "VI.1.5", "VI.2.3", "VI.3.3", "VI.4.4", "VI.4.5", "VI.4.6", "VII.1.1", "VII.1.2", "VII.1.3", "VII.2.2", "VII.2.3", "VII.3.1", "VII.4.3", "VII.4.7", "VII.5.3", "VII.5.4", "VII.5.5", "VIII.1.1", "VIII.1.2", "VIII.2.1", "VIII.2.2", "VIII.3.1", "VIII.3.2", "VIII.3.3", "VIII.4.3", "VIII.5.1", "VIII.5.2", "VIII.8.3"]
open_points: [national-information-flow, unassigned-roles, data-use-agreement-signatory, joint-controllership, it-provider-role, genome-edic-operational, commission-spe, external-only-projects, healthdata-eu-act, revocation-sharing]
last_reviewed:
---

<InShort>

- Each phase of the data lifecycle has its own controller. The 1+MG Data Provider is controller for including the data; the 1+MG Data Holder (1+MG compliant datasets) or the Genome EDIC (1+MG cohort datasets) for holding and disclosing them; the User Organisation for using them.
- The Genome EDIC is processor for the User Organisation in the secure processing environments, and the SPE providers are its sub-processors. A 1+MG Data Host that is not itself the 1+MG Data Holder is a processor: for the 1+MG Data Holder or, for 1+MG cohort datasets, for the Genome EDIC. Each of these roles is set out in an agreement.
- Several questions are still open. This page proposes an answer to two of them, both still to be confirmed: whether the Genome EDIC is joint controller with the 1+MG Data Holder, and which role the SPE providers have for their own platform. Also open: the roles that the governance doesn't assign, such as that of the 1+MG NCP when it checks the data, and who signs the data use agreement for 1+MG compliant datasets.

</InShort>

## The problem

Many organisations in many countries process the same data, each for a different step. The <Acronym id="GDPR" /> needs one answer for every processing operation: who decides why and how it happens (the [controller](/glossary#controller)), and who only carries it out on the controller's behalf (the [processor](/glossary#processor)) (Art. 4(7), 4(8)) <Cite id="gdpr" />. Without that answer, nobody can be held accountable, the right agreements can't be signed, and [data subjects](/glossary#data-subject) don't know whom to ask.

This page is the one place that allocates the roles. Other pages link here. The [Genome EDIC](/glossary#genome-edic) is the legal entity that holds its roles; it acts through its central office, the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc).

## The rule

1. **Every processing operation must have a named controller,** with its own legal basis. The governance gives each phase of the lifecycle its own controller or controllers <GovRef id="II.1" />.
2. **GDPR roles follow the 1+MG role an organisation plays, not the organisation itself.** One organisation may hold several roles <GovRef id="III" />: a [1+MG Data Provider](/glossary#1mg-data-provider) may also be the [1+MG Data Holder](/glossary#1mg-data-holder) and the [1+MG Data Host](/glossary#1mg-data-host). It then has the GDPR role of each, for each operation. Likewise, the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) is one role that can be played at [central, national or local level](/glossary#central-national-and-local-level) <GovRef id="III" />: for example, providing the IT infrastructure for the central services, providing a 1+MG [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />), or acting as a 1+MG Data Host <GovRef id="VIII.3.3" />. One organisation may play it in one or several of these ways. As 1+MG Data Host it is a processor, unless it is itself the 1+MG Data Holder <GovRef id="VI.4.6" />; its role as SPE provider, and for the central services, is still open ([below](#the-role-of-spe-providers)).
3. **The same actor can have different roles in different phases.** The Genome EDIC is controller for the access decision on 1+MG cohort datasets, and processor for the [User Organisation](/glossary#user-organisation) in the use phase.
4. **Every processor works under a contract or other legal act with its controller** (GDPR Art. 28(3)), and engages sub-processors only with the controller's prior specific or general written authorisation (Art. 28(2)); for the federated SPEs, the governance asks the Genome EDIC to name its sub-processors <GovRef id="VIII.2.1" />. [Joint controllers](/glossary#joint-controllers) set out their responsibilities in an arrangement, and make its essence available to data subjects (GDPR Art. 26).
5. **Each building block must say for which controller it processes,** and log enough to show it, without logging more personal data than needed ([8.1](/concepts/data-protection-by-design)).

## How it works

### Controllers and processors for each processing operation

The table follows the lifecycle. Where the governance doesn't assign a role, the cell says so. The building blocks are described in [chapter 5](/building-blocks), and the runtime scenarios in [chapter 6](/runtime). [8.6](/concepts/legal-basis-and-consent) explains the legal bases.

| Processing operation | Phase | Controller(s) | Processor(s) | Building block | Legal basis (GDPR Art. 6 and 9) |
|---|---|---|---|---|---|
| Preparing, transforming and documenting the data for inclusion | Inclusion | The 1+MG Data Provider, the controller for establishing the availability of the data <GovRef id="VI.1.5" /> | The national entities that support it, as the [Member Country](/glossary#genome-edic-member-country) decides <GovRef id="VI.2.3" /> <GovRef id="VI.3.3" />; their GDPR role is not assigned | Data transformation and documentation | Consent (Art. 6(1)(a) and 9(2)(a)), or a legislative act at country, regional or Union level that explicitly mandates the sharing <GovRef id="III" />; for 1+MG compliant data, the act must provide for the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) <GovRef id="VI.1.2" /> |
| Checking the data before they are made available | Inclusion | Not assigned. The 1+MG Data Provider is controller for establishing the availability of the data <GovRef id="VI.1.5" />. The [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp), or an entity acting on its behalf, does the check <GovRef id="VI.4.4" />. In an expert workshop of B1MG+, 9 of 10 voters agreed that the 1+MG NCP acts as processor of the 1+MG Data Provider, in a scenario where the Genome EDIC is sole controller for the disclosure <Cite id="b1mgplus-ms17" />. This is input, not a decision | Not assigned | 1+MG NCP node and national catalogue | As for inclusion |
| Holding the data for secondary use | From inclusion on | The 1+MG Data Holder for [1+MG compliant datasets](/concepts/dataset-types) <GovRef id="VI.4.5" />; the Genome EDIC for 1+MG cohort datasets <GovRef id="III" /> | The 1+MG Data Host, where it is not the Data Holder <GovRef id="VI.4.6" /> | [1+MG compliant local IT infrastructure](/glossary#1mg-compliant-local-it-infrastructure) (Data Host) | As for inclusion |
| Registering User Organisations and their [Users](/glossary#user), and vetting them | Access | Not assigned as a GDPR role. The Genome EDIC CC keeps the registry and vets <GovRef id="VII.1.2" />; the 1+MG Data Holders delegate this to the Genome EDIC <GovRef id="VII.1.1" />; for 1+MG cohort datasets the Genome EDIC does it as controller for the disclosure | Not assigned | User Organisation registry | To be set in [8.6](/concepts/legal-basis-and-consent) |
| [Subject-level data discovery](/glossary#subject-level-data-discovery) ([research](/glossary#research), [policy development](/glossary#policy-development), <Acronym id="QM" />) | Access | **Joint controllers:** the User Organisation and the controller(s) for the disclosure <GovRef id="VII.1.3" /> | The 1+MG IT infrastructure provider acting as 1+MG Data Host runs the search engine <GovRef id="VII.2.3" /> | Subject-level discovery endpoint | As for disclosure |
| Reviewing an access request and deciding on it | Access | The 1+MG Data Holder (1+MG compliant) <GovRef id="VII.5.4" />; the Genome EDIC, through the Genome EDIC CC (1+MG cohort), after review by the reviewers the Member Country names <GovRef id="VII.4.7" /> <GovRef id="VII.5.5" />. Whether the Genome EDIC is joint controller for 1+MG compliant datasets is open | The Genome EDIC CC runs access request management for both. Its role for 1+MG compliant datasets depends on the open point | Access request management and [1+MG DAC](/glossary#1mg-dac) support; access review and decision support | As for disclosure |
| Disclosing the data to the User | Access | The controller for the disclosure: the 1+MG Data Holder or the Genome EDIC <GovRef id="III" /> | The 1+MG Data Host, which makes the data available on its behalf <GovRef id="VIII.3.3" /> | 1+MG compliant local IT infrastructure (Data Host) | Consent or a legislative act, as for inclusion <GovRef id="III" /> |
| [Healthcare reuse](/glossary#healthcare-reuse): disclosure without an access decision per request | Access | As for disclosure. Access rests on the framework [data use agreement](/glossary#data-use-agreement) of the User Organisation <GovRef id="VII.5.4" /> <GovRef id="VII.4.3" /> | As for disclosure | Runtime scenario: healthcare reuse | As for disclosure |
| Informing data subjects after a decision, and collecting consent or objections | Access | The controller for the disclosure, whose transparency duty under GDPR Art. 13 and 14 it is <GovRef id="VII.5.3" /> <GovRef id="VIII.1.2" />. The User Organisation, as controller for its data use, has its own duty under Art. 14 <GovRef id="VIII.1.1" />; the Genome EDIC CC must let it meet this duty through the communication tools of 1+MG <GovRef id="VIII.1.2" /> | Not assigned. The 1+MG NCP informs the data subjects, unless the country organises the flow otherwise ([chapter 11](/risks#national-information-flow)) | Data subject services | To be set in [8.6](/concepts/legal-basis-and-consent) |
| Central information database and portal components | All | Not assigned; the Genome EDIC CC performs their data protection impact assessment (<Acronym id="DPIA" />) ([see below](#who-performs-which-dpia)) <GovRef id="VII.5.5" /> | — | Transparency and reporting services; data subject services <GovRef id="V.2.2" /> | To be set in [8.6](/concepts/legal-basis-and-consent) |
| Analysis in a 1+MG secure processing environment (<Acronym id="SPE" />) | Use | The User Organisation, controller for the downstream use <GovRef id="VII.1.3" /> | The Genome EDIC, under a data processing agreement; the SPE providers as its sub-processors <GovRef id="VIII.2.1" /> | Secure processing environment | The User Organisation's own |
| Linking 1+MG data with other data in the SPE, and reducing the risk after linkage | Use | The User Organisation <GovRef id="VIII.3.1" /> | The Genome EDIC's sub-processors, which take measures to reduce the risk <GovRef id="VIII.3.1" /> | Secure processing environment | The User Organisation's own |
| Running the SPE platform: accounts, access control, logs about the User | Use | Not assigned; the SPE provider is proposed (see [below](#the-role-of-spe-providers)) | — | Secure processing environment; [8.5](/concepts/logging-and-audit) | To be set in [8.6](/concepts/legal-basis-and-consent) |
| Disclosure of additional data by the treating healthcare professional (healthcare reuse) | Use | The treating healthcare professional, for its disclosure; the User Organisation, for the data received | Not assigned for the communication channel | Runtime scenario: healthcare reuse | Consent of the data subject, given in advance and recorded in the 1+MG metadata: the governance calls this disclosure new processing that needs a new legal basis <GovRef id="VIII.4.3" /> |
| Reaching back to data subjects to recruit them into research | Use | Not assigned | Not assigned | Data subject services | To be set in [8.6](/concepts/legal-basis-and-consent) <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" /> |
| Archiving for reproducibility (research, healthcare reuse) | Use | The User Organisation <GovRef id="VIII.8.3" /> | The [Genome EDIC national entities](/glossary#genome-edic-national-entities), as (sub-)processors <GovRef id="VIII.8.3" /> | Runtime scenario: archiving | The User Organisation's own |

Each controller and processor can start its record of processing activities (GDPR Art. 30) from the rows in which it appears.

Some cases sit outside the table:

- **[Externally governed datasets](/concepts/dataset-types).** Their controller for the disclosure is not set by the 1+MG Data Governance: it is the dataset's own controller, under its own rules <GovRef id="VII.3.1" />. Where a User imports such data into a 1+MG SPE for a project that also uses 1+MG data, the User Organisation is controller for their use, as for 1+MG data <GovRef id="VII.1.3" /> <GovRef id="VIII.3.1" />. For a project that uses only externally governed data, the agreements and the controller for the processing are still to be defined ([chapter 11](/risks#external-only-projects)).
- **A 1+MG SPE that serves a [data permit](/glossary#data-permit) or an approved health data request** under the European Health Data Space (<Acronym id="EHDS" />). A health data request asks for statistics only, without access to the data (EHDS Art. 69(1)). The EHDS sets the roles, and the design can't assign them differently. The [health data user](/glossary#health-data-user) is controller for its processing. The [health data access body](/glossary#health-data-access-body) is controller for its own tasks, and processor for the health data user when it provides the data through the SPE or generates the response to a health data request (Art. 74(1)). A trusted [health data holder](/glossary#health-data-holder) (one that its Member State has designated as such, Art. 72(2)) is controller for the processing it does to provide the data, and processor for the health data user when it provides them through an SPE (Art. 74(2)) <Cite id="ehds" />. A 1+MG IT infrastructure provider that runs the SPE for one of them works under a contract in line with GDPR Art. 28 ([chapter 2](/constraints)).
- **The SPE provided by the European Commission.** If the Genome EDIC, as [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu), puts data there, it is joint controller with the national contact points for secondary use under the EHDS (not the same as the 1+MG NCPs) and the other authorised participants that do so, and the Commission is processor (EHDS Art. 75(9)) <Cite id="ehds" />. When 1+MG data may go there is open ([chapter 11](/risks#commission-spe)).

:::caution[Open point]
The governance gives the 1+MG NCP no GDPR role, neither for the check before inclusion nor in the information chain. It also assigns no role for the registry of User Organisations, the central information components, reaching back to data subjects, the channel between a User and a treating healthcare professional in healthcare reuse, or the identity link service. See [chapter 11](/risks#unassigned-roles).
:::

### The three phases, each with its own controller

| Phase | 1+MG compliant datasets | 1+MG cohort datasets |
|---|---|---|
| Inclusion | The 1+MG Data Provider | The 1+MG Data Provider |
| Holding, from inclusion on | The 1+MG Data Holder | The Genome EDIC |
| Access (discovery, decision, disclosure) | The 1+MG Data Holder; joint controllership with the Genome EDIC is open; for subject-level data discovery, jointly with the User Organisation <GovRef id="VII.1.3" /> | The Genome EDIC; for subject-level data discovery, jointly with the User Organisation <GovRef id="VII.1.3" /> |
| Use | The User Organisation | The User Organisation |

The type of the dataset changes only the controller for holding and access. [8.12](/concepts/dataset-types) shows what else differs per type, and [chapter 3](/context) shows how the controllers relate to the three [responsible parties](/glossary#responsible-party). The pattern resembles the European Health Data Space (EHDS), which gives the health data holder the role of controller for making data available, and makes the health data access body processor for the health data user in its secure processing environment (EHDS Art. 74) <Cite id="ehds" />.

### The chain of agreements

The roles above are set out in agreements. The diagram shows who signs what with whom for 1+MG compliant datasets (select it to open it full size).

<Diagram src="8.2-agreements.drawio.svg" alt="Agreement map. For the Genome EDIC Member Country: 1+MG Data Provider, 1+MG Data Holder, 1+MG Data Host and 1+MG NCP. For the Genome EDIC: the Genome EDIC, which signs through the Genome EDIC CC. For the User Organisation: the User Organisation. Outside these frames, in grey: the SPE provider, a role of a 1+MG IT infrastructure provider that can serve the Genome EDIC or a Member Country. Seven agreements: 1, inclusion agreement between the 1+MG Data Provider, the Genome EDIC and the 1+MG Data Holder where it is not the Data Provider, with country-specific clauses from the 1+MG NCP where applicable (dashed); 2, participation agreement between the 1+MG Data Holder and the Genome EDIC; 3, data processing agreement from the 1+MG Data Holder to the 1+MG Data Host; 4, terms of use between the User Organisation and the Genome EDIC on behalf of the 1+MG Data Holders, with the joint-controller arrangement for discovery between the User Organisation and the controllers for the disclosure; 5, data use agreement for each approved request; 6, data processing agreement from the User Organisation to the Genome EDIC; 7, sub-processing agreement from the Genome EDIC to the SPE provider. For 1+MG cohort datasets, agreement 2 does not apply and the 1+MG Data Host processes for the Genome EDIC." />

| # | Agreement | Between | Role it sets up | Governance |
|---|---|---|---|---|
| 1 | Inclusion agreement | 1+MG Data Provider, Genome EDIC and, for 1+MG compliant datasets, the 1+MG Data Holder where it is not the 1+MG Data Provider. The Genome EDIC CC provides the agreement, and the 1+MG NCP, where applicable, its country-specific clauses | Rights and obligations for making data available | <GovRef id="VI.1.2" /> <GovRef id="VI.1.4" /> <GovRef id="VI.1.5" /> |
| 2 | Participation agreement | 1+MG Data Holder and Genome EDIC | The 1+MG Data Holder adopts the harmonised rules. Adding the Art. 26 arrangement for the services the Genome EDIC runs for the 1+MG Data Holders is proposed ([below](#joint-controllership); open point) | <GovRef id="VI.4.5" /> |
| 3 | Data processing agreement | 1+MG Data Holder (or Genome EDIC, for 1+MG cohort datasets) and 1+MG Data Host | The 1+MG Data Host is processor | <GovRef id="VI.4.6" /> |
| 4 | Terms of use; for healthcare reuse, the framework data use agreement | User Organisation and Genome EDIC: for 1+MG compliant datasets under the mandate of the 1+MG Data Holders, for 1+MG cohort datasets in its own name as controller for the disclosure | Joint-controller arrangement for subject-level discovery between the User Organisation and the controller(s) for the disclosure | <GovRef id="VII.1.1" /> <GovRef id="VII.1.3" /> |
| 5 | Data use agreement, per approved request | Genome EDIC CC and User Organisation; who signs for the 1+MG Data Holders is open | Conditions of use, and the controller for the disclosure | <GovRef id="VII.5.5" /> <GovRef id="VIII.2.1" /> |
| 6 | Data processing agreement | User Organisation and Genome EDIC | The Genome EDIC is processor, and names its sub-processors and the technical and organisational measures (<Acronym id="TOM">TOMs</Acronym>) | <GovRef id="VIII.2.1" /> |
| 7 | (Sub-)processing agreements | Genome EDIC and every provider of the federated SPEs | The SPE providers are sub-processors | <GovRef id="VIII.2.1" /> |

The governance chose agreement 6 so that the User Organisation doesn't carry the responsibility for the federated SPEs: the Genome EDIC audits its sub-processors, or checks their audit reports, and makes the SPE audit reports available to Users <GovRef id="VIII.2.1" />. The governance's text says the Genome EDIC signs agreement 6 "with the User". This documentation reads it as the User Organisation: the governance defines the User as the individual, and the User Organisation as the legal entity under which the User operates <GovRef id="III" />, and the User Organisation is the controller for the use <GovRef id="VII.1.3" />.

:::caution[Open point]
Who signs the data use agreement for 1+MG compliant datasets: whether the Genome EDIC is mandated to sign on behalf of the 1+MG Data Holders <GovRef id="VII.5.5" />. See [chapter 11](/risks#data-use-agreement-signatory).
:::

### Who performs which data protection impact assessment {#who-performs-which-dpia}

A DPIA is the duty of the controller of the processing <GovRef id="VII.2.2" />. The governance plans the DPIAs below. It requires a prior consultation of the data protection authority on each of them, except on the specific DPIA for a disclosure with high risk. For that one, as for any DPIA, the GDPR requires the consultation if the DPIA shows a high risk that the controller doesn't mitigate (Art. 36(1)) <Cite id="gdpr" />. The DPIAs:

- **The 1+MG Data Provider:** a DPIA for the inclusion of data, before any data subject is included, in its own process outside the system <GovRef id="VI.1.5" />.
- **The 1+MG Data Holder, for 1+MG compliant datasets:** a principal DPIA of the disclosure procedure, with regular updates and prior consultation before the first access, and a specific DPIA for a disclosure with high risk <GovRef id="VII.5.4" />, supported by the Genome EDIC CC <GovRef id="VII.5.5" />. It also performs the DPIA for subject-level data discovery; the Genome EDIC may prepare it where it is joint controller <GovRef id="VII.2.2" /> ([see below](#joint-controllership)).
- **The Genome EDIC, through the Genome EDIC CC:** the DPIA for the disclosure of 1+MG cohort datasets <GovRef id="VII.5.5" />, the DPIA for subject-level data discovery on those datasets <GovRef id="VII.2.2" />, and the DPIA for the information portal components and the consent app it provides <GovRef id="VII.5.5" />.

The list is not exhaustive: every other controller, such as the User Organisation for its project in the SPE, assesses under GDPR Art. 35 whether it needs a DPIA. 1+MG IT infrastructure providers support the controllers in their DPIAs <GovRef id="V.1.3" />. When each DPIA is done, and the inputs the system provides for it, are in [8.1](/concepts/data-protection-by-design).

### Who notifies a personal data breach

Under the GDPR, the controller notifies the supervisory authority under the GDPR (the data protection authority) without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk; and informs the data subjects where the risk is high. A processor informs its controller without undue delay (Art. 33 and 34) <Cite id="gdpr" />.

The governance adds its own chain for misuse by a User. Users report data breaches to the Genome EDIC CC <GovRef id="VIII.2.2" />. An SPE provider that suspects a User has breached purpose limitation or confidentiality revokes that User's access at once, and informs the Genome EDIC CC and, where applicable, the other affected SPE providers <GovRef id="VIII.3.3" />. In this architecture, the Genome EDIC CC then informs the User and the User Organisation. If the conditions of the data use agreement were violated, it can also withdraw the User's right of access under that agreement <GovRef id="VIII.3.2" />. The governance suggests that it does so on behalf of all the 1+MG Data Holders, which depends on the open mandate question ([chapter 11](/risks#data-use-agreement-signatory)). Reporting a suspected breach is itself processing of personal data about the User; who is controller for it is still to be settled ([chapter 11](/risks#revocation-sharing)). The governance sets no chain for other security incidents; the runtime scenario for security incidents covers them ([chapter 6](/runtime)).

| Where the breach happens | Who notifies the data protection authority | The chain from the processor |
|---|---|---|
| Inclusion: transformation, documentation, checks | The 1+MG Data Provider | Its service providers inform it. The 1+MG NCP's duty depends on its role, which is open ([chapter 11](/risks#unassigned-roles)) |
| Holding at a 1+MG Data Host | The 1+MG Data Holder, or the Genome EDIC for 1+MG cohort datasets | The 1+MG Data Host informs its controller |
| Subject-level discovery | The joint controllers, as their arrangement says | The 1+MG Data Host informs the controller for the disclosure |
| Access request management | The controller for the access decision | The Genome EDIC CC informs the 1+MG Data Holder, where it acts for it |
| Use in a 1+MG SPE under a data use agreement | The User Organisation | The SPE provider informs the Genome EDIC CC; the Genome EDIC, as processor, informs the User Organisation |
| Registration of User Organisations and Users; identity link service; information portal and consent app | Not assigned ([chapter 11](/risks#unassigned-roles)) | To be set with the controller |
| Platform data of the SPE provider (accounts, security logs) | The SPE provider, if it is controller for them (proposed, see [below](#the-role-of-spe-providers)) | — |

A breach in an SPE can also affect the controller for the disclosure, whose data the SPE holds. The governance's chain through the Genome EDIC CC lets it inform both. NIS2 reporting, where it applies, comes on top ([chapter 2](/constraints)). Where the EHDS sets the roles in an SPE ([see above](#controllers-and-processors-for-each-processing-operation)), the notification follows those roles.

### Where data subjects exercise their rights

The controller of each phase answers for the rights of data subjects in that phase. Data subjects don't have to know which one it is:

- they use one entry point: the national information portal, or, as contact point, the 1+MG NCP or another Genome EDIC national entity <GovRef id="V.2.4" /> <GovRef id="V.2.5" />. Where a country can't serve its data subjects, the Genome EDIC should offer its own information portal, as an exception <GovRef id="V.2.2" />;
- the request goes to the controller concerned, through the national link between identity and [key-coded identifier](/glossary#key-coded-identifier);
- the Genome EDIC CC tells the Users whose data in use change <GovRef id="V.2.2" />;
- where there are joint controllers, their arrangement says who answers, and each of them can be asked (GDPR Art. 26(3)).

[Chapter 6](/runtime) gives the steps.

### Whether the Genome EDIC is joint controller with the 1+MG Data Holder {#joint-controllership}

For 1+MG compliant datasets, the governance names the 1+MG Data Holder as controller for the disclosure <GovRef id="III" />, and mentions only conditionally that the Genome EDIC may be joint controller with it <GovRef id="VII.2.2" /> <GovRef id="VII.5.5" />. The options:

- **A. The 1+MG Data Holder is sole controller,** and the Genome EDIC is its processor for registration, access request management and the data use agreement. This follows the primary wording, but the Genome EDIC sets the rules the 1+MG Data Holders follow, and under the EDPB test whoever decides on the essential means is a controller, not a processor <Cite id="edpb-gl-07-2020" />.
- **B. Joint controllers for the disclosure,** including subject-level discovery, with the 1+MG Data Holder alone taking the access decision. One arrangement under GDPR Art. 26, added to the participation agreement each 1+MG Data Holder signs anyway <GovRef id="VI.4.5" />, allocates the responsibilities: the 1+MG Data Holder decides on access and owns the DPIA; the Genome EDIC prepares the DPIA and sets and runs the harmonised rules <GovRef id="VII.2.2" /> <GovRef id="VII.5.5" />.
- **C. Joint controllers only for subject-level discovery,** and the 1+MG Data Holder sole controller for the rest. This fits VII.2.2 but not VII.5.5, and gives two allocations for one dataset.

Option B is proposed. An expert workshop of B1MG+ voted for joint controllership for the disclosure (10 of 12 voters, in the scenario that follows the Genome EDIC Secondary Use Framework). On subject-level discovery, which option B includes, it was divided: 6 of 12 voters agreed that the User Organisation, the Genome EDIC and the 1+MG Data Holder are joint controllers, 3 disagreed and 3 didn't know <Cite id="b1mgplus-ms17" />. That is input, not a decision. Option B is a legal reading of the governance, not an architecture decision, so it stays an open point until the legal specialist and the Genome EDIC confirm it. Whatever the answer, the system must record for each dataset who the controller or controllers for the disclosure are, and show it to Users and data subjects.

:::caution[Open point]
Whether the Genome EDIC is joint controller with the 1+MG Data Holder for 1+MG compliant datasets. See [chapter 11](/risks#joint-controllership).
:::

### The role of SPE providers

The governance makes the SPE providers sub-processors of the Genome EDIC <GovRef id="VIII.2.1" />, and also calls the 1+MG IT infrastructure providers "the controller for the technical and organisational measures to protect the data" <GovRef id="VIII.3.3" />. The options are: sub-processor for everything; controller for everything in its SPE, which contradicts VIII.2.1; joint controller with the Genome EDIC, which can't work because the Genome EDIC is a processor here <GovRef id="VIII.2.1" />; or a split by processing operation. The split is proposed: both statements hold, for different processing: sub-processor for the data the User analyses, and controller for the SPE provider's own platform processing, such as User accounts and security logs.

:::caution[Open point]
Whether 1+MG IT infrastructure providers are only sub-processors in the use phase, or also controllers for their own platform processing. See [chapter 11](/risks#it-provider-role).
:::

## Where it applies

- **Building blocks:** every building block in [chapter 5](/building-blocks) names its controller, and the processor that runs it.
- **Runtime:** each step in [chapter 6](/runtime) names the controller of the processing it carries out.
- **Concepts:** [8.1](/concepts/data-protection-by-design) (who performs which DPIA), [8.5](/concepts/logging-and-audit) (whose logs), [8.6](/concepts/legal-basis-and-consent) (the legal basis of each controller), [8.12](/concepts/dataset-types) (the controller per type of dataset).
- **Context:** [chapter 3](/context) (a responsible party is not the same as a controller).

## Legal and governance basis

- **GDPR:** controller and processor (Art. 4(7), 4(8)); responsibility of the controller (Art. 24); joint controllers (Art. 26); processors and sub-processors (Art. 28); records of processing (Art. 30); breach notification (Art. 33 and 34); DPIA and prior consultation (Art. 35 and 36) <Cite id="gdpr" />. The guidelines of the European Data Protection Board (<Acronym id="EDPB" />) on the concepts of controller and processor, on which the governance itself relies <GovRef id="VII.2.2" /> <Cite id="edpb-gl-07-2020" />.
- **Governance:** each phase with its own controller <GovRef id="II.1" />; the definitions of the actors and types of dataset <GovRef id="III" />; the agreements in the table above; the User Organisation as controller for the use <GovRef id="VII.1.3" />; the Genome EDIC as processor, with sub-processors <GovRef id="VIII.2.1" />.
- **EHDS:** controllership in the EHDS (Art. 74); joint controllers and the Commission as processor in [HealthData@EU](/glossary#healthdataeu) and in the Commission's SPE (Art. 75(9), 75(10)). The responsibilities of controllers and processors in HealthData@EU will be set by the implementing act under Art. 75(12), still a draft <Cite id="ehds" /> <Cite id="hdeu-ia-draft" /> ([chapter 11](/risks#healthdata-eu-act)). For the central platform of HealthData@EU, the draft gives the duties of joint controllers only to the national contact points for secondary use (draft Art. 18). Neither the EHDS nor the draft says which role the Genome EDIC, as authorised participant, has for the personal data of applicants that it receives and sends through that platform ([chapter 11](/risks)).
- **Expert input:** B1MG+, an EU-funded project that supports the 1+MG initiative, held an expert workshop on roles under the GDPR <Cite id="b1mgplus-ms17" />. It informs the proposals on joint controllership and on the role of SPE providers above; it is not a decision of the Genome EDIC.

Until the Genome EDIC is operational, who is controller and processor for the central services and the SPEs is not decided ([chapter 11](/risks#genome-edic-operational)).
