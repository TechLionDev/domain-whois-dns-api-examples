"""Audit SPF and DMARC for a list of domains (e.g. your clients').

    python examples/python/email_security_audit.py examples/domains.txt

Flags: no SPF, SPF that ends in "+all"/"?all", no DMARC, DMARC with p=none.
"""
import sys

from client import call

path = sys.argv[1] if len(sys.argv) > 1 else "examples/domains.txt"
domains = open(path, encoding="utf-8").read().split()

print(f"{'domain':<24}{'SPF':<12}{'DMARC':<14}notes")
for domain in domains:
    r = call("/v1/domain/dns", params={"domain": domain, "types": "MX,TXT"})
    es = r["email_security"]
    spf, dmarc = es["spf"], es["dmarc"]
    notes = []
    if not (spf and spf["present"]):
        notes.append("no SPF")
    elif spf["policy"] in ("pass", "neutral"):
        notes.append("SPF too permissive")
    if not (dmarc and dmarc["present"]):
        notes.append("no DMARC")
    elif dmarc["policy"] == "none":
        notes.append("DMARC only monitoring (p=none)")
    print(f"{domain:<24}{(spf or {}).get('policy', '-') if spf and spf['present'] else 'missing':<12}"
          f"{('p=' + dmarc['policy']) if dmarc and dmarc['present'] else 'missing':<14}{'; '.join(notes) or 'ok'}")
