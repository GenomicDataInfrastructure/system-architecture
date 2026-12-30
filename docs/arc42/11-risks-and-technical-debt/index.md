---
title: "11. Risks and technical debt"
sidebar_label: "11. Risks and technical debt"
sidebar_position: 11
slug: /risks
owner: "Bruno Pacheco (LNDS)"
reviewers: []
status: placeholder
wave: 6
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: []
last_reviewed:
---

import Risks from '@site/src/data/risks.mdx';
import TechnicalDebt from '@site/src/data/technical-debt.mdx';
import ForwardQuestions from '@site/src/components/ForwardQuestions';

<InShort>

- This page records the risks and the technical debt of the architecture: what could go wrong, and what must be paid back later.
- What is still open is on its own page in the appendix, *Open questions and assumptions*.
- Risks and technical debt are added as they are found. This page is completed in writing wave 6.

</InShort>

<ForwardQuestions />

## Risks {#risks}

A risk is something that could go wrong and harm the system or its users: for example, a Member Country not ready in time. Each risk gets an entry here, in the format of the [page recipe](/handbook/recipes#risks-and-technical-debt), highest priority first: by impact, then by probability.

<Risks />

## Technical debt {#technical-debt}

Technical debt is a shortcut taken on purpose, which must be paid back later: for example, a temporary manual step where the target design is automated. Each piece of debt gets an entry here, in the format of the [page recipe](/handbook/recipes#risks-and-technical-debt).

<TechnicalDebt />

:::note[To be completed in wave 6]
The owner of this page reviews the risks and technical debt in writing wave 6, and adds national readiness and the risks of the [dependencies](/appendix/open-questions#dependencies). Sources to start from: <Cite id="gdi-d3.4" />.
:::

## Open questions {#open-points}

The appendix page [Open questions and assumptions](/appendix/open-questions) lists what is still open: points the governance itself leaves open, questions it doesn't answer, and outside work the architecture depends on. It also lists the assumptions.
