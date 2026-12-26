---
title: "Quality scenarios"
sidebar_position: 3
slug: /appendix/quality-scenarios
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Jonas Hagberg (SU)", "Alexandru Mahmoud (UL)", "Kjell Petersen (UiB, specialist)"]
status: draft
wave: 2
audience: [policy, security, implementer]
governance_refs: []
open_points: [quality-targets, healthdata-eu-act]
last_reviewed:
---

<InShort>

- This page lists every quality scenario of the Genome EDIC system. A scenario describes one situation, what the system must do, and how a test or an audit checks it.
- The scenarios are grouped under the five quality goals, the most important goal first. Scenarios on other topics come last.
- Chapter 10 gives the overview: what the scenarios of each goal test, where their targets come from, and a selection of scenarios, with the same identifiers and text.

</InShort>

## How to read this page

This is the complete list of the scenarios that test the [Genome EDIC system](/glossary#genome-edic-system). [Chapter 10](/quality) says what the scenarios of each goal test, and why they are written as tests.

**Finding a scenario.** Search this page for a number or a word, such as *objection* or *credentials*. The scenarios are grouped by quality goal, QG-1 to QG-5, which [chapter 1](/introduction) describes. Scenarios for qualities that matter but are not top goals come last, under *Other qualities*. Each table holds the scenarios for one quality, for example *Security: confidentiality*. Chapter 10 shows all qualities in a tree, with links to their scenarios.

**Columns.** They follow arc42, a template for describing software architecture <Cite id="arc42" />.

- **Scenario:** a short title, and its priority: high, medium or low. Compare priorities only within one goal.
- **Source:** who or what starts the situation, for example a [User](/glossary#user), the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc), a [1+MG Data Host](/glossary#1mg-data-host), an attacker or a failing component. This is not the source of a figure: that is under *Measure*.
- **Stimulus:** what happens, for example a request, a change, an attack or a fault.
- **Environment:** the state of the system at that moment, for example normal operation, peak load, degraded operation or a test environment.
- **Response:** what the system does.
- **Measure:** how a test or an audit checks the response. After it comes its *basis*: where the figure comes from, or why no figure is set yet. Then come the *assumptions* that the scenario rests on, if any.

**Figures.** A figure in a measure has one of three origins:

- A source sets it, for example the 12 working days for objections in [QS-32](#qs-32). The basis names the source.
- It follows from a rule: "never" becomes 0, and "always" becomes 100 %. This is also the reason where the basis doesn't explain a 0 or a 100 %.
- It rests on an assumption, where no source gives a figure. The figure then implements the section of the governance, or the article of the law, that the basis names. The appendix page [Open questions and assumptions](/appendix/open-questions) lists these assumptions, so that they can be reviewed.

**References.** <Acronym id="DG" /> stands for the 1+MG Data Governance, not for a Directorate-General: *DG VII.1.3* is its section VII.1.3. Codes such as *OPR-7* are the numbers of items in the source named next to them. Some sources are deliverables of projects, such as B1MG+, GDI and TEHDAS2: what a basis takes from them is a proposal or guidance. It is not binding, and the Genome EDIC has not adopted it.

**Targets.** *Target to be agreed* means that the measure is not complete yet. It names what is missing: a figure, a list, a method, or who does the check. How the targets will be set is an open question.

**Drafts.** Some scenarios rest on Commission implementing acts that are still drafts, not law, and may change. Their basis says so: search this page for *draft* to find them.

**Identifiers.** The numbers don't run in sequence on this page, because the scenarios are grouped by goal and quality. The numbers of removed scenarios are never used again: see [Retired scenarios](#retired-scenarios).

## QG-1 Protection of data subjects, by design and by default {#qg-1}

<QualityScenarios goal="QG-1" />

## QG-2 Verifiable trust across the federation {#qg-2}

<QualityScenarios goal="QG-2" />

## QG-3 Homogeneity towards the User {#qg-3}

<QualityScenarios goal="QG-3" />

## QG-4 Fits national and EHDS infrastructures, and follows changing rules {#qg-4}

<QualityScenarios goal="QG-4" />

## QG-5 Scalability: grow without redesign {#qg-5}

<QualityScenarios goal="QG-5" />

## Other qualities

<QualityScenarios goal="other" />

## Retired scenarios

These scenario numbers are no longer used, and are never given to a new scenario.

<RetiredScenarios />
