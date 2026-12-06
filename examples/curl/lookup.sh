#!/usr/bin/env bash
# Usage: RAPIDAPI_KEY=... bash lookup.sh techlion.dev
set -euo pipefail
: "${RAPIDAPI_KEY:?Set RAPIDAPI_KEY first (see .env.example)}"
HOST="${RAPIDAPI_HOST:-domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com}"
BASE="${API_BASE_URL:-https://$HOST}"
DOMAIN="${1:-techlion.dev}"

curl --silent --show-error --get "$BASE/v1/domain/lookup" \
  --data-urlencode "domain=$DOMAIN" \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header "X-RapidAPI-Host: $HOST"
echo
