"""python examples/python/dns.py github.com NS,MX,TXT"""
import sys

from client import call

domain = sys.argv[1] if len(sys.argv) > 1 else "github.com"
types = sys.argv[2] if len(sys.argv) > 2 else "NS,MX,TXT"
r = call("/v1/domain/dns", params={"domain": domain, "types": types})

mx = r["records"].get("MX", [])
print("MX:", " | ".join(f"{m['priority']} {m['host']}" for m in mx) or "none")
spf, dmarc = r["email_security"]["spf"], r["email_security"]["dmarc"]
print("SPF:", spf["policy"] if spf and spf["present"] else "missing")
print("DMARC:", f"p={dmarc['policy']}, pct={dmarc['pct']}" if dmarc and dmarc["present"] else "missing")
