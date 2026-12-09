#!/usr/bin/env bash
# Rebuilds examples/demo-hld/ (a sample prep workspace) from the skill's assets.
# Usage: scripts/build-demo.sh
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SKILL="$ROOT/skills/interview-coach"
OUT="$ROOT/examples/demo-hld"
mkdir -p "$OUT/visuals" "$OUT/mocks"
cp -R "$SKILL/assets/app/." "$OUT/"
for name in hld-framework load-balancer caching sharding; do
  case "$name" in
    hld-framework) n=01 ;; load-balancer) n=05 ;; caching) n=06 ;; sharding) n=10 ;;
  esac
  sed 's#\.\./app/lib/#../lib/#g' "$SKILL/assets/examples/$name.html" > "$OUT/visuals/$n-$name.html"
done
echo "demo workspace: $OUT"
