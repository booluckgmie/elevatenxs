// Vercel serverless function: emails contact-form submissions to the team
// through Google Workspace SMTP (no third-party email platform).
//
// Env vars (Vercel project settings, Production):
//   GMAIL_USER          required, the Workspace mailbox that sends, e.g. one of the team mailboxes
//   GMAIL_APP_PASSWORD  required, an app password created for that mailbox
//   CONTACT_TO          optional, comma-separated; overrides the default recipients below
import nodemailer from "nodemailer";

const DEFAULT_TO = [
  "farizzulsarifin@elevatenxs.com",
  "khairulanwar@elevatenxs.com",
  "najmi@elevatenxs.com",
  "adilashaf@elevatenxs.com",
];

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const clean = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
// strip CR/LF so values can never inject mail headers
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

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    console.error("GMAIL_USER / GMAIL_APP_PASSWORD are not set");
    return res.status(500).json({ error: "Email service not configured" });
  }

  const to = (process.env.CONTACT_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  const secure = process.env.SMTP_SECURE !== "false";
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com", // SMTP_* only for local testing
    port: Number(process.env.SMTP_PORT) || 465,
    secure,
    auth: { user, pass },
  });

  try {
    await transport.sendMail({
      from: `"Elevate Nexus Website" <${user}>`,
      to: to.length ? to : DEFAULT_TO,
      replyTo: { name, address: email },
      subject: `Website enquiry from ${name}${company ? ` (${company})` : ""}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "-"}\n\n${message}`,
      html: `<h2>New website enquiry</h2>
        <p><b>Name:</b> ${esc(name)}<br>
        <b>Email:</b> ${esc(email)}<br>
        <b>Company:</b> ${esc(company || "-")}</p>
        <p style="white-space:pre-wrap">${esc(message)}</p>`,
    });
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error("SMTP send failed", e && e.code, e && e.responseCode, e && e.message);
    return res.status(502).json({ error: "Failed to send" });
  }
}
