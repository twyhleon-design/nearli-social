# Dedicated Nearli macOS Runner

Initial GitHub-hosted ubuntu CI run 44287615024 failed before executing any steps, with no readable job logs. This does NOT establish why GitHub failed. Existing user projects SkewLab and taiwan-stock-radar use Mac self-hosted runners.

Nearli is now restricted to trusted main push / owner dispatch and to labels: self-hosted, macOS, ARM64, nearli-mac. No external pull-request triggers are permitted to run untrusted code on a personal Mac.

## One-time setup
1. Open https://github.com/twappleon/nearli-social/settings/actions/runners/new on your Mac.
2. Select macOS ARM64, download the official GitHub runner, verify the displayed SHA-256 checksum, extract into ~/actions-runner-nearli (do not reuse other runner directories).
3. Ensure gh is authenticated as twappleon and Node.js 20+ is installed.
4. Run bash scripts/setup-mac-runner.sh from this repository, which registers a separate nearli-mac runner and starts it.
5. Open https://github.com/twappleon/nearli-social/actions and check actual job steps.

Do not connect this source snapshot directly to production Vercel before verifying serverless API parity and PR preview. The CI performs read-only website smoke and offline BDD checks, not live Supabase writes. Public Beta remains CLOSED.