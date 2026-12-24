---
title: "3. Context and scope"
sidebar_label: "3. Context and scope"
sidebar_position: 3
slug: /context
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Dylan Spalding (CSC)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["III", "VII.5.4", "VII.5.5"]
last_reviewed:
---

<InShort>

- The Genome EDIC system is the services that the Genome EDIC and the Genome EDIC Member Countries run, and the organisations that run those services or take decisions in them, such as the 1+MG National Coordination Points (1+MG NCPs) and the 1+MG Data Holders that decide on access.
- Outside it are, among others, Users and their organisations, data subjects, the systems that supply the data, and the European network HealthData@EU.
- Responsibility doesn't stop at the system boundary: a User Organisation, for example, is responsible for what its Users do, but is outside the system. 3.1 describes the three responsible parties next to the boundary.

</InShort>

## Inside and outside

Inside the [Genome EDIC system](/glossary#genome-edic-system) are the services of the Genome EDIC and of the Genome EDIC Member Countries, and the organisations that run those services or take decisions in them. For example, the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) is responsible for the central services and is the one-stop shop for Users, the [1+MG NCPs](/glossary#1mg-national-coordination-point-1mg-ncp) coordinate the actors in each country, [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) run the IT at central, national and local level, and the [1+MG Data Holders](/glossary#1mg-data-holder) decide on access to [1+MG compliant datasets](/glossary#1mg-compliant-datasets) <GovRef id="III" />.

Outside are the people, organisations and systems it deals with. Among them are [User Organisations](/glossary#user-organisation) and their [Users](/glossary#user), and [data subjects](/glossary#data-subject). The [1+MG Data Providers](/glossary#1mg-data-provider) take part in the framework, but the source systems their data come from are outside. So is [HealthData@EU](/glossary#healthdataeu), the cross-border infrastructure of the European Health Data Space (<Acronym id="EHDS" />) for secondary use of health data (EHDS Art. 75(3)) <Cite id="ehds" />. [3.1 Business context](/context/business) draws the boundary and lists the stakeholders and external systems that exchange information with the system. The laws and rules that limit the system are in [chapter 2](/constraints).

arc42, the documentation template this architecture follows, describes the context as business context (what each stakeholder or external system exchanges with the system) and, where needed, as technical context (through which channels) <Cite id="arc42" />. 3.1 also names the three [responsible parties](/glossary#responsible-party): the Genome EDIC, the Genome EDIC Member Country and the User Organisation. Being responsible for a part of the system is not the same as being inside it.

## Pages in this chapter

- [3.1 Business context](/context/business): what is inside the system and what is outside, and what each stakeholder or external system sends to it and receives from it.
- [3.2 Technical context](/context/technical): which channel, protocol and standard each exchange of 3.1 uses (page still to be written).

Who is responsible for what, which actor belongs to which responsible party, and who takes the access decision for each type of dataset (for example, a 1+MG Data Holder in the country, or the [Genome EDIC](/glossary#genome-edic)) <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" /> are in 3.1, [Responsible parties and the system boundary](/context/business#responsible-parties-and-the-system-boundary).

## How to read chapters 5 to 7

These chapters are still to be written. They will be ordered like this:

- [Chapter 5](/building-blocks) has one section per responsible party: [5.1 Genome EDIC](/building-blocks/genome-edic), [5.2 Genome EDIC Member Country](/building-blocks/member-country) and [5.3 User Organisation](/building-blocks/user-organisation).
- [Chapter 6](/runtime) shows how the building blocks work together along the data lifecycle.
- [Chapter 7](/deployment) is ordered by the levels of the governance, where each part runs: [central](/deployment/central), [national](/deployment/national) and [local](/deployment/local). A responsible party is not a level: a Member Country, for example, runs parts at national and at local level.
