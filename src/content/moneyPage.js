// The money page: /ai-front-desk-for-clinics. Content lives here so the React page, routeMeta.js (title, schema)
// and scripts/prerender-routes.mjs (static HTML for crawlers) all read the same text.
// Rules: Canada only (no province or city), guarantee wording exact, no "approval" claims, no Canadian-servers claim,
// voice answering and text-back are separate services, no price, address or phone.
export const MONEY_PATH = '/ai-front-desk-for-clinics';
export const MONEY = {
  path: MONEY_PATH,
  title: 'AI Receptionist & Front Desk for Clinics in Canada | Astra',
  description: 'AI receptionist and front desk for Canadian clinics: 24/7 booking, missed-call text-back, intake forms and recall. Live in 7 days. Results in 14.',
  h1: 'AI receptionist and front desk for clinics in Canada',
  updated: '2026-12-14',
  keyword: 'ai receptionist for clinics',
  answer: '**The short answer:** an AI receptionist (also called an AI front desk) takes over the repetitive, rule-based work at a clinic\u2019s front desk: answering common questions, booking appointments 24/7, texting back missed calls, sending confirmations, collecting intake forms and running patient recall. Your team stays in charge of clinical questions, urgent symptoms and anything unusual. Astra builds and sets this up for Canadian clinics, starting with optometry. Live in 7 days. Results in 14. Or a full refund.',
  body: [
    { h2: 'What an AI front desk does' },
    { p: 'Astra\u2019s front-desk automation covers four jobs, plus voice answering as a separate option:' },
    { ul: [
      '**Booking assistant and missed-call text-back.** It replies to chat messages day or night, answers questions from your clinic\u2019s own FAQ, checks real calendar availability, books the slot and sends a confirmation. Every missed call gets a text back, and every chat message gets a reply, within 60 seconds.',
      '**Intake and forms.** After a booking, the patient gets a short intake form by email. The answers land in your clinic\u2019s sheet, on their booking, with nothing retyped. Your team gets a short summary automatically once the form is submitted.',
      '**Patient outreach and recall.** Follow-up for overdue patients, so people who are due for a visit hear from you.',
      '**Administrative automation.** Moving data between the tools your front desk already uses, so staff stop copying it by hand.',
      '**Voice answering (separate service).** Answering calls by voice is a different service from text-back and chat booking. The live demos are chat only, so ask on the free assessment how voice would be scoped for your clinic.',
    ] },
    { h2: 'See it before you decide' },
    { p: 'The [live demo](/demo) uses fake data and a fictional clinic. Demo 1 is the chat assistant that answers FAQs and books an eye exam. Demo 2 is the intake form with an AI summary and follow-up emails. Try to break them.' },
    { h2: 'What stays with your team' },
    { p: 'An AI front desk should not judge symptoms. Clinical questions, urgent symptoms and upset patients go to a person. When a message sounds urgent, the assistant gives a fixed safety message first. It does not give medical advice.' },
    { h2: 'How it works' },
    { ol: [
      '**Free 15-minute call.** A Google Meet where we look at where your front desk loses time, and I tell you plainly whether automation would help.',
      '**System design in writing.** You see how it will work before anything is built.',
      '**Go live in 7 days** once we have your system access, forms and patient list.',
      '**Results in 14 days.** The results window starts at go-live. [Guarantee terms](/#guarantee) apply.',
    ] },
    { h2: 'Who it is for' },
    { p: 'Canadian clinics with a small front desk that is busy with phones, forms and reminders. We start with optometry, and we are honest on the call about whether another type of clinic is a fit. Astra builds automation only. We do not run ads or sell leads.' },
    { h2: 'Cost, data and privacy' },
    { p: 'It is one one-time price for all four services, shared on your free call. Your clinic pays its own AI and software accounts directly, usually about $15 to $40 CAD a month, so there is no markup and no lock-in. Your clinic owns its data, and we never resell or reuse it. No software is compliant on its own, so we agree with each clinic how information is handled and where it is stored before we start. Read [what to check about PIPEDA](/blog/is-ai-front-desk-software-pipeda-compliant). This is general information, not legal advice.' },
    { h2: 'Guides on the same topic' },
    { ul: [
      '[Medical answering service and after-hours calls](/blog/ai-phone-calls-medical-clinic-canada)',
      '[AI receptionist for Chinese medicine and acupuncture clinics in Canada](/blog/ai-receptionist-for-chinese-medicine-clinics-canada)',
      '[How our AI booking assistant works](/blog/how-our-ai-booking-assistant-works)',
      '[What changes for staff and patients with an AI front desk](/blog/ai-front-desk-staff-patients-soft-review)',
      '[AI patient recall for optometry clinics in Canada](/blog/ai-patient-recall-optometry-clinics-canada)',
      '[How to choose an AI agency for a medical clinic in Canada](/blog/best-ai-agency-medical-clinics-canada)',
    ] },
  ],
  faq: [
    { q: 'What is an AI front desk for a clinic?', a: 'It is software that handles the repetitive front-desk work: answering common questions from your FAQ, booking appointments, sending confirmations, collecting intake forms and following up. Your staff handle anything clinical, urgent or unusual.' },
    { q: 'Will an AI receptionist replace my front desk staff?', a: 'No. It takes the repetitive work off their plate so they can focus on the patient in front of them. Anything unusual goes to them.' },
    { q: 'Does it answer phone calls by voice?', a: 'Voice answering is a separate service from missed-call text-back and chat booking. The live demos are chat only. Ask on the free assessment how voice would be scoped for your clinic.' },
    { q: 'What happens after hours or in an emergency?', a: 'The booking assistant works day or night. If a message sounds urgent, it gives a fixed safety message first, such as telling the person to call emergency services, and does not give medical advice.' },
    { q: 'Does it work with our booking software?', a: 'Usually, yes. We check your booking and records systems on the free call. If a direct connection is not possible, we use secure forms or booking links instead.' },
    { q: 'How fast is it live, and what is the guarantee?', a: 'Live in 7 days. Results in 14. Or a full refund. The results window starts at go-live, and the guarantee terms are at astraaiautomation.com/#guarantee.' },
    { q: 'Is an AI front desk PIPEDA compliant?', a: 'No software is compliant on its own. It depends on consent, how your clinic uses it and what the vendor does with data. We agree how information is handled and where it is stored with each clinic before we start.' },
    { q: 'Is an AI front desk the same as an AI receptionist for clinics?', a: 'Most clinic owners use the two terms for the same front-desk work: answering routine patient questions, booking appointments around the clock, texting back missed calls, collecting intake forms and following up with overdue patients. At Astra, the core setup covers chat booking, missed-call text-back, intake forms, patient recall and admin workflows, while live voice phone answering is scoped as a separate option on the free assessment.' },
  ],
};
