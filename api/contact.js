// Vercel serverless function: emails contact-form submissions to the team via Resend.
// Env vars (Vercel project settings):
//   RESEND_API_KEY  required
//   CONTACT_TO      optional, comma-separated; defaults to the two addresses below
//   CONTACT_FROM    optional; must be on a domain verified in Resend

const DEFAULT_TO = ["farizzulsarifin@elevatenxs.com", "khairulanwar@elevatenxs.com"];
const DEFAULT_FROM = "Elevate Nexus Website <contact@elevatenxs.com>";

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// strip CR/LF so values can never inject headers
const oneLine = (s) => s.replace(/[\r\n]+/g, " ");

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  body = body || {};

  // honeypot: real users never fill this hidden field; pretend success to bots
  if (clean(body.website, 200)) return res.status(200).json({ ok: true });

  const name = oneLine(clean(body.name, 100));
  const email = oneLine(clean(body.email, 255));
  const company = oneLine(clean(body.company, 100));
  const message = clean(body.message, 1000);

  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("RESEND_API_KEY is not set");
    return res.status(500).json({ error: "Email service not configured" });
  }

  const to = (process.env.CONTACT_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  const html = `
    <h2>New website enquiry</h2>
    <p><b>Name:</b> ${esc(name)}<br>
    <b>Email:</b> ${esc(email)}<br>
    <b>Company:</b> ${esc(company || "-")}</p>
    <p style="white-space:pre-wrap">${esc(message)}</p>`;
  const text = `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\n\n${message}`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: to.length ? to : DEFAULT_TO,
        reply_to: email,
        subject: `Website enquiry from ${name}${company ? ` (${company})` : ""}`,
        html,
        text,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text());
      return res.status(502).json({ error: "Failed to send" });
    }
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("Send failed", e);
    return res.status(502).json({ error: "Failed to send" });
  }
}
