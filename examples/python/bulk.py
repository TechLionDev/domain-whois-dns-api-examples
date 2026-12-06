"""python examples/python/bulk.py github.com techlion.dev example.org"""
import sys

from client import call

domains = sys.argv[1:] or ["github.com", "techlion.dev", "example.org"]
# Up to 20 domains with one include ("whois" or "dns"), up to 11 with both.
r = call("/v1/domain/lookup/bulk", method="POST", json={"domains": domains, "include": ["whois", "dns"]})

for x in r["results"]:
    w = x.get("whois") or {}
    registrar = (w.get("registrar") or {}).get("name", "")
    print(f"{x['domain']:<22} age {str(w.get('age_days', '-')):>5} d   expires in {str(w.get('days_until_expiry', '-')):>5} d   {registrar}")
