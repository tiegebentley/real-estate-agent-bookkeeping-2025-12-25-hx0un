// Free consultation form handler (Vercel serverless function).
// Forwards the request server-side to the lead intake service; the browser only ever talks to this site.
// Env: LEAD_ENDPOINT (intake URL), LEAD_KEY (per-site key), SITE_ORIGIN (https://www.realestatebookscharlottenc.com)
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false, error: "Use POST" });
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch { b = {}; } }
  b = b || {};
  const s = (k, n) => String(b[k] ?? "").slice(0, n);
  const lines = [
    `Looking for: ${s("need", 60) || "-"}`,
    `Setup: ${s("setup", 60) || "-"}`,
    `Books today: ${s("software", 60) || "-"}`,
    `Area: ${s("area", 60) || "-"}`,
    "",
    s("message", 3500),
  ];
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  const endpoint = process.env.LEAD_ENDPOINT;
  if (!endpoint) return res.status(503).json({ ok: false, error: "The form isn't connected yet. Try again later." });
  try {
    const r = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain",
        Origin: process.env.SITE_ORIGIN || "https://www.realestatebookscharlottenc.com",
        "x-lead-key": process.env.LEAD_KEY || "",
        "x-lead-ip": ip,
      },
      body: JSON.stringify({ name: s("name", 120), email: s("email", 200), phone: s("phone", 40), message: lines.join("\n").trim(), page: s("page", 300), hp: s("hp", 50) }),
    });
    const j = await r.json().catch(() => ({ ok: false }));
    return res.status(r.ok ? 200 : r.status).json({ ok: !!j.ok, error: j.ok ? undefined : j.error || "That didn't go through. Try again in a minute." });
  } catch {
    return res.status(502).json({ ok: false, error: "That didn't go through. Try again in a minute." });
  }
}
