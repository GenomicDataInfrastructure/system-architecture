---
title: "Legal and organisational analysis"
sidebar_position: 2.5
slug: /appendix/legal-and-organisational-analysis
owner: "Bruno Pacheco (LNDS)"
reviewers: ["Kjell Petersen (UiB)", "Iulia Maria Sabau (ICDG)"]
status: draft
wave: 2
audience: [policy, legal, elsi, security, dpo, implementer]
governance_refs: ["I", "II.1", "II.2", "II.3", "II.4", "III", "V.1.1", "V.1.2", "V.1.3", "V.1.4", "V.2.1", "V.2.2", "V.2.3", "V.2.4", "V.2.5", "V.2.6", "V.2.7", "VI.1.1", "VI.1.2", "VI.1.3", "VI.1.4", "VI.1.5", "VI.2.3", "VI.3.2", "VI.3.3", "VI.4.1", "VI.4.2", "VI.4.4", "VI.4.6", "VII.1.3", "VII.2.2", "VII.2.3", "VII.2.6", "VII.3.1", "VII.3.2", "VII.3.5", "VII.4.4", "VII.4.6", "VII.4.7", "VII.5.2", "VII.5.3", "VII.5.4", "VII.5.5", "VII.5.6", "VIII.1.1", "VIII.1.2", "VIII.1.3", "VIII.2.1", "VIII.2.2", "VIII.3.2", "VIII.3.3", "VIII.3.4", "VIII.4.1", "VIII.4.4", "VIII.4.5", "VIII.5.1", "VIII.5.2", "VIII.5.3", "VIII.5.4", "VIII.6.2", "VIII.6.3", "VIII.7.2", "VIII.8.1", "VIII.8.2", "VIII.8.3", "VIII.9.1", "VIII.9.2", "VIII.10.2", "VIII.11.1", "VIII.11.2", "VIII.11.3", "VIII.11.4"]
last_reviewed:
---

<InShort>

- This appendix is the long version of sections 2.1 and 2.2 of the architecture. It says what the law or the 1+MG Data Governance requires, what follows for the design, and what is still open.
- These two sections give each constraint in one table row, and can be read without this appendix. A constraint has an entry here only where there is more to say than its row: the name of that row then has an arrow (→). The entries have the same names and the same order as the rows.
- This appendix is not legal advice, and it doesn't replace the legal acts or the governance.

</InShort>

## How to read this appendix {#how-to-read}

The entries follow [chapter 2](/constraints): first the legal groups of [2.1](/constraints/legal), then the organisational groups of [2.2](/constraints/organisational). Under each group, the heading of an entry is the name of its row in chapter 2. A row whose name has no arrow (→) has no entry: the row is complete. The group *Access and use of data* of 2.2 has no entries for this reason. Four entries have no row: they belong to a paragraph or a list there.

An entry has up to three parts, each under a label, and ends with its source:

- **What the source says.** The constraint in more detail, in plain language: what matters for the design, not every duty in the article. An article in brackets belongs to the act that the entry is about, unless the text names another act.
- **What it means for the design.** What follows from the source: what the system must do, and what the design can't do or assume.
- **Still open.** What is not decided, or not assessed yet. The appendix page *Open questions and assumptions* has the complete list. It also has the assumptions that a consequence rests on, so that they can be reviewed.
- *Source:* the articles and the sections of the governance that the entry rests on.

Some sources are not final. A Commission act that is not adopted yet is marked as a **draft** each time the text uses it, and a proposal as a proposal. What this appendix says about them may change until they are adopted.

"The governance" is the 1+MG Data Governance, version 2025-12 <Cite id="dg" />. This appendix cites its sections by number.

## GDPR {#gdpr}

