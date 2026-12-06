// node examples/javascript/lookup.mjs techlion.dev
import { call, run } from "./client.mjs";

run(async () => {
  const domain = process.argv[2] || "techlion.dev";
  const r = await call(`/v1/domain/lookup?domain=${encodeURIComponent(domain)}`);

  console.log(JSON.stringify({
    domain: r.domain,
    registrar: r.whois.registrar?.name,
    age_days: r.whois.age_days,
    days_until_expiry: r.whois.days_until_expiry,
    mx: r.dns.records?.MX,
    spf: r.dns.email_security?.spf?.policy,
    dmarc: r.dns.email_security?.dmarc?.policy,
  }, null, 2));
});
