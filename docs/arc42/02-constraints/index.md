---
title: "2. Constraints"
sidebar_label: "2. Constraints"
sidebar_position: 2
slug: /constraints
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Iulia Maria Sabau (ICDG)", "Dylan Spalding (CSC)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["II.2", "III"]
last_reviewed:
---

<InShort>

- Constraints are what limits the freedom of the design: laws, the rules of the 1+MG Data Governance, how the countries and the Genome EDIC are organised, and technical requirements.
- Each constraint comes with its source and with what it means for the architecture. The 1+MG Data Governance rests on eight principles; a table shows where the rules of each one stand.
- Many constraints differ per country. Some are not final: several implementing acts of the European Health Data Space are still drafts, and the governance leaves some points open.

</InShort>

## Pages in this chapter

- [2.1 Legal and regulatory constraints](/constraints/legal): which laws apply or may apply, such as the <Acronym id="GDPR" />, the <Acronym id="EHDS" /> and the NIS2 Directive on cybersecurity, and what each requires from the design.
- [2.2 Organisational constraints](/constraints/organisational): what each [Genome EDIC Member Country](/glossary#genome-edic-member-country) must put in place, what must be in place before data are included, who decides what, the duties during access and use, which uses, countries and data the system serves, and the audit, certification and accreditation of [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider).
- [2.3 Technical constraints](/constraints/technical): where data are held and analysed, the common models, catalogue and form, the fit with the EHDS, security measures, reproducibility, and standards.
- [Legal and organisational analysis](/appendix/legal-and-organisational-analysis), in the appendix: the longer analysis behind 2.1 and 2.2. The pages of this chapter can be used without it.

The organisations and roles that the constraints name, such as [1+MG Data Provider](/glossary#1mg-data-provider) and [health data access body](/glossary#health-data-access-body), are defined in the [glossary](/glossary). Who is responsible for what, and what is inside and outside the system, is in [chapter 3](/context).

## The principles of the governance {#principles}

The <Acronym id="1+MG" /> Data Governance <Cite id="dg" /> rests on eight principles, in three groups <GovRef id="II.2" />. It is not law: its rules apply once the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts them <GovRef id="III" />. The table says what each principle asks, and where the rules that follow from it stand. How well the system must meet them is in [chapter 1](/introduction) and [chapter 10](/quality).

| Principle | What it asks | Where its rules are |
|---|---|---|
| **Compliant** | | |
| GDPR-compliant | Data protection by design and by default, recognised ethical standards, and support for [data subjects](/glossary#data-subject)' rights. | [GDPR](/constraints/legal#gdpr); [tools for data subjects](/constraints/organisational#member-country); [before data are included](/constraints/organisational#before-inclusion); [who decides what](/constraints/organisational#who-decides-what); [access and use](/constraints/organisational#access-and-use); [types of use, and who counts as identifiable](/constraints/organisational#membership-and-scope) |
| Secure | IT infrastructure and processes that are vetted for security, so that the countries can form one coherent federation. | [Audit, certification and accreditation](/constraints/organisational#audit-certification-accreditation); [security measures](/constraints/technical#security); [suspected breaches](/constraints/organisational#access-and-use) |
| EHDS-proof | A system that can be integrated seamlessly into the EHDS, and adds functions that the EHDS alone can't provide. | [Fit with the EHDS](/constraints/technical#ehds-fit); what the law requires: [2.1](/constraints/legal#ehds-general) |
| **Flexible and scalable** | | |
| Continuous improvement | Member Countries keep defining the scope, conditions, minimum requirements and workflows together. | [Who decides what](/constraints/organisational#who-decides-what); [reproducibility](/constraints/technical#reproducibility) |
| Implementation freedom | Each country chooses how it fits the infrastructure in, as long as it meets the requirements and provides the common functions. | [Who decides what](/constraints/organisational#who-decides-what); [standards and tools](/constraints/technical#standards) |
| Scalable | Operations that can grow to large data volumes and many [Users](/glossary#user). | [Central tasks](/constraints/organisational#who-decides-what); [common models, catalogue and form](/constraints/technical#common-models) |
| **Homogeneous data that remains federated** | | |
| Virtual cohort | Data that behave, as much as possible, as one single cohort. | [Common models, catalogue and form](/constraints/technical#common-models) |
| Federated | Personal data held in a federated infrastructure, from which Users can download only non-personal results. | [Where data are held and analysed](/constraints/technical#data-and-analysis); [streaming and pooling](/constraints/organisational#access-and-use); [reproducibility without download](/constraints/technical#reproducibility) |