These constraints apply to every processing of personal data in the system, whoever the [controller](/glossary#controller) or the [processor](/glossary#processor) is. The exception is a Union institution or body: see [Union institutions and bodies](#union-bodies), under *Other EU acts*. The source is the General Data Protection Regulation (<Acronym id="GDPR" />) <Cite id="gdpr" />.

### Controller and records {#controller-and-records}

**What the source says.** Every processing of personal data needs a controller and a legal basis, and must follow the data protection principles. One of them is purpose limitation: data are collected for specified purposes, and not used in a way that is incompatible with them (Art. 5(1)(b)). Further use for research or statistics, with the safeguards of Art. 89(1), does not count as incompatible; for other purposes, Art. 6(4) says how to check it, unless consent or a law allows the new use. Each controller and each processor keeps a record of its processing activities. The exemption for organisations with fewer than 250 employees doesn't apply where the processing includes special categories of data.

**What it means for the design.** Every processing operation in the system needs a named controller, a specified purpose and a legal basis. Each controller must be able to demonstrate that its processing complies with the data protection principles and the rest of the GDPR (Art. 5(2), 24(1)). Each processing operation must also be describable in the terms of the record:

- the controller and any [joint controller](/glossary#joint-controllers) or processor;
- the purposes;
- the categories of [data subjects](/glossary#data-subject), of personal data and of recipients;
- transfers to third countries;
- the time limits for erasure, where possible;
- a general description of the security measures, where possible.

*Source:* GDPR Art. 4(7), 5, 6, 24, 30(1), 30(2), 30(5), 89(1) <Cite id="gdpr" />.

### Personal data {#personal-data}

**What the source says.** The GDPR applies to personal data: information on an identified or identifiable natural person. Data under a [key-coded identifier](/glossary#key-coded-identifier) are personal data for everyone who has means reasonably likely to be used to link them to a person (recital 26). For a recipient without the key, it depends on the case, because other information may still identify the person (Court of Justice, C-413/23 P, paragraphs 77, 82 and 86; the ruling is on the same definition in Regulation (EU) 2018/1725) <Cite id="cjeu-c-413-23-p" />. The GDPR doesn't apply to the data of deceased persons; Member States may set rules for them (recital 27). Where a Union institution or body processes personal data, Regulation (EU) 2018/1725 applies instead (Art. 2(3)): see [Union institutions and bodies](#union-bodies).

The governance goes further. It assumes, by principle, that the data subjects whose data are made available in the [Genome EDIC](/glossary#genome-edic) are identifiable, even where that may not be true in all cases or the person may be deceased <GovRef id="III" />.

**What it means for the design.** The system handles all data on data subjects that it holds under the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) as personal data, including data of persons who may be deceased. [Users](/glossary#user) can download only non-personal results of analysis or aggregation from the federated IT infrastructure of [secure processing environments](/glossary#secure-processing-environment-spe) <GovRef id="II.2" /> <GovRef id="VIII.3.3" />.

*Source:* GDPR Art. 2(3), 4(1), recitals (26), (27) <Cite id="gdpr" />; Court of Justice, C-413/23 P <Cite id="cjeu-c-413-23-p" />; <GovRef id="II.2" /> <GovRef id="VIII.3.3" /> <GovRef id="III" /> (definition of data subject).

### Legal basis of the Genome EDIC {#edic-decision}

**What the source says.**

- *The law.* Each processing of personal data needs one of the six legal bases of Art. 6(1). Where this is a legal obligation or a task in the public interest, the basis must be laid down by Union law, or by the law of a Member State to which the controller is subject (Art. 6(3)). Genetic data and data concerning health also need a condition of Art. 9(2), such as explicit consent, or research on the basis of Union or national law.
- *The decisions that set up the Genome EDIC.* These are Decision (EU) 2022/2481 and the Commission decision that it provides for. The articles of Decision (EU) 2022/2481 on such consortia (Art. 13 to 21) have no rule on the processing of personal data <Cite id="dddp" />.
- *Two views.* A workshop of the 1+MG <Acronym id="ELSI" /> community in November 2024, held under the Chatham House Rule, concluded that these decisions can't provide the legal basis, as the B1MG+ project reports in M2.11 (section i; Annex I, section 4) <Cite id="b1mgplus-m2.11" /> and MS17 (Annex I, section A4) <Cite id="b1mgplus-ms17" />. An earlier project report, <Acronym id="GDI" /> D2.8 of 2023, had said that the Commission decision "can therefore provide the legal basis for data processing" (section 4.1.3.6), but still listed "If/How" as a next step (section 6) <Cite id="gdi-d2.8" />. Neither is a ruling of a court or of a data protection authority.

**What it means for the design.** The design can't treat the decisions that set up the Genome EDIC as a legal basis for processing personal data. Where the Genome EDIC is controller, the system must be able to record, for each dataset, the legal basis it relies on: the Genome EDIC must be able to demonstrate it (Art. 5(2)), and must tell data subjects which one it is (Art. 14(1)(c)).

For two steps, the governance accepts only consent or legislation:

- *Making the data available.* Consent, or a legislative act at country, regional or Union level that gives an explicit mandate for the sharing. Each [1+MG Data Provider](/glossary#1mg-data-provider) must be able to demonstrate its legal basis <GovRef id="III" />. So the system must be able to take in this evidence with each dataset, for the check of the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) before publication <GovRef id="VI.4.4" />.
- *Holding the data and disclosing them.* The [1+MG Data Holder](/glossary#1mg-data-holder) or the Genome EDIC also needs consent or legislation. For 1+MG compliant data, that legislation must provide for the Genome EDIC Secondary Use Framework <GovRef id="VI.1.2" />.

**Still open.** Whether the decisions that set up the Genome EDIC can be a legal basis for processing personal data. Also open is which national law can bind the Genome EDIC. The governance says that it is not subject to the law of the Member Countries, "except for the Host Country" <GovRef id="VII.3.2" />, nor to their jurisdiction for the disclosure of 1+MG cohort data <GovRef id="VII.4.4" />. Legal experts still have to answer both.

*Source:* GDPR Art. 5(2), 6(1), 6(3), 9(2), 14(1)(c) <Cite id="gdpr" />; Decision (EU) 2022/2481, Art. 13 to 21 <Cite id="dddp" />; B1MG+ M2.11 (section i; Annex I, section 4) <Cite id="b1mgplus-m2.11" />; B1MG+ MS17 (Annex I, section A4) <Cite id="b1mgplus-ms17" />; GDI D2.8 (sections 4.1.3.6 and 6) <Cite id="gdi-d2.8" />; <GovRef id="III" /> <GovRef id="VI.1.2" /> <GovRef id="VI.4.4" /> <GovRef id="VII.3.2" /> <GovRef id="VII.4.4" />.

### Data protection by design and by default {#by-design-and-by-default}

**What the source says.** The controller builds the data protection principles and the necessary safeguards into the processing, both when it determines the means and during the processing (Art. 25(1)). By default, it processes only the personal data that each specific purpose needs. This holds for the amount of data collected, the extent of their processing, the period of their storage and their accessibility (Art. 25(2)).

**What it means for the design.** Each controller must build data protection into the processing from the moment it chooses the means, with measures that put the data protection principles, such as data minimisation, into effect (Art. 25(1)). Every component must be protective by default in four ways (Art. 25(2)):

- it collects only the data the purpose needs;
- it processes them only as far as the purpose needs;
- it keeps them only as long as the purpose needs;
- it gives access only to those who need it for the purpose.

In particular, personal data are never made openly accessible, to an open-ended group of people, unless the person they concern takes action to allow it (Art. 25(2)).

*Source:* GDPR Art. 25(1), 25(2) <Cite id="gdpr" />.

### Rights of data subjects {#rights-of-data-subjects}

**What the source says.** Data subjects are informed (Art. 13, 14) and can exercise their rights (Art. 15–22), including withdrawing consent, as easily as they gave it (Art. 7(3)), and objecting (Art. 21). The right to object is brought to their attention explicitly, and separately from other information, at the latest at the first communication (Art. 21(4)).

**What it means for the design.** Data subjects must be able to learn about the use of their data and exercise their rights, wherever the data are held.

- *Deadline.* The controller tells the data subject what it did with a request without undue delay and at the latest within one month; it may extend this by two further months where necessary, and must then say so, with the reasons, within the first month (Art. 12(3)). A request that passes through several parties must still meet this deadline.
- *Recipients.* A rectification, erasure or restriction is passed on to each recipient, including Users who already have access to the data, unless this proves impossible or involves disproportionate effort (Art. 19). The policy of the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) says how this is done, within the limits that the GDPR sets <GovRef id="V.2.1" />. A User may keep a stable dataset where it can justify one <GovRef id="V.2.7" />. Users are told about each change, and dataset versioning keeps track of which version each User uses <GovRef id="V.2.2" /> <GovRef id="V.2.6" />.
- *Withdrawal.* A channel that takes a consent must also take its withdrawal, as easily.
- *Objection.* The first notice to a data subject about a disclosure that is open to objection must present the right to object clearly and separately.

*Source:* GDPR Art. 7(3), 12–22 <Cite id="gdpr" />; <GovRef id="V.2.1" /> <GovRef id="V.2.2" /> <GovRef id="V.2.6" /> <GovRef id="V.2.7" />.

### Proof of consent {#proof-of-consent}

**What the source says.** Where processing is based on consent, the controller must be able to demonstrate that the data subject consented.

**What it means for the design.** Wherever consent is the legal basis, for example for the inclusion of data or for a disclosure to a User, the system keeps, for each consent it collects, a record from which the controller of that processing can demonstrate it, also where the consent is collected on the controller's behalf. The record must survive a later withdrawal, because processing before the withdrawal stays lawful (Art. 7(3)). A 1+MG Data Provider must be able to demonstrate the legal basis on which it makes data available <GovRef id="III" />.

*Source:* GDPR Art. 7(1), 7(3) <Cite id="gdpr" />; <GovRef id="III" />.

### Requests from people who can't be identified {#unidentified-data-subjects}

**What the source says.** A controller whose purposes don't require it to identify data subjects need not keep, acquire or process additional information to identify them only to comply with the GDPR (Art. 11(1)). Where it demonstrates that it is not in a position to identify a data subject, it tells the data subject so, if possible. In practice this happens when a person asks to exercise their rights: the controller knows who is asking, but can't find that person in its data. The rights of Art. 15 to 20 then don't apply, unless the person provides additional information that enables their identification (Art. 11(2)). A controller in this position can't refuse to act on a request to exercise a right, unless it demonstrates that it is not in a position to identify the person (Art. 12(2)).

**What it means for the design.** The design doesn't have to give Users, [User Organisations](/glossary#user-organisation) or the central services the identity of data subjects in order to serve their rights. But a controller that holds only data under key-coded identifiers need not act on a request if it demonstrates that it can't identify the data subject (Art. 11(2), 12(2)). So the request must be able to reach this controller together with what identifies the records of that data subject. Enabling data subjects to exercise their rights is a national task, which includes the link between identity and key-coded identifiers <GovRef id="V.2.4" />.

*Source:* GDPR Art. 11, 12(2) <Cite id="gdpr" />; <GovRef id="V.2.4" />.

### Information by the User Organisation {#information-by-the-user-organisation}

**What the source says.** A controller that didn't get the data from the data subjects gives them the information of Art. 14 within a reasonable period, at the latest within one month (Art. 14(3)(a)). There are exceptions, for example where informing them would involve a disproportionate effort (Art. 14(5)(b)).

The governance adds who does what:

- The User Organisation is the controller for its data use <GovRef id="VII.1.3" />, but Users have no way to contact data subjects themselves <GovRef id="VIII.1.1" />.
- The User makes the information available through the 1+MG User Portal when it submits the access request <GovRef id="VIII.1.1" />.
- The [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) must let the User Organisation meet its duty through the communication tools of 1+MG <GovRef id="VIII.1.2" />.
- Except for healthcare reuse and recruitment into clinical studies, the 1+MG NCP informs the data subjects about the project, within one working day of a positive access decision <GovRef id="VII.5.3" />.

In the governance's reading, contacting data subjects about the likely use of their data is not a disproportionate effort, because most data are assumed to keep a link to their identity <GovRef id="VII.5.3" />.

**What it means for the design.** The information for data subjects must be available from the User when the access request is submitted, and must be able to reach data subjects through the communication tools of 1+MG. The design can't assume a direct channel between Users and data subjects.

**Still open.** Whether another national body can inform the data subjects instead of the 1+MG NCP: the governance marks the point "to be discussed" <GovRef id="VII.5.3" />.

*Source:* GDPR Art. 14 <Cite id="gdpr" />; <GovRef id="VII.1.3" /> <GovRef id="VII.5.3" /> <GovRef id="VIII.1.1" /> <GovRef id="VIII.1.2" />.

### Joint controllers {#joint-controllers}

**What the source says.** Joint controllers set out their responsibilities in an arrangement, unless and in so far as Union or Member State law sets their respective responsibilities (Art. 26(1)). The arrangement sets out who handles the rights of data subjects and who informs them. The essence of the arrangement is made available to data subjects (Art. 26(2)). Whatever the arrangement says, a data subject may exercise their rights against each of the joint controllers (Art. 26(3)).

**What it means for the design.** Every set of joint controllers needs an arrangement, in so far as the law doesn't set their responsibilities. Each joint controller must be able to take in a request of a data subject. The governance sees joint controllership for [subject-level data discovery](/glossary#subject-level-data-discovery) <GovRef id="VII.1.3" /> <GovRef id="VII.2.2" />: the terms of use that a User Organisation accepts when it registers include the joint controller arrangement for subject-level data discovery, made with the controllers for the data disclosure <GovRef id="VII.1.3" />.

**Still open.** Whether the Genome EDIC is joint controller with the 1+MG Data Holder <GovRef id="VII.5.5" />.

*Source:* GDPR Art. 26(1) to 26(3) <Cite id="gdpr" />; <GovRef id="VII.1.3" /> <GovRef id="VII.2.2" /> <GovRef id="VII.5.5" />.

### Processors {#processors}

**What the source says.**

- Every processor needs a contract or other legal act with its controller (Art. 28(3)).
- The processor acts only on the documented instructions of the controller (Art. 28(3)(a)).
- A processor engages a sub-processor only with the prior written authorisation of the controller. Under a general authorisation it tells the controller of any intended addition or replacement, so that the controller can object (Art. 28(2)).
- It binds the sub-processor to the same data protection obligations by a contract or other legal act (Art. 28(4)).
- It helps the controller answer the requests of data subjects who exercise their rights (Art. 28(3)(e)).
- At the end of the service it deletes or returns the personal data, as the controller chooses (Art. 28(3)(g)).
- It gives the controller the information needed to demonstrate compliance, and allows audits by the controller or an auditor the controller mandates (Art. 28(3)(h)).

**What it means for the design.** In the use phase the governance makes the User Organisation the controller <GovRef id="VII.1.3" />, the Genome EDIC its processor and the providers of secure processing environments (<Acronym id="SPE" />) sub-processors <GovRef id="VIII.2.1" />. So a change of the SPE providers that serve a project needs the authorisation of the User Organisation, or a notice it can object to. A [1+MG Data Host](/glossary#1mg-data-host) that is not a 1+MG Data Holder for the data it holds acts as a processor and must sign a data processing agreement <GovRef id="VI.4.6" />.

**Still open.** Whether the SPE providers are also controllers for their own platform processing <GovRef id="VIII.3.3" />.

*Source:* GDPR Art. 28(2), 28(3), 28(4) <Cite id="gdpr" />; <GovRef id="VI.4.6" /> <GovRef id="VII.1.3" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.3.3" />.

### Security of processing {#security-of-processing}

**What the source says.** Controllers and processors take technical and organisational measures that ensure a level of security appropriate to the risk, taking into account the state of the art. These include, as appropriate, a process for regularly testing, assessing and evaluating their effectiveness (Art. 32(1)).

**What it means for the design.** Every part of the system needs security measures appropriate to the risk, and, as appropriate, a process to test them regularly. Adherence to an approved certification mechanism (Art. 42) or code of conduct (Art. 40) may be used as an element to demonstrate compliance with Art. 32(1), and the sufficient guarantees of a processor (Art. 28(5)). The governance adds, for [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider), an external audit or work towards certification, and requires certification where an SPE temporarily pools data from other Member Countries <GovRef id="V.1.3" />: see [Audit, certification and accreditation](#audit-certification-accreditation) further down. An ISO 27001 certificate, which the governance names, is not such a mechanism by itself: a data protection authority or the European Data Protection Board must have approved the criteria (Art. 42(5)).

*Source:* GDPR Art. 28(5), 32(1), 32(3), 42(5) <Cite id="gdpr" />; <GovRef id="V.1.3" />.

### Personal data breaches {#personal-data-breaches}

**What the source says.**

- A controller notifies a personal data breach to the supervisory authority under the GDPR (the data protection authority) without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in a risk. A notification after 72 hours gives the reasons for the delay (Art. 33(1)).
- The notification describes at least the nature of the breach, with, where possible, the categories and approximate number of data subjects and of records concerned; the contact details of the data protection officer or another contact point; its likely consequences; and the measures taken or proposed (Art. 33(3)).
- The controller documents every personal data breach, with its facts, effects and remedial action (Art. 33(5)), and informs data subjects where the risk is high (Art. 34(1)).
- A processor notifies its controller without undue delay (Art. 33(2)).

**What it means for the design.** Every processor must be able to notify its controller of a breach without undue delay. Each controller needs from the organisations that hold the data what Art. 33(3) asks, and keeps a record of every breach. A controller that holds data only under key-coded identifiers, such as a User Organisation for its project, can't reach the data subjects itself. Where it must inform them (Art. 34(1)), it depends on the national link between identity and key-coded identifiers <GovRef id="V.2.4" />, or, where informing each one would involve disproportionate effort, on a public communication (Art. 34(3)(c)).

*Source:* GDPR Art. 33(1), 33(2), 33(3), 33(5), 34 <Cite id="gdpr" />; <GovRef id="V.2.4" />.

### Data protection impact assessment {#impact-assessment}

**What the source says.** A controller carries out a data protection impact assessment (<Acronym id="DPIA" />) before the processing, where it is likely to result in a high risk. The GDPR names large-scale processing of special categories of data, which include genetic data and data concerning health, as such a case (Art. 35(1), 35(3)(b)). Where the DPIA indicates a high risk that the controller doesn't mitigate, the controller consults the data protection authority before the processing starts (Art. 36(1)).

**What it means for the design.** Each controller carries out a DPIA where the processing is likely to result in a high risk: also the User Organisation, which the governance makes the controller for its project <GovRef id="VII.3.5" />. Processors assist their controllers (Art. 28(3)(f)). The governance asks every 1+MG IT infrastructure provider to support the relevant controllers <GovRef id="V.1.3" />. For this support, each component must come with the description that the DPIA of a controller needs (Art. 35(7)).

The governance also asks for a consultation in more cases: see [Impact assessments the governance requires](#impact-assessments-of-the-governance).

*Source:* GDPR Art. 28(3)(f), 35(1), 35(3)(b), 35(7), 36(1) <Cite id="gdpr" />; <GovRef id="V.1.3" /> <GovRef id="VII.3.5" />.

### Research, and limits of rights {#research-and-limits-of-rights}

**What the source says.** Processing for scientific research and statistics needs safeguards (Art. 89(1)). Rights may be limited only on a ground the GDPR provides. Those that matter most here:

- erasure, in so far as it is likely to render impossible or seriously impair the research (Art. 17(3)(d));
- objection, where the processing is necessary for a task carried out for reasons of public interest (Art. 21(6));
- information, where the data were not obtained from the data subject and informing would involve disproportionate effort (Art. 14(5)(b));
- access, rectification, restriction and objection, where Union or Member State law provides a derogation (Art. 89(2));
- restrictions laid down in a legislative measure (Art. 23).

**What it means for the design.** Processing needs safeguards that ensure data minimisation in particular. These may include pseudonymisation, where the purpose can still be met; the governance uses key-coded identifiers <GovRef id="VI.4.1" />. Where the purpose can be met with data that no longer identify the data subjects, it must be met that way.

The policy of the Genome EDIC Assembly of Members says how rights are handled within those limits, and data subjects are told in advance <GovRef id="V.2.1" /> <GovRef id="V.2.2" />. The derogations under Art. 89(2) are set by each Member State and differ per country <Cite id="b1mg-d2.3" />; the governance, too, leaves the implementation of rights to national policies in the end <GovRef id="V.2.1" />. So the limits on rights that apply to a record can depend on the country it comes from. The system must be able to tell which country that is, and the policy of the Genome EDIC Assembly of Members must stay within the limits of each country.

*Source:* GDPR Art. 14(5)(b), 17(3)(d), 21(6), 23, 89 <Cite id="gdpr" />; <GovRef id="V.2.1" /> <GovRef id="V.2.2" /> <GovRef id="VI.4.1" />; <Cite id="b1mg-d2.3" />.

### Third countries {#third-countries}

**What the source says.** Personal data may go to a third country or an international organisation only with an adequacy decision of the Commission, with appropriate safeguards, or under a derogation for a specific situation. This also covers onward transfers. A processor transfers only on the documented instructions of its controller. A court judgment or administrative decision of a third country that requires a transfer or disclosure can be recognised or enforced only if it is based on an international agreement, without prejudice to the other grounds for transfer in Chapter V. For personal electronic health data, the European Health Data Space (<Acronym id="EHDS" />) applies the same rule, and Member States may keep or add further conditions on international access and transfer, including limitations.

**What it means for the design.** The design can't assume that every place of processing and every recipient is in the Union or the European Economic Area, nor that personal data may be accessed from, or moved to, a place outside it. The conditions can differ per Member Country. Each controller needs to know in which countries its processors and sub-processors process the data. Each transfer is recorded (Art. 30(1)(e), 30(2)(c)) and data subjects are told of it (Art. 13(1)(f), 14(1)(f), 15(2)).

The governance doesn't cover Users or members from third countries <GovRef id="II.4" />. So the design can't assume that a User Organisation from a third country can get access to [1+MG compliant datasets](/glossary#1mg-compliant-datasets) or [1+MG cohort datasets](/glossary#1mg-cohort-datasets).

*Source:* GDPR Art. 13(1)(f), 14(1)(f), 15(2), 28(3)(a), 30(1)(e), 30(2)(c), 44, 45(1), 46(1), 48, 49(1) <Cite id="gdpr" />; EHDS Art. 90 <Cite id="ehds" />; <GovRef id="II.4" />.

## Decision (EU) 2022/2481: the Genome EDIC as an EDIC {#genome-edic}

This constraint concerns the [Genome EDIC](/glossary#genome-edic) itself: what it is in law.

### Legal personality {#legal-personality}

**What the source says.** Decision (EU) 2022/2481, on the Digital Decade Policy Programme 2030, sets the legal form of the Genome EDIC. The Genome EDIC is a European Digital Infrastructure Consortium (<Acronym id="EDIC" />): a legal entity with legal personality from the date the Commission decision that sets it up enters into force, and legal capacity in each Member State. The Commission takes that decision on the application of Member States; at least three Member States are members. The Genome EDIC has an assembly of members and a director, and statutes that set its governance.

**What it means for the design.** The Genome EDIC can sign agreements and act as [controller](/glossary#controller) or [processor](/glossary#processor) only once it has legal personality. When the system can start to offer data follows from the tasks that the governance gives to the Genome EDIC: see *An operational Genome EDIC* in [2.2](/constraints/organisational).

*Source:* Decision (EU) 2022/2481, Art. 13(3) (legal personality), 13(4) (legal capacity), 14 (application and Commission decision), 15(1) (at least three Member States), 16(1) (bodies), 16(3) and 17 (statutes) <Cite id="dddp" />; <GovRef id="III" />.

## EHDS: rules that don't depend on a role {#ehds-general}

These constraints apply where the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" /> is in force, whether or not a part of the system has a role under it. The rule on the national contact point applies from 26 March 2027, the other, *Issuers of data permits*, from 26 March 2029 (Art. 105). *Issuers of data permits* has no entry: its row in [2.1](/constraints/legal) is complete.

### National contact point {#national-contact-point}

**What the source says.** Each Member State designates one national contact point for secondary use. It may be the coordinator [health data access body](/glossary#health-data-access-body). The Member State tells the Commission its name and contact details by 26 March 2027 (Art. 75(1)).

**What it means for the design.** The [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) is not, as such, the EHDS national contact point for secondary use: the [Genome EDIC Member Country](/glossary#genome-edic-member-country) mandates the first under the governance <GovRef id="III" />, and the Member State designates the second under the EHDS. So the design can't assume that one organisation holds both roles. It must treat them as two roles, also where one organisation holds both.

**Still open.** Whether a country's 1+MG NCP and its national contact point for secondary use share systems.

*Source:* EHDS Art. 55(1), 75(1) <Cite id="ehds" />; <GovRef id="III" />.

## EHDS: health data holders {#ehds-health-data-holders}

These constraints apply where a [1+MG Data Provider](/glossary#1mg-data-provider) or [1+MG Data Holder](/glossary#1mg-data-holder) is also a [health data holder](/glossary#health-data-holder) under the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" />. The first entry says who that is, and from when.

### Who is a health data holder {#who-is-a-health-data-holder}

**What the source says.**

- *Who.* The EHDS duty to make data available for secondary use binds health data holders. These are, for example, organisations in healthcare, or in research on health or care, that have the right or the duty to process personal electronic health data as controller, for purposes such as care, public health or research (Art. 2(2)(t)). Natural persons and microenterprises are exempt unless national law says otherwise (Art. 50). A 1+MG Data Provider may also be a health data holder <GovRef id="III" />, and a 1+MG Data Holder may also become one for the data it makes available <GovRef id="VI.1.3" />.
- *From when.* Most EHDS rules on secondary use apply from 26 March 2029. For five categories of data, the duty to make them available applies from 26 March 2031: genomic data, other molecular data, data on factors that affect health (such as socioeconomic and environmental ones), data from clinical trials and studies, and data from research cohorts and health surveys. Data from biobanks fall under the 2029 date (Art. 51(1), 105).
- *The governance's reading.* The governance reads the EHDS so that holding data for secondary use through the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) does not, by itself, create the duty under Art. 51 to make them available as a health data holder, whoever holds them <GovRef id="VI.1.3" />.

**What it means for the design.** The same data may be held for other purposes that make them subject to the EHDS <GovRef id="VI.1.3" />, so they may be requested through a [health data access body](/glossary#health-data-access-body) as well as through the 1+MG system. The design can't assume that the 1+MG system is the only route to the data. The same data may then be in use under a [data permit](/glossary#data-permit) and under a [data use agreement](/glossary#data-use-agreement) at the same time, so the system must be able to tell which of the two each access rests on: see [The instrument of each access](#instrument-of-access). The EHDS leaves room for this: it doesn't affect access that is agreed in contracts or administrative arrangements (Art. 1(8)).

**Still open.** Whether the duty to make data available covers data that are held only for the Genome EDIC Secondary Use Framework. The EHDS doesn't settle this case, and legal experts still have to confirm the reading of the governance.

*Source:* EHDS Art. 1(8), 2(2)(t), 50, 51(1)(b), (f), (g), (m), (p), (q), 60(1), 61(1), 67(1), 105 <Cite id="ehds" />; <GovRef id="III" /> <GovRef id="VI.1.3" />.

### Trusted health data holders and intermediation entities {#trusted-health-data-holders}

**What the source says.**

- *Health data intermediation entities.* National law may have health data intermediation entities fulfil the duties of certain categories of health data holders; the data still count as made available by several health data holders (Art. 50(3)).
- *Trusted health data holders.* A health data holder becomes a trusted health data holder only if its Member State designates it, after an assessment by the health data access body, under a procedure the Member State may set up. Among other conditions, it must be able to provide access through a [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) that complies with Art. 73 (Art. 72(2)).
- *Not both.* The EHDS adds, in a recital, that health data intermediation entities should not be designated as trusted health data holders (recital 76).

**What it means for the design.** Both roles exist only where a country creates them, and differ per country. A 1+MG Data Holder in the role of trusted health data holder needs an SPE that complies with Art. 73. Whether a 1+MG Data Provider or 1+MG Data Holder carries the duties of a health data holder, and which organisation fulfils them, depends on its size and on national law. The design can't assume the same answer for every organisation or country, nor that one organisation, such as one of the [Genome EDIC national entities](/glossary#genome-edic-national-entities), holds both roles. The system must be able to tell, for each dataset, which organisation is the health data holder, whether it is a trusted health data holder, and whether a health data intermediation entity fulfils its duties.

*Source:* EHDS Art. 50(3), 72(2), recital (76) <Cite id="ehds" />.

### Stricter national measures {#stricter-national-measures}

**What the source says.** Member States may set stricter measures and additional safeguards at national level for some categories of data made available under the EHDS, among them human genetic, epigenomic and genomic data, other human molecular data, and health data from biobanks. They notify the Commission of these measures (Art. 51(4)). For secondary use under the EHDS, a recital concludes that these measures are the only further national conditions left of those that Art. 9(4) of the General Data Protection Regulation (<Acronym id="GDPR" />) allows (recital 52). Another says that the EHDS takes precedence over national ethical rules on consent (recital 62). No article says so expressly, and a recital explains an act, but doesn't bind as an article does. Art. 68(3) points the same way: the health data access body "shall grant access" once the criteria of the EHDS are met.

**What it means for the design.** The conditions on the same data can differ per country and, within one country, per access path:

- under the EHDS, they are at least the measures that the country has notified. The governance assumes that these can include, for example, a duty to ask for consent for genomic data <GovRef id="VII.5.3" />;
- under 1+MG, they come from its national law: see [National conditions](#national-conditions).

The design must keep the conditions per country and per access path, and apply the right set to each request. It can't assume one set for all countries, nor that the national conditions for 1+MG also apply under the EHDS. This holds whatever the weight of the recital: where a country sets the same conditions for both paths, the two sets are simply the same.

**Still open.** Whether a country can still set further national conditions for access under the EHDS, because only recitals rule them out expressly; and whether the stricter measures can include a duty to ask for consent.

*Source:* EHDS Art. 51(1)(f), (g), (i), (q), 51(4), 68(3), recitals (52), (62) <Cite id="ehds" />; <GovRef id="VII.5.3" />.

### Dataset descriptions {#dataset-descriptions}

**What the source says.** A health data holder gives the health data access body a description of each dataset, and checks at least once a year that the description in the national dataset catalogue is accurate and up to date (Art. 60(3)). Dataset descriptions for secondary use hold at least the minimum metadata elements the Commission has set, expressed with the definitions, structure, cardinalities and controlled vocabularies of HealthDCAT-AP, the standard for describing health datasets. Health data holders may add elements in the same framework. The act that sets the elements, Implementing Regulation (EU) 2026/2098, also applies, where relevant, to [authorised participants in HealthData@EU](/glossary#authorised-participant-in-healthdataeu). It applies from 26 March 2029.

**What it means for the design.** The descriptions that 1+MG Data Providers and 1+MG Data Holders give to a health data access body as health data holders must hold these elements in HealthDCAT-AP. So must, where relevant, the descriptions the [Genome EDIC](/glossary#genome-edic) provides as authorised participant. The governance asks that the minimum <Acronym id="ELSI" /> metadata models of 1+MG allow integration into the EHDS data catalogue; they may go beyond it <GovRef id="VI.1.1" />. So the 1+MG models may add elements, but can't leave the minimum out. The descriptions for the national dataset catalogue must be checked every year.

**Still open.** The 1+MG profile on top of HealthDCAT-AP.

*Source:* EHDS Art. 60(3), 77(4) <Cite id="ehds" />; Implementing Regulation (EU) 2026/2098, Art. 1(2), 1(3), 3, 4 and Annex <Cite id="ehds-ia-2026-2098" />; <GovRef id="VI.1.1" />.

### Data quality and utility label {#quality-label}

**What the source says.**

- *Which datasets.* A dataset collected and processed with the support of Union or national public funding must carry a data quality and utility label; other datasets made available through a health data access body may carry one (Art. 78(1), 78(2)).
- *What it covers.* The label covers, where applicable, the documentation of the data, their technical quality, the quality management processes, the coverage, the time from collecting the data to adding them to the dataset, the time to provide them once a data permit is issued or a health data request approved, and any data merged, added or linked (Art. 78(3)).
- *Who checks it.* The health data holder gives the health data access body the documentation to verify the label (Art. 60(4)). The health data access body revokes the label if the dataset does not meet the quality requirements (Art. 78(4)).
- *What is still to come.* An implementing act, due by 26 March 2027 and still a **draft**, sets what the label looks like and its technical specifications (Art. 78(6)). The rules on the label apply from 26 March 2029.

**What it means for the design.** A 1+MG Data Provider or 1+MG Data Holder that is a health data holder needs a label, with its supporting documentation, for each publicly funded dataset. Filling it in means keeping track, where applicable, of when data are collected and added, how long it takes to provide them, and which data are merged, added or linked. The label overlaps with the quality labels that the [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) adopts <GovRef id="VI.1.1" /> <GovRef id="VI.1.2" />. The fields and the look of the label can change until the act is adopted, so the design can't treat them as final.

*Source:* EHDS Art. 60(4), 78(1) to 78(4), 78(6), 105 <Cite id="ehds" />; the Commission's draft implementing regulation on the label <Cite id="ehds-label-ia-draft" />; <GovRef id="VI.1.1" /> <GovRef id="VI.1.2" />.

### Intellectual property {#intellectual-property}

**What the source says.** Electronic health data protected by intellectual property (<Acronym id="IP" />) rights, trade secrets or regulatory data protection are also made available for secondary use under the EHDS (Art. 52(1)). The health data holder tells the health data access body which parts of a dataset are concerned, and why (Art. 52(2)). The health data access body sets the measures that protect them, may make them conditions of the data permit, and refuses access where the risk can't be addressed (Art. 52(3) to 52(5)).

**What it means for the design.** 1+MG takes another approach: only data that can be used without IP restrictions are included <GovRef id="VIII.6.3" />, and 1+MG Data Providers must agree not to pursue IP protections that would prevent or block access to, or use of, the data or results drawn directly from them <GovRef id="VIII.6.2" />. So [1+MG compliant](/glossary#1mg-compliant-datasets) and [1+MG cohort datasets](/glossary#1mg-cohort-datasets) need no measures to protect IP. Where the system is used to describe datasets to a health data access body, it must be able to mark the protected parts. Where a 1+MG SPE serves a data permit, it must be able to apply the measures the permit sets (Art. 52(4)).

*Source:* EHDS Art. 52(1) to 52(5) <Cite id="ehds" />; <GovRef id="VIII.6.2" /> <GovRef id="VIII.6.3" />.

### Opt-out {#opt-out}

**What the source says.**

- *The right.* Natural persons may opt out, at any time and without giving a reason, of the processing of their personal electronic health data for secondary use under the EHDS, and may reverse the opt-out (Art. 71(1)).
- *The mechanism.* Each Member State provides the opt-out mechanism (Art. 71(2)), and may provide exceptions in its national law (Art. 71(4)).
- *The effect.* Once a person has opted out, their data, where they can be identified in a dataset, are not made available or otherwise processed under data permits issued, or health data requests approved, after the opt-out; earlier permits and requests are not affected (Art. 71(3)).
- *No extra identification.* A health data holder whose purposes don't, or no longer, require it to identify a [data subject](/glossary#data-subject) is not obliged to keep, acquire or process additional information to identify data subjects only to apply the opt-out (Art. 71(8)).
- *Supervision.* The data protection authorities monitor and enforce the opt-out (Art. 65).

These rules apply from 26 March 2029.

**What it means for the design.** Data made available under a data permit, or used for an approved health data request, must leave out the data subjects whose opt-out is in force when the permit is issued or the request approved. The opt-out is a right under the EHDS with a national mechanism; the governance has no rule for it. The design can't oblige a health data holder whose purposes don't require it to identify data subjects to keep or acquire identifying information only to apply the opt-out.

**Still open.** How an opt-out reaches data held under [key-coded identifiers](/glossary#key-coded-identifier).

*Source:* EHDS Art. 65, 71(1), 71(2), 71(3), 71(4), 71(8), 105 <Cite id="ehds" />.

### Findings on a person's health {#health-findings}

**What the source says.** A [health data user](/glossary#health-data-user) informs the health data access body of a significant finding on the health of a natural person (Art. 61(5)). The health data access body informs the health data holder, which informs the natural person or the treating health professional under the conditions of national law. Natural persons may ask not to be informed (Art. 58(3)).

The governance speaks of [incidental findings](/glossary#incidental-findings). It reads the EHDS route as not covering findings made outside a data permit <GovRef id="VIII.11.1" />. Even where a law regulates such findings, the data subject's consent is still needed as legal basis for the [User](/glossary#user) to report <GovRef id="VIII.11.4" />.

**What it means for the design.** A 1+MG Data Provider or 1+MG Data Holder that is the health data holder must be able to find the data subject behind the key-coded identifier, through the national link between identity and key-coded identifier <GovRef id="V.2.4" />, and to respect a request not to be informed. For use under a data use agreement, the design can't rely on the EHDS route: the Genome EDIC Secondary Use Framework needs its own legal basis and its own reporting channels, which reach only the entity mandated nationally to inform about such findings <GovRef id="VIII.11.2" />.

**Still open.** Whether the duty to report, and this route, also apply to access under an access approval of the Genome EDIC (Art. 2(2)(u), 61(5)). Also open is the legal basis for the User to report: it is "not entirely ensured yet" <GovRef id="VIII.11.1" />.

*Source:* EHDS Art. 2(2)(u), 58(3), 61(5) <Cite id="ehds" />; <GovRef id="V.2.4" /> <GovRef id="VIII.11.1" /> <GovRef id="VIII.11.2" /> <GovRef id="VIII.11.4" />.

## EHDS: work for a health data access body {#ehds-data-permits}

These constraints apply where a 1+MG [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />), or another part of the system that a country runs, works for a [health data access body](/glossary#health-data-access-body): it serves a [data permit](/glossary#data-permit) or an approved health data request. Most rules of the European Health Data Space (<Acronym id="EHDS" />) on secondary use apply from 26 March 2029 (Art. 105) <Cite id="ehds" />. The [Genome EDIC](/glossary#genome-edic) itself can't issue data permits: see *Issuers of data permits* in [2.1](/constraints/legal).

### Controllers and processors {#data-permit-roles}

**What the source says.** Under a data permit or an approved health data request, the EHDS sets the roles:

- the [health data holder](/glossary#health-data-holder) is [controller](/glossary#controller) for making the data available to the health data access body;
- the health data access body is controller for its own tasks;
- the health data access body is [processor](/glossary#processor) for the [health data user](/glossary#health-data-user) when it provides the data through an SPE or generates the response to a request;
- a trusted health data holder is controller for what it does to provide the data, under a data permit or a health data request, and processor for the health data user only when it provides the data through an SPE.

**What it means for the design.** Where a 1+MG SPE serves a data permit or a health data request, these roles apply, and the design can't assign them differently. A [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) that runs the SPE for a health data access body or a trusted health data holder works under a contract in line with Art. 28 of the General Data Protection Regulation (<Acronym id="GDPR" />). The Commission may set a template for the agreements between these controllers and processors (Art. 74(3)).

*Source:* EHDS Art. 74(1), 74(2), 74(3), recital (77) <Cite id="ehds" />.

### Application templates {#application-templates}

**What the source says.** The Commission sets, by implementing act, the templates for the health data access application, the data permit and the health data request (Art. 70). The act is due by 26 March 2027 and applies from 26 March 2029; it is still a **draft**. The EHDS itself lists what a health data access application must include (Art. 67(2)).

**What it means for the design.** Once the templates apply, the system must be able to take in an application that follows them in two cases: [HealthData@EU](/glossary#healthdataeu) forwards it to the Genome EDIC as authorised participant (Art. 67(3)), or a health data access body forwards it to a trusted health data holder (Art. 72(3)). In the second case, this also holds for a health data request.

The governance has a rule for the 1+MG form itself: the access request form of the 1+MG User Portal "must integrate into the central data access request form of the EHDS" <GovRef id="VII.3.1" />. So this form must be able to follow the templates too, whether or not a data permit is served.

*Source:* EHDS Art. 67(2), 67(3), 70, 72(3), 105 <Cite id="ehds" />; the Commission's draft implementing regulation on templates <Cite id="ehds-templates-ia-draft" />; <GovRef id="VII.3.1" />.

### Purposes {#ehds-purposes}

**What the source says.** Under the EHDS, access for secondary use is granted only for a purpose of Art. 53(1), and the purposes in points (a) to (c) are reserved for public sector bodies and Union institutions, bodies, offices and agencies (Art. 53(2)). A health data user may process the data only for the purposes of its data permit, approved health data request or access approval (Art. 54, 61(1)). For data obtained through a data permit or an approved health data request, the uses listed in Art. 54 are prohibited.

**What it means for the design.** Access under an EHDS instrument is bound to an EHDS purpose, not to one of the types of use of the governance <GovRef id="II.3" />. The two lists are not the same: the governance has four types of use, the EHDS six purposes. Each health data access application states its EHDS purpose (Art. 67(2)(b)), and so does each data permit a 1+MG SPE serves (Art. 68(10)(b)). So, for each access under an EHDS instrument, the system must record the EHDS purpose. The type of use can't stand in for it.

**Still open.** Whether [healthcare reuse](/glossary#healthcare-reuse) can be offered under the EHDS.

*Source:* EHDS Art. 53(1), 53(2), 54, 61(1), 67(2)(b), 68(10)(b) <Cite id="ehds" />; <GovRef id="II.3" />.

### The instrument of each access {#instrument-of-access}

**What the source says.** Under the EHDS, a health data user is the natural or legal person that is granted access through a data permit, an approved health data request, or an access approval (Art. 2(2)(u), 61(1)). The Genome EDIC gives access approvals if it is an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu). In the terms of the governance, the health data user is the [User Organisation](/glossary#user-organisation), or the [User](/glossary#user) where access is granted to the User. The EHDS duties of health data users then apply to that access, among them:

- no re-identification (Art. 61(3));
- results or output with only anonymous data, made public within 18 months of the end of the processing or, for a health data request (answered with anonymised statistics only), of the answer; the health data access body may extend this in justified cases, such as a scientific publication (Art. 61(4));
- measures against unlawful transfers of non-personal data to third countries (Art. 89(1)): see [Transfers of non-personal data](#non-personal-data-transfers).

**What it means for the design.** The design can't treat access that came through an EHDS instrument like access that rests only on a [data use agreement](/glossary#data-use-agreement). It must be able to tell, for each access, the instrument it rests on: a data use agreement, a data permit, an approved health data request or an access approval (Art. 61(1)), possibly together with a data use agreement. Under a data permit, the rights and duties of the health data user come from the EHDS. They take effect through the permit, not through a data use agreement <GovRef id="VIII.2.2" />. What goes with an access approval of the Genome EDIC is under [Applications through HealthData@EU](#forwarded-applications).

*Source:* EHDS Art. 2(2)(u), 61(1), 61(3), 61(4), 68(10), 68(11), 89(1) <Cite id="ehds" />; <GovRef id="VIII.2.2" />.

### Anonymised or pseudonymised data {#pseudonymised-data}

**What the source says.** Under a data permit, the health data access body provides the data anonymised where the purpose can be achieved that way, and otherwise pseudonymised. The information needed to reverse the pseudonymisation is available only to the health data access body, or to an entity that acts as a trusted third party under national law.

**What it means for the design.** Where the system prepares data for a data permit, the pseudonymisation applied for the permit can be reversed only by the health data access body or by such a trusted third party: not by the User, and not by a 1+MG IT infrastructure provider acting on its own. Whether a country's national link between identity and [key-coded identifiers](/glossary#key-coded-identifier) can play this part is a national question.

*Source:* EHDS Art. 66(2), 66(3) <Cite id="ehds" />.

### Security of an SPE {#spe-security}

**What the source says.** Secure processing environments used under the EHDS must meet the security measures of Art. 73(1):

- access only for the authorised persons listed in the data permit, and only to the data it covers, through individual and unique user identities and confidential access modes;
- state-of-the-art measures that keep the risk of unauthorised reading, copying, modification or removal of the data as low as possible;
- only a limited number of authorised, identifiable persons who load, inspect, change or delete data;
- identifiable logs of access and activities, kept as long as needed to verify and audit the processing, with logs of access kept for at least one year;
- monitoring of these measures.

An implementing act sets out further requirements (Art. 73(5)). It is due by 26 March 2027, applies from 26 March 2029, and is still a **draft**, published for feedback on 23 November 2026.

**What it means for the design.** To serve a health data access body, a 1+MG SPE must meet each of these measures (Art. 73(1)). The governance asks that 1+MG SPEs are suited to serve these bodies <GovRef id="VIII.3.3" />. It says itself that its SPEs will need to comply with the EHDS rules for SPEs if they are to be usable in the EHDS <GovRef id="V.1.3" />. The governance expects that its own requirements may be more stringent than those of the EHDS <GovRef id="V.1.3" />.

*Source:* EHDS Art. 73(1), 73(5), 105 <Cite id="ehds" />; the Commission's draft implementing regulation on secure processing environments <Cite id="ehds-spe-ia-draft" />; <GovRef id="V.1.3" /> <GovRef id="VIII.3.3" />.

### Downloads and audits of an SPE {#spe-downloads-and-audits}

**What the source says.** The health data access body reviews each download request, so that only non-personal data can be downloaded (Art. 73(2)). Health data access bodies have their SPEs audited regularly, including by third parties (Art. 73(3)).

**What it means for the design.** A 1+MG SPE that serves a data permit must let the health data access body review each download request before the data are released, and must be open to the audits that this body arranges.

The governance has audit rules of its own: at minimum an external audit and/or work towards certification, and certification where an SPE temporarily [pools](/glossary#pooling) data from other Member Countries <GovRef id="V.1.3" />. They are under [External audit and certification](#external-audit-and-certification). The EHDS asks for regular audits, including by third parties, not for certification. So a provider that meets the rules of the governance may still need these audits.

*Source:* EHDS Art. 73(2), 73(3) <Cite id="ehds" />; <GovRef id="V.1.3" />.

### Federation of SPEs {#spe-federation}

**What the source says.** In the Commission's **draft** act on SPE requirements, SPEs that work as a federation exchange only queries, code, aggregated results or model parameters: no data placed in an SPE by a health data holder are transmitted between instances (an instance is the separate workspace of one data permit inside an SPE). Their operators:

- publish which SPEs take part;
- support common data models and metadata standards, interoperable user management and remote execution;
- encrypt all communication in the federation;
- connect the logs of the instances;
- set the governance of the federation in a written agreement.

Within one SPE, no data move between instances unless the data permit authorises it.

**What it means for the design.** Federated analysis across 1+MG SPEs that serve data permits would have to meet these conditions. They fit the principle that data stay federated <GovRef id="II.2" />. The draft may change until the act is adopted.

*Source:* the Commission's draft implementing regulation on SPE requirements, Art. 2 (federated processing), 13(1), 18, 19, 20 <Cite id="ehds-spe-ia-draft" />; <GovRef id="II.2" />.

### Storage and processing in the Union {#storage-in-the-union}

**What the source says.** Health data access bodies and trusted health data holders, and any entity that acts on their behalf, store and process personal electronic health data in the Union when they pseudonymise, anonymise or otherwise process them for data permits and health data requests, through SPEs or HealthData@EU (Art. 87(1)). The only exception is a third country, territory or sector covered by an adequacy decision under GDPR Art. 45 (Art. 87(2)). The rule applies from 26 March 2027; the tasks it refers to, from 26 March 2029.

**What it means for the design.** A 1+MG SPE or a national component that serves a health data access body, and a [1+MG Data Holder](/glossary#1mg-data-holder) that is a trusted health data holder, must keep these data and their processing in the Union, or where an adequacy decision applies. This limits where such components are hosted and which suppliers may process the data. Art. 87 doesn't name authorised participants in HealthData@EU. Iceland, Liechtenstein and Norway are not in the Union: as long as the EHDS is not in force there, the design can't assume that these data may be stored or processed there <Cite id="eea-lex" />.

*Source:* EHDS Art. 87(1), 87(2), 105 <Cite id="ehds" />; <Cite id="eea-lex" />.

### Transfers of non-personal data {#non-personal-data-transfers}

**What the source says.** Some transfers of non-personal electronic health data held in the Union to a third country or an international organisation would conflict with Union law or with the national law of a Member State. Authorised participants in HealthData@EU, health data access bodies and health data users take all reasonable technical, legal and organisational measures, including contracts, to prevent them. This includes transfers for governmental access in a third country. The rule applies from 26 March 2027.

**What it means for the design.** Anonymised data and results are protected against such transfers too, also after they have left an SPE. Three parties of the system must take the measures:

- Users and User Organisations that are health data users;
- a 1+MG SPE that serves a data permit, because the health data access body it works for must take them;
- the Genome EDIC, if it becomes an authorised participant.

This bears on where the system is hosted and on the contracts with its IT providers.

*Source:* EHDS Art. 89(1), 105 <Cite id="ehds" />.

### Duration of a data permit {#data-permit-duration}

**What the source says.** A data permit lasts as long as its purposes need, and at most 10 years. It can be extended once, by at most 10 years; for the extension, the health data access body may propose cheaper storage with reduced capabilities, which must not affect the security of the dataset. The data in the SPE are deleted within six months of the expiry of the permit. At the request of the health data user, the health data access body may keep the formula used to create the dataset.

**What it means for the design.** A 1+MG SPE that serves a data permit can't keep the permit's data beyond six months after the permit expires. For an extended permit, it may be asked to store the data more cheaply, with the same security. The archiving of data for reproducibility that the governance gives Users <GovRef id="VIII.8.1" /> can't be assumed for data processed under a data permit: the governance notes that there, apart from a limited longer availability, "only the formula of how the dataset was assembled is kept" <GovRef id="VIII.8.1" />.

*Source:* EHDS Art. 68(12) <Cite id="ehds" />; <GovRef id="VIII.8.1" />.

## HealthData@EU: if the Genome EDIC joins {#healthdata-eu}

These constraints apply only if the [Genome EDIC](/glossary#genome-edic) becomes an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu); it isn't one by default. Most rules of the European Health Data Space (<Acronym id="EHDS" />) on [HealthData@EU](/glossary#healthdataeu) apply from 26 March 2029 (Art. 105) <Cite id="ehds" />. Many details come from the Commission's implementing regulation on HealthData@EU, which is still a **draft** <Cite id="hdeu-ia-draft" />. The entries cite its articles as "draft Art.".

**Still open, for the whole group.** Which EHDS rules bind the access decisions of the Genome EDIC as authorised participant. The question concerns these rules:

- the purposes for which access is granted, and the prohibited uses (Art. 53, 54): see [Purposes](#ehds-purposes);
- the steps for handling an application: the assessment criteria, incomplete applications and the reasons for a refusal (Art. 68(1), 68(2), 68(4), 68(9));
- the stricter measures that a Member State may set for some data (Art. 51(4)): see [Stricter national measures](#stricter-national-measures);
- the opt-out (Art. 71): see [Opt-out](#opt-out);
- the duty to report a significant finding on a person's health (Art. 61(5)), because the EHDS also counts as [health data users](/glossary#health-data-user) those with an access approval of an authorised participant (Art. 2(2)(u)): see [Findings on a person's health](#health-findings);
- an exclusion from access under the EHDS (Art. 63(3)): see [Excluded health data users](#excluded-health-data-users).

### Joining HealthData@EU {#joining-healthdata-eu}

**What the source says.**

- *Who may join.* A health-related research infrastructure, or similar infrastructure, whose functioning is based on Union law and which supports the use of electronic health data for research, policymaking, statistical, patient safety or regulatory purposes may become an authorised participant in HealthData@EU (Art. 75(4)). The EHDS names a European Digital Infrastructure Consortium (<Acronym id="EDIC" />) set up under Decision (EU) 2022/2481 as an example (recital 80).
- *What it must do.* If the Genome EDIC becomes one, it must acquire the technical capability to connect, and meet the HealthData@EU requirements (Art. 75(6)). These provisions apply from 26 March 2029 (Art. 105).
- *The implementing act.* The conditions, compliance checks and minimum criteria for joining and staying connected, and for temporary disconnection or definitive exclusion, are set by an implementing act, still a **draft** (Art. 75(12)). The act is due by 26 March 2027 and applies from 26 March 2029. The minimum criteria are under [Capacities of an authorised participant](#capacities-of-an-authorised-participant), and the steering group under [HealthData@EU steering group](#healthdata-eu-steering-group).
- *The procedure.* Under the **draft**, an infrastructure under Art. 75(4) applies to the Commission, the Commission carries out an initial compliance check and, after a positive outcome, the HealthData@EU steering group authorises the connection by an operational decision (draft Art. 15). EHDS Art. 75(13) links the Commission's implementing decisions on connection to the compliance check of Art. 75(5), on third countries and international organisations; the draft uses such an implementing act only for them.
- *What a compliance check asks for.* Under the **draft**, the entity that is checked cooperates with the Commission, and provides the information, the evidence and the access to testing facilities that the check needs (draft Art. 11(4)). A compliance check framework, which the Commission prepares and the steering group approves, will say which evidence and which technical tests (draft Art. 6(3)(c), 10(3)).

**What it means for the design.** If the Genome EDIC becomes an authorised participant, the system must be able to connect to HealthData@EU and meet its requirements (Art. 75(6)), and, under the draft implementing act, may connect only after a compliance check by the Commission and an authorisation by the HealthData@EU steering group. Compliance must be demonstrable in the compliance checks: the system must be able to supply the information and the evidence that the Commission asks for, and a testing facility for its technical tests. The conditions, and who takes the decision to connect, are known only from the draft, and may change until the act is adopted.

Whether the Genome EDIC meets the two conditions of Art. 75(4) is checked when it applies; no source has determined it.

**Still open.** From which part of the system the connection runs.

*Source:* EHDS Art. 75(4), 75(5), 75(6), 75(12)(b), 75(12)(c), 75(13), 95(2), 96(1)(h), 105, recital (80) <Cite id="ehds" />; the Commission's draft implementing regulation on HealthData@EU, Art. 6(3)(c), 6(3)(e), 9 to 12, 15 and 16 <Cite id="hdeu-ia-draft" />.

### Staying connected {#staying-connected}

**What the source says.** In the Commission's **draft**, an authorised participant stays connected only while it:

- keeps meeting the eligibility conditions and the minimum criteria;
- complies with the technical documentation;
- cooperates with compliance checks (regular checks at least every five years), incident management and change management;
- implements corrective measures within the timeline the Commission sets. The Commission then verifies the measures.

The participant notifies the Commission without undue delay of a significant incident that affects, or is likely to affect, the secure and reliable operation of HealthData@EU. The Commission may disconnect it temporarily; the HealthData@EU steering group may decide its definitive exclusion.

**What it means for the design.** The connection to HealthData@EU brings duties that last: evidence for repeated checks and for each corrective measure, a notification to the Commission next to those of the General Data Protection Regulation (<Acronym id="GDPR" />) and NIS2, and changes on timelines set outside the Genome EDIC. The design can't assume that the connection is always there: the Commission can disconnect it for a time. So the rest of the system must keep working without it. These duties may change until the act is adopted.

*Source:* the Commission's draft implementing regulation on HealthData@EU, Art. 2(h), 9(1), 11(2), 11(4), 11(6), 11(7), 12(2), 12(5), 16(1) to 16(5) <Cite id="hdeu-ia-draft" />.

### Technical documentation {#technical-documentation}

**What the source says.** In the Commission's **draft**, the entities connected to HealthData@EU implement the technical documentation that the Commission develops with the steering group. It covers:

- interfaces, message formats and exchange protocols;
- metadata models and controlled vocabularies;
- identity and access management;
- security controls such as encryption, logging and monitoring;
- test specifications;
- release and change management.

The connected entities give the Commission access to the testing facilities its compliance checks need, notify it of any material change, and report when they have implemented a major release.

**What it means for the design.** If the Genome EDIC applies to become, or is, an authorised participant, the components that connect the system to HealthData@EU follow specifications that it doesn't set, and need a testing facility that the Commission can use for its checks. The Genome EDIC must then know which version of the documentation each component implements, and what has changed since the last check. Who approves the documentation, and sets the timelines of its releases, is under [HealthData@EU steering group](#healthdata-eu-steering-group).

The Commission already publishes specifications of its platform, for example for release 8 <Cite id="hdeu-platform-r8" />. They are not the technical documentation of the draft act, and they are not binding.

*Source:* the Commission's draft implementing regulation on HealthData@EU, Art. 5(1), 5(3), 5(5), 7(3), 7(5)(e), 9(1)(b), 11(4) <Cite id="hdeu-ia-draft" />; <Cite id="hdeu-platform-r8" />.

### Data on the central platform {#central-platform-data}

**What the source says.** In the Commission's **draft**, the central platform of HealthData@EU processes only three kinds of personal data:

- those in health data access applications and health data requests, such as the details of the applicant;
- those in the tool that shares enforcement measures;
- those of its own users.

It routes information, and takes no decision on an application.

**What it means for the design.** What the system sends to the central platform, such as dataset descriptions, updates and decisions on applications, must hold no personal data of [data subjects](/glossary#data-subject).

*Source:* the Commission's draft implementing regulation on HealthData@EU, Art. 4(2), 17 <Cite id="hdeu-ia-draft" />.

### Applications through HealthData@EU {#forwarded-applications}

**What the source says.** If the Genome EDIC is an authorised participant, health data access applications that ask for its data are forwarded to it automatically (Art. 67(3)). It stays responsible for the decision to grant or refuse access to the data within its remit, in accordance with chapter IV of the EHDS. It gives an access approval instead of a [data permit](/glossary#data-permit), and the bodies concerned inform each other of their decisions (Art. 68(5)).

**What it means for the design.** The system must be able to receive applications forwarded through HealthData@EU and to tell the other bodies its decision.

With an access approval of the Genome EDIC, the governance asks for a [data use agreement](/glossary#data-use-agreement) too: the Genome EDIC has its own legal framework, "also as an authorised participant", so data use agreements "should be concluded" <GovRef id="VIII.3.2" />. The data processing agreement is needed in any case where the Genome EDIC is [processor](/glossary#processor) for the [User Organisation](/glossary#user-organisation) (GDPR Art. 28(3)) <Cite id="gdpr" />.

**Still open.** Whether the Genome EDIC may ask for the data use agreement on top of its access approval.

*Source:* EHDS Art. 2(2)(u), 54, 67(3), 68(5) <Cite id="ehds" />; <GovRef id="VIII.3.2" />; GDPR Art. 28(3) <Cite id="gdpr" />.

### Excluded health data users {#excluded-health-data-users}

**What the source says.** A [health data access body](/glossary#health-data-access-body) may, under national law, exclude a health data user from any access to electronic health data for secondary use within the EHDS, for up to five years (Art. 63(3)). It notifies the other health data access bodies through an IT tool of HealthData@EU (Art. 63(6), 63(7)). In the Commission's **draft**, only health data access bodies, the Union health data access service and the Commission have access to that tool (draft Art. 25(1)). The health data access body makes its measures on non-compliance public (Art. 57(1)(j)(iv)), but for those against a health data user, Art. 63(6) says only that it "may".

**What it means for the design.** An access approval of the Genome EDIC as authorised participant also gives access within the EHDS (Art. 2(2)(u), 61(1)). Whether an exclusion from "any access" within the EHDS binds the Genome EDIC is open. Until this is settled, the design assumes that it does: an excluded health data user gets no access approval until the exclusion ends. This holds only for applications that come through HealthData@EU, not for access requests made in the 1+MG User Portal.

The design can't assume that the Genome EDIC learns of an exclusion through HealthData@EU: it needs its own way to learn of it, and of its end date.

**Still open.** Whether an exclusion binds the Genome EDIC as authorised participant; legal experts still have to answer this.

*Source:* EHDS Art. 2(2)(u), 57(1)(j)(iv), 61(1), 63(3), 63(6), 63(7) <Cite id="ehds" />; the Commission's draft implementing regulation on HealthData@EU, Art. 25(1) <Cite id="hdeu-ia-draft" />.

### SPE of the Commission {#commission-spe}

**What the source says.**

- *When it exists.* The Commission may provide a [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) for data from more than one Member State, where two or more national contact points for secondary use request it. National contact points and authorised participants that put data there are [joint controllers](/glossary#joint-controllers); the Commission is processor (Art. 75(9)).
- *Access approvals.* An authorised participant that issued an access approval may decide to provide access there (Art. 68(8)).
- *Duties of the joint controllers.* In the Commission's **draft** act on HealthData@EU, the joint controllers agree documented instructions to the Commission and keep a record of them, inform data subjects, handle their requests and notify personal data breaches (draft Art. 22(1)).
- *At the end.* Under the same **draft**, when the Commission stops providing the SPE, it deletes or returns the personal data as the joint controllers instruct, unless Union or national law requires it to store them, and certifies to them that it has done so (draft Art. 23(1)(c)).

**What it means for the design.** The design can't assume that this SPE exists: only national contact points for secondary use can request it. If the Genome EDIC puts data there, it is joint controller with the others that do so, and needs an arrangement with them (GDPR Art. 26). Under the draft act, it then also needs a record of the instructions it gives the Commission, including what to do with the data at the end, and a way to pass on a data subject's request that another joint controller must answer.

**Still open.** When 1+MG data may go there.

*Source:* EHDS Art. 68(8), 75(9) <Cite id="ehds" />; the Commission's draft implementing regulation on HealthData@EU, Art. 22(1), 23(1)(c) <Cite id="hdeu-ia-draft" />; GDPR Art. 26 <Cite id="gdpr" />.

## Cybersecurity (NIS2) {#nis2}

These constraints bind only the organisations that are in scope of the NIS2 Directive, under the national law that transposes it. They never bind the system as a whole.

### Entities in scope {#nis2-entities}

**What the source says.**

- *Who is in scope.* As a rule, medium-sized and larger entities of a type listed in NIS2 Annexes I and II must manage cybersecurity risks and report significant incidents, under the national law that transposes the Directive. Some entities are in scope regardless of size, for example public administration entities of central government, entities of those types that a Member State identifies because a disruption of their service could have a significant impact on public health, and entities a Member State identifies as critical entities under Directive (EU) 2022/2557, which are essential entities. Member States identify essential and important entities. Doing research does not by itself bring an organisation in scope: NIS2 covers research organisations only where their primary goal is applied research or experimental development for commercial exploitation, and not educational institutions (Art. 6(41), Annex II, point 7).
- *Measures.* The measures take into account the state of the art and, where applicable, relevant European and international standards (Art. 21(1)); for physical and environmental security, recital 79 gives the ISO/IEC 27000 series as an example. Member States encourage the use of such standards without imposing a particular type of technology (Art. 25(1)). An entity in scope must also manage the security of its suppliers (Art. 21(2)(d)).
- *Reports.* An entity in scope reports a significant incident with an early warning within 24 hours and an incident notification within 72 hours of becoming aware of the significant incident, and a final report not later than one month after the incident notification (Art. 23(4)). The entity itself notifies the recipients of its services of a significant incident that is likely to adversely affect those services only where appropriate (Art. 23(1)). Where appropriate, its country's computer security incident response team (<Acronym id="CSIRT" />), competent authority or single point of contact informs the other affected Member States of a significant incident (Art. 23(6)).
- *Certified products.* A Member State may require entities in scope to use products, services and processes of information and communication technology certified under a European cybersecurity certification scheme, whether they develop or procure them. The Commission is empowered to require this for categories of entities by delegated act (Art. 24(1), 24(2)).
- *Which authority.* An entity in scope answers to the authorities of the Member State where it is established; a public administration entity to those of the Member State that established it; a cloud computing, data centre or managed service provider to those of its main establishment, where its cybersecurity decisions are predominantly taken (Art. 26(1), 26(2)).

**What it means for the design.**

- *Per organisation.* NIS2 applies per organisation, not to the system as a whole. B1MG+ found that the [Genome EDIC](/glossary#genome-edic) itself is not likely to be in scope, and that organisations that run a national part of the system may be, but it didn't test every type of entity <Cite id="b1mgplus-d2.8" />. Whether an organisation is in scope depends on its national law, its sector and size, whether it is a public administration entity under NIS2, whether national law extends the Directive to local public administration or to education institutions, and whether its Member State has identified it.
- *Supply chain.* An entity in scope must manage the security of its suppliers, so the central services and the [reference implementation](/glossary#reference-implementation) may have to meet its supply-chain requirements.
- *Standards and certificates.* The security measures of an entity in scope must take relevant European and international standards into account where applicable. NIS2 itself asks for no ISO/IEC 27001 certificate. Separately, the governance asks [1+MG IT infrastructure providers](/glossary#1mg-it-infrastructure-provider) to be audited by suitable external entities and/or to strive for certification, and requires certification where a [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) temporarily pools data from other Member Countries <GovRef id="V.1.3" />. Where a Member State or a delegated act requires certified products, the software that an entity in scope runs, the reference implementation included, could need such a certificate.
- *Incident reports.* An entity in scope reports to its own national authorities, also when it hosts or processes data from other [Genome EDIC Member Countries](/glossary#genome-edic-member-country). So the design can't rely on NIS2 reports to inform the other parties of the system: the system needs its own way to tell them of an incident. For a suspected breach by a [User](/glossary#user), the governance asks for such a notice, ideally sent automatically through the 1+MG communication infrastructure <GovRef id="VIII.3.3" />.

**Still open.** Which organisations that run a part of the system are in scope has not been assessed. Nor has whether any Member State or delegated act requires certified products for them.

*Source:* NIS2 Art. 2(1), 2(2), 2(3), 2(5), 3, 6(35), 6(41), 21, 23(1), 23(4), 23(6), 24(1), 24(2), 25(1), 26(1), 26(2), 41, Annex I, Annex II, recital 79 <Cite id="nis2" />; <Cite id="b1mgplus-d2.8" />; <GovRef id="V.1.3" /> <GovRef id="VIII.3.3" />.

### Cloud, data centre and managed service providers {#nis2-providers}

**What the source says.** A cloud computing service provider, data centre service provider or managed service provider that is in scope of NIS2 must apply the technical and methodological requirements in the Annex to Implementing Regulation (EU) 2024/2690, in a way appropriate to its risks and size. Where the Annex says "where appropriate", "where applicable" or "to the extent feasible" and the provider does not apply a requirement, it documents why. The regulation applies directly, without national transposition. It also fixes when an incident at such a provider is significant: for example, a cloud computing or managed service that is completely unavailable for more than 30 minutes, a data centre service that is completely unavailable, or data compromised by a suspectedly malicious action.

**What it means for the design.** Where a 1+MG IT infrastructure provider or a [1+MG Data Host](/glossary#1mg-data-host) is such a provider, EU law sets its security measures and its thresholds for a reportable incident, the same in every Member State, in addition to the minimum requirements of the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) <GovRef id="V.1.2" />.

**Still open.** Whether any organisation that runs a part of the system is such a provider has not been assessed. A GDI legal analysis quoted by B1MG+ found that an SPE is not likely to be a cloud computing service; managed services were not assessed <Cite id="b1mgplus-d2.8" />.

*Source:* Implementing Regulation (EU) 2024/2690, Art. 1, 2, 3(1), 7, 8, 10, 16 and Annex <Cite id="nis2-ir-2024-2690" />; NIS2 Art. 21(5), 23(11) <Cite id="nis2" />; <GovRef id="V.1.2" />; <Cite id="b1mgplus-d2.8" />.

## Other EU acts {#other-eu-acts}

Each of these acts applies only where its own condition is met. The first six entries name the condition. The first applies to the Commission; which organisations the other acts bind has not been assessed.

### Union institutions and bodies {#union-bodies}

**What the source says.** Processing of personal data by Union institutions and bodies, such as the Commission, falls under Regulation (EU) 2018/1725, not the General Data Protection Regulation (<Acronym id="GDPR" />). That Regulation mirrors the GDPR. Under it:

- [joint controllers](/glossary#joint-controllers) set out an arrangement, also where only some of them are Union bodies (Art. 28);
- a processor works under a contract or other legal act (Art. 29(3));
- a Union body that is controller notifies personal data breaches to the European Data Protection Supervisor (Art. 34).

For Union bodies, the European Health Data Space (<Acronym id="EHDS" />) reads its references to the GDPR as references to that Regulation.

**What it means for the design.** Where the Commission is processor (for the central platform of [HealthData@EU](/glossary#healthdataeu), or for the [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) it provides), its processing falls under Regulation (EU) 2018/1725, while controllers that are not Union bodies stay under the GDPR; the contract or arrangement must meet both. The same holds where a [User Organisation](/glossary#user-organisation) is a Union institution or body. Agreements and templates that cite only the GDPR don't fit these parties.

**Still open.**

- Whether the [Genome EDIC](/glossary#genome-edic) is itself a Union body. The Regulation covers the institutions, bodies, offices and agencies set up by, or on the basis of, the EU Treaties (Art. 3(10)), and the Commission sets up the Genome EDIC by a decision. But Member States apply for it and hold the majority of its votes, and the Union isn't liable for its debts (Decision (EU) 2022/2481, Art. 14(1), 15(4), 18(3)). If it is a Union body, the Regulation applies to its processing instead of the GDPR. Legal experts still have to answer this. Until then, chapter 2 and this appendix apply the GDPR to it.
- When 1+MG data may be processed in the SPE of the Commission.

*Source:* GDPR Art. 2(3) <Cite id="gdpr" />; Regulation (EU) 2018/1725 Art. 2(1), 3(10), 28, 29, 34, 99 <Cite id="eudpr" />; EHDS Art. 1(4), 75(8), 75(9) <Cite id="ehds" />; Decision (EU) 2022/2481, Art. 14(1), 15(4), 18(3) <Cite id="dddp" />.

### Electronic identification {#electronic-identification}

**What the source says.** Where a Member State requires electronic identification and authentication to access an online service provided by a public sector body, it must also accept European Digital Identity Wallets. Where the service uses assurance level substantial or high, it must also recognise electronic identification means issued in another Member State under a notified scheme that meet that level. A service that relies on the wallet registers as a relying party in its Member State, and asks users only for the data it registered. The use of the wallet is voluntary, and people who don't use it must not be put at a disadvantage.

**What it means for the design.** Where a public sector body provides a national information portal for [data subjects](/glossary#data-subject), or another online service of the system, and its Member State requires electronic identification for it, sign-in can't be limited to one national electronic identification scheme. A service that relies on the wallet must be registered as a relying party. Neither sign-in nor the signature on a consent record can depend on the wallet alone. That signature (REQ-GN-46 in the complete list of requirements) helps the controller to demonstrate the consent. The <Acronym id="GDPR" /> doesn't ask for a signature: see [Proof of consent](#proof-of-consent).

**Still open.** Whether the Genome EDIC, and each of the [Genome EDIC national entities](/glossary#genome-edic-national-entities), is a public sector body under Art. 3(7) has not been assessed. Which identity federation signs [Users](/glossary#user) in, and with which level of assurance, is open, and so is how a consent record is signed.

*Source:* Regulation (EU) No 910/2014 (eIDAS), as amended by Regulation (EU) 2024/1183, Art. 3(7), 5a(15), 5b(1) to 5b(3), 5f(1), 6(1) <Cite id="eidas" />.

### Data spaces {#data-spaces}

**What the source says.** Participants in data spaces that offer data or data services to other participants must meet essential interoperability requirements, for the elements under their control:

- datasets, their use restrictions, licences, collection methodology and quality are sufficiently described, in a machine-readable format where applicable;
- data structures, formats, vocabularies and code lists, where available, are described publicly and consistently;
- the technical means of access, such as application programming interfaces, with their terms of use and quality of service, are described well enough for automatic access.

Meeting harmonised standards or common specifications gives a presumption of conformity.

**What it means for the design.** If the 1+MG system counts as a data space, the data models and the metadata models must be described publicly, and the access interfaces, with their quality of service, well enough for automatic access. Delegated acts, harmonised standards or common specifications under Art. 33 may add requirements, and sector rules such as the European Health Data Space (<Acronym id="EHDS" />) can set further ones (Art. 44(2)).

**Still open.** Whether the system is a data space in this sense has not been assessed. B1MG+ found only that the interoperability requirements of the Act are likely to apply to the Genome EDIC <Cite id="b1mgplus-d2.8" />.

*Source:* Data Act, Regulation (EU) 2023/2854, Art. 1(3)(g), 33(1), 33(3), 33(8), 44(2), recital 103 <Cite id="data-act" />; <Cite id="b1mgplus-d2.8" />.

### Data processing services {#data-processing-services}

**What the source says.** Providers of data processing services, such as cloud services, must take adequate technical, organisational and legal measures, including contracts, to prevent third-country governmental access to, and transfer of, non-personal data held in the Union where that would conflict with Union or national law. They inform the customer of such a request before complying, except where it serves law enforcement. Under the Data Governance Act, public sector bodies that allow re-use of protected data, the persons granted the re-use, data intermediation services providers and recognised data altruism organisations have the same duty for the non-personal data in its scope, and inform the data holder.

**What it means for the design.** Where a part of the system runs on a data processing service, the provider must have these measures in place: whoever chooses and contracts the provider must check them. This applies whether or not the Genome EDIC becomes an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu) (EHDS Art. 89). Transfers of personal data stay under GDPR Chapter V.

*Source:* Data Act Art. 2(8), 32(1), 32(5) <Cite id="data-act" />; Data Governance Act Art. 31(1), 31(5) <Cite id="dga" />.

### Data held by public sector bodies {#public-sector-data}

**What the source says.** The Data Governance Act creates no duty to allow re-use and no legal basis for processing personal data. Where a public sector body is competent under national law to grant or refuse access for re-use of data protected as personal data:

- it may grant no exclusive rights (except, for a service in the general interest, for at most 12 months);
- it makes the conditions and the procedure for re-use public through the national single information point;
- it keeps the conditions non-discriminatory, transparent, proportionate and objectively justified;
- it may require re-use inside a secure processing environment it provides or controls, and may then verify the process and results.

Re-users may not re-identify data subjects, and notify the public sector body of a data breach that leads to re-identification. Data held by public undertakings or by educational establishments, and data whose supply is outside the body's public task, are outside these rules (Chapter II of the Act).

**What it means for the design.** Where a [1+MG Data Holder](/glossary#1mg-data-holder) is such a public sector body, the design can't give one User or User Organisation exclusive access to its data, and the conditions and procedure for access must be public and reachable from the national single information point. Users may not re-identify data subjects, and must notify the 1+MG Data Holder of a data breach that leads to re-identification. The Act permits, but does not require, a secure processing environment; the requirement to use one comes from the governance <GovRef id="VIII.3.3" />.

**Still open.** Which 1+MG Data Holders are public sector bodies in this sense has not been assessed.

*Source:* Data Governance Act, Regulation (EU) 2022/868, Art. 1(2), 1(3), 2(17), 3(1)(d), 3(2), 4, 5(1) to 5(5), 8(2) <Cite id="dga" />; <GovRef id="VIII.3.3" />.

### Artificial intelligence {#artificial-intelligence}

**What the source says.** The Artificial Intelligence Act does not apply to artificial intelligence systems or models developed and put into service for the sole purpose of scientific research and development, nor to research, testing or development before a system or model is placed on the market or put into service. Such activities must still follow applicable Union law, and testing in real world conditions is not covered by this exception. A provider of a high-risk artificial intelligence system that trains models with data must apply data governance practices that cover, among others, the data collection processes, the origin of the data and, for personal data, the original purpose of the collection. These duties apply from 2 December 2027 for high-risk systems under Annex III, and from 2 August 2028 for those under Annex I, such as medical devices.

**What it means for the design.** Training a model in a 1+MG secure processing environment for research is not, by itself, under the Artificial Intelligence Act; the GDPR and the governance keep applying. Art. 16(a) puts the duties of Art. 10 on the provider of the high-risk artificial intelligence system, not on whoever supplies the data. A User Organisation that later places such a system on the market, or puts it into service, needs, for each training dataset, its origin, collection process and original purpose of collection. The design should keep them with the data: the governance says that knowledge relevant for the use of the data, and for ethical and legal compliance throughout their life cycle, "is important to be documented" <GovRef id="VI.3.2" />.

*Source:* Regulation (EU) 2024/1689 (Artificial Intelligence Act), Art. 2(6), 2(8), 10(1), 10(2), 16(a), 113, as amended by Regulation (EU) 2026/1744 <Cite id="ai-act" />; <GovRef id="II.3" /> <GovRef id="VI.3.2" />.

### Further EU acts {#further-eu-acts}

**What the source says.** Other EU acts may also apply to parts of the system or to single organisations:

- the Critical Entities Resilience Directive (Directive (EU) 2022/2557), as transposed nationally;
- the Cyber Resilience Act;
- the Cybersecurity Act, which sets up European cybersecurity certification schemes for products, services and processes of information and communication technology;
- the Medical Devices Regulation;
- the Interoperable Europe Act.

**Still open.** B1MG+ assessed these acts on the June 2025 version of the governance. For most, whether and how they apply is open <Cite id="b1mgplus-d2.8" />.

*Source:* <Cite id="b1mgplus-d2.8" />.

### Proposed changes to EU acts {#proposed-changes}

**What the source says.** Some of the acts in chapter 2 may change. On 19 November 2025 the Commission proposed to amend the GDPR, the Data Act and the NIS2 Directive, among others, and to merge the Data Governance Act into the Data Act <Cite id="digital-omnibus-proposal" />. In November 2026 the proposal was not yet adopted. On 20 January 2026 the Commission proposed further changes to the NIS2 Directive, COM(2026) 13 <Cite id="nis2-proposal-2026" />, and a new act in place of the Cybersecurity Act, COM(2026) 11 <Cite id="csa2-proposal-2026" />. In December 2026 the proposal on the NIS2 Directive was not yet adopted.

**What it means for the design.** Chapter 2 and this appendix cite these acts as they are in force. Their articles may be renumbered or changed.

*Source:* <Cite id="digital-omnibus-proposal" /> <Cite id="nis2-proposal-2026" /> <Cite id="csa2-proposal-2026" />.

## National law, and countries outside the EU {#national-law}

These constraints apply in each [Genome EDIC Member Country](/glossary#genome-edic-member-country), and differ from one country to the next.

### National conditions {#national-conditions}

**What the source says.** National law may set more conditions: on the legal basis, on special categories, on minors and adults not able to consent, on deceased persons, and on screening for secondary findings. It may also set conditions on the processing of a national identification number, where the national identity link uses one (General Data Protection Regulation, <Acronym id="GDPR" />, Art. 87).

**What it means for the design.** Conditions differ per country, and the design can't assume one set for all: the system must be able to apply, to the data of each country, the conditions that hold there.

- *What else can differ.* The limits of the rights of [data subjects](/glossary#data-subject) (GDPR Art. 23, 89(2)), a duty to obtain prior authorisation from the data protection authority for a task in the public interest (GDPR Art. 36(5)), and the conditions for using a national identification number (GDPR Art. 87) can also differ per country.
- *Where the conditions are known.* Under the governance, the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) must be the knowledge repository for the conditions that national law adds <GovRef id="VI.1.4" />. Each Genome EDIC Member Country also records them in its [national implementation profile](/glossary#national-implementation-profile).
- *Minors, and adults not able to consent.* National law sets the age of consent to research, the assent procedure, and who consents for an adult not able to consent. A 1+MG recommendation advises asking a minor who comes of age for consent, or at least offering an opt-out <Cite id="b1mg-special-subjects" />. So a choice recorded for a minor may have to be renewed: the design can't treat it as final.
- *Screening for secondary findings.* The 1+MG Data Governance doesn't cover screening for secondary findings. It can happen only under national healthcare legislation, is limited to national datasets, and needs no cross-border access through 1+MG <GovRef id="II.4" />.

*Source:* GDPR Art. 6(2), 9(4), 23, 36(5), 87, 89(2), recital (27) <Cite id="gdpr" />; national law; <GovRef id="VI.1.4" /> <GovRef id="VI.4.1" /> <GovRef id="VII.5.2" /> <GovRef id="II.4" />; <Cite id="b1mg-special-subjects" />.

### Iceland, Liechtenstein and Norway {#eea-countries}

**What the source says.** An EU act applies in Iceland, Liechtenstein and Norway, the countries of the European Economic Area outside the EU, only once it is in force under the Agreement on the European Economic Area (Art. 7). On 24 December 2026, this was so for the GDPR, but not for the European Health Data Space (<Acronym id="EHDS" />), the NIS2 Directive, Decision (EU) 2022/2481, the Data Act, the Data Governance Act, the Artificial Intelligence Act and some other acts cited in chapter 2 <Cite id="eea-lex" />.

**What it means for the design.** The design can't assume that these acts apply in every Genome EDIC Member Country, so the system must also work without what the EHDS or the NIS2 Directive brings, such as a [health data access body](/glossary#health-data-access-body), the opt-out or incident reports. For a Member Country outside the EU, each act must be checked.

*Source:* Agreement on the European Economic Area, Art. 7; <Cite id="eea-lex" />.

## What each Member Country must put in place {#member-country}

These constraints apply to every [Genome EDIC Member Country](/glossary#genome-edic-member-country). The governance makes each country's government responsible for having the national structures, people and tools in place <GovRef id="I" />. Each country records how it meets these constraints in its [national implementation profile](/glossary#national-implementation-profile) ([template](/appendix/national-profile-template)).

### Conflicts of interest {#conflicts-of-interest}

**What the source says.** The Member Country is responsible that any potential conflict of interest is mitigated <GovRef id="V.1.4" />. The governance names these cases:

- A [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp) that confirms compliance must not assess its own work.
- A [1+MG Data Holder](/glossary#1mg-data-holder) may have a conflict if it is also an IT infrastructure provider. It may also have one if it is a [1+MG Data Provider](/glossary#1mg-data-provider) that does research with the same data.
- The [Local DAC](/glossary#local-dac) through which a 1+MG Data Holder reviews access requests, internal or external, must have no conflict of interest: the 1+MG Data Holder must mitigate it <GovRef id="VII.4.6" />.

**What it means for the design.** One organisation may hold several roles <GovRef id="III" />. The design can't assume one organisation per role: the system must also work where one organisation holds several.

*Source:* <GovRef id="V.1.4" /> <GovRef id="VII.4.6" /> <GovRef id="III" />.

### Compliance check before publication {#compliance-check-before-publication}

**What the source says.** Before a dataset is published, a check must show that data and metadata comply with the 1+MG and the national or regional requirements. The 1+MG NCP, or entities acting on its behalf at national or regional level, perform it. The 1+MG NCP confirms compliance to the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc), which publishes the metadata only after this confirmation.

**What it means for the design.** The check runs at country level, because the [Genome EDIC](/glossary#genome-edic) has no access to the data, not even to the 1+MG cohort datasets that it discloses as controller <GovRef id="III" />. It also covers the legal and ethical compliance of making the data available <GovRef id="VI.4.4" />, so the system must be able to take in the evidence of the legal basis with the dataset. The Genome EDIC CC provides tools that support it, and receives the compliance confirmation, the documentation of the checks performed and the metadata.

*Source:* <GovRef id="VI.4.4" /> <GovRef id="VI.4.2" /> <GovRef id="III" />.

### Tools for data subjects {#tools-for-data-subjects}

**What the source says.** Each Member Country must have tools to inform [data subjects](/glossary#data-subject), to obtain their consent or let them object where applicable, as a rule for each planned project <GovRef id="VII.5.2" />, and, to the extent possible and required, to let them exercise their rights <GovRef id="V.2.4" />: ideally a national information portal.

**What it means for the design.** The system must work with the tools that each country uses: the design can't assume a portal built only for the Genome EDIC.

- *National services.* Interaction with data subjects is national, including the information and rights services. Where a country can't serve its data subjects, the Genome EDIC should offer its own information portal, as an exception <GovRef id="V.2.2" />.
- *Interfaces.* The Genome EDIC CC provides the interfaces between the central information database and the national and local information portals <GovRef id="V.2.2" />.
- *Tools a country may use.* The Genome EDIC CC should also offer modular tools: an information portal, a consenting app and an identification management service <GovRef id="VII.5.5" />.
- *Existing solutions first.* The governance recommends building on pre-existing national solutions or, where none exist yet, striving for common solutions with the national implementation of the European Health Data Space (<Acronym id="EHDS" />), where applicable <GovRef id="V.2.4" />.

**Still open.** Whether data subjects are asked again for healthcare reuse and for recruitment into clinical studies <GovRef id="VII.5.3" />.

*Source:* <GovRef id="V.2.4" /> <GovRef id="I" /> <GovRef id="V.2.2" /> <GovRef id="VII.5.2" /> <GovRef id="VII.5.3" /> <GovRef id="VII.5.5" />; GDPR Art. 7, 12–22 <Cite id="gdpr" />.

### Translation {#translation}

**What the source says.** The 1+MG NCP translates the information for data subjects, where applicable, into a language they understand, in addition to the English versions from the Genome EDIC CC. The choice of languages should cover at least the official languages of the country. Automated translation needs quality checks, and must not lead to violations of privacy. 1+MG NCPs may collaborate on this task.

**What it means for the design.** The system must be able to show data subjects this information in the languages of their country. The design can't assume one language, or translation done centrally, or an automated translation that reaches data subjects without a quality check.

*Source:* <GovRef id="V.2.5" /> <GovRef id="VIII.1.3" />.

### Identity link {#identity-link}

**What the source says.** The Member Country must provide national IT that reliably links the identity of a data subject to their [key-coded identifiers](/glossary#key-coded-identifier). Genomic data and clinical, phenotypic and demographic data should be stored separately, and ideally be linked to different key-coded identifiers.

**What it means for the design.**

- The link is national. Where it sits is a national choice.
- A country may have an entity that converts between key-coded identifiers and the identifiers used under the EHDS. It could also keep this link, but only with a national legal basis. The governance asks countries to strive for one <GovRef id="VII.5.2" />; the design can't assume that every country has it.
- The governance recommends the separate storage ("should"). The system implements it as mandatory.

**Still open.** The interfaces to the link.

*Source:* <GovRef id="VI.4.1" /> <GovRef id="VII.5.2" />.

### Reaching data subjects {#reaching-data-subjects}

**What the source says.** There must be a national information chain to reach data subjects, with a reliable link from project-specific identifiers to the identity of the data subject and to a way of contacting them, ideally through a data subject information portal. It informs them of a possible participation in observational studies and clinical trials, according to the preferences they have expressed <GovRef id="VIII.5.1" />. The governance addresses this duty to the "1+MG NCP/1+MG Data Providers", and doesn't say how the two share it.

**What it means for the design.** Reaching out to data subjects should be done at national level, with secure arrangements that follow data minimisation <GovRef id="VIII.5.2" />. [Users](/glossary#user) get no direct contact data of data subjects <GovRef id="VIII.5.1" />.

**Still open.** The interfaces of the chain.

*Source:* <GovRef id="VIII.5.2" /> <GovRef id="VIII.5.1" />.

### Reaching treating healthcare professionals {#reaching-treating-healthcare-professionals}

**What the source says.** For [healthcare reuse](/glossary#healthcare-reuse), the 1+MG NCP must have an information chain to reach treating healthcare professionals, set up with the relevant actors at national level. It tells those who have agreed to be contacted <GovRef id="VIII.4.4" /> that a User needs additional information. They can answer, within the patient's consent and the 1+MG DAC's approval <GovRef id="VIII.5.1" />, in a secure exchange that doesn't show the User who they are, or reject the request. The 1+MG NCP must be able to tell the professional which data subject is concerned, in the identity management the professional uses.

**What it means for the design.**

- Users are given no identities or direct contact data of treating healthcare professionals or data subjects <GovRef id="VIII.4.1" />, so the design can't let a User contact a professional directly.
- The 1+MG User Portal links to the communication channels set up at national level <GovRef id="VIII.5.3" />.
- The chain may need a link between the key-coded identifier and the identifier the professional uses.

**Still open.** The interfaces of that link.

*Source:* <GovRef id="VIII.4.4" /> <GovRef id="VIII.4.5" /> <GovRef id="VIII.5.1" /> <GovRef id="VIII.5.2" /> <GovRef id="VIII.4.1" /> <GovRef id="VIII.5.3" />.

### Chain for incidental findings {#chain-for-incidental-findings}

**What the source says.** The 1+MG NCP establishes a communication chain on [incidental findings](/glossary#incidental-findings), jointly with the Genome EDIC CC and relevant entities at national level. The chain informs 1+MG Data Providers on any requirements for incidental findings in the context of 1+MG. 1+MG Data Providers obtain the data subjects' consent on the communication of incidental findings. They should have policies and processes to handle such findings, subject to national policies.

**What it means for the design.**

- The national route differs per country: the governance recommends agreeing it jointly rather than predetermining one information flow <GovRef id="VIII.11.3" />.
- A flag tells the User whether to report such a finding. It is set only where the data subject has consented and the country returns such findings <GovRef id="VIII.11.1" />.

**Still open.** Roles and responsibilities are still to be investigated.

*Source:* <GovRef id="VIII.11.3" /> <GovRef id="VIII.11.4" /> <GovRef id="VIII.11.1" />.

## What must be in place before data are included {#before-inclusion}

A dataset enters the [Genome EDIC Secondary Use Framework](/glossary#genome-edic-secondary-use-framework-edic-suf) only when the conditions in [2.2](/constraints/organisational) are met: signed agreements, a positive ethics assessment, a legal basis for making the data available and one for holding them (consent to disclose them to a research, policy or quality management project comes later), informed [data subjects](/glossary#data-subject), and no restrictions from intellectual property. Only *Informed data subjects* has an entry here. Two of the others are explained in the part on the law: the legal bases in [Legal basis of the Genome EDIC](#edic-decision), and intellectual property in [Intellectual property](#intellectual-property). One more condition is further down, in [Impact assessments the governance requires](#impact-assessments-of-the-governance).

### Informed data subjects {#informed-data-subjects}

**What the source says.** The [1+MG Data Provider](/glossary#1mg-data-provider):

- has informed the data subjects, also about their principal rights, the exceptions that may apply, and the possible limits of these rights when the data are used later;
- has obtained what the legal basis requires: their consent, or an opt-in or opt-out;
- has agreed how to ask for consent with the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp), the [1+MG Data Holder](/glossary#1mg-data-holder) and the [Genome EDIC](/glossary#genome-edic), so that any imbalance of power is mitigated;
- has said how data subjects can be reached later;
- has recorded their preferences and objections as <Acronym id="ELSI" /> metadata, available alongside the data.

**What it means for the design.** The design must keep these preferences and objections alongside the data: later uses depend on them. The way to reach data subjects is set at inclusion, and may differ per 1+MG Data Provider.

*Source:* <GovRef id="VI.1.5" /> <GovRef id="V.2.3" />; GDPR Art. 7, 13, 14, 21 <Cite id="gdpr" />.

## Who decides what {#who-decides-what}

These constraints say who takes which decision, and which tasks the governance itself assigns. The [Genome EDIC Assembly of Members](/glossary#genome-edic-assembly-of-members) is the governing level, and decides on the principles and the minimum requirements <GovRef id="I" />. The [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc) prepares its decisions <GovRef id="V.1.2" />. Committees and working groups turn the principles into technical requirements <GovRef id="II.1" />. Each [Genome EDIC Member Country](/glossary#genome-edic-member-country) decides how it implements the system nationally <GovRef id="I" />.

The first two entries give in full what the two lists of [2.2](/constraints/organisational) give in short.

### Decisions of the Assembly of Members {#decisions-of-the-assembly-of-members}

**What the source says.** The Assembly of Members decides, for all countries:

- *Policies.* The risk and quality management policy framework, which guides the service provision and the underlying IT infrastructure, including tools; the security and <Acronym id="ELSI" /> policies. It also ensures that an information security management system (<Acronym id="ISMS" />) is implemented <GovRef id="V.1.1" />.
- *Purposes, measures and models.* The scope of purposes, the technical and organisational measures (<Acronym id="TOM">TOMs</Acronym>), the data models and ontologies, the scientific metadata models and ontologies, which should include quality labels, and the minimum ELSI metadata models <GovRef id="VI.1.1" />.
- *Rights of data subjects.* The standard policies on [data subjects'](/glossary#data-subject) rights, including any standard limitations of those rights <GovRef id="V.2.1" />.
- *Redress.* The right of [User Organisations](/glossary#user-organisation) to redress procedures on access decisions <GovRef id="VII.5.6" />.
- *Local IT infrastructure.* The requirements for functionalities, security and performance that local IT infrastructure must meet to be [1+MG compliant](/glossary#1mg-compliant-local-it-infrastructure) <GovRef id="III" />.
- *Publications.* The publication policy, which it makes public, and the legal framework that allows peer reviewers' access where the journal requires it <GovRef id="VIII.7.2" />.

**Still open.** The content of the publication policy.

*Source:* <GovRef id="I" /> <GovRef id="III" /> <GovRef id="V.1.1" /> <GovRef id="V.2.1" /> <GovRef id="VI.1.1" /> <GovRef id="VII.5.6" /> <GovRef id="VIII.7.2" />.

### Decisions of each Member Country {#decisions-of-each-member-country}

**What the source says.** Each Member Country decides, for itself:

- *Responsibility for disclosure.* The national strategy for who takes the legal responsibility for giving access to the data (downstream disclosure), and, where applicable, which organisations are its [1+MG Data Holders](/glossary#1mg-data-holder), before any data are included <GovRef id="VI.1.3" />. Where a [1+MG compliant dataset](/glossary#1mg-compliant-datasets) should also be made available under the European Health Data Space (<Acronym id="EHDS" />), the 1+MG Data Holder should be chosen so that it can also become a [health data holder](/glossary#health-data-holder) for these data <GovRef id="VI.1.3" />.
- *Conditions for inclusion.* The conditions for including data that follow from its legal or policy background, including whether data are collected with an opt-in or an opt-out <GovRef id="VI.1.4" />.
- *Support for 1+MG Data Providers.* Whether [1+MG Data Providers](/glossary#1mg-data-provider) get support for transforming and documenting their data, and which national entity gives it: the [1+MG NCP](/glossary#1mg-national-coordination-point-1mg-ncp), the [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) where it acts as [1+MG Data Host](/glossary#1mg-data-host), or another entity. The support is not obligatory if the necessary results can be achieved without it <GovRef id="VI.2.3" /> <GovRef id="VI.3.3" />.
- *Compliance check.* Which entity performs the compliance check of data and metadata <GovRef id="VI.4.4" />.
- *National roles.* Which organisation takes which national role, including who runs the IT infrastructure <GovRef id="III" /> <GovRef id="VI.4.6" />. The choice should meet the requirements for data protection by design and by default, which include the quality and risk management framework and avoiding unnecessary copies of the data <GovRef id="VI.4.6" />.
- *Review of access requests.* Who reviews access requests for [1+MG cohort datasets](/glossary#1mg-cohort-datasets), for [research](/glossary#research), [policy development](/glossary#policy-development) and [quality management in healthcare](/glossary#quality-management-in-healthcare): 1+MG Data Providers, [Local DACs](/glossary#local-dac) or another body that the country finds suitable <GovRef id="VII.4.7" />. For 1+MG compliant datasets it is not the country that decides: each 1+MG Data Holder determines how its access decision is taken at national level <GovRef id="VII.4.6" />.
- *Pooling.* Whether, for research, its data may be streamed or temporarily [pooled](/glossary#pooling) <GovRef id="VIII.3.4" />. For 1+MG compliant datasets, the decision on pooling now rests with the 1+MG Data Holder. The rule and its conditions are in [2.2](/constraints/organisational#access-and-use).
- *Data subjects.* How data subjects are informed, and where the identity link sits <GovRef id="V.2.4" /> <GovRef id="VI.4.1" />.
- *Questions on the data.* Whether national law obliges 1+MG Data Providers or, where they did not collect the data from the data subjects, the original data collectors to answer certain questions on the data (additional metadata) <GovRef id="VIII.5.4" />.

**What it means for the design.** What a Member Country decides can differ from one country to the next: the design can't assume one answer for all.

*Questions on the data.* A 1+MG Data Provider must respond, within a reasonable time, when its 1+MG NCP needs a clarification for an access procedure <GovRef id="VII.2.6" />. Only the legislator can create a wider duty: the [Genome EDIC](/glossary#genome-edic) can't oblige third parties such as original data collectors. Without such a law, a 1+MG Data Provider that did not collect the data itself may not have the information, nor any means to oblige the original collector to give it <GovRef id="VIII.5.4" />. So the design can't assume that these questions get an answer.

**Still open.**

- At which level the type of a dataset is chosen.
- Whether the decision on pooling for 1+MG compliant datasets moves to country level. For now, it rests with the 1+MG Data Holder <GovRef id="VIII.3.4" />.

*Source:* <GovRef id="III" /> <GovRef id="V.2.4" /> <GovRef id="VI.1.3" /> <GovRef id="VI.1.4" /> <GovRef id="VI.2.3" /> <GovRef id="VI.3.3" /> <GovRef id="VI.4.1" /> <GovRef id="VI.4.4" /> <GovRef id="VI.4.6" /> <GovRef id="VII.2.6" /> <GovRef id="VII.4.6" /> <GovRef id="VII.4.7" /> <GovRef id="VIII.3.4" /> <GovRef id="VIII.5.4" />.

### Impact assessments the governance requires {#impact-assessments-of-the-governance}

**What the source says.** The governance treats the disclosure of genomic and health data as high-risk processing <GovRef id="VII.5.4" />. It requires a data protection impact assessment (<Acronym id="DPIA" />), with prior consultation of the data protection authorities, in these cases:

- by the 1+MG Data Provider, before it includes any data subjects <GovRef id="VI.1.5" />;
- by the 1+MG Data Holder or the Genome EDIC CC, for the principal procedures of [subject-level data discovery](/glossary#subject-level-data-discovery) <GovRef id="VII.2.2" />;
- by the 1+MG Data Holder, with the support of the Genome EDIC CC, for the data disclosure procedure of 1+MG compliant data, before the first access is granted, with regular updates <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" />;
- by the Genome EDIC CC, for the information portal and the consenting app, and for 1+MG cohort data <GovRef id="VII.5.5" />.

Where a single disclosure exhibits a high risk, the 1+MG Data Holder also performs a specific DPIA <GovRef id="VII.5.4" />.

So it goes further than the General Data Protection Regulation (<Acronym id="GDPR" />) in three points:

- *Consultation.* The GDPR asks for it only where the controller can't mitigate a high risk (Art. 36(1)): see [Data protection impact assessment](#impact-assessment). The governance asks for it in each case of the list above, also where the risk is mitigated: some authorities expect to be consulted on processing with a very high risk <GovRef id="VI.1.5" />. For the specific DPIA of a single disclosure, it asks for none: there the rule of the GDPR applies.
- *Inclusion on the basis of a law.* Under the GDPR, a DPIA may not be needed where a law is the legal basis and such an assessment was made when that law was adopted (Art. 35(10)). The governance has no such exception. One DPIA may cover several similar inclusions (Art. 35(1)).
- *Updates.* The GDPR asks for a review where necessary, at least when the risk changes (Art. 35(11)). The governance asks for regular updates of the DPIAs on the disclosure procedure and on the information portal <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" />.

**What it means for the design.** None of this processing can start before the DPIA and the prior consultation that cover it. The safeguards of the discovery search engine follow from its DPIA <GovRef id="VII.2.3" />.

*Source:* GDPR Art. 35(1), 35(10), 35(11), 36(1) <Cite id="gdpr" />; <GovRef id="VI.1.5" /> <GovRef id="VII.2.2" /> <GovRef id="VII.2.3" /> <GovRef id="VII.5.4" /> <GovRef id="VII.5.5" />.

### Contracts and data use agreements {#contracts-and-data-use-agreements}

**What the source says.**

- *Framework of contracts.* The Genome EDIC CC provides a framework of contracts that covers the rights and responsibilities of all actors, with information and training materials <GovRef id="V.1.2" />.
- *Data use agreement.* Each [data use agreement](/glossary#data-use-agreement) follows a standard template of the Genome EDIC CC: general conditions derived from the data governance, and flexible elements for the request. The flexible elements are the requestor, the project, the data requested, any special conditions, the [controller](/glossary#controller) for the disclosure and the fees <GovRef id="VIII.2.1" />. The general conditions can't be negotiated <GovRef id="VIII.2.2" />.
- *Data processing agreement.* The Genome EDIC CC signs a data processing agreement, which names the sub-processors and the technical and organisational measures <GovRef id="VIII.2.1" />.
- *Enriched data.* The templates also set the terms for returning enriched or improved data, with a reference to the legal basis for the return where applicable <GovRef id="VIII.9.2" />.
- *Healthcare reuse.* For [healthcare reuse](/glossary#healthcare-reuse), the templates also cover reporting observations and asking patients to have their data included <GovRef id="VIII.10.2" />.
- *Archiving.* The Genome EDIC CC provides the contracts under which national entities hold an archive as [processors](/glossary#processor) or sub-processors of the User Organisation <GovRef id="VIII.8.2" /> <GovRef id="VIII.8.3" />.

**What it means for the design.**

- Between agreements made from the same template, only the flexible elements differ, so the access request and the access decision must hold what fills them.
- The data processing agreement is "with the User" <GovRef id="VIII.2.1" />. The User Organisation signs it, because it is the controller for the use <GovRef id="VII.1.3" />, and the Genome EDIC is its processor <GovRef id="VIII.1.2" />.

**Still open.**

- Whether the Genome EDIC may sign the data use agreement on behalf of the 1+MG Data Holders, for 1+MG compliant datasets <GovRef id="VII.5.5" />.
- For personal data, the legal basis for returning enriched or improved data. It is not ensured yet.

*Source:* <GovRef id="V.1.2" /> <GovRef id="VII.1.3" /> <GovRef id="VII.5.5" /> <GovRef id="VIII.1.2" /> <GovRef id="VIII.2.1" /> <GovRef id="VIII.2.2" /> <GovRef id="VIII.8.2" /> <GovRef id="VIII.8.3" /> <GovRef id="VIII.9.1" /> <GovRef id="VIII.9.2" /> <GovRef id="VIII.10.2" />.

## Membership and scope {#membership-and-scope}

These constraints limit from when the system can offer data, and which countries, which data and which [Users](/glossary#user) it serves: they follow from who can be a member of the [Genome EDIC](/glossary#genome-edic), and from the scope of the governance.

### Membership of the Genome EDIC {#membership-of-the-genome-edic}

**What the source says.**

- A Member State can be a member of the Genome EDIC only if it provides a financial or non-financial contribution; it then has voting rights (Decision (EU) 2022/2481, Art. 15(1)).
- A Member State that provides neither may join as an observer, without voting rights (Art. 15(3)).
- Once the Genome EDIC is set up, other Member States may become members at any time, on fair and reasonable terms set in the Statutes of the Genome EDIC (Art. 15(2), 17(1)(a)).
- The Statutes may also allow members that are not Member States: countries outside the EU that are associated to a relevant Union programme, international organisations of European interest, and public or private entities (Art. 11(3), 15(4)). As long as the Decision is not in force under the Agreement on the European Economic Area, this is also the only way for Iceland, Liechtenstein and Norway to become members <Cite id="eea-lex" />.

**What it means for the design.** An observer is not a member, so an observer country is not a [Genome EDIC Member Country](/glossary#genome-edic-member-country) <GovRef id="III" />. The system must be able to take in further Member Countries at any time: the design can't assume a fixed set of countries that run national parts of the system.

**Still open.** Whether the Genome EDIC will allow members that are not Member States.

*Source:* Decision (EU) 2022/2481, Art. 11(3), 15(1) to 15(4), 17(1)(a) <Cite id="dddp" />; <GovRef id="III" />.

## Decided outside the Genome EDIC {#decided-outside}

These constraints apply only if the [Genome EDIC](/glossary#genome-edic) becomes an [authorised participant in HealthData@EU](/glossary#authorised-participant-in-healthdataeu): some decisions that shape the system are then taken outside it. The legal conditions for joining [HealthData@EU](/glossary#healthdataeu) and for staying connected are in [2.1](/constraints/legal) and further up, under [HealthData@EU: if the Genome EDIC joins](#healthdata-eu). The sources are the European Health Data Space (<Acronym id="EHDS" />) <Cite id="ehds" /> and the Commission's implementing act on HealthData@EU, which is still a **draft** <Cite id="hdeu-ia-draft" />.

### HealthData@EU steering group {#healthdata-eu-steering-group}

**What the source says.**

- *The steering group.* The HealthData@EU steering group takes the operational decisions on the development and operation of HealthData@EU. It has one representative per Member State, appointed from the relevant national contact points, and each Member State has one vote. Authorised participants may be invited to exchange information and views, as observers (EHDS Art. 95(1), 95(2), 95(3), 95(5)) <Cite id="ehds" />.
- *The Commission.* The Commission provides the central services in accordance with those decisions (EHDS Art. 96(2)) <Cite id="ehds" />.
- *Releases.* In the Commission's **draft** implementing act, the steering group approves the technical documentation and the major releases with their timelines, and each connected entity implements a major release within the approved timeline (draft Art. 6(3), 7(3)) <Cite id="hdeu-ia-draft" />.
- *Connection.* In the same **draft**, the steering group also authorises the connection of an entity that applies as authorised participant under EHDS Art. 75(4) (draft Art. 6(3), 15(5)) <Cite id="hdeu-ia-draft" />.

**What it means for the design.** The Genome EDIC has no vote on these decisions: the interfaces, releases and timelines of its connection are set by others, and the design must be able to follow them.

*Source:* EHDS Art. 95(1), 95(2), 95(3), 95(5), 96(2) <Cite id="ehds" />; the Commission's draft implementing act on HealthData@EU, Art. 6(3), 7(3), 15(5) <Cite id="hdeu-ia-draft" />.

### Capacities of an authorised participant {#capacities-of-an-authorised-participant}

**What the source says.** In the Commission's **draft** act on HealthData@EU, an authorised participant must have, to join and stay connected:

- qualified expertise in information technology, cybersecurity, data protection and health data governance;
- documented governance and operational arrangements for the systems under its control;
- risk management, incident response, business continuity and disaster recovery arrangements;
- the operational capacity to take part in compliance checks, testing, change management and incident coordination;
- named operational, technical and security contacts, kept up to date;
- the technical capabilities to implement the technical documentation and to connect.

It may rely on external expertise or service providers, but stays responsible for compliance.

**What it means for the design.** The Genome EDIC must meet these criteria, including the named contacts. Where a [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider) or another supplier runs parts of the connection, the responsibility stays with the Genome EDIC.

*Source:* the Commission's draft implementing act on HealthData@EU, Art. 9(1), 9(2), 16(1)(b) <Cite id="hdeu-ia-draft" />.

## Audit, certification and accreditation {#audit-certification-accreditation}

These constraints apply to the [Genome EDIC Central Coordination (Genome EDIC CC)](/glossary#genome-edic-central-coordination-genome-edic-cc), to the [Genome EDIC national entities](/glossary#genome-edic-national-entities) and to every [1+MG IT infrastructure provider](/glossary#1mg-it-infrastructure-provider).

### Policies and minimum requirements {#policies-and-minimum-requirements}

**What the source says.**

- *The Genome EDIC CC, in its own work.* The Genome EDIC CC implements the risk and quality management policy framework and the <Acronym id="ELSI" /> and security policies in its own work and procedures, including external auditing or certification where applicable.
- *The Genome EDIC national entities.* The national entities ([1+MG NCPs](/glossary#1mg-national-coordination-point-1mg-ncp), IT infrastructure providers, [1+MG Data Holders](/glossary#1mg-data-holder) and others) implement the minimum requirements for audit and certification that the Genome EDIC CC sets.
- *Further controls.* Where necessary, the Genome EDIC CC also introduces controls to monitor adherence beyond audits and certifications.

**What it means for the design.** No part of the system is exempt, central or national. The design can't assume that audits and certificates are the only checks.

**Still open.** Which controls the Genome EDIC CC introduces beyond audits and certifications: the governance doesn't say.

*Source:* <GovRef id="V.1.2" />.

### Secure platforms and their documentation {#secure-platforms-and-their-documentation}

**What the source says.**

- *Secure platforms.* Every 1+MG IT infrastructure provider must implement secure platforms in accordance with the risk and quality management policy framework <GovRef id="V.1.3" />, and one that provides a [secure processing environment](/glossary#secure-processing-environment-spe) (<Acronym id="SPE" />) offers an IT platform that complies with it <GovRef id="VIII.3.3" />. The framework should also guide how risks to business continuity and to the performance of the services are handled <GovRef id="V.1.1" />.
- *Documentation.* Every 1+MG IT infrastructure provider must also document its local operations, including local standard operating procedures and risk management practices, and provide information for the compliance controls of the [Genome EDIC](/glossary#genome-edic) <GovRef id="V.1.3" />.
- *Support for controllers.* Every 1+MG IT infrastructure provider must support the relevant controllers in performing a data protection impact assessment <GovRef id="V.1.3" />.

**What it means for the design.** The Genome EDIC must be able to obtain this documentation and information from every provider, and each controller what its impact assessment needs. The governance names no service management standard, so the design can't assume one.

*Source:* <GovRef id="V.1.1" /> <GovRef id="V.1.3" /> <GovRef id="VIII.3.3" />.

### External audit and certification {#external-audit-and-certification}

**What the source says.**

- *Every 1+MG IT infrastructure provider.* At minimum, an audit of its operations on risk management and data protection, by suitable external entities, in accordance with the framework that the Genome EDIC CC defines; and/or striving for certification of its risk management system in accordance with ISO 27001, NIST or similar.
- *A provider whose SPE pools data.* A 1+MG IT infrastructure provider that provides an SPE used to temporarily [pool](/glossary#pooling) data from other Member Countries, where the intended data use isn't feasible in a federated way, must obtain that certification. Working towards it is not enough.

**What it means for the design.** The design can't assume that every provider holds a certificate: an external audit, or work towards certification, may be all there is. Data from other Member Countries can't be pooled in an SPE whose provider doesn't hold the certification.

**Still open.** Whether working towards certification without an external audit is enough.

*Source:* <GovRef id="V.1.3" />.
