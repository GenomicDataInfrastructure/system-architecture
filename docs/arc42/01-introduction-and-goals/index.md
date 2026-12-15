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
governance_refs: ["II.2", "II.3", "III", "V.1.2", "V.2.4", "VII.3.1", "VII.5.2", "VII.5.4", "VII.5.5", "VIII.1.2", "VIII.5.1", "VIII.5.3"]
open_points: [genome-edic-operational, gdi-end-gap]
last_reviewed:
---

<InShort>

- The Genome EDIC system lets authorised Users across Europe find and analyse genomic and health data from many countries as if they were one dataset. The data stay in the countries, and Users can download only results that are no longer about individual people.
- It serves four types of use only: research, policy development, quality management in healthcare, and healthcare reuse.

</InShort>

## What the system is for

The [Genome EDIC](/glossary#genome-edic) is a European Digital Infrastructure Consortium (<Acronym id="EDIC" />): a legal entity, set up by a Commission implementing decision, that runs the infrastructure of the 1+ Million Genomes initiative (<Acronym id="1+MG" />) <GovRef id="III" />. It operates a secure data infrastructure for cross-border access to genomic and related health data for secondary use <GovRef id="II.3" />. The system this documentation describes lets [Users](/glossary#user) find these data across many countries, request access to them through one procedure, and analyse them in secure processing environments (<Acronym id="SPE">SPEs</Acronym>), without the data leaving the countries. Its main outcome: researchers and innovators, healthcare providers and policymakers get access to sufficient, high-quality data, which advances personalised medicine <GovRef id="II.3" />.

Its business goals, the long-term outcomes it must achieve, come from the 1+MG Data Governance <Cite id="dg" />:

- **Efficient access to genomic and health data across borders.** Researchers and innovators, healthcare providers and policymakers can find and use sufficient, high-quality genomic and related health data from many countries, through procedures that work efficiently <GovRef id="II.3" /> <GovRef id="VII.5.2" />.
- **Personalised medicine, and innovation in prevention and healthcare.** All four types of use (below) serve this aim <GovRef id="II.3" />.
- **Trust of data subjects and the public.** The people the data are about, the [data subjects](/glossary#data-subject), are told how their data are used and can exercise their rights, ideally through a portal in their own country <GovRef id="V.2.4" />. Their consent and objections decide what Users can find and receive, and the public can see which projects were approved and what they found <GovRef id="II.2" /> <GovRef id="VIII.1.2" />.
- **Ready for the European Health Data Space (<Acronym id="EHDS" />).** The [Genome EDIC CC](/glossary#genome-edic-central-coordination-genome-edic-cc) considers the requirements for the Genome EDIC and its national entities to take part in the EHDS <GovRef id="V.1.2" />.

How the system must reach these goals is set by the governance principles described in [chapter 2](/constraints), and by the quality goals described in [section 1.2](/introduction/quality-goals).

## Three types of dataset

The governance knows three types of dataset ([chapter 8](/concepts)), and the type decides who takes the access decision <GovRef id="III" />:

- for **[1+MG compliant datasets](/glossary#1mg-compliant-datasets)**, a [1+MG Data Holder](/glossary#1mg-data-holder) in the country decides <GovRef id="VII.5.4" />;
- for **[1+MG cohort datasets](/glossary#1mg-cohort-datasets)**, the Genome EDIC CC decides, and the Genome EDIC is [controller](/glossary#controller) <GovRef id="VII.5.5" /> <GovRef id="III" />;
- **[externally governed datasets](/glossary#externally-governed-datasets)** can be found in the catalogue, but access follows the dataset's own rules, not the 1+MG Data Governance <GovRef id="VII.3.1" />.

Access to 1+MG compliant and 1+MG cohort datasets needs an operational Genome EDIC; until then, the system offers only externally governed datasets ([chapter 11](/risks#genome-edic-operational)). The Genomic Data Infrastructure (<Acronym id="GDI" />) project, which builds the first version of the system, ends in March 2027 <Cite id="gdi-d4.4" />, possibly before the Genome EDIC is operational.

## Four types of use

The system gives access to data only for these four types of secondary use <GovRef id="II.3" />. The governance marks the rules that apply to only some of them, and [1.1](/introduction/requirements) lists the requirements that differ.

| Type of use | What it is for |
|---|---|
| [Research](/glossary#research) | Better understanding of diseases, or new products, to improve prevention, diagnosis and treatment. Includes recruiting participants into clinical studies. |
| [Policy development](/glossary#policy-development) | Information that helps public authorities improve the health system. The governance expects it to be limited to statistics; more complex processing, such as training a model, falls under research. |
| [Quality management in healthcare](/glossary#quality-management-in-healthcare) (<Acronym id="QM" />) | A healthcare provider compares its outcomes with those of others, to improve its care for groups of patients, not for an individual patient <GovRef id="II.3" />. |
| [Healthcare reuse](/glossary#healthcare-reuse) | A healthcare professional compares a current patient with similar patients, to find evidence on how to treat them. Can include individual records and, where the patient consented and the treating healthcare professional agrees, questions to that professional, without learning who the professional or the patient is. Users never contact patients <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.3" />. |

## Pages in this chapter

- [1.1 Requirements overview](/introduction/requirements): what the system must do in each phase of the lifecycle, and what differs per type of use and type of dataset.
- [1.2 Quality goals](/introduction/quality-goals): the four quality goals that matter most, and how they trace back to the governance principles.
- [1.3 Stakeholders](/introduction/stakeholders): who has a stake in the architecture, and what each expects from it and from its documentation.
