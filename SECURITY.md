# Security and dependency review

Last checked: Dec 7, 2026 (America/Vancouver), on the development machine (Node 24.16.0, npm 11.13.0).

## npm audit

`npm audit` → **0 vulnerabilities** (info 0, low 0, moderate 0, high 0, critical 0).
Dependency count: 90 total (15 prod, 76 dev, 47 optional).

## Install scripts

No installed package declares a `preinstall`, `install` or `postinstall` script.
Native pieces (rolldown, lightningcss, @tailwindcss/oxide) ship as prebuilt optional packages, not build scripts.

## Dependency policy

- Base: the official Vite `react` template (MIT) + the official Tailwind CSS v4 Vite plugin (MIT).
- UI components are vendored from ReactBits sources (MIT + Commons Clause), see CREDITS.md.
- Runtime deps are limited to well-known packages: react, react-dom, gsap, @gsap/react, motion, lucide-react, hugeicons, fontsource fonts.
- `playwright-core` is a dev-only dependency used to drive the locally installed Edge for screenshots (`npm run review`). It downloads no browsers.
- Re-run before each release: `npm audit` and record the result here.

## Secrets

- No tokens in the repo. Meta CAPI token, webhook secret and booking URL live only in Vercel environment variables (see `.env.example`).
- The serverless functions log status codes only, never personal data.
- `/api/*` endpoints check the request origin, reject non-JSON bodies (415) and bodies over 16 KB (413), time out slow outbound calls, and use a honeypot field. `npm run check:api` tests these guards and the qualification rules.

## Reporting

Email kairui@astraaiautomation.com with "Security" in the subject.
