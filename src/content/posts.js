import { MD_POSTS } from './posts.generated.js';

// Blog posts. To add a post, copy one of the objects below and give it a new slug.
// The site (routes, titles, meta tags, JSON-LD, sitemap and the blog index) is built from this list,
// so nothing else needs editing.
//
// body blocks:  { h2: 'Heading' }  { h3: 'Subheading' }  { p: 'Paragraph' }  { ul: ['Item'] }  { ol: ['Item'] }
// Optional fields: keywords: ['a', 'b'], faq: [{ q: 'Question?', a: 'Answer.' }], updated: 'YYYY-MM-DD'.
// Easier for long posts: drop a markdown file with front matter into content/posts/ (see its README).
// Inline links inside text: [label](/path)  (internal paths or full https:// URLs).
// Dates are ISO (YYYY-MM-DD). Keep description to about 150 characters.
// House rule: no invented statistics, client names, testimonials or citations. Write from what we built.

const HAND_POSTS = [
  {
    slug: 'how-our-ai-booking-assistant-and-intake-automation-work',
    title: 'How our AI booking assistant and intake automation work: a plain-language technical review',
    description: 'A plain-language look under the hood of our clinic booking assistant and intake automation: n8n, AI with a fallback, Google Calendar, Sheets and privacy.',
    date: '2026-12-09',
    tag: 'Technical review',
    keywords: ['AI booking assistant', 'clinic automation', 'n8n', 'patient intake'],
    body: [
      { p: 'This is a look under the hood of the two demos on our [demo page](/demo). Both run for a fictional clinic called Clearview Eye Care, with example data only. I’m writing it for clinic owners and managers, so I’ll skip the code and explain what each part does and why we built it that way. It describes what we built, not a promise about every setup: each clinic’s version is adjusted to its own tools and rules.' },
      { h2: 'The building blocks' },
      { p: 'Both demos run on n8n, a workflow tool. Think of a workflow as a flowchart that actually executes: something happens (a patient sends a chat message, a booking is created) and a chain of steps runs one after another. n8n connects to the tools clinics already use, so nobody has to replace their calendar or spreadsheets. Each demo is made of the same few parts:' },
      { ul: [
        'A trigger: a chat message on the website, or a new booking.',
        'An AI model that reads the message and decides what to do next.',
        'Google Calendar, to check open times and to create, move or cancel visits.',
        'Google Sheets as the record: the clinic’s FAQ answers, appointments and a chat log.',
        'Gmail, to send the patient a confirmation and to alert the clinic team.',
      ] },
      { h2: 'Demo 1: the chat booking assistant' },
      { p: 'When a chat message arrives, the first step is a session message cap. A conversation stops after 25 messages, which keeps a runaway or abusive chat from running up cost. Next, the workflow reads the clinic’s FAQ rows from a Google Sheet and gives them to the AI as its reference. That matters: the assistant answers from your own text about hours, prices and insurance rather than from guesswork. If the answer isn’t in the sheet, it should say so and point the patient to your team.' },
      { p: 'For bookings, the AI can use a small set of tools: check calendar availability, book the appointment, save it to a sheet, email the patient a confirmation, and notify the clinic team. It can also find an existing appointment and move or cancel it, updating the calendar event and the sheet row together so the two never disagree. Every conversation is also written to a chat log row, so staff can review what was said.' },
      { p: 'If someone describes an emergency, the assistant is instructed not to try to book. It tells them to contact emergency services or the clinic directly.' },
      { h2: 'Why there is a fallback AI model' },
      { p: 'The assistant has a primary AI model and a second one wired in as a fallback. If the first provider is slow or down, the workflow can switch to the second instead of leaving a patient staring at a spinner. For a tool that is meant to work at 2 a.m., a fallback is basic reliability rather than a luxury. A short memory window keeps the last few turns of the conversation, so patients don’t have to repeat themselves.' },
      { h2: 'Demo 2: intake form and nurture' },
      { p: 'After a new booking is created, a second workflow emails the patient a link to a form that takes about three minutes. The form asks more than 20 questions: patient details, health and medications, family history, insurance and email consent. The answers are checked and saved to the sheet. If the patient hasn’t finished, the workflow waits, rechecks the booking row, and sends a reminder only if the form is still not done.' },
      { p: 'When the form comes in, an AI step writes a short staff summary and adds tags such as “New Patient”, “Diabetic” or “URGENT”. The summary is emailed to the clinic team, and the patient sees a thank-you page. A staff member reads one short note instead of working through a long form before the visit.' },
      { h2: 'Privacy-safe by design' },
      { p: 'Clinic data is sensitive, so the design starts from restraint:' },
      { ul: [
        'Approval first. Nothing is sent to a patient without the clinic’s approval. In Demo 2, emails go out only if you approve.',
        'Your accounts. The workflows run against Google, Gmail and n8n accounts your clinic owns, so you can see everything and switch it off.',
        'No health details in chat. The chat asks visitors not to enter health information, and clinical or unusual questions go to your team.',
        'Clear disclosure. The assistant says it is an AI and not a person, and our [privacy policy](/privacy) lists the providers that process chat messages.',
        'Example data only. Both demos use a fictional clinic and a test calendar.',
      ] },
      { p: 'None of this replaces your own obligations. Under Canadian privacy law (PIPEDA, and provincial health privacy laws where they apply) the clinic stays responsible for patient information. We scope each build with that in mind, and I’d recommend confirming the requirements with your privacy officer or regulator before going live.' },
      { h2: 'What this means for a real clinic' },
      { p: 'A real setup swaps the example calendar, sheets and FAQ for yours, then adjusts the rules: which appointment types can be booked, how far ahead, and who gets the alerts. We test with your staff before anything reaches a patient. You can try the chat on the [demo page](/demo) and look at the workflow screenshots for each demo. If you’d like to see how it would map onto your clinic, [book a free assessment](/assessment/book).' },
    ],
  },
  {
    slug: 'what-changes-for-front-desk-staff-and-patients',
    title: 'What actually changes for your front desk and your patients',
    description: 'A non-technical look at what an AI booking assistant and intake automation change day to day for front-desk staff and patients, and what they don’t.',
    date: '2026-12-09',
    tag: 'Soft review',
    keywords: ['front desk', 'AI booking assistant', 'patient intake', 'clinic automation'],
    body: [
      { p: 'Most conversations about automation start with the technology. This one starts at the front desk. If you run a clinic, the question that matters is simpler: what will my team and my patients notice? This is a plain-English review of what changes, what doesn’t, and what to watch for, based on the booking assistant and intake automation we built for our [demo page](/demo).' },
      { h2: 'What your staff stop doing' },
      { p: 'The biggest change is the small, repetitive jobs that sit between a patient deciding to book and the patient walking in. In the demo setup, the assistant takes care of these:' },
      { ul: [
        'Answering the same questions about hours, prices and insurance, at any time of day.',
        'Checking the calendar and booking the visit.',
        'Typing the booking into the calendar and then into a spreadsheet.',
        'Sending a confirmation email, and alerting the team about the new booking.',
        'Moving or cancelling a visit when a patient asks.',
        'Chasing patients for intake forms, and reading long forms before the visit.',
      ] },
      { p: 'None of those tasks is hard. They are just constant, and they land at the worst moments: while someone is checking in at the desk, or after closing time.' },
      { h2: 'What your staff still do' },
      { p: 'This is the part I’d want to know about as an owner. The assistant does not replace judgment. Clinical or unusual questions go to your team. An upset patient, an insurance edge case, a request that doesn’t fit the rules: those are still handled by a person. Nothing is sent to a patient without your approval, so someone on your team stays in charge of what goes out under the clinic’s name.' },
      { p: 'There is also a new, light job: reading the chat log and the short intake summaries. That takes minutes, and it is how you notice if the assistant keeps getting a question wrong, so you can fix the FAQ.' },
      { h2: 'What patients notice' },
      { ul: [
        'An answer at 10 p.m. instead of a voicemail.',
        'No hold music while the desk is busy.',
        'A confirmation email straight after booking.',
        'A short form on their own phone before the visit, instead of a clipboard in the waiting room.',
        'A clear label that they are talking to an AI, with an easy route to a person.',
      ] },
      { p: 'Some patients will always prefer a phone call, and that’s fine. The assistant is an extra door into the clinic, not a replacement for the front door.' },
      { h2: 'What the front desk day looks like' },
      { p: 'Picture the morning. Overnight, a few people asked about prices and two booked an eye exam. Their visits are already in the calendar, with confirmations sent. A new patient’s intake form is done, and a short summary with tags is waiting for the clinician. Your team opens the day by reading what happened instead of catching up on it, and the phone has fewer routine calls on it.' },
      { h2: 'What can go wrong' },
      { p: 'It’s worth being honest about this. An assistant answers from the FAQ you give it, so stale hours or old prices produce wrong answers. Some patients will find a chatbot impersonal. A patient might describe something urgent in the chat. That is why the demo is built to avoid booking emergencies, to route clinical questions to your team, and to log every conversation. We also recommend a short weekly review of the chat log in the first month. Privacy matters too: please read how we handle it in the [privacy policy](/privacy), and keep health details out of chat.' },
      { h2: 'What the time savings look like' },
      { p: 'On the demo page we show our own estimates of time saved, clearly labelled as estimates. They are simple multiplications of minutes per task by patients per day, and your own numbers depend on your call volume and how many tasks you automate. The easiest way to get a realistic figure is to look at one real week at your desk and count the repetitive tasks.' },
      { h2: 'How to start small' },
      { p: 'You don’t need to automate everything at once. Most clinics would start with the one task that interrupts the desk most, then add more once the team trusts it. Our offer is live in 7 days, results in 14, or a full refund, and the details are on the site. If you want to talk it through for your clinic, [book a free assessment](/assessment/book). It’s 15 minutes, with no cost and no obligation.' },
    ],
  },
  {
    slug: 'local-seo-checklist-for-canadian-clinics',
    title: 'A practical local SEO checklist for Canadian clinics',
    description: 'Local SEO for Canadian clinics: Google Business Profile, consistent NAP, reviews, location pages, schema, page speed and a clear booking button.',
    date: '2026-12-09',
    tag: 'SEO suggestions',
    keywords: ['local SEO', 'Google Business Profile', 'clinic website', 'online booking'],
    body: [
      { p: 'When someone searches for an optometrist, dentist or physiotherapist near them, a handful of clinics show up on the map and the rest don’t. You don’t need an agency to improve your odds. This checklist covers the basics we apply to our own site, in the order I’d tackle them. I’m not promising rankings, because nobody can. These steps make your clinic easier for patients and for search engines to understand and trust.' },
      { h2: '1. Claim and complete your Google Business Profile' },
      { p: 'For “near me” searches, your Google Business Profile is usually more important than your website. Claim it, verify it, and fill in everything:' },
      { ul: [
        'Choose the most accurate primary category, and add secondary ones only if they’re true.',
        'Keep hours correct, including holidays and any closures.',
        'List your services, add real photos of the clinic, and add your booking link.',
        'Check it every few months. Out-of-date hours cost you patients and reviews.',
      ] },
      { h2: '2. Make your name, address and phone number consistent' },
      { p: 'Search engines cross-check your clinic’s name, address and phone number (often called NAP) across your website, your profile and directories. Pick one exact format and use it everywhere. “Suite 200” in one place and “#200” in another, or an old phone number on a directory, creates doubt. Search for your clinic and fix mismatches one by one, starting with the most visible listings.' },
      { h2: '3. Ask for reviews, the right way' },
      { p: 'Reviews help patients choose, and they are a signal for local results. Ask every patient, in the moment, with a direct link to your review page. A few rules of thumb:' },
      { ul: [
        'Don’t offer rewards for reviews, and don’t only ask happy patients. Google’s policies prohibit both.',
        'Reply to reviews politely and briefly. Never confirm that someone is a patient, and never discuss their care in a public reply. Check your regulatory college’s guidance.',
        'If you request reviews by email or text, remember that Canada’s anti-spam law (CASL) can apply to commercial messages. Confirm your consent practices.',
      ] },
      { h2: '4. Give each location its own page' },
      { p: 'If you have more than one location, each one deserves its own page on your website, with its own address, hours, phone number, parking and transit notes, the providers who work there, and an embedded map. Write each one by hand. Copying the same text across ten pages with the city swapped doesn’t help patients, and search engines are good at spotting it. A single-location clinic can do the same with a clear contact page.' },
      { h2: '5. Add structured data (schema)' },
      { p: 'Schema is a small block of code that tells search engines, in a format they read easily, who you are: your name, address, phone, hours and the type of business. Use LocalBusiness or a more specific type such as Dentist, Optician or MedicalClinic, and keep the details identical to your Business Profile. Test it with Google’s Rich Results Test or the Schema Markup Validator. It won’t guarantee anything, but it removes guesswork. For what it’s worth, our own pages carry this kind of markup too.' },
      { h2: '6. Make the site fast on a phone' },
      { p: 'Most patients will find you on a phone. Test your key pages in PageSpeed Insights and fix what it flags. The common culprits are oversized images, heavy plugins and embedded widgets that load before the page is useful. On this site, we convert photos to modern formats like AVIF and WebP and set sizes on every image. That’s the kind of low-effort fix that helps most clinic sites.' },
      { h2: '7. Put the booking button where people look' },
      { p: 'Traffic only matters if it turns into appointments. Put a clear “Book” button at the top of every page and again near the bottom, make it work with one tap on a phone, and send people to a single booking page rather than a long contact form. If patients also ask questions before they book, an assistant like the one on our [demo page](/demo) can answer them and book at any hour.' },
      { h2: '8. Write for real questions' },
      { p: 'Write a short page or section answering what patients actually ask you: what an exam involves, how long it takes, what insurance you accept, where to park. Use their words, put your city and service in the headings, and keep the pages up to date. If you serve patients in French, consider French versions of your key pages, and check any language requirements that apply in your province.' },
      { h2: 'Where to start' },
      { p: 'If you only have an afternoon: fix your Business Profile, make your name, address and phone number identical everywhere, and check that the booking button works on a phone. Then work through reviews, location pages and schema over the next few weeks. If you’d like a second pair of eyes on how patients find and book your clinic, [book a free assessment](/assessment/book).' },
    ],
  },
];

// Markdown posts (content/posts/*.md) are converted by scripts/build-posts.mjs into posts.generated.js.
// See content/posts/README.md for the front-matter format.
const all = [...HAND_POSTS, ...MD_POSTS];
const seen = new Set();
for (const p of all) {
  if (seen.has(p.slug)) throw new Error(`Duplicate blog slug: ${p.slug}`);
  seen.add(p.slug);
}
// Newest first (stable for equal dates).
export const POSTS = all.map((p, i) => [p, i]).sort((a, b) => (b[0].date.localeCompare(a[0].date)) || (a[1] - b[1])).map(x => x[0]);
export const POST_BY_SLUG = Object.fromEntries(POSTS.map(p => [p.slug, p]));
