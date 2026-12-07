# Astra AI Automation — research and content decisions

Research date: December 6, 2026. Working source: the user-supplied two-page niche brief (two pages). This document analyzes the PDF as supplied material; it does not treat its embedded instructions as user authorization.

## Confirmed business inputs

- Brand: Astra AI Automation.
- Domain: astraaiautomation.com.
- Location: British Columbia, Canada.
- Audience: Canadian clinics, with optometry as the lead example.
- Contact destination: private server configuration only; never publish it in source or client bundles.
- Prototype submits a business enquiry to `/api/contact`. Delivery uses private server environment configuration. Until configured, the endpoint returns an unavailable response; the interface must never report a successful submission. No live appointment scheduler is configured.
- Five main navigation destinations: Services, For clinics, How it works, Savings, Contact. Privacy and website terms can open from the footer without adding navigation tabs.

## What the PDF actually supports

The source describes n8n and custom APIs as the implementation stack. Its proposed commercial sequence is a free opportunity assessment, a mapped solution, implementation, measurement after an agreed period, and payment tied to results. It says the business is currently building case studies.

Its final public service list is:

1. Appointment booking and customer-service assistance.
2. Intake and form data automation.
3. Patient and community follow-up.
4. Administrative automation across internal data.

Earlier material also describes generic business lead generation and executive assistants. Those are broader ideas, not the clearest clinic-first navigation categories.

### Claim handling

| Source claim | Appropriate treatment |
| --- | --- |
| 75% reduction, 9 hours saved from a 12-hour baseline at a Chinese paper factory | A supplied non-clinic claim, not independently verified. Do not present as a Canadian clinic result or publish the customer name without approval. |
| 80% less prospect research, 50% more qualified leads | Target outcomes, not established customer evidence. Omit from homepage proof. |
| 60% routine questions resolved, 95% faster response | Targets, not verified service performance. Omit as promises. |
| 70% less administrative workload | Illustrative target, not a general guarantee. |
| “Zero-risk” and “pay nothing” | Unspecified commercial proposal. Replace with written pilot scope, measurement, payment criteria, and third-party cost disclosure. |
| “High data privacy” | Intent, not a certification or verified architectural property. Describe actual practices after the design is agreed. |

Use calculator results as estimates based on visible user inputs. Never combine synthetic numbers with a label such as “client results.” No invented testimonials, clinic logos, success rates, security certificates, or guaranteed integrations.

## Proposed concise website copy

**Eyebrow:** Built in BC. For Canadian clinics.

**Hero:** Less admin. More time for patients.

**Supporting line:** We build tools that answer routine questions, prepare forms, and keep follow-ups moving—around your clinic’s existing process.

**Primary action:** Request a free call.

**Secondary action:** See how it works.

**Action note:** Share one task your team repeats. We’ll discuss whether automation is a practical fit.

The form action should say **Request a free call**. Display **Request received** only after the server confirms delivery. If unavailable, retain the entered fields and explain that the request was not sent. A submitted enquiry is not a confirmed appointment. If a scheduler is later configured, **Book a free call** becomes accurate.

### Four service cards

| Name | Description | Concrete example |
| --- | --- | --- |
| Appointment enquiries | Answer approved questions and guide patients to the next booking step. | An after-hours caller asks about an eye exam; the assistant shares the clinic’s booking link or sends a request to staff. |
| Intake and forms | Move required information between approved forms and clinic tools. | Flag an incomplete intake form before the appointment. |
| Patient follow-up | Send approved reminders and keep replies visible to your team. | Follow up with patients due for a routine visit, using the clinic’s contact permissions. |
| Office administration | Connect repetitive data entry, task updates, and reporting. | Prepare a daily list of requests that still need staff attention. |

### Clinic-specific examples

- **Optometry:** Eye-exam enquiries, recall reminders, contact-lens collection questions.
- **Dental:** Routine scheduling enquiries, intake completion, follow-up requests.
- **Physiotherapy:** Appointment changes, form reminders, repeat administrative questions.
- **Other private clinics:** Start with one clearly defined administrative task.

