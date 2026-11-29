#!/usr/bin/env bash
# Merge the Inked rail package into a pulled copy of the live theme.
# Usage: ./install.sh <pulled-theme-dir> <output-dir>
# Never touches <pulled-theme-dir>; writes the merged theme to <output-dir>
# and the files it replaced to <output-dir>.backup/.
set -euo pipefail

BASE="${1:?pulled theme dir}"
OUT="${2:?output dir}"
PKG="$(cd "$(dirname "$0")/theme" && pwd)"

[ -d "$BASE/sections" ] && [ -d "$BASE/templates" ] || { echo "$BASE does not look like a theme" >&2; exit 1; }
[ ! -e "$OUT" ] || { echo "$OUT already exists; pick a new folder" >&2; exit 1; }
command -v jq >/dev/null || { echo "jq is required" >&2; exit 1; }

cp -R "$BASE" "$OUT"
BACKUP="$OUT.backup"
mkdir -p "$BACKUP/templates" "$BACKUP/locales"

# Shopify JSON files may start with a /* ... */ header; drop only that leading block.
strip_comment() { perl -0pe 's{\A\s*/\*.*?\*/}{}s' "$1"; }

# 1. New assets, snippets, sections, alternate collection template.
for d in assets snippets sections; do cp "$PKG/$d/"* "$OUT/$d/"; done
cp "$PKG/templates/collection.rail.json" "$OUT/templates/"

# 2. Home page and product page: keep the originals in the backup folder.
#    The old product page also stays usable as the alternate template "legacy".
for t in index.json product.json; do
  [ -f "$OUT/templates/$t" ] && cp "$OUT/templates/$t" "$BACKUP/templates/$t"
done
[ -f "$OUT/templates/product.json" ] && cp "$OUT/templates/product.json" "$OUT/templates/product.legacy.json"
cp "$PKG/templates/index.json" "$OUT/templates/index.json"
cp "$PKG/templates/product.json" "$OUT/templates/product.json"

# 3. Collection pages: put the rail above the theme's existing product grid (filters/sort kept).
if [ -f "$OUT/templates/collection.json" ]; then
  cp "$OUT/templates/collection.json" "$BACKUP/templates/collection.json"
  strip_comment "$BACKUP/templates/collection.json" | jq --slurpfile rail "$PKG/templates/collection.rail.json" '
    .sections["inked-rail"] = $rail[0].sections.rail
    | .order = ["inked-rail"] + (.order - ["inked-rail"])
  ' > "$OUT/templates/collection.json"
fi

# 4. Storefront strings.
LOC="$OUT/locales/en.default.json"
if [ -f "$LOC" ]; then
  cp "$LOC" "$BACKUP/locales/en.default.json"
  strip_comment "$BACKUP/locales/en.default.json" | jq --slurpfile ink "$PKG/locales/inked.en.json" '. * $ink[0]' > "$LOC"
else
  cp "$PKG/locales/inked.en.json" "$LOC"
fi

for f in "$OUT/templates/index.json" "$OUT/templates/product.json" "$OUT/templates/collection.json" "$LOC"; do
  if [ -f "$f" ]; then
    [ -s "$f" ] && jq -e 'type == "object" and length > 0' "$f" >/dev/null || { echo "Merge produced an invalid $f" >&2; exit 1; }
  fi
done
echo "Merged theme written to $OUT (originals in $BACKUP)."
echo "Next: cd $OUT && shopify theme push --unpublished"
