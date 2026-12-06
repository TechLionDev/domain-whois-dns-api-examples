// node examples/javascript/dns.mjs github.com NS,MX,TXT
import { call, run } from "./client.mjs";

run(async () => {
  const domain = process.argv[2] || "github.com";
  const types = process.argv[3] || "NS,MX,TXT";
  const r = await call(`/v1/domain/dns?domain=${encodeURIComponent(domain)}&types=${encodeURIComponent(types)}`);

  console.log("MX:", (r.records.MX ?? []).map((m) => `${m.priority} ${m.host}`).join(" | ") || "none");
  const { spf, dmarc } = r.email_security;
  console.log("SPF:", spf?.present ? `${spf.policy}` : "missing");
  console.log("DMARC:", dmarc?.present ? `p=${dmarc.policy}, pct=${dmarc.pct}` : "missing");
});
