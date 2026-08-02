#!/usr/bin/env bash
# Publish the built site to the gh-pages branch of the repo this
# working tree points at. GitHub Pages serves static files only, so
# the Worker API is not part of this deployment: see README.
set -euo pipefail

cd "$(dirname "$0")/.."

REMOTE=$(git remote get-url origin)
STAMP=$(date -u +%Y-%m-%dT%H:%M:%SZ)

DEPLOY_TARGET=pages npm run build

# Stop Pages running the output through Jekyll.
touch dist/.nojekyll

# A throwaway repo inside dist keeps gh-pages as a pure content
# branch with no history to prune and no risk to the source tree.
rm -rf dist/.git
git -C dist init -q
git -C dist checkout -qB gh-pages
git -C dist add -A
git -C dist -c user.name="${GIT_AUTHOR_NAME:-$(git config user.name)}" \
    -c user.email="${GIT_AUTHOR_EMAIL:-$(git config user.email)}" \
    commit -qm "Deploy $STAMP"
git -C dist push -qf "$REMOTE" gh-pages
rm -rf dist/.git

echo "Pushed gh-pages at $STAMP"
