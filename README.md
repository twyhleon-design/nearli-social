# Nearli Social

Nearli: 48-hour activity-first matchmaking. Private QA only; public registration and App Store release remain on HOLD.

Source snapshot from https://nearli-social.vercel.app/ (Nearli v2.7). CI protects the closed-beta gate and checks BDD documents. This GitHub repository is initially **not connected** to the production Vercel deployment.

## Routes
- `/` activity-first public demo
- `/staff` authenticated moderation console
- `/lab` authorized two-account QA
- `/qa` responsive preview
- `/ci` read-only safety dashboard

Never commit credentials, service-role keys, access tokens, or customer data. Supabase project `ctxswcmhpnbfovudnbsi` is production-like and must not be used for CI writes.
