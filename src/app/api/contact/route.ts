import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { site } from "@/lib/content";
import { clientIp, rateLimited } from "@/lib/rate-limit";

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* Inline-styled: email clients strip <style> blocks and external CSS. */
function emailShell(title: string, bodyHtml: string) {
  return `<!doctype html>
<html><body style="margin:0;padding:32px 16px;background:#f2f1fa;font-family:Arial,Helvetica,sans-serif;">
  <table role="presentation" width="100%" style="max-width:560px;margin:0 auto;background:#fff;border-radius:16px;overflow:hidden;border:1px solid #e7e9f4;">
    <tr><td style="background:linear-gradient(118deg,#3a33c9,#7c3aed,#b23fc9);background-color:#5B2BE8;padding:22px 28px;">
      <span style="color:#fff;font-size:18px;font-weight:800;letter-spacing:-0.3px;">Pixorama</span>
    </td></tr>
    <tr><td style="padding:28px;color:#0a0b18;font-size:15px;line-height:1.6;">
      <h1 style="margin:0 0 16px;font-size:19px;font-weight:800;color:#0a0b18;">${title}</h1>
      ${bodyHtml}
    </td></tr>
    <tr><td style="padding:16px 28px;border-top:1px solid #e7e9f4;color:#6a6d88;font-size:12.5px;">
      Pixorama · ${site.domain}
    </td></tr>
  </table>
</body></html>`;
}

function fieldRow(label: string, value: string) {
  if (!value) return "";
  return `<tr>
    <td style="padding:6px 0;color:#6a6d88;font-size:13px;width:110px;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:6px 0;color:#0a0b18;font-size:14px;">${escapeHtml(value)}</td>
  </tr>`;
}

export async function POST(req: Request) {
  /* Each enquiry also mails the address given, so cap how fast it can be used. */
  if (rateLimited(`contact:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "too_many_requests" }, { status: 429 });
  }

  const data = await req.json().catch(() => null);
  if (!data || typeof data !== "object") {
    return NextResponse.json({ error: "invalid_request" }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const email = String(data.email ?? "").trim();
  const company = String(data.company ?? "").trim();
  const type = String(data.type ?? "").trim();
  const message = String(data.message ?? "").trim();

  const tooLong =
    name.length > 120 || email.length > 254 || company.length > 160 || type.length > 80 || message.length > 5000;

  if (!name || !emailRe.test(email) || message.length < 12 || tooLong) {
    return NextResponse.json({ error: "invalid_fields" }, { status: 400 });
  }

  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_PORT || !SMTP_USER || !SMTP_PASS) {
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }

  const subject = `New project enquiry from ${name}${company ? ` (${company})` : ""}`;
  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    company && `Company: ${company}`,
    type && `Engagement: ${type}`,
    "",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  const notifyHtml = emailShell(
    "New project enquiry",
    `<table role="presentation" width="100%" style="margin-bottom:18px;">
      ${fieldRow("Name", name)}
      ${fieldRow("Email", email)}
      ${fieldRow("Company", company)}
      ${fieldRow("Engagement", type)}
    </table>
    <div style="padding:16px 18px;background:#f7f8fc;border-radius:10px;color:#0a0b18;white-space:pre-wrap;">${escapeHtml(message)}</div>
    <p style="margin:18px 0 0;color:#6a6d88;font-size:13px;">Reply directly to this email to respond to ${escapeHtml(name)}.</p>`,
  );

  const confirmHtml = emailShell(
    "We've got your message",
    `<p style="margin:0 0 14px;">Hi ${escapeHtml(name)},</p>
    <p style="margin:0 0 14px;">Thanks for reaching out to Pixorama. Your message is with us and a senior lead will get back to you within one business day.</p>
    <p style="margin:0 0 8px;color:#6a6d88;font-size:13px;">For your records, here's what you sent:</p>
    <div style="padding:16px 18px;background:#f7f8fc;border-radius:10px;color:#0a0b18;white-space:pre-wrap;">${escapeHtml(message)}</div>`,
  );

  const port = Number(SMTP_PORT);
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: port === 465, // 465 is implicit TLS; 587/25 upgrade via STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const from = SMTP_FROM || `Pixorama site <${SMTP_USER}>`;

  const sent = await transport
    .sendMail({ from, to: site.email, replyTo: email, subject, text, html: notifyHtml })
    .catch(() => null);

  if (!sent) {
    return NextResponse.json({ error: "send_failed" }, { status: 502 });
  }

  /* Best-effort: the enquiry already reached us above, so a failure here
     (typo'd address, their mail server rejecting us, etc.) shouldn't turn
     into a user-facing error. */
  await transport
    .sendMail({
      from,
      to: email,
      replyTo: site.email,
      subject: "We've got your message | Pixorama",
      text: `Hi ${name},\n\nThanks for reaching out to Pixorama. Your message is with us and a senior lead will get back to you within one business day.\n\nFor your records, here's what you sent:\n\n${text}`,
      html: confirmHtml,
    })
    .catch(() => null);

  return NextResponse.json({ ok: true });
}
