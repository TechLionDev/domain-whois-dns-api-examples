#!/usr/bin/env bash
# Usage: RAPIDAPI_KEY=... bash bulk.sh 
set -euo pipefail
: "${RAPIDAPI_KEY:?Set RAPIDAPI_KEY first (see .env.example)}"
HOST="${RAPIDAPI_HOST:-domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com}"
BASE="${API_BASE_URL:-https://$HOST}"

# Up to 20 domains with one include ("whois" OR "dns"), up to 11 with both.
curl --silent --show-error --request POST "$BASE/v1/domain/lookup/bulk" \
  --header "Content-Type: application/json" \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header "X-RapidAPI-Host: $HOST" \
  --data '{"domains":["github.com","techlion.dev","example.org"],"include":["whois","dns"]}'
echo
