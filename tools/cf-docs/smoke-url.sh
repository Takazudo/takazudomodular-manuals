#!/usr/bin/env bash
set -euo pipefail

url=$1
expected=$2
actual=000

# A new alias can route the homepage before all static paths have converged.
for ((attempt = 1; attempt <= 16; attempt++)); do
  actual=$(curl --connect-timeout 4 --max-time 8 --silent --output /dev/null --write-out '%{http_code}' "$url") || actual=000
  if [[ "$actual" == "$expected" ]]; then
    printf 'HTTP %s %s\n' "$actual" "$url"
    exit 0
  fi
  if ((attempt < 16)); then sleep 3; fi
done
printf 'Expected HTTP %s, got %s for %s\n' "$expected" "$actual" "$url" >&2
exit 1
