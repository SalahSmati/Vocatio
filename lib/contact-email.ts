import type { Locale } from "@/lib/i18n";

export type ContactEmailData = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  /** German label of the selected interest – the owner always reads German. */
  interest: string;
  message: string;
  lang: Locale;
  receivedAt?: Date;
  siteUrl?: string;
};

const navy = "#092751";
const gold = "#db9f21";
const muted = "#5b6b82";
const surface = "#f4f6f9";
const border = "#e3e8ef";
const font = "Montserrat, 'Segoe UI', Helvetica, Arial, sans-serif";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const formatDate = (date: Date) =>
  new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Berlin" }).format(date);

function row(label: string, valueHtml: string) {
  return `<tr>
  <td style="padding:10px 0;border-bottom:1px solid ${border};width:130px;vertical-align:top;font:600 13px/1.4 ${font};color:${muted};text-transform:uppercase;letter-spacing:.04em;">${label}</td>
  <td style="padding:10px 0;border-bottom:1px solid ${border};vertical-align:top;font:15px/1.5 ${font};color:${navy};">${valueHtml}</td>
</tr>`;
}

const link = (href: string, text: string) =>
  `<a href="${escapeHtml(href)}" style="color:${navy};text-decoration:underline;">${escapeHtml(text)}</a>`;

/** Subject, plain-text and branded HTML version of the owner notification for a contact request. */
export function renderContactEmail(data: ContactEmailData) {
  const receivedAt = formatDate(data.receivedAt ?? new Date());
  const company = data.company?.trim();
  const phone = data.phone?.trim();
  const language = data.lang === "de" ? "Deutsch" : "Englisch";
  const subject = `Kontaktformular: ${data.interest}`;

  const text = [
    `Neue Kontaktanfrage – ${receivedAt}`,
    "",
    `Name: ${data.name}`,
    `Unternehmen: ${company || "-"}`,
    `E-Mail: ${data.email}`,
    `Telefon: ${phone || "-"}`,
    `Interesse: ${data.interest}`,
    `Sprache: ${language}`,
    "",
    "Nachricht:",
    data.message,
    "",
    "Antworten Sie direkt auf diese E-Mail, um die Anfrage zu beantworten.",
  ].join("\n");

  const rows = [
    row("Name", escapeHtml(data.name)),
    company ? row("Unternehmen", escapeHtml(company)) : "",
    row("E-Mail", link(`mailto:${data.email}`, data.email)),
    phone ? row("Telefon", link(`tel:${phone.replace(/[^\d+]/g, "")}`, phone)) : "",
    row("Sprache", language),
  ].join("");

  const message = escapeHtml(data.message).replace(/\r?\n/g, "<br>");
  const replyHref = `mailto:${data.email}?subject=${encodeURIComponent(`Re: ${subject}`)}`;
  const preheader = `${data.name}${company ? ` (${company})` : ""}: ${data.message.slice(0, 90)}`;
  const site = data.siteUrl ? link(data.siteUrl, data.siteUrl.replace(/^https?:\/\//, "")) : "der VOCATIO-Website";

  const html = `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:${surface};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${surface};">
<tr><td align="center" style="padding:32px 16px;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid ${border};">
    <tr><td style="background:${navy};padding:28px 32px;">
      <div style="font:700 24px/1 ${font};letter-spacing:.12em;color:#ffffff;">VOCATIO</div>
      <div style="margin-top:8px;font:13px/1.4 ${font};color:${gold};">Kommunikation. Karriere. Verbindung.</div>
    </td></tr>
    <tr><td style="height:4px;background:${gold};line-height:4px;font-size:0;">&nbsp;</td></tr>
    <tr><td style="padding:32px 32px 8px;">
      <div style="font:600 13px/1.4 ${font};color:${muted};">${escapeHtml(receivedAt)}</div>
      <h1 style="margin:6px 0 16px;font:700 22px/1.3 ${font};color:${navy};">Neue Kontaktanfrage</h1>
      <span style="display:inline-block;padding:6px 14px;border-radius:999px;background:${gold};font:600 13px/1.4 ${font};color:${navy};">${escapeHtml(data.interest)}</span>
    </td></tr>
    <tr><td style="padding:16px 32px 8px;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>
    </td></tr>
    <tr><td style="padding:16px 32px 8px;">
      <div style="font:600 13px/1.4 ${font};color:${muted};text-transform:uppercase;letter-spacing:.04em;">Nachricht</div>
      <div style="margin-top:8px;padding:16px 20px;background:${surface};border-radius:6px;font:15px/1.6 ${font};color:${navy};">${message}</div>
    </td></tr>
    <tr><td style="padding:24px 32px 32px;">
      <a href="${escapeHtml(replyHref)}" style="display:inline-block;padding:12px 24px;border-radius:999px;background:${navy};font:600 14px/1 ${font};color:#ffffff;text-decoration:none;">Antworten an ${escapeHtml(data.name)}</a>
    </td></tr>
    <tr><td style="padding:16px 32px;background:${surface};border-top:1px solid ${border};font:12px/1.5 ${font};color:${muted};">
      Gesendet über das Kontaktformular auf ${site}. Die Person hat der Verarbeitung ihrer Angaben gemäß Datenschutzerklärung zugestimmt.
    </td></tr>
  </table>
</td></tr>
</table>
</body>
</html>`;

  return { subject, text, html };
}
