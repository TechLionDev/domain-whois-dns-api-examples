# Domain WHOIS & DNS API examples

Copy-paste examples for the **Domain WHOIS & DNS Lookup API** by [TechLion Dev](https://www.techlion.dev), available on RapidAPI:
**[Domain WHOIS & DNS Lookup – RDAP, Age, MX, SPF, DMARC](https://rapidapi.com/jrisamuel08dev/api/domain-whois-dns-lookup-rdap-age-mx-spf-dmarc)**.

One request returns the registration data (registrar, **domain age**, expiry, status, nameservers, DNSSEC) and the DNS
records (A, AAAA, NS, MX, TXT, CNAME, SOA, CAA) for a domain, with **SPF and DMARC already parsed** into policy fields.
WHOIS data comes from RDAP, the structured replacement for port-43 WHOIS.

## Get a key (free)

1. Open the [API page on RapidAPI](https://rapidapi.com/jrisamuel08dev/api/domain-whois-dns-lookup-rdap-age-mx-spf-dmarc) and subscribe to the free **BASIC** plan (100 requests/month).
2. Copy your key (the `X-RapidAPI-Key` value in any code snippet).
3. Export it:

```bash
export RAPIDAPI_KEY=your-rapidapi-key
# only if the Endpoints tab shows a different host:
# export RAPIDAPI_HOST=domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com
```

## Endpoints

| Method | Path | What it does |
|---|---|---|
| GET | `/v1/domain/whois?domain=` | Registrar, created / updated / expires, `age_days`, `days_until_expiry`, status, nameservers, DNSSEC |
| GET | `/v1/domain/dns?domain=&types=` | DNS records (`types` is a comma list from A, AAAA, NS, MX, TXT, CNAME, SOA, CAA) plus parsed SPF and DMARC |
| GET | `/v1/domain/lookup?domain=` | WHOIS and DNS together in one call |
| POST | `/v1/domain/lookup/bulk` | `{"domains": [...], "include": ["whois","dns"]}`: 20 domains with one include, 11 with both; bulk DNS returns NS and MX |

`domain` accepts a bare domain, a URL (`https://www.example.com/path`) or an email address; subdomains are collapsed to
the registrable domain for WHOIS. Unregistered domains return `registered: false, available: true` (not an error).
TLDs the API has no RDAP endpoint for, such as `.ch`, `.eu`, `.ru`, and `.jp`, return HTTP 422 `tld_unsupported` from the
WHOIS endpoints; `.ch` is a coverage gap in the API, since its registry does serve RDAP. `.io`, `.me`, and `.ai` return
HTTP 503 `registry_rate_limited` when the registry answers the API's outbound requests with HTTP 429. DNS lookups work
for every TLD.

## Quick start

### curl

```bash
curl --get "https://domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com/v1/domain/lookup" \
  --data-urlencode "domain=techlion.dev" \
  --header "X-RapidAPI-Key: $RAPIDAPI_KEY" \
  --header "X-RapidAPI-Host: domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com"
```

### JavaScript (fetch, Node 18+ or any modern runtime)

```js
const host = "domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com";
const res = await fetch(`https://${host}/v1/domain/lookup?domain=techlion.dev`, {
  headers: { "X-RapidAPI-Key": process.env.RAPIDAPI_KEY, "X-RapidAPI-Host": host },
});
const { whois, dns } = await res.json();
console.log(whois.age_days, whois.days_until_expiry, dns.email_security.dmarc.policy);
```

### Python (requests)

```python
import os, requests

host = "domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com"
r = requests.get(
    f"https://{host}/v1/domain/lookup",
    params={"domain": "techlion.dev"},
    headers={"X-RapidAPI-Key": os.environ["RAPIDAPI_KEY"], "X-RapidAPI-Host": host},
    timeout=30,
)
r.raise_for_status()
data = r.json()
print(data["whois"]["age_days"], data["dns"]["email_security"]["dmarc"]["policy"])
```

### PHP

```php
<?php
$host = 'domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com';
$ch = curl_init("https://$host/v1/domain/lookup?" . http_build_query(['domain' => 'techlion.dev']));
curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_HTTPHEADER => ['X-RapidAPI-Key: ' . getenv('RAPIDAPI_KEY'), "X-RapidAPI-Host: $host"],
]);
$data = json_decode(curl_exec($ch), true);
echo $data['whois']['age_days'], ' ', $data['dns']['email_security']['dmarc']['policy'], "\n";
```

## Example response

`GET /v1/domain/whois?domain=github.com`

```json
{
  "domain": "github.com",
  "registered": true,
  "available": false,
  "registrar": { "name": "MarkMonitor Inc.", "iana_id": "292" },
  "created": "2007-10-09T18:20:50Z",
  "updated": "2026-09-07T09:22:52Z",
  "expires": "2028-10-09T18:20:50Z",
  "age_days": 6998,
  "days_until_expiry": 672,
  "status": ["client delete prohibited", "client transfer prohibited", "client update prohibited"],
  "nameservers": ["dns1.p08.nsone.net", "dns2.p08.nsone.net", "dns3.p08.nsone.net", "dns4.p08.nsone.net"],
  "dnssec": false
}
```

`email_security` block from `/v1/domain/dns` or `/lookup` (techlion.dev):

```json
{
  "spf":   { "present": true, "record": "v=spf1 include:_spf.mx.cloudflare.net ~all", "policy": "softfail" },
  "dmarc": { "present": true, "policy": "none", "subdomain_policy": null, "pct": 100, "rua": ["mailto:..."], "ruf": [] },
  "has_mx": true
}
```

(nameservers trimmed in this README; the API returns them all.)

## Runnable examples

All of these read `RAPIDAPI_KEY` (and optionally `RAPIDAPI_HOST`) from the environment.

| Folder | Files |
|---|---|
| `examples/curl/` | `whois.sh`, `dns.sh`, `lookup.sh`, `bulk.sh` |
| `examples/javascript/` | `whois.mjs`, `dns.mjs`, `lookup.mjs`, `bulk.mjs`, `expiry-watch.mjs` (warn about domains expiring soon) |
| `examples/python/` | `whois.py`, `dns.py`, `lookup.py`, `bulk.py`, `email_security_audit.py` (flag missing SPF / DMARC across a list) |
| `examples/php/` | `whois.php`, `lookup.php`, `bulk.php` |

```bash
bash examples/curl/whois.sh github.com
node examples/javascript/expiry-watch.mjs examples/domains.txt 90
pip install -r examples/python/requirements.txt && python examples/python/email_security_audit.py examples/domains.txt
php examples/php/lookup.php techlion.dev
```

## Notes

- WHOIS here is RDAP: registrar and dates, not registrant contact details (registries redact those).
- Bulk requests count as one request on your plan.
- Plans: BASIC $0 (100 requests/month) · PRO $9.99 (25,000) · ULTRA $29.99 (100,000) · MEGA $99 (1,000,000). See the
  [listing](https://rapidapi.com/jrisamuel08dev/api/domain-whois-dns-lookup-rdap-age-mx-spf-dmarc) for current pricing.

## License

MIT. See [LICENSE](LICENSE). Built by [TechLion Dev](https://www.techlion.dev).
