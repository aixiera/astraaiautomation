import FadeContent from '../components/reactbits/FadeContent/FadeContent.jsx';

// Home-page links into the money page and the blog cluster (internal links for readers and crawlers).
const GUIDES = [
  ['/ai-front-desk-for-clinics', 'AI front desk for clinics in Canada', 'What it does, what stays with your team, and how it goes live.'],
  ['/blog/ai-phone-calls-medical-clinic-canada', 'Medical answering service for clinics', 'What a medical answering service does with after-hours calls, and what stays with staff.'],
  ['/blog/how-our-ai-booking-assistant-works', 'How our AI booking assistant works', 'A builder\u2019s look inside the clinic booking assistant.'],
  ['/blog/is-ai-front-desk-software-pipeda-compliant', 'Is AI front desk software PIPEDA compliant?', 'What Canadian clinics should check before using AI at the front desk.'],
  ['/blog/best-ai-agency-medical-clinics-canada', 'Choosing an AI agency for a clinic', 'Ten questions to ask before you hire one.'],
];

export default function Guides() {
  return (
    <section id="guides" className="section" aria-labelledby="guides-title">
      <FadeContent duration={0.6}>
        <span className="eyebrow">Guides</span>
        <h2 id="guides-title" className="h2 max-w-3xl">Plain-English guides for clinic owners.</h2>
      </FadeContent>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {GUIDES.map(([href, title, text]) => (
          <li key={href}><a href={href} className="card block p-5 text-fg-2 hover:text-fg"><span className="font-semibold text-fg">{title}</span><br /><span className="text-sm text-muted">{text}</span></a></li>
        ))}
        <li><a href="/blog" className="card block p-5 text-fg-2 hover:text-fg"><span className="font-semibold text-fg">All guides</span><br /><span className="text-sm text-muted">Every post on the blog.</span></a></li>
      </ul>
    </section>
  );
}
