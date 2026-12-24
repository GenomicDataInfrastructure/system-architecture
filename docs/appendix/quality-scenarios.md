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
- The scenarios are grouped by the quality goal they test, in the order of the goals, and then by quality. Scenarios for qualities that are not top goals come last.
- Chapter 10 gives the overview: what the scenarios of each goal test, where their targets come from, and a selection of scenarios, with the same identifiers and text.

</InShort>

## How to read this page

Each scenario describes one situation and the response we expect. [Chapter 10](/quality) says what the scenarios of each goal test, which kinds of scenario we use, and why they are written as tests.

**Headings.** The scenarios are grouped by the quality goal they test, QG-1 to QG-5, in order of priority. [Chapter 1](/introduction) describes the goals. Scenarios for qualities that matter but are not top goals are under *Other qualities*. Under each heading, each table holds the scenarios for one quality, for example *Security: confidentiality*.

**Identifiers.** Each scenario has an ID, QS-1, QS-2 and so on, numbered in order. An ID is never reused. When a scenario is removed, its number is retired, and a new scenario takes the next free number. The retired numbers are listed under [Retired scenarios](#retired-scenarios), with what became of each.

**Columns.** The columns follow the parts of a quality scenario in arc42, and keep its names *Source* and *Stimulus* <Cite id="arc42" />.

- **Scenario:** a short title, and its priority: high, medium or low. The priority ranks scenarios within a goal. It doesn't change the order of the goals.
- **Source:** who or what starts the situation, for example a [User](/glossary#user), a [1+MG Data Host](/glossary#1mg-data-host), an attacker or a failing component. This is not the source of a figure: that is under *Measure*.
- **Stimulus:** the event: a request, a change, an attack or a fault.
- **Environment:** the state of the system at that moment, for example normal operation, peak load, degraded operation or a test environment.
- **Response:** what the system does.
- **Measure:** how a test or an audit checks the response, and its basis: the source that sets the figure, or why no figure is set yet.

**Targets.** Where a source sets a figure, the measure uses it. Where no source sets one, the measure says *Target to be agreed* ([chapter 11](/risks#quality-targets)). Some scenarios rest on Commission implementing acts that are still drafts, not law. These scenarios say so ([chapter 11](/risks#healthdata-eu-act)).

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
