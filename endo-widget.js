const DEFAULT_WORKER_URL = "https://snowy-dawn-8369.endo-bodhmint.workers.dev";

export async function askEnDo(baseUrl, payload, timeoutMs = 12000) {
  const cleanBase =
    baseUrl && !baseUrl.includes("your-subdomain")
      ? baseUrl.replace(/\/+$/, "")
      : DEFAULT_WORKER_URL;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(`${cleanBase}/api/endo/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    const text = await res.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = { raw: text };
    }

    if (!res.ok) {
      return {
        error: `HTTP ${res.status}`,
        details: parsed,
      };
    }
    return parsed;
  } finally {
    clearTimeout(timer);
  }
}

export async function resolveLogoUrl(candidates = ["./logo.png"]) {
  for (const url of candidates) {
    try {
      const res = await fetch(url, { method: "HEAD" });
      if (res.ok) return url;
    } catch {
      // Try next candidate
    }
  }
  return null;
}
