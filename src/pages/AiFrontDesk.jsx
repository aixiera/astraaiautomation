import RichText from '../components/RichText.jsx';
import BookButton from '../components/BookButton.jsx';
import useJsonLd from '../components/useJsonLd.js';
import { jsonLdFor } from '../routeMeta.js';
import { MONEY } from '../content/moneyPage.js';
import { slugify } from '../content/postUtils.js';
import './blog.css';

// Money page. Same typography as the blog posts; the text lives in src/content/moneyPage.js.
export default function AiFrontDesk() {
  useJsonLd(jsonLdFor(MONEY.path));
  return (
    <main id="main" className="blog-page mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-8 md:pt-36">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li><a href="/" className="hover:text-fg">Home</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="text-fg-2">AI front desk for clinics</li>
        </ol>
      </nav>
      <article className="mt-6">
        <span className="eyebrow">Clinics in Canada</span>
        <h1 className="text-[1.85rem] font-bold leading-tight text-fg sm:text-4xl">{MONEY.h1}</h1>
        <p className="mt-6 text-lg leading-relaxed text-fg-2"><RichText text={MONEY.answer} /></p>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BookButton />
          <a href="/demo" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">Try the live demo</a>
        </div>
        <div className="post-prose mt-8">
          {MONEY.body.map((b, i) => {
            if (b.h2) return <h2 key={i} id={slugify(b.h2)}>{b.h2}</h2>;
            if (b.ol) return <ol key={i}>{b.ol.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ol>;
            if (b.ul) return <ul key={i}>{b.ul.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ul>;
            return <p key={i}><RichText text={b.p} /></p>;
          })}
        </div>
        <section className="post-prose post-faq mt-10" aria-labelledby="frequently-asked-questions">
          <h2 id="frequently-asked-questions">Frequently asked questions</h2>
          {MONEY.faq.map((f, i) => (
            <div key={i}><h3>{f.q}</h3><p><RichText text={f.a} /></p></div>
          ))}
        </section>
      </article>
      <div className="mt-12 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-fg sm:text-2xl">Want this for your clinic?</h2>
        <p className="mt-2 max-w-xl text-fg/90">Live in 7 days. Results in 14. Or a full refund.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BookButton />
          <a href="/demo" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">Try the live demo</a>
        </div>
      </div>
    </main>
  );
}
