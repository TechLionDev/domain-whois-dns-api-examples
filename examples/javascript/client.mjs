// Tiny RapidAPI client shared by the examples. Needs Node.js 18+ (built-in fetch).
const HOST = process.env.RAPIDAPI_HOST || "domain-whois-dns-lookup-rdap-age-mx-spf-dmarc.p.rapidapi.com";
const BASE = (process.env.API_BASE_URL || `https://${HOST}`).replace(/\/$/, "");
const KEY = process.env.RAPIDAPI_KEY;

/**
 * Call the API. Retries 502/503/504 twice with a short back-off.
 * @param {string} path   e.g. "/v1/domain/lookup"
 * @param {{method?: string, body?: object}} [opts]
 */
export async function call(path, { method = "GET", body } = {}) {
  if (!KEY) {
    console.error("Set RAPIDAPI_KEY first (copy .env.example and `export` the values).");
    process.exit(1);
  }
  for (let attempt = 0; ; attempt++) {
    const res = await fetch(BASE + path, {
      method,
      headers: {
        "X-RapidAPI-Key": KEY,
        "X-RapidAPI-Host": HOST,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
    if ([502, 503, 504].includes(res.status) && attempt < 2) {
      await new Promise((r) => setTimeout(r, 500 * 2 ** attempt));
      continue;
    }
    const text = await res.text();
    let data;
    try { data = JSON.parse(text); } catch { data = text; }
    if (!res.ok) {
      const err = new Error(`HTTP ${res.status}`);
      err.status = res.status;
      err.body = data;
      throw err;
    }
    return data;
  }
}

/** Run an async main() and print API errors readably. */
export function run(main) {
  main().catch((err) => {
    console.error(err.message, err.body ? JSON.stringify(err.body) : "");
    process.exit(1);
  });
}
