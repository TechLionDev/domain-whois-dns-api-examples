// Warn about domains that expire soon.
//   node examples/javascript/expiry-watch.mjs examples/domains.txt 90
import { readFileSync } from "node:fs";
import { call, run } from "./client.mjs";

run(async () => {
  const file = process.argv[2] || "examples/domains.txt";
  const withinDays = Number(process.argv[3] || 90);
  const domains = readFileSync(file, "utf8").split(/\s+/).filter(Boolean);

  // The bulk endpoint takes up to 20 domains per call with a single include.
  for (let i = 0; i < domains.length; i += 20) {
    const r = await call("/v1/domain/lookup/bulk", {
      method: "POST",
      body: { domains: domains.slice(i, i + 20), include: ["whois"] },
    });
    for (const x of r.results) {
      const left = x.whois?.days_until_expiry;
      if (left == null) console.log(`?  ${x.domain}: no expiry data`);
      else if (left <= withinDays) console.log(`!! ${x.domain} expires in ${left} days (${x.whois.expires.slice(0, 10)})`);
      else console.log(`ok ${x.domain}: ${left} days left`);
    }
  }
});
