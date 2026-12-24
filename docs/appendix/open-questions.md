---
title: "Open questions"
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
import Dependencies from '@site/src/data/open-questions.dependencies.mdx';

<InShort>

- This page lists what is still open: points the governance itself leaves open, questions it doesn't answer, and outside work the architecture depends on.
- Each entry says what is open, why it matters, where it is tracked, and which pages it could affect.
- Risks and technical debt are in chapter 11.

</InShort>

The box at the top of every page shows the open questions that could affect it. When a question is settled, its entry is removed, and the pages it could affect are updated. What could go wrong, and what must be paid back later, is in [chapter 11](/risks).

## Open in the governance {#open-in-the-governance}

The governance is a "living document" <Cite id="dg" />. In these sections, it says itself that a point is still to be defined, discussed or clarified.

<OpenInTheGovernance />

## Open in the architecture {#open-in-the-architecture}

The governance doesn't answer these questions, but the architecture needs an answer.

<OpenInTheArchitecture />

## Dependencies {#dependencies}

Work outside this architecture that it depends on.

<Dependencies />
