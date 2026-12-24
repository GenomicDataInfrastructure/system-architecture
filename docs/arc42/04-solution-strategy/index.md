---
title: "4. Solution strategy"
sidebar_label: "4. Solution strategy"
sidebar_position: 4
slug: /solution-strategy
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Dylan Spalding (CSC)", "Rob Hooft (Health-RI)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.1", "II.2", "III", "V.1.2", "V.1.3", "V.2.2", "V.2.4", "VI.1.1", "VI.1.5", "VI.4.1", "VI.4.6", "VII.1.1", "VII.1.2", "VII.2.1", "VII.2.3", "VII.3.1", "VII.5.5", "VIII.1.2", "VIII.2.1", "VIII.2.2", "VIII.3.1", "VIII.3.3", "VIII.3.4", "VIII.5.1", "VIII.5.2", "VIII.11.2", "II.4"]
open_points: [identity-link-interfaces, dataset-type-choice, genome-edic-operational, healthdata-eu-connection, pooling-decision, commission-spe, it-provider-role, central-services-integrity, data-models, trust-boundary-requirements, accreditation, joint-controllership, external-inclusion-criteria, non-member-country-data, gdi-end-gap, healthdata-eu-act, incidental-findings, external-only-projects]
last_reviewed:
---

<InShort>

- The data stay in the countries as a rule. Users analyse personal data only in secure processing environments, and can download only non-personal results. Users still see one system, with one portal, one catalogue and one access request.
- Common interfaces, data models and minimum requirements hold the federation together; behind them, each country chooses its own tools and organisations. The GDI Starter Kit (software from the GDI project that countries may use or replace) and the GDI central services are the reference implementation, not a requirement.
- Data subjects are informed at national level, ideally through a portal, and Users never contact them. Responsibility follows the data lifecycle and the type of dataset, not the location of servers. The system is built in steps, and designed from the start to connect to the European Health Data Space.

</InShort>

## The fundamental choices

