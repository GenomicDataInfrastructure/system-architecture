---
title: "Open questions and assumptions"
sidebar_position: 4
slug: /appendix/open-questions
owner: "Bruno Pacheco (LNDS)"
reviewers: []
status: draft
wave: 6
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: []
last_reviewed:
---

import OpenInTheGovernance from '@site/src/data/open-questions.governance.mdx';
import OpenInTheArchitecture from '@site/src/data/open-questions.architecture.mdx';
import Assumptions from '@site/src/data/assumptions.mdx';
import Dependencies from '@site/src/data/open-questions.dependencies.mdx';

<InShort>

- This page lists what is still open: points the governance itself leaves open, questions it doesn't answer, and outside work the architecture depends on. It also lists the assumptions: rules that the system needs, where the governance gives only the aim, or says "should".
- Each open question says what is open, why it matters, where it is tracked, and which pages it could affect. Each assumption says what is assumed, what the sources say, what depends on it, and who confirms it.

</InShort>

The box at the top of every page shows the open questions, the assumptions and the risks that could affect it. When a question is settled, its entry is removed, and the pages it could affect are updated. Risks and technical debt are in [chapter 11](/risks). Numbers such as REQ-GN-46 and QS-51 stand for a row on the appendix pages [Requirements](/appendix/requirements) and [Quality scenarios](/appendix/quality-scenarios).

## Open in the governance {#open-in-the-governance}

The governance is a "living document" <Cite id="dg" />. In these sections, it says itself that a point is still to be defined, discussed or clarified.

<OpenInTheGovernance />

## Open in the architecture {#open-in-the-architecture}

The governance doesn't answer these questions, but the architecture needs an answer.

<OpenInTheArchitecture />

## Assumptions {#assumptions}

The architecture implements the governance and the law. In some places these give only an aim, or say "should", and the system needs a rule that can be built and tested. There, a rule that serves the aim is assumed. It is not part of the governance: the body or the experts named in its entry have to confirm it. Until then, the pages use it like any other rule. Where a rule differs from the words of the governance, its entry says so. The requirements and the quality scenarios that rest on an assumption name it. Figures that the governance and the law leave open are not in this list: they are the *proposed targets* of the [quality scenarios](/appendix/quality-scenarios). Only the pass marks of 0 and 100 %, and the rule that a component supports two versions, are in it.

The assumptions stand together, so that they can be reviewed together. An assumption that only fills the gap until an open question is settled stands with that question, in the other three sections, and needs the same review. When an assumption is confirmed, its entry is removed. When it is not, the pages and the rows that depend on it change.

<Assumptions />

## Dependencies {#dependencies}

Work outside this architecture that it depends on.

<Dependencies />
