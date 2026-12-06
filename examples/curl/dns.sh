#!/usr/bin/env bash
# Usage: RAPIDAPI_KEY=... bash dns.sh github.com NS,MX,TXT
set -euo pipefail
: "${RAPIDAPI_KEY:?Set RAPIDAPI_KEY first (see .env.example)}"
HOST="${RAPIDAPI_HOST:-domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com}"
BASE="${API_BASE_URL:-https://$HOST}"
DOMAIN="${1:-github.com}"
TYPES="${2:-NS,MX,TXT}"

curl --silent --show-error --get "$BASE/v1/domain/dns" \
  --data-urlencode "domain=$DOMAIN" \
  --data-urlencode "types=$TYPES" \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header "X-RapidAPI-Host: $HOST"
echo
