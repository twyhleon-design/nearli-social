#!/usr/bin/env bash
set -euo pipefail
# Run on the owner's own Apple Silicon Mac with verified official GitHub runner files.
# Never execute third-party pull-request code on this runner.
REPO="twappleon/nearli-social"
RUNNER_DIR="$HOME/actions-runner-nearli"
if [[ "$(uname -s)" != "Darwin" || "$(uname -m)" != "arm64" ]]; then echo "Apple Silicon Mac required" >&2; exit 1; fi
command -v gh >/dev/null || { echo "Install gh: brew install gh; gh auth login" >&2; exit 1; }
command -v node >/dev/null || { echo "Install Node.js 20+" >&2; exit 1; }
node -e 'if (Number(process.versions.node.split(".")[0]) < 20) process.exit(1)'
gh auth status >/dev/null
ACCOUNT="$(gh api user --jq .login)"
if [[ "$ACCOUNT" != "twappleon" ]]; then echo "Wrong GitHub account: $ACCOUNT" >&2; exit 1; fi
if [[ ! -x "$RUNNER_DIR/config.sh" || ! -x "$RUNNER_DIR/svc.sh" ]]; then
  echo "Download and verify the official GitHub macOS ARM64 runner into $RUNNER_DIR first." >&2
  echo "Open https://github.com/twappleon/nearli-social/settings/actions/runners/new" >&2
  exit 1
fi
if [[ -f "$RUNNER_DIR/.runner" ]]; then echo "Runner already configured. No action." >&2; exit 1; fi
TOKEN="$(gh api --method POST "repos/$REPO/actions/runners/registration-token" --jq .token)"
if [[ -z "$TOKEN" ]]; then echo "No registration token" >&2; exit 1; fi
cd "$RUNNER_DIR"
./config.sh --url "https://github.com/$REPO" --token "$TOKEN" --name "nearli-mac" --labels "nearli-mac" --work "_work-nearli" --unattended
unset TOKEN
./svc.sh install
./svc.sh start
echo "Check https://github.com/twappleon/nearli-social/settings/actions/runners"
