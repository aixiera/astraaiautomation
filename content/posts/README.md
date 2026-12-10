# Blog posts in markdown

Drop a `.md` file in this folder, run `npm run build` (or `npm run posts`), and the post gets its own page at
`/blog/<slug>`, a card on `/blog`, title / description / canonical / Open Graph tags, Article + Breadcrumb (+ FAQ)
JSON-LD, a sitemap entry and a static HTML copy for crawlers. No other file needs editing.

To import posts from another folder (for example the SEO writer's `F:\coding\astra-seo\posts`), copy the `.md`
files here, or run `node scripts/build-posts.mjs "F:\coding\astra-seo\posts"` to read them from there.

```
---
title: "Eye exam booking tips for Vancouver clinics"
slug: eye-exam-booking-vancouver          # optional, defaults to the file name
description: "Under about 160 characters, shown in search results."
date: 2026-12-15                           # YYYY-MM-DD
updated: 2026-12-20                        # optional
tag: SEO                                   # optional label on the card
keywords: [optometry SEO, Vancouver, online booking]
faq:
  - q: "How long does an eye exam take?"
    a: "Short answer. Appears on the page and as FAQ JSON-LD."
  - q: "Second question?"
    a: "Second answer."
---

Intro paragraph.

## Heading

Paragraph with a [link](/demo), **bold** and *italic*.

- bullet
- bullet

### Sub-heading

1. numbered
2. list
```

Supported: `##`/`###` headings (the title comes from front matter, so skip `#`), paragraphs, bullet and numbered
lists, pipe tables, links, bold, italic. Not supported yet: images, code blocks. House rule: no invented statistics,
client names, testimonials or citations.
