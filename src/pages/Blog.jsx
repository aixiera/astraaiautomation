import { ArrowRight } from 'lucide-react';
import Picture from '../components/Picture.jsx';
import BookButton from '../components/BookButton.jsx';
import useJsonLd from '../components/useJsonLd.js';
import { jsonLdFor } from '../routeMeta.js';
import { POSTS } from '../content/posts.js';
import { formatDate, readingMinutes } from '../content/postUtils.js';
import './blog.css';

export default function Blog() {
  useJsonLd(jsonLdFor('/blog'));
  return (
    <main id="main" className="blog-page mx-auto max-w-5xl px-4 pb-20 pt-28 sm:px-8 md:pt-36">
      <span className="eyebrow">Blog</span>
      <h1 className="text-[1.9rem] font-bold leading-tight text-fg sm:text-4xl md:text-5xl">AI for Canadian clinics: guides and reviews</h1>
      <p className="lead">
        Plain-English guides on AI front desks, privacy in BC and Canada, and how our clinic booking assistant works. Written by founder Kairui Bi.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_17rem] lg:items-start">
        <ul className="grid gap-5" aria-label="Blog posts">
          {POSTS.map(p => (
            <li key={p.slug}>
              <a href={`/blog/${p.slug}`} className="blog-card card group block p-6 sm:p-7">
                <span className="tag tag--mint">{p.tag}</span>
                <h2 className="mt-4 text-xl font-semibold leading-snug text-fg group-hover:text-accent-strong sm:text-2xl">{p.title}</h2>
                <p className="mt-3 text-fg-2">{p.description}</p>
                <p className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <span>{formatDate(p.date)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{readingMinutes(p)} min read</span>
                  <span className="ml-auto inline-flex items-center gap-1 font-medium text-accent-strong">Read <ArrowRight className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" /></span>
                </p>
              </a>
            </li>
          ))}
        </ul>

        <aside className="blog-author card p-5 lg:sticky lg:top-28" aria-label="About the author">
          <div className="mx-auto aspect-[4/5] w-full max-w-[15rem] overflow-hidden rounded-2xl border border-line lg:max-w-none">
            <Picture name="kairui-author" widths={[480, 800]} width={800} height={1000} sizes="(min-width: 1024px) 240px, 240px"
              alt="Kairui, founder of Astra AI Automation, in a navy suit with arms crossed against a brick wall" className="h-full w-full object-cover" />
          </div>
          <p className="mt-4 text-sm font-semibold text-fg">Written by Kairui Bi</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">Founder of Astra AI Automation, based in BC. I build booking, intake and follow-up automation for Canadian clinics.</p>
          <div className="mt-4"><BookButton size="sm" /></div>
        </aside>
      </div>

      <p className="mt-10 text-sm text-muted">These posts are general information, not legal, privacy or medical advice. Check your regulator’s rules for your province and profession.</p>
    </main>
  );
}
