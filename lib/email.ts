import { site } from "@/data/site";
import type { StoredRFQ } from "./storage";

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

type Mail = { to: string; subject: string; html: string; text: string; replyTo?: string };

/** Sends through Resend's REST API (no SDK needed). Returns false if not configured. */
export async function sendMail(mail: Mail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.info(`[email] RESEND_API_KEY not set. Would send "${mail.subject}" to ${mail.to}`);
    return false;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.RFQ_FROM_EMAIL || "Orbis Mercator <onboarding@resend.dev>",
      to: [mail.to],
      subject: mail.subject,
      html: mail.html,
      text: mail.text,
      reply_to: mail.replyTo,
    }),
  });
  if (!res.ok) {
    console.error("[email] Resend error", res.status, await res.text());
    throw new Error("Email delivery failed");
  }
  return true;
}

const productRows = (r: StoredRFQ) => r.products.map((p) => `${p.name}: ${p.quantity} ${p.unit}`);

export function companyEmail(r: StoredRFQ): Mail {
  const rows: [string, string][] = [
    ["Reference", r.reference],
    ["Company", r.company],
    ["Contact", r.contactPerson],
    ["Country", r.country],
    ["Email", r.email],
    ["Phone / WhatsApp", r.phone],
    ["Products", productRows(r).join("\n")],
    ["Destination", `${r.destinationPort}, ${r.destinationCountry}`],
    ["Incoterm", r.incoterm],
    ["Packaging", r.packaging || "-"],
    ["Target delivery", r.deliveryDate || "-"],
    ["Message", r.message || "-"],
  ];
  return {
    to: process.env.RFQ_TO_EMAIL || site.contact.email,
    replyTo: r.email,
    subject: `New RFQ ${r.reference}: ${r.company} (${r.country}), ${r.products.map((p) => p.name).join(", ")}`.slice(0, 180),
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
    html: `<div style="font-family:Arial,sans-serif;color:#18202D">
<h2 style="color:#0F2748;margin:0 0 12px">New quote request</h2>
<table cellpadding="8" style="border-collapse:collapse;font-size:14px">${rows
      .map(([k, v]) => `<tr style="border-bottom:1px solid #E7EDF3"><td style="color:#4A5263;vertical-align:top;white-space:nowrap"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`)
      .join("")}</table>
<p style="font-size:13px;color:#4A5263">Reply to this email to answer the buyer directly. WhatsApp: https://wa.me/${r.phone.replace(/\D/g, "")}</p></div>`,
  };
}

export function buyerAutoReply(r: StoredRFQ): Mail {
  const first = r.contactPerson.split(" ")[0];
  const list = productRows(r);
  return {
    to: r.email,
    replyTo: site.contact.email,
    subject: `We received your quote request (${r.reference}) | ${site.name}`,
    text: `Dear ${first},

Thank you for your enquiry. Our export team has received your request and will send prices and availability within ${site.quoteResponseTime}.

Reference: ${r.reference}
${list.join("\n")}
Destination: ${r.destinationPort}, ${r.destinationCountry} (${r.incoterm})

For anything urgent, WhatsApp or call us on ${site.contact.phoneDisplay}.

Regards,
${site.legalName}
${site.contact.email}`,
    html: `<div style="font-family:Arial,sans-serif;color:#18202D;max-width:560px">
<div style="background:#0F2748;color:#F7F4EE;padding:20px 24px;font-family:Georgia,serif;font-size:22px">Orbis Mercator</div>
<div style="padding:24px;background:#F7F4EE">
<p>Dear ${esc(first)},</p>
<p>Thank you for your enquiry. Our export team has received your request and will send prices and availability within <b>${site.quoteResponseTime}</b>.</p>
<p style="background:#E7EDF3;padding:12px 16px"><b>Reference:</b> ${esc(r.reference)}<br>${list.map(esc).join("<br>")}<br><b>Destination:</b> ${esc(r.destinationPort)}, ${esc(r.destinationCountry)} (${esc(r.incoterm)})</p>
<p>For anything urgent, WhatsApp or call us on <a href="https://wa.me/${site.contact.whatsappNumber}" style="color:#0F2748">${site.contact.phoneDisplay}</a>.</p>
<p>Regards,<br>${esc(site.legalName)}</p>
</div></div>`,
  };
}
