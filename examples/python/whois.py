"""python examples/python/whois.py github.com"""
import sys

from client import call

domain = sys.argv[1] if len(sys.argv) > 1 else "github.com"
r = call("/v1/domain/whois", params={"domain": domain})

if not r["registered"]:
    sys.exit(f"{r['domain']} is not registered (available: {r['available']})")
print(f"{r['domain']}: registered with {(r['registrar'] or {}).get('name', 'unknown registrar')}")
print(f"age: {r['age_days']} days, expires {r['expires'][:10]} (in {r['days_until_expiry']} days)")
print("nameservers:", ", ".join(r["nameservers"]))
