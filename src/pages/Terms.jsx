import LegalLayout from './LegalLayout.jsx';
import { CONTACT_EMAIL } from '../config.js';

const S = [
  { h: 'About these terms', p: ['These terms apply to your use of astraaiautomation.com and to enquiries made through it. Paid work is governed by a separate written agreement, which takes priority if the two differ.'] },
  { h: 'Free assessment', p: ['The AI opportunity assessment is free and creates no obligation for either side. Booking or completing it does not form a contract for services.'] },
  { h: 'Proposals and scope', p: ['After the assessment we may offer a written proposal that sets out the work, the result to be measured, the measurement period, the price and the timeline. Work starts only after you accept it in writing.'] },
  { h: 'Results-based payment', p: ['Where a proposal includes results-based pricing, the remaining balance is due only once the agreed result is met within the agreed period, measured as described in the proposal. Any deposit, third-party software costs and out-of-pocket expenses are listed in the proposal and are payable as stated there.'] },
  { h: 'Changes and cancellation', p: ['Changes to scope are agreed in writing and may change the price or timeline. Either party may end a project as set out in the proposal; work completed and costs already incurred up to that point remain payable.'] },
  { h: 'No guaranteed outcomes', p: ['Figures on this website, including the savings calculator, are examples or estimates, not promises. Actual results depend on each clinic’s systems, staff and patients.'] },
  { h: 'Automated and AI output', p: ['Automations and AI tools can make mistakes. They are designed to handle administrative tasks and to pass clinical, urgent or unusual matters to your staff. They do not provide medical advice. Your clinic remains responsible for patient care and for reviewing how the tools are used.'] },
  { h: 'Third-party services', p: ['Projects may rely on third-party software such as booking, messaging, AI or hosting platforms. Those services are governed by their own terms, and we are not responsible for their outages or changes.'] },
  { h: 'Ownership', p: ['Your clinic owns its data and the accounts we set up for it. On full payment, you receive the right to use the workflows, configurations and documentation we deliver for your business. We keep our general know-how, templates and tools.'] },
  { h: 'Confidentiality and publicity', p: ['We keep your business and patient information confidential. We will not name your clinic or publish results without your written permission.'] },
  { h: 'Website use', p: ['The site content is provided for general information. Do not misuse the site, attempt to disrupt it or submit unlawful, harmful or patient health information through it.'] },
  { h: 'Limitation of liability', p: ['To the extent permitted by law, the website is provided “as is”, and Astra is not liable for indirect or consequential losses arising from its use. Liability under a paid engagement is set out in that engagement’s agreement.'] },
  { h: 'Governing law and contact', p: [`These terms are governed by the laws of British Columbia and the federal laws of Canada that apply there. Questions: ${CONTACT_EMAIL}.`] },
];

export default function Terms() {
  return <LegalLayout title="Terms of service" updated="December 7, 2026" intro="Please read these terms before using this website or requesting an assessment." sections={S} />;
}
