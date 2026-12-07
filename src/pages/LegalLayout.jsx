export default function LegalLayout({ title, updated, intro, sections }) {
  return (
    <main id="main" className="mx-auto max-w-3xl px-5 pb-24 pt-32 sm:px-8 md:pt-40">
      <span className="eyebrow">Legal</span>
      <h1 className="text-4xl font-bold text-fg sm:text-5xl">{title}</h1>
      <p className="mt-3 text-sm text-muted">Last updated: {updated}</p>
      <p className="mt-6 leading-relaxed text-fg/90">{intro}</p>
      <nav aria-label="On this page" className="mt-8 rounded-2xl border border-line bg-panel p-5">
        <ol className="grid gap-1.5 text-sm text-muted sm:grid-cols-2">
          {sections.map((s, i) => <li key={s.h}><a className="hover:text-fg" href={`#s${i + 1}`}>{i + 1}. {s.h}</a></li>)}
        </ol>
      </nav>
      <div className="mt-10 space-y-10">
        {sections.map((s, i) => (
          <section key={s.h} id={`s${i + 1}`} className="scroll-mt-28">
            <h2 className="text-xl font-semibold text-fg">{i + 1}. {s.h}</h2>
            <div className="mt-3 space-y-3 leading-relaxed text-muted">
              {s.p.map((t, j) => Array.isArray(t)
                ? <ul key={j} className="list-disc space-y-1.5 pl-5">{t.map(li => <li key={li}>{li}</li>)}</ul>
                : <p key={j}>{t}</p>)}
            </div>
          </section>
        ))}
      </div>
      <a href="/" className="mt-14 inline-block text-sm text-accent-strong hover:underline">← Back to home</a>
    </main>
  );
}
