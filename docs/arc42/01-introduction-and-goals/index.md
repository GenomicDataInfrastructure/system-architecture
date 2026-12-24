---
title: "1. Introduction and goals"
sidebar_label: "1. Introduction and goals"
sidebar_position: 1
slug: /introduction
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Rob Hooft (Health-RI)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.2", "II.3", "III", "V.1.2", "V.1.3", "V.2.4", "VII.3.1", "VII.3.4", "VII.4.3", "VII.5.1", "VII.5.2", "VII.5.4", "VII.5.5", "VIII.1.2", "VIII.3.4", "VIII.4.1", "VIII.5.1"]
open_points: [genome-edic-operational, pooling-decision]
last_reviewed:
---

<InShort>

- The Genome EDIC system lets authorised Users across Europe find genomic and health data from many countries, and analyse them, as far as possible, as if they were one dataset. As a rule, the data stay in the country they come from. Users can download only non-personal results.
- It serves the four types of use that the governance allows: research, policy development, quality management in healthcare, and healthcare reuse.
- Its goals are efficient access to data across borders, personalised medicine, the trust of the public and of the people the data are about, and readiness for the European Health Data Space.

</InShort>

## What the system is for

The [Genome EDIC](/glossary#genome-edic) is a European Digital Infrastructure Consortium (<Acronym id="EDIC" />) <Cite id="dddp" />: a legal entity, set up by a Commission implementing decision, that runs the infrastructure of the 1+ Million Genomes initiative (<Acronym id="1+MG" />) <GovRef id="III" />. It operates a secure data infrastructure for cross-border access to genomic and related health data for secondary use <GovRef id="II.3" />.

The Genome EDIC and its [Member Countries](/glossary#genome-edic-member-country) run the [Genome EDIC system](/glossary#genome-edic-system), which this documentation describes. The system lets [Users](/glossary#user) find these data across many countries, request all the 1+MG data a project needs with one access request <GovRef id="VII.3.1" />, and analyse them in [secure processing environments](/glossary#secure-processing-environment-spe) (<Acronym id="SPE">SPEs</Acronym>). Users can download only non-personal results <GovRef id="II.2" />. As a rule, the data stay in the country they come from <GovRef id="I" />; for [research](/glossary#research), that country may allow them to be streamed, or [pooled](/glossary#pooling) for a time in a certified SPE <GovRef id="V.1.3" /> <GovRef id="VIII.3.4" />.

The main outcome: researchers and innovators, healthcare providers and policymakers get access to sufficient, high-quality data, which advances personalised medicine <GovRef id="II.3" />.

The business goals of the system, the long-term outcomes it must achieve, come from the 1+MG Data Governance <Cite id="dg" />:

- **Efficient access to genomic and health data across borders.** Users get access to sufficient, high-quality data from many countries, through procedures that work efficiently <GovRef id="II.3" /> <GovRef id="VII.5.2" />.
- **Personalised medicine, and innovation in prevention and healthcare.** All four types of use (below) advance personalised medicine. By fostering innovation in prevention and healthcare, the 1+MG initiative also aims at European competitiveness <GovRef id="II.3" />.
- **Trust of data subjects and the public.** The people the data are about, the [data subjects](/glossary#data-subject), trust how their data are managed <GovRef id="VII.5.1" />: they know how their data are used, and they can exercise their rights <GovRef id="V.2.4" />. The public trusts the system, because it can see which access requests were approved <GovRef id="VII.5.5" />, and what the projects found <GovRef id="VIII.1.2" />.
- **Ready for the European Health Data Space (<Acronym id="EHDS" />).** The system fits into the EHDS <GovRef id="II.2" />, so that the Genome EDIC and its [national entities](/glossary#genome-edic-national-entities) can take part in it <GovRef id="V.1.2" />. It also offers its Users what the EHDS alone can't <GovRef id="II.2" />.

How the system must reach these goals is set by the governance principles described in [chapter 2](/constraints), and by the quality goals described in [section 1.2](/introduction/quality-goals).

## Three types of dataset

There are three types of dataset ([chapter 8](/concepts)). Who takes the access decision, and who is [controller](/glossary#controller) for the disclosure, depends on the type of dataset <GovRef id="III" />:

- for **[1+MG compliant datasets](/glossary#1mg-compliant-datasets)**, a [1+MG Data Holder](/glossary#1mg-data-holder) in the Member Country decides, as controller <GovRef id="VII.5.4" />;
- for **[1+MG cohort datasets](/glossary#1mg-cohort-datasets)**, the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) decides, and the Genome EDIC is controller <GovRef id="VII.5.5" /> <GovRef id="III" />;
- **[externally governed datasets](/glossary#externally-governed-datasets)** can be found in the catalogue, but access follows the dataset's own rules, not the 1+MG Data Governance: the data provider decides, or a [health data access body](/glossary#health-data-access-body) under the EHDS <GovRef id="VII.3.1" />.

Access to 1+MG compliant and 1+MG cohort datasets needs an operational Genome EDIC.

## Four types of use

The governance allows four types of secondary use, and the system serves all of them <GovRef id="II.3" />. Not every requirement applies to all four: [1.1](/introduction/requirements) says which types of use each of its requirements applies to.

| Type of use | What it is for |
|---|---|
| [Research](/glossary#research) | Better understanding of diseases, or new products, to improve prevention, diagnosis and treatment. Includes recruiting participants into clinical studies <GovRef id="II.3" />. |
| [Policy development](/glossary#policy-development) | Information that helps public authorities improve the health system. The processing is expected to be limited to statistics. A project that needs more, such as training a model, follows the rules for research <GovRef id="II.3" />. |
| [Quality management in healthcare](/glossary#quality-management-in-healthcare) (<Acronym id="QM" />) | A healthcare provider compares its outcomes with those of others, to improve its care for groups of patients, not for an individual patient <GovRef id="II.3" />. |
| [Healthcare reuse](/glossary#healthcare-reuse) | A healthcare professional (the User) compares a current patient with similar patients in the data, to find evidence for the care of the current patient <GovRef id="II.3" />. If statistics are not enough, the User can ask to see individual records, de-identified as much as possible, and then to put questions to the healthcare professional who treats a similar patient <GovRef id="VII.3.4" />. Both need the approval of the [1+MG Data Access Committee (1+MG DAC)](/glossary#1mg-dac). Questions also need the consent of that patient and the agreement of that professional <GovRef id="VIII.5.1" />. The User never learns who they are <GovRef id="VIII.4.1" />. |

Healthcare reuse follows a shorter procedure: each request is reviewed, but needs no formal access decision <GovRef id="VII.4.3" /> <GovRef id="VII.5.4" />. [1.1](/introduction/requirements) describes it. For now, the governance foresees healthcare reuse only for Users in Genome EDIC Member Countries <GovRef id="VII.4.3" />.

In all four types of use, Users never contact data subjects directly <GovRef id="VIII.5.1" />.

## Pages in this chapter

- [1.1 Requirements overview](/introduction/requirements): the most important requirements on the system, for each phase of the data lifecycle and from the EHDS, with the types of use they apply to. The complete list is in the [appendix](/appendix/requirements).
- [1.2 Quality goals](/introduction/quality-goals): the quality goals that matter most, and how they trace back to the governance principles.
- [1.3 Stakeholders](/introduction/stakeholders): who has a stake in the architecture, and what each expects from it and from its documentation.
