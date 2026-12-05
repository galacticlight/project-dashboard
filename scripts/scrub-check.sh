#!/usr/bin/env bash
# Usage: scripts/scrub-check.sh <dir>
# Greps built output for paths, local hosts, emails and anything listed in scripts/.scrub-local
# (git-ignored: one extended regex per line, e.g. names that must never be published).
dir="${1:-dist}"; here="$(dirname "$0")"; fail=0
pats=('/(workspace|home|Users)/' '127\.0\.0\.1' 'localhost')
[ -f "$here/.scrub-local" ] && while IFS= read -r l; do [ -n "$l" ] && pats+=("$l"); done < "$here/.scrub-local"
for pat in "${pats[@]}"; do
  n=$(grep -rIiE -- "$pat" "$dir" | wc -l); echo "$pat: $n"
  [ "$n" -gt 0 ] && { grep -rIiEo -- ".{0,40}$pat.{0,40}" "$dir" | head -5; fail=1; }
done
e='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
n=$(grep -rIoE "$e" "$dir" | wc -l); echo "email-like: $n"; [ "$n" -gt 0 ] && { grep -rIoE "$e" "$dir" | head; fail=1; }
echo "bare @ outside CSS at-rules and 'file @ sha' citations:"
grep -rIoE ".{0,30}@.{0,30}" "$dir" | grep -vE '@(media|keyframes|font-face|supports|import|layer|property)' | grep -vE ' @ [0-9a-f]{7}' | head
exit $fail
