---
title: "AI Patient Recall for Optometry Clinics in Canada"
slug: ai-patient-recall-optometry-clinics-canada
description: "How an optometry clinic in Canada can bring overdue patients back with text recall: who is due, what CASL consent needs, and what to track. Not legal advice."
date: 2026-12-10
updated: 2026-12-21
author: Kairui Bi
keywords:
  - "optometry patient recall"
  - "optometry recall system canada"
  - "ai patient recall for optometry"
  - "eye exam reminder text"
  - "overdue patients optometry"
  - "optometry recall CASL"
  - "optometry front desk automation"
primaryKeyword: "optometry patient recall"
cluster: "Patient growth"
faq:
  - q: "What is patient recall in optometry?"
    a: "Recall is how a clinic contacts patients who are due or overdue for their next eye exam: a text, email, postcard or call that invites them to book. It is different from a reminder for an appointment that is already booked."
  - q: "How often should optometry patients be recalled?"
    a: "The Canadian Association of Optometrists suggests annual exams for ages 6 to 19 and 65 and over, and every two years for healthy adults 20 to 64. Only the examining optometrist can set the interval for a specific patient, so your recall rules should come from your clinicians."
  - q: "Do I need consent to text patients about an eye exam?"
    a: "Probably, in some form. Canada's anti-spam law (CASL) covers commercial electronic messages, and an invitation to book an exam is likely one. Implied consent from an existing business relationship has time limits, so check your list and your wording with your own advisor."
  - q: "Can AI send recall messages for me?"
    a: "Software can build the due list, send a short text with a booking link, stop when the patient books, and route replies to your team. People should still set the rules, approve the wording and handle every reply that is not a simple booking."
  - q: "Does recall mean calling patients with an automated voice?"
    a: "No. This post covers text and email recall. Automated voice calls are a separate service with their own consent, recording and privacy questions."
---
# AI Patient Recall for Optometry Clinics in Canada

**The short answer:** recall is the quiet engine of an optometry practice. The patients on your overdue list already know you, already have a file, and are usually one clear message away from booking. Software can find who is due, send a short text with a booking link, stop when the patient books and hand every reply to your team. The hard parts are not technical. They are choosing the right interval, having a valid consent basis, and keeping the message free of health details.

I'm Kairui Bi, founder of Astra AI Automation in Canada. I build front-desk automation for Canadian clinics, starting with optometry. I am a builder and not a lawyer, so treat the consent and privacy points below as orientation and confirm them with your own advisor.

## What recall is, and what it is not

Recall means contacting patients who are due or overdue for their next exam. A **reminder** is a message about an appointment that is already booked. They look similar on a phone, but they work differently:

- A reminder protects a slot you already filled.
- A recall creates a new booking from someone who has drifted away.

Both matter. I wrote about reminders and no-shows in [how to get more patients by not losing the ones you have](/blog/get-more-patients-medical-clinic-canada). This post is about the second one.

## Who is actually due?

