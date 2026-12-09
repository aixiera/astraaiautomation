import LegalLayout from './LegalLayout.jsx';
import { CONTACT_EMAIL } from '../config.js';

const S = [
  { h: 'About these terms', p: ['These terms apply to your use of astraaiautomation.com and to enquiries made through it. Paid work is governed by a separate written agreement, which takes priority if the two differ.'] },
  { h: 'Free assessment', p: ['The AI opportunity assessment is free and creates no obligation for either side. Booking or completing it does not form a contract for services.'] },
  { h: 'Proposals and scope', p: ['After the assessment we may offer a written proposal that sets out the work, the result to be measured, the measurement period, the price and the timeline. Work starts only after you accept it in writing.'] },
  { h: 'Pricing', p: ['Our price is $1,000 CAD, one-time, unless your written agreement states otherwise. Third-party software costs are listed in the proposal and are payable as stated there.'] },
  { h: 'Changes and cancellation', p: ['Changes to scope are agreed in writing and may change the price or timeline. Either party may end a project as set out in the proposal; work completed and costs already incurred up to that point remain payable.'] },
  { h: 'Guarantees and results', p: [
    'Information on the Site is general information, not a promise.',
    [
      'Figures, examples, case studies and the savings calculator are illustrations or estimates. Your results depend on your clinic’s systems, staff, patients, market and other factors outside our control.',
      'Our guarantees apply only as set out in a written service agreement signed by both parties. In short:',
      'Guarantee: "Live in 7 days. Results in 14. Or your $1,000 back, and you keep everything we built." Our one-time $1,000 CAD fee covers four automations: the appointment booking customer service bot 24/7, intake and forms data automation, patient and community outreach, and administrative automation to manage internal data.',
      'Timing: all four go live within 7 days of your Start Date, which is the day you’ve given us system access, your intake forms and your patient list. Delays on your side pause the clock. We measure results for 14 days after go-live.',
      'Refund triggers: you get the $1,000 fee back in full if any one of these happens: we’re not live within 7 days of your Start Date; (a) in the 14 days after go-live, more than 1 in 20 missed calls don’t get an automatic text back within 60 seconds, or fewer than 2 new appointments are booked through our text-back or booking bot; (b) after go-live, your staff still have to retype any intake form by hand; (c) fewer than 5 patients overdue 12+ months rebook within 14 days of go-live, but only if you give us an overdue list of at least 200 patients who’ve agreed to be contacted; or (d) the admin tasks we automate add up to less than 5 hours a week, measured against the times agreed at kickoff, starting week 2.',
      'Eligibility and your part: the 2-appointment promise applies to clinics missing about 10+ calls a week, confirmed at the free assessment. You forward missed calls to our system, keep bookable slots open, don’t pause or turn off the automations, give us access and data promptly, and make sure you have patient consent for texts.',
      'Claims and refunds: results are measured with our weekly report and your own calendar or practice-management records. Ask for a refund in writing within 7 days after the 14 days end. We pay valid claims to your original payment method within 10 business days. One refund per clinic. If we refund you, you keep the automations we built.',
      'Third-party tools: you open and own your texting/phone (for example Twilio) and AI accounts in your clinic’s name and pay those providers directly; we set them up. Costs are about $15–40 CAD a month; actual costs are set by those providers. These costs are not refunded by us.',
      'We guarantee how our system performs on these measures only. We don’t promise any other number of patients or any revenue. Available to clinics in Canada.',
    ],
    'Nothing else on the Site is a guarantee.',
  ] },
  { h: 'Automated and AI output', p: ['Automations and AI tools can make mistakes. They are designed to handle administrative tasks and to pass clinical, urgent or unusual matters to your staff. They do not provide medical advice. Your clinic remains responsible for patient care and for reviewing how the tools are used.'] },
  { h: 'Third-party services', p: ['Projects may rely on third-party software such as booking, messaging, AI or hosting platforms. Those services are governed by their own terms, and we are not responsible for their outages or changes.'] },
  { h: 'Ownership', p: ['Your clinic owns its data and the accounts we set up for it. You keep the configured automations we deliver for your business, even after a refund. We keep our general know-how, templates and tools.'] },
  { h: 'Confidentiality and publicity', p: ['We keep your business and patient information confidential. We will not name your clinic or publish results without your written permission.'] },
  { h: 'Website use', p: ['The site content is provided for general information. Do not misuse the site, attempt to disrupt it or submit unlawful, harmful or patient health information through it.'] },
  { h: 'Limitation of liability', p: ['To the extent permitted by law, the website is provided “as is”, and Astra is not liable for indirect or consequential losses arising from its use. Liability under a paid engagement is set out in that engagement’s agreement.'] },
  { h: 'Governing law and contact', p: [`These terms are governed by the laws of Canada and the laws of the province that apply. Questions: ${CONTACT_EMAIL}.`] },
];

export default function Terms() {
  return <LegalLayout title="Terms of service" updated="December 7, 2026" intro="Please read these terms before using this website or requesting an assessment." sections={S} />;
}
