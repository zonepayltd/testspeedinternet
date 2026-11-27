// Newsletter helpers (server-only, not a route).
//   subscribers/{sha256(email)} = { email, locale, source, status: "active" | "unsubscribed",
//                                   countryCode, unsubscribeToken, createdAt, updatedAt, unsubscribedAt }
import "server-only";
import crypto from "node:crypto";
import { FieldValue } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebaseAdmin";
import { COMPANY } from "@/lib/company";
import { LOCALE_META, pick, type Locale } from "@/i18n/config";
import { newsletterMessages } from "@/i18n/messages/newsletter";

export const subscribers = () => adminDb().collection("subscribers");
export const emailKey = (email: string) => crypto.createHash("sha256").update(email).digest("hex");
export const newToken = () => crypto.randomBytes(24).toString("base64url");

/** Marks the subscriber with this token as unsubscribed. Returns false if the token is unknown. */
export async function unsubscribeByToken(token: string): Promise<boolean> {
  if (!token || token.length > 80) return false;
  const snap = await subscribers().where("unsubscribeToken", "==", token).limit(1).get();
  if (snap.empty) return false;
  await snap.docs[0].ref.update({ status: "unsubscribed", unsubscribedAt: FieldValue.serverTimestamp(), updatedAt: FieldValue.serverTimestamp() });
  return true;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Branded welcome email (same look as the account emails). */
export function welcomeMail(locale: Locale, blogLink: string, unsubLink: string) {
  const m = pick(newsletterMessages, locale).mail;
  const dir = LOCALE_META[locale].dir;
  const align = dir === "rtl" ? "right" : "left";
  const html = `<!doctype html><html lang="${LOCALE_META[locale].htmlLang}" dir="${dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(m.subject)}</title></head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#0f172a">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:32px 12px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 1px 3px rgba(15,23,42,.08)">
<tr><td style="background:linear-gradient(135deg,#2563eb,#4338ca);padding:22px 28px;text-align:${align}">
<a href="${COMPANY.siteUrl}" style="color:#ffffff;text-decoration:none;font-size:18px;font-weight:800">&#9889; TestSpeedInternet</a></td></tr>
<tr><td style="padding:32px 28px 8px;text-align:${align}" dir="${dir}">
<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;color:#0f172a">${esc(m.title)}</h1>
<p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#334155">${esc(m.intro)}</p>
<table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="border-radius:10px;background:#2563eb">
<a href="${esc(blogLink)}" style="display:inline-block;padding:13px 24px;color:#ffffff;font-weight:700;font-size:15px;text-decoration:none;border-radius:10px">${esc(m.button)}</a></td></tr></table>
<p style="margin:28px 0 28px;font-size:12px;color:#94a3b8"><a href="${esc(unsubLink)}" style="color:#64748b">${esc(m.unsubscribe)}</a></p></td></tr>
<tr><td style="background:#f8fafc;padding:16px 28px;font-size:12px;line-height:1.5;color:#94a3b8;text-align:${align}">${esc(COMPANY.legalName)} · <a href="mailto:${COMPANY.email}" style="color:#64748b">${COMPANY.email}</a></td></tr>
</table></td></tr></table></body></html>`;
  const text = `${m.title}\n\n${m.intro}\n\n${m.button}: ${blogLink}\n\n${m.unsubscribe}: ${unsubLink}\n`;
  return { subject: m.subject, html, text };
}
