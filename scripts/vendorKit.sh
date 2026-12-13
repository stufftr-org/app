#!/usr/bin/env bash
# Vendors a pinned build of the stufftr kit (https://github.com/stufftr-org/kit) into vendor/stufftr/:
# the CDN's split/ parts, pwa-sw.js (the service worker's base, must be same-origin) and ui.css.
# The app loads only these files, never the kit's live Pages, so a kit release can't break it.
#
#   scripts/vendorKit.sh <kit commit or tag>   build that kit version and vendor it
#   scripts/vendorKit.sh --check               check vendor/stufftr/ against its SHA256SUMS
#
# Needs git, Node 22 and pnpm. Read the kit's changes between the old and the new version
# (VERSION has the old commit) before vendoring, and test the app before merging.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
dest="$root/vendor/stufftr"

if [ "${1:-}" = "--check" ]; then
  cd "$dest" && sha256sum --quiet -c SHA256SUMS && echo "vendor/stufftr matches SHA256SUMS"
  exit 0
fi

ref="${1:?usage: scripts/vendorKit.sh <kit commit or tag> | --check}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

git clone --quiet https://github.com/stufftr-org/kit "$work/kit"
git -C "$work/kit" checkout --quiet "$ref"
commit="$(git -C "$work/kit" rev-parse HEAD)"
(cd "$work/kit" && pnpm install --frozen-lockfile --ignore-scripts && pnpm --filter "@stufftr/cdn..." build)

rm -rf "$dest"
mkdir -p "$dest"
cp -r "$work/kit/packages/cdn/dist/split" "$dest/split"
cp "$work/kit/packages/cdn/dist/pwa-sw.js" "$dest/pwa-sw.js"
cp "$work/kit/packages/ui/dist/ui.css" "$dest/ui.css"
find "$dest" -name '*.map' -delete

printf 'stufftr kit %s (%s), vendored %s\n' "$commit" "$ref" "$(date -u +%Y-%m-%d)" > "$dest/VERSION"
(cd "$dest" && find . -type f ! -name SHA256SUMS ! -name VERSION -print0 | sort -z | xargs -0 sha256sum > SHA256SUMS)
echo "Vendored kit $commit into vendor/stufftr/"