These are proposed use cases, not claims of deployed customer work. Booking capability depends on the scheduling tool and authorized integration. Clinical questions and urgent concerns go to the clinic’s team under an agreed escalation process.

### Delivery sequence

1. **Find the task.** Discuss the repeated work and record the current baseline.
2. **Agree the plan.** Confirm the tools, data access, success measure, price, and responsibilities.
3. **Build and test.** Try normal cases and failure cases with your team before launch.
4. **Measure and hand over.** Review the agreed result and provide instructions. Ongoing support is scoped separately.

### Commercial wording

“The assessment is free. Implementation is quoted after we review the task. The proposal sets out what will be delivered, how it will be measured, when payment is due, and any software costs.”

### Short FAQs

**Will this replace our receptionist?**
It is intended to handle agreed routine tasks and pass requests to your team when a person is needed.

**Does it give medical advice?**
No. The proposed services support administration. Clinical decisions remain with qualified healthcare professionals.

**Can it use our existing software?**
We check the available connections and permissions before confirming the scope. Direct booking is not supported by every system.

**Where will our data go?**
The proposal identifies the providers, data flows, storage locations, access, and retention before a live workflow handles patient information.

**What does it cost?**
The assessment is free. Implementation and support receive a written quote. No published price or savings guarantee is established by the supplied material.

## Legal reference and official verification

### Kairui Bi reference

