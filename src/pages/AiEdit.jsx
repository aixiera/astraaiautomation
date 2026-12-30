import { useState } from 'react';
import { Mail, Play, Plus } from 'lucide-react';
import RichText from '../components/RichText.jsx';
import useJsonLd from '../components/useJsonLd.js';
import { jsonLdFor } from '../routeMeta.js';
import { AIEDIT, AIEDIT_PATH } from '../content/aieditPage.js';
import './blog.css';

function EmailCta({ href, label, size = 'md' }) {
  const sizes = { md: 'px-5 py-3.5 text-base', lg: 'px-7 py-4 text-lg' };
  return (
    <a
      href={href}
      className={`btn-shine group inline-flex items-center justify-center gap-2.5 rounded-full bg-accent font-semibold text-[#061018] shadow-[0_8px_30px_-8px_rgba(110,157,192,0.7)] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:bg-accent-strong ${sizes[size]}`}
    >
      <Mail className="size-[1.15em]" aria-hidden="true" />
      {label}
    </a>
  );
}

function DemoVideo() {
  const demo = AIEDIT.demoVideo;
  const id = (demo.youtubeId || '').trim();
  const [playing, setPlaying] = useState(false);
  const embedSrc = id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0` : '';
  const thumb = id ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : '';

  return (
    <section className="mx-auto max-w-6xl px-5 sm:px-8" aria-labelledby="aiedit-demo-video">
      <h2 id="aiedit-demo-video" className="text-xl font-semibold text-fg sm:text-2xl">{demo.heading}</h2>
      <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-2xl border border-line bg-panel">
        {!id && (
          <div className="absolute inset-0 grid place-items-center px-4 text-center text-sm text-muted sm:text-base" role="img" aria-label={demo.placeholder}>
            {demo.placeholder}
          </div>
        )}
        {id && !playing && (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            className="absolute inset-0 block w-full"
            aria-label={demo.playLabel}
            title={demo.iframeTitle}
          >
            <img src={thumb} alt="" width="1280" height="720" className="h-full w-full object-cover" />
            <span className="absolute inset-0 grid place-items-center bg-ink/35">
              <span className="grid size-14 place-items-center rounded-full bg-accent text-[#061018] shadow-lg sm:size-16">
                <Play className="size-7 fill-current sm:size-8" aria-hidden="true" />
              </span>
            </span>
          </button>
        )}
        {id && playing && (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={embedSrc}
            title={demo.iframeTitle}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
    </section>
  );
}

// Funnel page for AI video editing. All visible copy lives in src/content/aieditPage.js.
export default function AiEdit() {
  const hero = AIEDIT.hero.en;
  const zh = AIEDIT.hero.zh;
  useJsonLd(jsonLdFor(AIEDIT_PATH));

  return (
    <main id="main" className="pb-20 pt-28 md:pt-36">
      <DemoVideo />
      <div className="mx-auto mt-10 max-w-6xl px-5 sm:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <li><a href="/" className="hover:text-fg">Home</a></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-fg-2">{AIEDIT.breadcrumb}</li>
          </ol>
        </nav>

        <header className="mt-8 max-w-3xl">
          <h1 className="text-[1.9rem] font-bold leading-tight text-fg sm:text-4xl md:text-5xl">{hero.h1}</h1>
          <p className="mt-5 text-lg leading-relaxed text-fg-2"><RichText text={hero.lead} /></p>
          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <EmailCta href={AIEDIT.mailto} label={hero.cta} size="lg" />
            <a href="#how-it-works" className="inline-flex items-center px-2 py-3 text-sm font-medium text-fg/80 hover:text-fg">
              {hero.secondary}
            </a>
          </div>
          <p className="mt-3 text-sm text-fg-2">{hero.note}</p>
        </header>

        <section className="mt-12 max-w-3xl rounded-2xl border border-line bg-panel/50 p-6 sm:p-8" lang="zh-Hans" aria-labelledby="aiedit-hero-zh">
          <h2 id="aiedit-hero-zh" className="text-2xl font-semibold leading-tight text-fg sm:text-3xl">{zh.h2}</h2>
          <p className="mt-4 leading-relaxed text-fg-2">{zh.lead}</p>
          <div className="mt-6">
            <EmailCta href={zh.mailto} label={zh.cta} />
          </div>
          <p className="mt-3 text-sm text-fg-2">{zh.note}</p>
        </section>
      </div>

      <section className="section" aria-labelledby="who-this-is-for">
        <h2 id="who-this-is-for" className="h2 max-w-3xl">{AIEDIT.who.h2}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {AIEDIT.who.cards.map(card => (
            <article key={card.title} className="rounded-2xl border border-line bg-panel/60 p-6 sm:p-8">
              <h3 className="text-xl font-semibold text-fg">{card.title}</h3>
              <p className="mt-3 leading-relaxed text-fg-2">{card.text}</p>
            </article>
          ))}
        </div>
        <p className="mt-6 max-w-3xl leading-relaxed text-fg-2">{AIEDIT.who.platforms}</p>
      </section>

      <div className="band band-ember">
        <section className="section" aria-labelledby="pain-points">
          <h2 id="pain-points" className="h2 max-w-3xl">{AIEDIT.pain.h2}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {AIEDIT.pain.items.map(item => (
              <li key={item} className="rounded-2xl border border-line bg-ink/40 p-5 leading-relaxed text-fg-2">{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="section" aria-labelledby="what-kairui-delivers">
        <h2 id="what-kairui-delivers" className="h2 max-w-3xl">{AIEDIT.offer.h2}</h2>
        <p className="lead">{AIEDIT.offer.lead}</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {AIEDIT.offer.items.map(item => (
            <li key={item.title} className="rounded-2xl border border-line bg-panel/50 p-6">
              <h3 className="text-lg font-semibold text-fg">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-2">{item.text}</p>
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-xl font-semibold text-fg sm:text-2xl">{AIEDIT.offer.behindTitle}</h3>
        <ol className="mt-6 max-w-3xl list-decimal space-y-4 pl-5 text-fg-2">
          {AIEDIT.offer.behind.map(item => (
            <li key={item.title} className="leading-relaxed">
              <strong className="text-fg">{item.title}</strong> {item.text}
            </li>
          ))}
        </ol>
      </section>

      <div className="band band-indigo">
        <section id="how-it-works" className="section scroll-mt-28" aria-labelledby="how-it-works-title">
          <h2 id="how-it-works-title" className="h2 max-w-3xl">{AIEDIT.process.h2}</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-2">
            {AIEDIT.process.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl border border-line bg-panel/50 p-6">
                <span className="font-mono text-sm font-semibold text-indigo">{i + 1}</span>
                <h3 className="mt-2 text-xl font-semibold text-fg">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-muted"><RichText text={step.text} /></p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <section className="section" aria-labelledby="what-to-expect">
        <h2 id="what-to-expect" className="h2 max-w-3xl">{AIEDIT.outcome.h2}</h2>
        <p className="lead">{AIEDIT.outcome.lead}</p>
        <ul className="mt-8 max-w-3xl space-y-4">
          {AIEDIT.outcome.items.map(item => (
            <li key={item.title} className="leading-relaxed text-fg-2">
              <strong className="text-fg">{item.title}</strong> {item.text}
            </li>
          ))}
        </ul>
        <p className="mt-6 max-w-3xl leading-relaxed text-fg-2">{AIEDIT.outcome.after}</p>
      </section>

      <section className="section" aria-labelledby="pricing">
        <h2 id="pricing" className="h2 max-w-3xl">{AIEDIT.pricing.h2}</h2>
        {AIEDIT.pricing.paragraphs.map(p => (
          <p key={p} className="mt-4 max-w-3xl leading-relaxed text-fg-2">{p}</p>
        ))}
      </section>

      <div className="band band-mist">
        <section className="section" aria-labelledby="frequently-asked-questions">
          <h2 id="frequently-asked-questions" className="h2">{AIEDIT.faqHeading}</h2>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
            {AIEDIT.faq.map(item => (
              <details key={item.q} className="group p-5 sm:p-6 [&>summary]:rounded-lg">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-medium text-fg sm:text-lg [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <Plus className="size-5 shrink-0 text-accent transition group-open:rotate-45" aria-hidden="true" />
                </summary>
                <p className="mt-3 leading-relaxed text-muted"><RichText text={item.a} /></p>
              </details>
            ))}
          </div>
        </section>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
          <h2 className="text-xl font-semibold text-fg sm:text-2xl">{AIEDIT.close.h2}</h2>
          <p className="mt-2 max-w-xl text-fg/90">{AIEDIT.close.text}</p>
          <div className="mt-5">
            <EmailCta href={AIEDIT.mailto} label={AIEDIT.close.cta} />
          </div>
          <p className="mt-5 text-sm text-fg-2">
            {AIEDIT.close.signoff}
            {' · '}
            <a className="text-accent-strong underline-offset-4 hover:underline" href={AIEDIT.mailto}>{AIEDIT.close.email}</a>
          </p>
          <p className="mt-3 text-sm text-fg-2">
            {AIEDIT.close.area} Read the <a className="text-accent-strong underline-offset-4 hover:underline" href="/privacy">{AIEDIT.close.privacyLabel}</a> {AIEDIT.close.blogLead} <a className="text-accent-strong underline-offset-4 hover:underline" href="/blog">{AIEDIT.close.blogLabel}</a>.
          </p>
        </div>
      </div>
    </main>
  );
}