In one sentence: the data stay where they are and are analysed where they are, while one central entry point and common rules make the system look like one to its [Users](/glossary#user) and transparent to [data subjects](/glossary#data-subject).

Each row links an approach to the quality goals of [chapter 1](/introduction) (QG-1 to QG-5) or the constraint it serves. The design rules that follow from each governance principle are in [chapter 2](/constraints); this page gives the strategy and its reasons, and links to them.

| Goal or constraint | Approach we chose | Where it is detailed |
|---|---|---|
| QG-1 Protection of data subjects, QG-5 Scalability; principle *federated* | **[Federation](#federation-the-data-stay-where-they-are).** Personal data stay with [1+MG Data Hosts](/glossary#1mg-data-host) in their country, and are analysed in 1+MG [secure processing environments](/glossary#secure-processing-environment-spe) (<Acronym id="SPE">SPEs</Acronym>), as a rule in the same country. [Pooling](/glossary#pooling) is a national exception, for [research](/glossary#research). | [Chapter 2](/constraints), [chapter 5](/building-blocks), [chapter 7](/deployment) |
| QG-1; principle *<Acronym id="GDPR" />-compliant* | **[No download of personal data](#no-download-of-personal-data).** Only non-personal results leave an SPE, after output control. | [Chapter 6](/runtime), [chapter 8](/concepts) |
| QG-1; GDPR Art. 25 | **[Least data by default](#data-protection-by-design-and-by-default).** [Key-coded identifiers](/glossary#key-coded-identifier) replace names, genomic data are stored apart from clinical data, discovery returns counts only, Users get only the data the agreement covers, no unnecessary copies. | [Chapter 8](/concepts); the interfaces to the link between identity and key-coded identifiers are open ([chapter 11](/risks#identity-link-interfaces)) |
| QG-1; principle *GDPR-compliant* | **[Data subjects informed through national portals; Users never contact them](#data-subjects-informed-through-national-portals).** | [Chapter 5](/building-blocks), [chapter 6](/runtime) |
| QG-3 Homogeneity towards the User, QG-5; principles *virtual cohort*, *scalable* | **[One-stop shop](#one-stop-shop-for-users).** One central User Portal, catalogue, access request and [User Organisation](/glossary#user-organisation) registry, run by the [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc). National review and decisions sit behind it. | [Chapter 2](/constraints), [chapter 5](/building-blocks) |
| QG-3; principle *virtual cohort* | **[Common data and metadata models](#common-models).** Adopted by the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members), applied by every [1+MG Data Provider](/glossary#1mg-data-provider). | [Chapter 2](/constraints), [chapter 8](/concepts) |
| QG-4 Fit with national and <Acronym id="EHDS" /> infrastructures; principle *implementation freedom* | **[Interfaces first](#interfaces-first-with-a-reference-implementation).** Each component is specified by its function, interfaces and standards; the <Acronym id="GDI" /> Starter Kit and central services are the [reference implementation](/glossary#reference-implementation). | [Chapter 2](/constraints), [chapter 5](/building-blocks) |
| QG-2 Verifiable trust across the federation; principle *secure* | **[Trust through common minimum requirements](#trust-through-common-minimum-requirements),** checked by external audit of every node, and/or work towards certification. | [Chapter 2](/constraints), [chapter 8](/concepts) |
| QG-4; principle *continuous improvement* | **[Versioned rules and models](#versioned-rules-and-models).** Data models, forms and minimum requirements are inputs with versions, not code. | [Chapter 2](/constraints), [chapter 8](/concepts) |
| A [controller](/glossary#controller) for every step (governance II.1, GDPR) | **[Responsibility follows the lifecycle and the type of dataset](#responsibility-follows-the-lifecycle-and-the-type-of-dataset),** not the servers. | [Chapter 3](/context), [chapter 8](/concepts); the level at which the type of a dataset is chosen is open ([chapter 11](/risks#dataset-type-choice)) |
| The paths for [1+MG compliant](/glossary#1mg-compliant-datasets) and [1+MG cohort datasets](/glossary#1mg-cohort-datasets) need an operational [Genome EDIC](/glossary#genome-edic) | **[Build in steps](#build-in-steps),** starting with [externally governed datasets](/glossary#externally-governed-datasets), with interfaces for all three types from the first step. | [Chapter 11](/risks#genome-edic-operational) |
| QG-4; principle *EHDS-proof* | **[Designed to connect to HealthData@EU](#fit-with-the-ehds),** as an [authorised participant](/glossary#authorised-participant-in-healthdataeu), once its connection is authorised. | [Chapter 2](/constraints), [chapter 8](/concepts); how the system connects to [HealthData@EU](/glossary#healthdataeu) is open ([chapter 11](/risks#healthdata-eu-connection)) |

## Federation: the data stay where they are

Personal data stay in the countries, held by 1+MG Data Hosts in [1+MG compliant local IT infrastructure](/glossary#1mg-compliant-local-it-infrastructure) (the hosts' IT that meets the 1+MG requirements, not to be confused with 1+MG compliant datasets), and are analysed in 1+MG SPEs. The rules are in [chapter 2](/constraints).

**Why:** the governance calls federation itself "a protective measure" <GovRef id="VIII.3.4" />. It keeps each country in control of its data, and keeps copies few. It also lets the system grow: a new country or dataset joins as a node behind the same interfaces, without moving data. The EHDS states the same idea in its recitals: bringing questions to data instead of moving those data, whenever possible (recital 80) <Cite id="ehds" />. Its operative rules don't require federated computing; they rely on secure processing environments, and allow pooling in the Commission's SPE. The governance chooses federation where it can <GovRef id="VIII.3.3" />.

**What we gave up:** a permanent central copy of all data, which would make analysis across countries simpler. Instead, SPEs should allow efficient analysis across countries, ideally federated across the national SPEs, with high-performance computing where needed <GovRef id="VIII.3.3" />. For research, a [Member Country](/glossary#genome-edic-member-country) may allow temporary pooling in a certified SPE, where the purpose can't be achieved in a federated way, or would be too complicated to implement that way <GovRef id="VIII.3.4" /> <GovRef id="V.1.3" />.

:::caution[Open points]
- Who decides on pooling for 1+MG compliant datasets, and whether pooling is possible for uses other than research. See [chapter 11](/risks#pooling-decision).
- When 1+MG data may be processed in the SPE of the European Commission. See [chapter 11](/risks#commission-spe).
:::

## No download of personal data

Users analyse personal data only in a 1+MG SPE, or where applicable in the SPE of the European Commission, and can download only non-personal results <GovRef id="II.2" /> <GovRef id="VIII.2.2" />. Data and software that Users bring into an SPE pass a security review by the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) first <GovRef id="VIII.3.1" /> ([chapter 5](/building-blocks)).

The governance provides for a few other exits, each controlled and logged: temporary pooling in a certified SPE, for research and only where this is allowed <GovRef id="VIII.3.4" />; the SPE of the European Commission, where applicable <GovRef id="VIII.2.2" />; and reports of [incidental findings](/glossary#incidental-findings) to the entity mandated nationally, where the return is allowed <GovRef id="VIII.11.2" /> ([chapter 3](/context)). For research, where the purpose can't be achieved in a federated way, or would be too complicated to implement that way, a country may also allow "data streaming" <GovRef id="VIII.3.4" />, which the governance doesn't define ([chapter 11](/risks)). The legal basis for returning incidental findings is open ([chapter 11](/risks#incidental-findings)).

**Why:** it is the strongest single safeguard against misuse and re-identification, and it lets one set of SPE controls protect every dataset.

**A consequence for the roles:** because the Genome EDIC sets the rules for every 1+MG SPE, it can act there as [processor](/glossary#processor) for the User Organisation, under one data processing agreement, with the SPE providers as sub-processors <GovRef id="VIII.2.1" />. The governance chose this so that the User Organisation doesn't carry the responsibility for the federated SPE system <GovRef id="VIII.2.1" />. Whether SPE providers are also controllers for their own platform processing is open ([chapter 11](/risks#it-provider-role)); [chapter 8](/concepts) proposes the split.

## Data protection by design and by default

Every component starts from the least data and the narrowest access. The mechanisms for each GDPR principle are in [chapter 8](/concepts). The main ones:

- key-coded identifiers replace names and other direct identifiers; genomic data, which can identify a person by themselves, are stored apart from the clinical data <GovRef id="VI.4.1" />;
- [subject-level data discovery](/glossary#subject-level-data-discovery) returns counts, with safeguards built into the search engine <GovRef id="VII.2.3" />;
- the 1+MG Data Host releases only the data that the [data use agreement](/glossary#data-use-agreement) covers <GovRef id="VIII.3.3" />;
- unnecessary copies are avoided <GovRef id="VI.4.6" />;
- access is reconfirmed each year and can be paused <GovRef id="VIII.3.1" />.

**Why:** the GDPR requires it (Art. 25) <Cite id="gdpr" />, and the governance asks the Genome EDIC CC to drive tools built this way <GovRef id="V.1.2" />. The 1+MG requirements for IT infrastructure were themselves derived from a data protection by design and by default approach, with no access as the default <Cite id="b1mg-dpbdd-it" />.

## Data subjects informed through national portals

Project information is captured once, in the User Portal, and passed to central and national information portals <GovRef id="VIII.1.2" />. Data subjects are informed, set their preferences and exercise their rights at national level, ideally through an information portal <GovRef id="V.2.4" />. Where a country can't serve its data subjects, the Genome EDIC should offer its own portal, as an exception <GovRef id="V.2.2" />. The link between identity and key-coded identifier stays in the country; the interfaces to it are open ([chapter 11](/risks#identity-link-interfaces)). Users never receive contact data: invitations to studies go through the national information chain <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" />. A public register shows access requests and approvals <GovRef id="VII.5.5" />.

**Why:** the governance makes compliance with data subjects' rights part of the principle *GDPR-compliant* <GovRef id="II.2" />, and makes informing data subjects a national task <GovRef id="V.2.4" />. Keeping the identity link and the contact in the country means that, as a rule, no central service needs to know who a data subject is. See the transparency and data subject services ([chapter 5](/building-blocks)), transparency and data subjects' rights at run time ([chapter 6](/runtime)) and dataset versioning ([chapter 8](/concepts)).

## One-stop shop for Users

The Genome EDIC CC is the one-stop shop for Users, and does centrally what is more efficient there <GovRef id="I" />. It runs the 1+MG User Portal and the central data catalogue <GovRef id="VII.2.1" /> ([chapter 5](/building-blocks)), receives one access request for all the 1+MG data a project needs <GovRef id="VII.3.1" />, and registers and vets User Organisations <GovRef id="VII.1.2" />, on behalf of the [1+MG Data Holders](/glossary#1mg-data-holder) for 1+MG compliant datasets <GovRef id="VII.1.1" />. The national review and decisions sit behind it, reached through each [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp).

**Why:** without it, a User would have to register, apply and wait in each country. Central tasks are done once, however many countries join. The GDI project compared central, partly decentralised and fully decentralised access request management, and dropped the fully decentralised option, because it doesn't give Users the harmonised interface the governance requires (GDI D3.4, section 4.4) <Cite id="gdi-d3.4" />. Each country can still run a local tool behind the central one.

**What we gave up:** the central services become a point every country relies on. As a rule, they hold no data about data subjects, but the integrity of their access decisions and registrations is critical ([chapter 11](/risks#central-services-integrity)): a 1+MG Data Host releases data on the basis of the data use agreement the Genome EDIC CC issues <GovRef id="VIII.3.3" /> <GovRef id="VII.5.5" /> ([chapter 8](/concepts)).

## Common models

The Genome EDIC Assembly of Members adopts the data models, the metadata models and the <Acronym id="ELSI" /> metadata models for all countries <GovRef id="VI.1.1" />. Every 1+MG Data Provider transforms its data into them before inclusion. The models themselves are defined outside this architecture ([chapter 11](/risks#data-models)).

**Why:** a virtual cohort, where the data behave as one dataset, is only possible if every country describes and structures its data the same way <GovRef id="II.2" />. Machine-readable ELSI metadata also let the system check automatically which uses each dataset and each data subject's consent allow, so that discovery and release include only records whose data subjects allow the stated use <GovRef id="VI.1.5" /> <GovRef id="VII.2.3" />.

## Interfaces first, with a reference implementation

Each component is described first by its function, interfaces and standards: that is what Member Countries must meet to work together. Chapter 5 follows this for every building block. Its reference implementation is then named: the GDI Starter Kit component for national nodes, or the GDI central service for the Genome EDIC <Cite id="gdi-starter-kit" />. A Member Country may use other tools that meet the same interfaces. Planning a national node on the Starter Kit alone is a risk ([chapter 11](/risks)).

**Why:** the governance gives each country freedom in how it fits the system into its national infrastructure <GovRef id="II.2" />, and one organisation may hold several roles <GovRef id="III" />. Specifying products would take that freedom away; specifying nothing would break the federation. The governance doesn't prescribe how components are specified; interfaces first is the architecture's way of applying the principle *implementation freedom*. HealthData@EU works the same way: national contact points and authorised participants must meet common requirements and technical specifications (EHDS Art. 75(6); the draft implementing act under Art. 75(12) <Cite id="hdeu-ia-draft" />), and TEHDAS2 recommends that any conforming solution may be deployed <Cite id="tehdas2-d7.3" />.

## Trust through common minimum requirements

Every node of the federation meets the same minimum requirements, which the Genome EDIC Assembly of Members sets <GovRef id="I" />. The Genome EDIC CC turns the policies of the Assembly of Members into minimum requirements for audit and certification <GovRef id="V.1.2" />. Each 1+MG IT infrastructure provider is audited by an external body against them, and/or works towards certification; an SPE that pools data from other Member Countries must be certified <GovRef id="V.1.2" /> <GovRef id="V.1.3" />. How 1+MG IT infrastructure providers are accredited is still to be defined ([chapter 11](/risks#accreditation)).

**Why:** the nodes are run by different organisations in different countries. Users, 1+MG Data Holders and other nodes can only rely on a node they don't run if it is checked against the same rules. Audit doesn't replace checks at run time: every crossing of a [trust boundary](/glossary#trust-boundary) between nodes run by different organisations is still authenticated and encrypted ([chapter 3](/context), [chapter 8](/concepts)); what each crossing requires is open ([chapter 11](/risks#trust-boundary-requirements)).

## Versioned rules and models

Data models, metadata models, access request forms and minimum requirements will change. Components treat them as inputs with a version, so that they can be updated without rebuilding the software, and each part of the system says which version it follows. Datasets are versioned too, so that each User knows which version they work with ([chapter 8](/concepts)).

**Why:** the governance expects Member Countries to keep defining the scope, conditions and requirements together <GovRef id="II.2" />, and leaves the technical requirements to committees and working groups <GovRef id="II.1" />. A design that builds one version in would have to be rebuilt each time. The governance doesn't prescribe how to follow its changes; this is the architecture's way of applying the principle *continuous improvement*.

## Responsibility follows the lifecycle and the type of dataset

The three [responsible parties](/glossary#responsible-party) (the Genome EDIC, the Genome EDIC Member Country and the User Organisation) are defined by responsibility, not by where servers run ([chapter 3](/context)). Each phase of the lifecycle has its own controller or controllers, with its own legal basis <GovRef id="II.1" />. The type of each dataset decides who takes the access decision: a 1+MG Data Holder in the country, or the Genome EDIC. The system supports all three types of dataset ([chapter 8](/concepts)), and each Member Country chooses between the two 1+MG types for its datasets; the level of the choice is still open ([chapter 11](/risks#dataset-type-choice)).

**Why:** responsibility in the Genome EDIC doesn't follow the system boundary. For 1+MG cohort datasets, for example, the Genome EDIC decides on access, but the data stay with a 1+MG Data Host in the country. Designing by responsibility makes every processing step traceable to a controller ([chapter 8](/concepts)).

## Build in steps

The system starts with externally governed datasets, and adds 1+MG compliant and 1+MG cohort datasets once the Genome EDIC is operational. Every catalogue entry states its type from the first step, so that each step adds a way to access data, while Users keep finding all datasets in one catalogue.

In the first step, the datasets follow their own governance, not the 1+MG Data Governance. The catalogue labels them as external <GovRef id="VII.2.1" />, and the 1+MG safeguards for purposes and for informing data subjects apply from the second step. On what basis a User gets a 1+MG SPE for a project that uses only these datasets is open ([chapter 11](/risks#external-only-projects)). Who sets and checks their quality and ELSI inclusion criteria is open ([chapter 11](/risks#external-inclusion-criteria)).

Each Genome EDIC Member Country may also start by offering only externally governed datasets, until it is ready to offer 1+MG compliant or 1+MG cohort datasets. The governance introduced the listing of such datasets because, in a country, data providers may not be willing or able to follow the 1+MG Data Governance, and no 1+MG Data Holder may be available to take over the responsibility <GovRef id="VII.2.1" />. 1+MG compliant and 1+MG cohort data come only from Genome EDIC Member Countries, and 1+MG Data Providers must be based in one <GovRef id="II.4" /> <GovRef id="III" />. Data from other countries can only be listed as externally governed; whether they can ever follow the 1+MG paths is open ([chapter 11](/risks#non-member-country-data)).

**Why:** the paths for 1+MG compliant and 1+MG cohort datasets both need an operational Genome EDIC. Building in steps gives access to some data before then, and keeps the later steps compatible.

:::caution[Open point]
Until the Genome EDIC is operational, who runs the central services, and who is controller and processor for them, is not decided. See [chapter 11](/risks#genome-edic-operational).
:::

:::caution[Risk]
GDI may end before the Genome EDIC is operational. See [chapter 11](/risks#gdi-end-gap).
:::

## Fit with the EHDS

The system is designed so that the Genome EDIC can become an authorised participant in HealthData@EU (EHDS Art. 75(4)) <Cite id="ehds" />: its metadata can be integrated into the EU dataset catalogue <GovRef id="VI.1.1" />, its access request form integrates into the EHDS form <GovRef id="VII.3.1" />, and its SPEs should meet the EHDS requirements, so that they can also serve [health data access bodies](/glossary#health-data-access-body) <GovRef id="VIII.3.3" />. The HealthData@EU requirements bind the Genome EDIC only if it chooses to become an authorised participant. It must then acquire the technical capability to connect and take part, and meet the requirements and technical specifications (EHDS Art. 75(6); [chapter 2](/constraints)). Under the implementing act of Art. 75(12)(b), still a draft, it would have to apply to the Commission, pass a compliance check by the Commission, and have its connection authorised by the HealthData@EU steering group <Cite id="hdeu-ia-draft" /> ([chapter 11](/risks#healthdata-eu-act)). Separately, the EHDS applies to 1+MG Data Providers and 1+MG Data Holders that are [health data holders](/glossary#health-data-holder) in any case, from 26 March 2029 (genomic data from 26 March 2031).

The Genome EDIC is not a health data access body. It issues data use agreements, not [data permits](/glossary#data-permit), and its rules can be stricter than the EHDS where 1+MG needs it ([chapter 2](/constraints)).

**Why:** fitting the EHDS from the start avoids building formats and interfaces that only work inside 1+MG <GovRef id="II.2" />. Waiting for the final EHDS rules before designing would leave the system without an architecture until the main implementing acts are adopted. They are due by 26 March 2027, and apply from 26 March 2029 (EHDS Art. 70, 73(5), 75(12), 105) <Cite id="ehds" /> ([chapter 2](/constraints)).
