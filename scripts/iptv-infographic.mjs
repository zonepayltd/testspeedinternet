// Builds the "internet speed needed for IPTV" infographic used in the
// best-legal-iptv-services-uk article, in every language:
//   node scripts/iptv-infographic.mjs   →  public/blog/img/iptv-speed-uk-<locale>.svg
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "public", "blog", "img");
fs.mkdirSync(outDir, { recursive: true });

const T = {
  en: { title: "Internet speed needed for IPTV", sub: "Per stream, with headroom for a steady picture", rows: ["SD", "HD", "4K Ultra HD", "Busy home (2+ TVs)"], unit: "Mbps", foot: "Test yours free at testspeedinternet.com" },
  fr: { title: "Débit internet nécessaire pour l'IPTV", sub: "Par flux, avec une marge pour une image stable", rows: ["SD", "HD", "4K Ultra HD", "Foyer actif (2 TV ou +)"], unit: "Mbps", foot: "Testez gratuitement sur testspeedinternet.com" },
  es: { title: "Velocidad de internet necesaria para IPTV", sub: "Por emisión, con margen para una imagen estable", rows: ["SD", "HD", "4K Ultra HD", "Hogar activo (2+ TV)"], unit: "Mbps", foot: "Mide la tuya gratis en testspeedinternet.com" },
  ar: { title: "سرعة الإنترنت المطلوبة لـ IPTV", sub: "لكل بث، مع هامش لصورة مستقرة", rows: ["SD", "HD", "4K Ultra HD", "منزل مزدحم (تلفازان أو أكثر)"], unit: "ميجابت/ث", foot: "اختبر سرعتك مجانًا على testspeedinternet.com" },
  ru: { title: "Скорость интернета для IPTV", sub: "На один поток, с запасом для стабильной картинки", rows: ["SD", "HD", "4K Ultra HD", "Активная семья (2+ ТВ)"], unit: "Мбит/с", foot: "Проверьте свою бесплатно на testspeedinternet.com" },
};
const VALUES = ["5", "10", "25", "50+"];
const WIDTHS = [0.12, 0.24, 0.55, 1];
const COLORS = [["#38bdf8", "#0ea5e9"], ["#60a5fa", "#2563eb"], ["#a78bfa", "#7c3aed"], ["#f472b6", "#db2777"]];
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

for (const [locale, t] of Object.entries(T)) {
  const rtl = locale === "ar";
  const dir = rtl ? ' direction="rtl"' : "";
  const W = 1200, H = 675, X0 = 90, BAR = W - 2 * X0;
  const rows = t.rows
    .map((label, i) => {
      const y = 215 + i * 92;
      const w = Math.max(70, BAR * WIDTHS[i]);
      const bx = rtl ? X0 + BAR - w : X0;
      const lx = rtl ? W - X0 : X0;
      const vx = rtl ? X0 : W - X0;
      return `
  <text x="${lx}" y="${y}" font-size="26" font-weight="600" fill="#e2e8f0" text-anchor="start" direction="${rtl ? "rtl" : "ltr"}">${esc(label)}</text>
  <text x="${vx}" y="${y}" font-size="30" font-weight="800" fill="#ffffff" text-anchor="${rtl ? "start" : "end"}" direction="ltr">${VALUES[i]} <tspan font-size="20" font-weight="600" fill="#94a3b8">${esc(t.unit)}</tspan></text>
  <rect x="${X0}" y="${y + 16}" width="${BAR}" height="22" rx="11" fill="#ffffff" fill-opacity="0.07"/>
  <rect x="${bx}" y="${y + 16}" width="${w}" height="22" rx="11" fill="url(#g${i})"/>`;
    })
    .join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="Inter, 'Segoe UI', Arial, sans-serif">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b1023"/><stop offset="1" stop-color="#1e1b4b"/></linearGradient>
    <radialGradient id="glow" cx="0.85" cy="0.1" r="0.6"><stop offset="0" stop-color="#7c3aed" stop-opacity="0.35"/><stop offset="1" stop-color="#7c3aed" stop-opacity="0"/></radialGradient>
    ${COLORS.map(([a, b], i) => `<linearGradient id="g${i}" x1="${rtl ? 1 : 0}" y1="0" x2="${rtl ? 0 : 1}" y2="0"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join("\n    ")}
  </defs>
  <rect width="${W}" height="${H}" rx="28" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" rx="28" fill="url(#glow)"/>
  <text x="${W / 2}" y="95" font-size="44" font-weight="800" fill="#ffffff" text-anchor="middle"${dir}>${esc(t.title)}</text>
  <text x="${W / 2}" y="140" font-size="22" fill="#94a3b8" text-anchor="middle"${dir}>${esc(t.sub)}</text>${rows}
  <text x="${W / 2}" y="${H - 38}" font-size="20" font-weight="600" fill="#7dd3fc" text-anchor="middle"${dir}>${esc(t.foot)}</text>
</svg>
`;
  fs.writeFileSync(path.join(outDir, `iptv-speed-uk-${locale}.svg`), svg);
  console.log("wrote", `iptv-speed-uk-${locale}.svg`);
}
