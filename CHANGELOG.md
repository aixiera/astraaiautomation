# Changelog

Scores are out of 10 for **Comprehensiveness / UI / Content**, given at the review that opens each round (before that round's fixes).

## Round 0 — Rebuild baseline
- Rebuilt the earlier light-theme prototype as a dark, brand-blue (#6E9DC0) site in React + Tailwind v4, reusing the 20 vendored React Bits components.
- Sections: hero, clinic strip, problem, services, optometry day, method, results + calculator, trust, FAQ, contact form, final CTA; pages /privacy, /terms, /thank-you.

## Round 1 — Review of baseline: 7 / 6.5 / 7.5
1. Hero chat demo was invisible (TiltedCard collapsed to 0 height) → fixed 440 px card.
2. Rotating clinic word broke onto its own line → inline, no-wrap pill.
3. Replaced the flag emoji (renders as “CA” on Windows) with a map-pin icon.
4. Mobile: removed horizontal overflow; services grid is one column on phones.
5. Mobile header: nested links removed, CardNav uses the logo image; hero top padding increased so the H1 is not hidden.
6. Savings calculator sliders now span the full card width.
7. Optometry “day” slides gained status rows so cards aren't half empty.
8. New `/assessment` ad funnel: utm_content headline swap, optional VSL, outcomes, exact proof wording, plain pay-after-results terms, FAQ, full-screen 6-step qualifying survey with unticked CASL consent; qualified → Google booking page, unqualified → share/not-a-fit page.
9. Tracking off by default: consent banner, Pixel gated on `META_PIXEL_ID`, central event map, `/api/lead` + `/api/meta-event` Conversions API with event_id dedup, UTM/fbclid capture, hashed identifiers only.
10. Privacy policy updated (Meta Pixel + CAPI, ad data, Law 25, 12-month lead retention, deletion and consent withdrawal); vendor chunk splitting; Playwright + Edge review tooling.