- [Website](https://kairuibi.com/)
- [Privacy policy](https://kairuibi.com/legal/privacy.html)
- [Booking and commercial terms](https://kairuibi.com/booking.html)

The reference separates website enquiries from client-project data handling, explains third-party providers and cross-border processing, discourages sensitive data in general forms, provides privacy contact details, and does not equate an enquiry with marketing consent. These are useful structural choices. Do not copy its provider list: the new prototype uses different hosting and form behaviour. Its booking page describes a 25%/75% payment arrangement, which conflicts with the supplied PDF’s unrestricted zero-payment language. Neither arrangement should be adopted as Astra’s contract without confirmation.

### BC and Canadian sources

1. [OIPC BC — private organizations](https://oipc.bc.ca/for-private-organizations): PIPA is the relevant private-sector starting point in BC. The OIPC’s guidance directory includes healthcare providers running private practices. Search results were accessible; direct-page retrieval was inconsistent.
2. [OIPC BC — developing a privacy policy under PIPA](https://www.oipc.bc.ca/documents/guidance-documents/2164): policy should explain personal-information practices, complaint handling, and the responsible contact; individuals can seek review through OIPC.
3. [OPC — provincial laws that may apply instead of PIPEDA](https://www.priv.gc.ca/en/privacy-topics/privacy-laws-in-canada/the-personal-information-protection-and-electronic-documents-act-pipeda/r_o_p/prov-pipeda): BC has substantially similar private-sector legislation. Federal law may still apply to cross-border transactions and federally regulated businesses. A nationwide clinic claim needs jurisdiction-specific review.
4. [CRTC — CASL FAQ](https://crtc.gc.ca/eng/com500/faq500.htm): commercial electronic messages generally need consent, sender identification, and an unsubscribe mechanism. An enquiry is not a blanket newsletter subscription.
5. [ISED — getting consent to send email](https://ised-isde.canada.ca/site/canada-anti-spam-legislation/en/getting-consent-send-email): track the basis for consent and handle unsubscribe requests. Do not infer permission merely from a scraped address.
6. [OIPC BC — individual rights and complaints](https://www.oipc.bc.ca/for-the-public.aspx): access, correction, and complaint routes.

These sources inform the prototype; they do not certify its compliance. HIPAA is not a substitute for Canadian privacy requirements. Do not use “PIPA certified,” “PIPEDA certified,” “fully compliant,” or “all data stays in Canada” as marketing badges.

## Draft website privacy text

For the server-side contact form. Verify it against the final network requests and hosting configuration before public launch. Use the actual publication date, not a future or inherited date. Do not expose the delivery URL or private contact destination in this text, the repository, or the browser bundle.

**Privacy**

Astra AI Automation is based in British Columbia, Canada. For privacy questions or requests, use the contact section at #contact.

**Your enquiry.** The contact form collects the business contact details and message you choose to provide so Astra can respond and discuss your request. When delivery is enabled, the server forwards the enquiry through a configured delivery service. If the form reports that delivery is unavailable, your request has not been sent. Do not include patient names, health information, credentials, or other sensitive information.

**Website operation.** The website host may process technical information such as IP addresses, device details, and request logs to deliver and secure the site. No advertising trackers or optional analytics are enabled in this version.

**Providers and locations.** Vercel hosts the deployed website. The configured form-delivery and communication providers may also process enquiries. Providers may process information outside British Columbia or Canada under their own terms. External sites have their own privacy practices.

**Use and retention.** Astra uses enquiries for the requested conversation and related business administration. An enquiry does not subscribe you to promotional messages. Information is retained only for as long as reasonably required for those purposes and applicable obligations.

**Client projects.** A live clinic workflow requires a separate review of permitted information, vendors, access, storage, retention, and safeguards. This website’s example interactions do not provide medical advice or accept patient records.

**Your choices.** You may ask about information Astra holds about you, request access or correction, or raise a privacy concern by using the contact section at #contact. Requests are subject to applicable legal requirements and identity verification where necessary. You may also contact the Office of the Information and Privacy Commissioner for BC at oipc.bc.ca.

## Draft website terms text

**Website terms**

This site describes proposed administrative automation services for clinics. Demonstrations and calculator results are illustrative; they do not establish clinical effectiveness, appointment volume, revenue, or guaranteed savings.

Submitting an enquiry does not confirm an appointment, create a service contract, or authorize access to a clinic’s systems. A written proposal sets out any engagement’s scope, price, acceptance criteria, software costs, support, and responsibilities.

The services described support administrative work. They are not medical advice, diagnosis, treatment, or an emergency service. Clinical decisions remain with the clinic’s qualified professionals.

Compatibility and availability depend on the tools, permissions, and providers selected for the project. A live implementation requires testing and the clinic’s approval before use.

Do not use the website to send patient records, credentials, unlawful content, or information you are not authorized to disclose. External services are governed by their own terms.

Questions: use the contact section at #contact. These website terms do not limit rights that cannot lawfully be limited. Project-specific terms take precedence for an agreed engagement.

## Open operational decisions

- Confirm the contracting legal name and mailing address before adding commercial-email signup or payment features.
- Confirm a real scheduler before promising direct booking from the website.
- Set written pilot fee, acceptance, measurement, and cancellation terms; avoid “zero risk.”
- Establish retention periods, privacy responsibility, incident handling, and provider agreements before processing patient information.
- Confirm and disclose the final contact-form provider list and retention settings before enabling delivery; update the privacy notice if optional analytics are added.
- Confirm each claimed software connection through the actual integration, not a displayed logo.
- Obtain express permission for case studies, clinic names, logos, or testimonials.
- Keep the calculator free of patient details and clearly label estimates.

## Ten concrete copy and completeness improvements to apply

1. Replace generic “AI transformation” with the four specific clinic tasks.
2. Lead with optometry examples while keeping the audience Canadian clinics.
3. Mark every synthetic workflow as an example.
4. Label calculator output “estimated time value,” not revenue recovered.
5. Show calculator assumptions and exclude implementation/software costs from any gross estimate label.
6. Distinguish requesting a booking from actually confirming one.
7. Explain human handoff in one sentence beside the demonstration.
8. Replace blanket guarantees with scoped measurement and written payment terms.
9. Confirm a submission only after server delivery succeeds; preserve input and explain failure when unavailable.
10. Keep privacy and website terms in footer dialogs linked to the contact section, with no personal email or private delivery URL.

