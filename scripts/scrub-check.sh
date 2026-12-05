#!/usr/bin/env bash
# Usage: scripts/scrub-check.sh <path>
#
# Scans generated data or a built dist for local paths, loopback hosts, emails,
# and any extra patterns in scripts/.scrub-local (git-ignored). Extra patterns
# are reported only as "extra pattern N" so their values never appear in logs.
set +x
set -euo pipefail
dir="${1:-dist}"
here="$(dirname "$0")"
fail=0

if [ "${REQUIRE_SCRUB_LOCAL:-}" = 1 ] && [ ! -s "$here/.scrub-local" ]; then
  echo "scripts/.scrub-local is missing or empty; refusing to proceed"
  exit 1
fi

if [ -n "${GITHUB_ACTIONS:-}" ] && [ -f "$here/.scrub-local" ]; then
  while IFS= read -r line || [ -n "${line:-}" ]; do
    [ -z "${line:-}" ] && continue
    printf '::add-mask::%s\n' "$line"
  done < "$here/.scrub-local"
fi

scan() {
  local label="$1" pat="$2" show="$3" n
  n=$(grep -rIiE -- "$pat" "$dir" 2>/dev/null | wc -l) || true
  n=$(echo "$n" | tr -d ' ')
  echo "$label: $n"
  if [ "${n:-0}" -gt 0 ]; then
    fail=1
    if [ "$show" = 1 ]; then
      grep -rIiEo -- ".{0,40}$pat.{0,40}" "$dir" | head -5 || true
    else
      grep -rIlEi -- "$pat" "$dir" | head -20 || true
    fi
  fi
}

scan 'path /(workspace|home|Users)/' '/(workspace|home|Users)/' 1
scan '127.0.0.1' '127\.0\.0\.1' 1
scan 'localhost' 'localhost' 1

if [ -f "$here/.scrub-local" ]; then
  i=0
  while IFS= read -r line || [ -n "${line:-}" ]; do
    [ -z "${line:-}" ] && continue
    i=$((i + 1))
    scan "extra pattern $i" "$line" 0
  done < "$here/.scrub-local"
fi

e='[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}'
n=$(grep -rIoE "$e" "$dir" 2>/dev/null | wc -l) || true
n=$(echo "$n" | tr -d ' ')
echo "email-like: $n"
if [ "${n:-0}" -gt 0 ]; then
  grep -rIoE "$e" "$dir" | head || true
  fail=1
fi

echo "bare @ outside CSS at-rules and 'file @ sha' citations:"
grep -rIoE ".{0,30}@.{0,30}" "$dir" 2>/dev/null | grep -vE '@(media|keyframes|font-face|supports|import|layer|property)' | grep -vE ' @ [0-9a-f]{7}' | head || true

exit "$fail"