Start with your clinicians, not with software. The Canadian Association of Optometrists publishes a [position statement on eye exam frequency](https://www.opto.ca/sites/default/files/resources/documents/CAO_Position_Statement_Eye_Exam_Frequency_ENG.pdf) (reviewed July 2024). For low-risk patients without symptoms, it suggests:

| Age group | Suggested comprehensive exam frequency |
|---|---|
| Birth to 24 months | First exam between six and nine months |
| 2 to 5 years | At least one exam |
| 6 to 19 years | Annually |
| 20 to 64 years | Every two years |
| 65 and over | Annually, or as recommended |

The same statement says that only the examining clinician can decide when a particular patient should return, especially for high-risk or symptomatic patients. So a recall rule such as "due 12 months after the last exam" is a starting point. Your optometrists should confirm the intervals, and anyone with a clinical follow-up should stay out of automated recall and go to a person.

Coverage for eye exams and the rules for who qualifies differ by province, and change. A recall message should not tell a patient what their plan covers.

## The consent question (CASL)

Canada's anti-spam law, [CASL](https://fightspam.gc.ca/eic/site/030.nsf/eng/00304.html), focuses on commercial electronic messages: messages that encourage participation in a commercial activity. An invitation to book an eye exam is likely one, so I treat recall texts and emails as if CASL applies unless a lawyer tells me otherwise.

CASL allows implied consent in some cases. The CRTC's [guidance on implied consent](https://crtc.gc.ca/eng/com500/guide.htm) describes an existing business relationship: for example, a patient who bought a service from you within the two years before the message, or who made an inquiry within the six months before it. Express consent is not time-limited, but implied consent is.

That has a practical consequence for recall lists:

- A patient last seen 14 months ago may well fall inside the two-year window.
- A patient last seen four years ago may not. They need a different route, such as a postcard or a call from staff, or an express opt-in collected another way.
- Whatever the basis, every message needs to identify the clinic and give a working way to opt out, and opt-outs must be honoured promptly. The CRTC guidance says within 10 business days.
- If you ever have to show consent, the burden of proof is on the sender. Keep a record of how and when each patient's consent was obtained.

This is orientation, not legal advice. Ask your advisor to review your list rules and your message wording once, before the first send.

## Keep the message boring

A text message is not a private channel. Recall wording should carry as little information as possible:

- The clinic's name and a plain invitation: "It's time to book your next eye exam."
- A booking link and a way to reply STOP.
- No diagnoses, no condition names (such as a diabetic eye exam), no prescription details, no mention of what the exam is for.

The same minimum-collection habit applies to the booking page. Ask for what the booking needs. For the wider privacy checklist, see [how to integrate AI into a clinic in BC](/blog/integrate-ai-medical-clinic-bc).

## A recall workflow that holds up

1. **Define due rules with your optometrists.** Interval by age group and any exclusions (patients under active clinical follow-up, patients who have asked not to be contacted, patients who have moved).
2. **Export and clean the list.** Take it from your practice software. Remove duplicates, missing contact details and anyone without a valid consent basis.
3. **Split by consent basis.** Patients inside the implied-consent window go to text or email. Others go to a human route.
4. **Write one short message and one follow-up.** Keep a clear cap on how many messages one patient can receive.
5. **Link straight to booking.** The fewer taps between the message and a booked slot, the better.
6. **Stop on booking, reply or opt-out.** Nothing is more irritating than a recall text after the patient has already booked.
7. **Send replies to staff.** Questions about symptoms, billing or insurance go to a person with the context attached.
8. **Review weekly.** Look at the numbers below and change one thing at a time.

## What to track

I won't quote an industry average here, because published figures vary and your clinic is the one that matters. Track your own:

- How many patients were due.
- How many were contacted (and how many were left out for consent or clinical reasons).
- How many replied, booked and then actually attended.
- How many opted out.

If the opt-out count climbs, the wording or the list is wrong. Fix that before you send more.

## Where AI helps, and where it does not

Software is good at the repetitive parts: finding the due list, sending the message on schedule, stopping at the right moment and logging what happened. A chat assistant can also answer routine replies such as hours or location and offer booking times, which I describe in [how our AI booking assistant works](/blog/how-our-ai-booking-assistant-works). People should handle clinical questions, complaints and anything unusual. I cover that split in [what changes for front-desk staff and patients](/blog/ai-front-desk-staff-patients-soft-review).

Be clear about scope when you compare vendors. Text and email recall is one thing. An automated voice call that rings patients is a separate service with its own consent and recording questions. I explain the difference in [what AI can take over on the phones](/blog/ai-phone-calls-medical-clinic-canada).

Recall is one part of the front desk. For booking, missed-call text-back and intake, see our [AI receptionist for optometry clinics](/blog/ai-receptionist-for-optometry-clinics-canada).

One honest note about my own demos: the live demos on [/demo](/demo) show a chat booking assistant and an intake form, with fake data. They do not run a recall campaign, and I have no recall results to publish. The recall flow on this site is a description of how I would set it up with a clinic.

## FAQ

### What is patient recall in optometry?

Recall is how a clinic contacts patients who are due or overdue for their next eye exam: a text, email, postcard or call that invites them to book. It is different from a reminder for an appointment that is already booked.

### How often should optometry patients be recalled?

The Canadian Association of Optometrists suggests annual exams for ages 6 to 19 and 65 and over, and every two years for healthy adults 20 to 64. Only the examining optometrist can set the interval for a specific patient, so your recall rules should come from your clinicians.

### Do I need consent to text patients about an eye exam?

Probably, in some form. CASL covers commercial electronic messages, and an invitation to book an exam is likely one. Implied consent from an existing business relationship has time limits, so check your list and your wording with your own advisor.

### Can AI send recall messages for me?

Software can build the due list, send a short text with a booking link, stop when the patient books, and route replies to your team. People should still set the rules, approve the wording and handle every reply that is not a simple booking.

### Does recall mean calling patients with an automated voice?

No. This post covers text and email recall. Automated voice calls are a separate service with their own consent, recording and privacy questions.

## Want to look at your overdue list?

If you would like a second pair of eyes on how recall could work at your clinic, I offer a free 15-minute assessment. I will tell you plainly whether automation would help. [Book a free 15-minute assessment](/assessment/book), or [try the live demos first](/demo).

For the full picture of what Astra builds, see [AI front desk for clinics in Canada](/ai-front-desk-for-clinics).
