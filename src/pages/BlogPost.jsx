import Picture from '../components/Picture.jsx';
import RichText from '../components/RichText.jsx';
import BookButton from '../components/BookButton.jsx';
import { POSTS } from '../content/posts.js';
import useJsonLd from '../components/useJsonLd.js';
import { jsonLdFor, postPath } from '../routeMeta.js';
import { formatDate, readingMinutes, relatedPosts, slugify, stripMd } from '../content/postUtils.js';
import './blog.css';

export default function BlogPost({ post }) {
  // Article, Breadcrumb and FAQ JSON-LD (the build also writes them into the static HTML).
  useJsonLd(jsonLdFor(postPath(post.slug)));

  const more = relatedPosts(post, POSTS, 3);
  const toc = post.body.filter(x => x.h2).map(x => x.h2);
  if (post.faq?.length) toc.push('Frequently asked questions');

  return (
    <main id="main" className="blog-page mx-auto max-w-3xl px-4 pb-20 pt-28 sm:px-8 md:pt-36">
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <li><a href="/" className="hover:text-fg">Home</a></li>
          <li aria-hidden="true">/</li>
          <li><a href="/blog" className="hover:text-fg">Blog</a></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="max-w-[16rem] truncate text-fg-2 sm:max-w-md">{post.title}</li>
        </ol>
      </nav>

      <article className="mt-6">
        <header>
          <span className="tag tag--mint">{post.tag}</span>
          <h1 className="mt-4 text-[1.85rem] font-bold leading-tight text-fg sm:text-4xl">{post.h1 || post.title}</h1>
          <div className="mt-5 flex items-center gap-3">
            <Picture name="kairui-avatar" widths={[160, 320]} width={320} height={320} sizes="48px" alt="Kairui" className="size-12 rounded-full border border-line object-cover" loading="eager" />
            <p className="text-sm text-muted">
              By <span className="font-medium text-fg">Kairui Bi</span>, founder of Astra AI Automation<br />
              <time dateTime={post.date}>{formatDate(post.date)}</time> · {readingMinutes(post)} min read
            </p>
          </div>
        </header>

        {toc.length >= 3 && (
          <nav aria-label="Table of contents" className="post-toc mt-8">
            <p className="post-toc__title">In this post</p>
            <ol>{toc.map(t => <li key={t}><a href={`#${slugify(t)}`}>{stripMd(t)}</a></li>)}</ol>
          </nav>
        )}

        <div className="post-prose mt-8">
          {post.body.map((b, i) => {
            if (b.h2) return <h2 key={i} id={slugify(b.h2)}><RichText text={b.h2} /></h2>;
            if (b.table) return (
              <div key={i} className="post-table" role="region" tabIndex={0} aria-label="Table">
                <table>
                  <thead><tr>{b.table.head.map((c, j) => <th key={j} scope="col"><RichText text={c} /></th>)}</tr></thead>
                  <tbody>{b.table.rows.map((r, j) => <tr key={j}>{r.map((c, k) => <td key={k}><RichText text={c} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
            if (b.h3) return <h3 key={i}>{b.h3}</h3>;
            if (b.ol) return <ol key={i}>{b.ol.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ol>;
            if (b.ul) return <ul key={i}>{b.ul.map((t, j) => <li key={j}><RichText text={t} /></li>)}</ul>;
            return <p key={i}><RichText text={b.p} /></p>;
          })}
        </div>

        {post.faq?.length > 0 && (
          <section className="post-prose post-faq mt-10" aria-labelledby="frequently-asked-questions">
            <h2 id="frequently-asked-questions">Frequently asked questions</h2>
            {post.faq.map((f, i) => (
              <div key={i}>
                <h3><RichText text={f.q} /></h3>
                <p><RichText text={f.a} /></p>
              </div>
            ))}
          </section>
        )}
      </article>

      <div className="mt-12 rounded-2xl border border-accent/40 bg-accent/10 p-6 sm:p-8">
        <h2 className="text-xl font-semibold text-fg sm:text-2xl">Want this for your clinic?</h2>
        <p className="mt-2 max-w-xl text-fg/90">Live in 7 days. Results in 14. Or a full refund.</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <BookButton />
          <a href="/demo" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">Try the live demo</a>
          <a href="/ai-front-desk-for-clinics" className="text-sm font-medium text-fg-2 underline-offset-4 hover:text-fg hover:underline">AI front desk for clinics in Canada</a>
        </div>
      </div>

      <section className="mt-10 grid items-center gap-5 rounded-2xl border border-line bg-panel/50 p-5 sm:grid-cols-[9rem_1fr]" aria-label="About the author">
        <div className="mx-auto aspect-[4/5] w-36 overflow-hidden rounded-xl border border-line sm:w-full">
          <Picture name="kairui-author" widths={[480, 800]} width={800} height={1000} sizes="144px"
            alt="Kairui, founder of Astra AI Automation, in a navy suit with arms crossed against a brick wall" className="h-full w-full object-cover" />
        </div>
        <div>
          <p className="font-semibold text-fg">About the author</p>
          <p className="mt-1 text-sm leading-relaxed text-muted">I’m Kairui Bi, founder of Astra AI Automation, based in Canada. I build booking, intake and follow-up automation for Canadian clinics and write down what I learn. This post is general information, not legal, privacy or medical advice.</p>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="more-posts">
        <h2 id="more-posts" className="text-lg font-semibold text-fg">Related posts</h2>
        <ul className="mt-4 grid gap-3">
          {more.map(p => (
            <li key={p.slug}><a href={`/blog/${p.slug}`} className="card block p-4 text-fg-2 hover:text-fg"><span className="text-xs uppercase tracking-wider text-accent-strong">{p.tag}</span><br />{p.title}</a></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
