"""python examples/python/lookup.py techlion.dev"""
import json
import sys

from client import call

domain = sys.argv[1] if len(sys.argv) > 1 else "techlion.dev"
r = call("/v1/domain/lookup", params={"domain": domain})

print(json.dumps({
    "domain": r["domain"],
    "registrar": (r["whois"].get("registrar") or {}).get("name"),
    "age_days": r["whois"].get("age_days"),
    "days_until_expiry": r["whois"].get("days_until_expiry"),
    "mx": r["dns"].get("records", {}).get("MX"),
    "spf": (r["dns"].get("email_security", {}).get("spf") or {}).get("policy"),
    "dmarc": (r["dns"].get("email_security", {}).get("dmarc") or {}).get("policy"),
}, indent=2))
