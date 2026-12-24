import "server-only";
import { Resend } from "resend";
import { profile } from "@/config/profile";
import type { ContactInput } from "./schema";

const enquiryTypeLabel: Record<ContactInput["enquiryType"], string> = {
  factory: "Factory system",
  university: "University website",
  platform: "Platform or web application",
  corporate: "Large company website",
  redesign: "Redesign of an existing site",
  feature: "New feature or fix",
  automation: "Automation or AI workflow",
  other: "Something else",
};

const languageLabel: Record<ContactInput["language"], string> = { en: "English", de: "Deutsch", th: "ไทย (Thai)" };

/** Resend's shared test sender: only delivers to the Resend account owner's own address. */
const TEST_SENDER = "Portfolio <onboarding@resend.dev>";

export interface EmailConfig {
  apiKey: string;
  to: string;
  from: string;
  /** True when the sender is on a verified custom domain, which allows mail to arbitrary visitors. */
  customSender: boolean;
}

export function emailConfig(env: NodeJS.ProcessEnv = process.env): EmailConfig | null {
  const apiKey = env.RESEND_API_KEY;
  if (!apiKey) return null;
  const from = env.CONTACT_FROM_EMAIL?.trim() || TEST_SENDER;
  return {
    apiKey,
    to: env.CONTACT_TO_EMAIL?.trim() || profile.contact.email,
    from,
    customSender: !/@resend\.dev>?$/i.test(from),
  };
}

/** Whether visitors get a confirmation email: needs a verified sender and no opt-out. */
export function acknowledgementEnabled(config: EmailConfig | null, env: NodeJS.ProcessEnv = process.env): boolean {
  return Boolean(config?.customSender) && env.CONTACT_SEND_CONFIRMATION !== "false";
}

export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}

/** Strips CR/LF so user input can never inject extra headers through the subject line. */
const headerSafe = (value: string) => value.replace(/[\r\n]+/g, " ").trim().slice(0, 120);

export function buildOwnerNotification(input: ContactInput, receivedAt = new Date()) {
  const rows: [string, string][] = [
    ["Name", input.name],
    ["Email", input.email],
    ...(input.company ? ([["Company", input.company]] as [string, string][]) : []),
    ["Enquiry type", enquiryTypeLabel[input.enquiryType]],
    ["Preferred language", languageLabel[input.language]],
    ["Received", `${receivedAt.toISOString().replace("T", " ").slice(0, 16)} UTC`],
  ];
  const subject = headerSafe(`New project enquiry — ${input.name} — ${enquiryTypeLabel[input.enquiryType]}`);

  const text = [
    "New project enquiry",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    input.message,
    "",
    "Reply to this email to answer the sender directly.",
  ].join("\n");

  const cell = "padding:10px 0;border-bottom:1px solid #e3e6df;vertical-align:top;font-size:14px;";
  const html = `<!doctype html><html><body style="margin:0;background:#f3f5ef;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#152238;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 16px;"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border:1px solid #d2d7cd;">
<tr><td style="padding:28px 32px 8px;"><p style="margin:0;font:600 13px/1.4 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#5c687c;">Project enquiry</p>
<h1 style="margin:10px 0 0;font-size:24px;line-height:1.2;font-weight:600;">${escapeHtml(input.name)} · ${escapeHtml(enquiryTypeLabel[input.enquiryType])}</h1></td></tr>
<tr><td style="padding:16px 32px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows.map(([k, v]) => `<tr><td style="${cell}width:38%;color:#5c687c;">${escapeHtml(k)}</td><td style="${cell}">${escapeHtml(v)}</td></tr>`).join("")}
</table></td></tr>
<tr><td style="padding:8px 32px 28px;"><p style="margin:0 0 8px;font:600 13px/1.4 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#5c687c;">Message</p>
<div style="white-space:pre-wrap;font-size:15px;line-height:1.6;">${escapeHtml(input.message)}</div></td></tr>
<tr><td style="padding:16px 32px;border-top:1px solid #e3e6df;font-size:12px;color:#5c687c;">Reply to this email to answer ${escapeHtml(input.name)} directly.</td></tr>
</table></td></tr></table></body></html>`;

  return { subject, text, html };
}

const ackCopy: Record<ContactInput["language"], { subject: string; greeting: (n: string) => string; body: string; signoff: string }> = {
  en: {
    subject: "Your project enquiry has been received",
    greeting: (n) => `Hi ${n},`,
    body: "Thanks. Your enquiry has reached my inbox. I'll read it and reply to this address with questions or a first outline of the scope.",
    signoff: "Best regards",
  },
  de: {
    subject: "Ihre Projektanfrage ist angekommen",
    greeting: (n) => `Guten Tag ${n},`,
    body: "Vielen Dank – Ihre Anfrage ist in meinem Postfach angekommen. Ich lese sie und antworte an diese Adresse mit Rückfragen oder einem ersten Entwurf des Leistungsumfangs.",
    signoff: "Mit freundlichen Grüßen",
  },
  th: {
    subject: "ได้รับรายละเอียดงานแล้ว",
    greeting: (n) => `สวัสดีคุณ ${n}`,
    body: "ขอบคุณที่ติดต่อมา ได้รับรายละเอียดงานเรียบร้อยแล้ว จะอ่านและตอบกลับทางอีเมลนี้ พร้อมคำถามหรือร่างขอบเขตงานเบื้องต้น",
    signoff: "ด้วยความเคารพ",
  },
};

export function buildAcknowledgement(input: ContactInput) {
  const c = ackCopy[input.language];
  const signoff = c.signoff;
  const text = `${c.greeting(input.name)}\n\n${c.body}\n\n${signoff}\n${profile.name}`;
  const html = `<!doctype html><html><body style="margin:0;padding:32px 16px;background:#f3f5ef;font-family:-apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#152238;">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #d2d7cd;padding:28px 32px;font-size:15px;line-height:1.6;">
<p style="margin:0 0 16px;">${escapeHtml(c.greeting(input.name))}</p><p style="margin:0 0 16px;">${escapeHtml(c.body)}</p>
<p style="margin:0;">${escapeHtml(signoff)}<br>${escapeHtml(profile.name)}</p></div></body></html>`;
  return { subject: c.subject, text, html };
}

export class EmailDeliveryError extends Error {}

/** Sends the owner notification. Throws EmailDeliveryError with a safe message on failure. */
export async function sendOwnerNotification(input: ContactInput, config: EmailConfig): Promise<string> {
  const resend = new Resend(config.apiKey);
  const message = buildOwnerNotification(input);
  const { data, error } = await resend.emails.send({
    from: config.from,
    to: [config.to],
    replyTo: input.email,
    subject: message.subject,
    html: message.html,
    text: message.text,
    tags: [{ name: "category", value: "portfolio_enquiry" }],
  });
  if (error || !data) throw new EmailDeliveryError(`Resend rejected the notification (${error?.name ?? "no data"})`);
  return data.id;
}

/**
 * Optional acknowledgement to the visitor. Only possible from a verified custom sender,
 * and skipped when it would mail the owner's own inbox (no loops).
 */
export async function sendAcknowledgement(input: ContactInput, config: EmailConfig): Promise<boolean> {
  if (!acknowledgementEnabled(config)) return false;
  if (input.email.toLowerCase() === config.to.toLowerCase()) return false;
  const resend = new Resend(config.apiKey);
  const message = buildAcknowledgement(input);
  const { error } = await resend.emails.send({ from: config.from, to: [input.email], replyTo: config.to, ...message });
  return !error;
}
