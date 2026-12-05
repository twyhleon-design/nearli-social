# Nearli Social

[![CodSpeed](https://img.shields.io/endpoint?url=https://codspeed.io/badge.json)](https://app.codspeed.io/twyhleon-design/nearli-social?utm_source=badge)

This is the **private GitHub source snapshot** of Nearli v2.7 at https://nearli-social.vercel.app/, captured from the existing Vercel deployment. Static frontend and BDD documents were retrieved directly from the live deployment; the API handlers were reconstructed to preserve the currently observed contracts. Compare these handlers against the hosted build before wiring automatic deployment.

- / — activity-first public demo
- /staff — authenticated moderator workbench
- /lab — moderator-only two-account QA
- /qa — responsive width checker
- /ci — read-only safety status

Database: dedicated Supabase project `ctxswcmhpnbfovudnbsi` (not a disposable test DB). Public Beta is closed. Only **publishable** Supabase keys are used in server handlers; administrative credentials are never committed.

**Release HOLD:** age verification, privacy policy, moderation operations, actual mobile E2E and native App Store readiness remain incomplete.

GitHub code imported **without connecting production Vercel to Git**. CI checks will verify local files and the deployed site, but cannot promise PR-preview verification or block release until a reviewed deployment process is configured.

## Benchmarks

`npm run bench` runs the [CodSpeed](https://codspeed.io) benchmarks in `bench/` with Vitest. They load `index.html` in jsdom and drive its inline script through user flows (first render, tab switches, swiping the deck, filters, activities, onboarding to chat), and call the API handlers with Supabase stubbed out. No network access is needed. The `CodSpeed Benchmarks` workflow runs them in CPU simulation on every pull request and on `main`, and CodSpeed reports performance changes on the pull request.
