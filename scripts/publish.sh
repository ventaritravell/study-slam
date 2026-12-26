#!/bin/sh
# Builds the game and puts it on the gh-pages branch, which GitHub Pages shows to the world.
set -e
cd "$(dirname "$0")/.."
npx vite build
export GIT_INDEX_FILE="$(git rev-parse --absolute-git-dir)/pages-index"
rm -f "$GIT_INDEX_FILE"
git -c core.autocrlf=false -c core.safecrlf=false --work-tree=dist add -A -f .
tree=$(git write-tree)
rm -f "$GIT_INDEX_FILE"
parent=$(git rev-parse -q --verify refs/heads/gh-pages || true)
commit=$(git commit-tree "$tree" ${parent:+-p "$parent"} -m "Publish $(git rev-parse --short HEAD)")
git update-ref refs/heads/gh-pages "$commit"
git push origin gh-pages
