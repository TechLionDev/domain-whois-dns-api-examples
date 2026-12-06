// node examples/javascript/bulk.mjs github.com techlion.dev example.org
import { call, run } from "./client.mjs";

run(async () => {
  const domains = process.argv.length > 2 ? process.argv.slice(2) : ["github.com", "techlion.dev", "example.org"];
  // Up to 20 domains with one include ("whois" or "dns"), up to 11 with both.
  const r = await call("/v1/domain/lookup/bulk", { method: "POST", body: { domains, include: ["whois", "dns"] } });

  for (const x of r.results) {
    const w = x.whois ?? {};
    console.log(`${x.domain.padEnd(22)} age ${String(w.age_days ?? "-").padStart(5)} d   expires in ${String(w.days_until_expiry ?? "-").padStart(5)} d   ${w.registrar?.name ?? ""}`);
  }
});
