# Nearli CI and BDD
This repository contains the 48-hour activity-first Nearli source snapshot from Vercel and the BDD feature documents.

## Tests
Node.js 20 or later. No dependencies beyond Node core.
- npm run test:offline: BDD scenario counts, source syntax and local HTTP fixture (no network)
- npm run test:smoke: eight read-only requests to the existing public Vercel app

GitHub Actions runs both jobs on every main push or pull request, but GitHub CI is NOT yet a required Vercel deployment gate. The read-only online smoke job tests the existing Vercel build, not the incoming PR preview. Do not auto-deploy this reconstructed API source until preview parity is verified.

PostgreSQL rollback-based RLS tests were previously run through an authorized Supabase connection. They are NOT automatically run on GitHub: a separate isolated QA database is still required. Never run CI writes on Supabase production-like project ctxswcmhpnbfovudnbsi.

Beta remains CLOSED, iPhone/iPad and age verification incomplete, App Store remains HOLD.
