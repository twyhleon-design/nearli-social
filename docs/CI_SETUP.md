# Nearli CI v2.9 setup

Separate Github repository: twappleon/nearli-social (NOT CREATED yet).
Install the v2.9 CI package in the actual Nearli source repo and push to main.
GitHub workflow: .github/workflows/nearli-qa.yml.
Offline suite (BDD text, local HTTP fixtures, SQL connection guard): 15/15 passed.
Connected Vercel public HTTP probes: 8/8 passed on 2026-11-18.
GitHub Actions: NOT EXECUTED. Isolated QA database: NOT PROVISIONED. SQL RLS suite: NOT EXECUTED by CI.
Vercel production smoke checks compare deployed code, NOT PR source. Connect real app repo and configure required deployment checks before claiming releases are gated.
Never use Supabase project ctxswcmhpnbfovudnbsi for isolated CI transactions. No service-role credential in UI.
