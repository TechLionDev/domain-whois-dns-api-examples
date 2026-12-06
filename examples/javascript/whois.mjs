// node examples/javascript/whois.mjs github.com
import { call, run } from "./client.mjs";

run(async () => {
  const domain = process.argv[2] || "github.com";
  const r = await call(`/v1/domain/whois?domain=${encodeURIComponent(domain)}`);

  if (!r.registered) return console.log(`${r.domain} is not registered (available: ${r.available})`);
  console.log(`${r.domain}: registered with ${r.registrar?.name ?? "unknown registrar"}`);
  console.log(`age: ${r.age_days} days, expires ${r.expires?.slice(0, 10)} (in ${r.days_until_expiry} days)`);
  console.log("nameservers:", r.nameservers.join(", "));
});
