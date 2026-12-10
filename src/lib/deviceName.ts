// Client-side device detection for the "get the app" prompt and banner.
//  - platform: which app fits this visitor (Android phone/tablet, or a Windows PC)
//  - device name: a friendly name such as "Redmi Note 13 Pro", "Galaxy A15" or "Windows 11",
//    from User-Agent Client Hints (Chrome) or the user-agent string (Firefox, Samsung Internet, MIUI).
// Returns null when unsure, so the UI falls back to "your phone" instead of guessing wrong.

export type AppPlatform = "android" | "windows";

const BOT = /bot|crawl|spider|headless|lighthouse|preview|slurp|facebookexternalhit/i;
const IN_APP = /TestSpeedInternetApp|TestSpeedInternetDesktop/i;

export function detectPlatform(ua = typeof navigator !== "undefined" ? navigator.userAgent : ""): AppPlatform | null {
  if (!ua || BOT.test(ua) || IN_APP.test(ua)) return null;
  if (/Android/i.test(ua)) return "android";
  // Windows desktop (not Windows Phone / Xbox); ARM laptops run the x64 app in emulation.
  if (/Windows NT/i.test(ua) && !/Windows Phone|Xbox/i.test(ua)) return "windows";
  return null;
}

type UAData = {
  getHighEntropyValues?: (hints: string[]) => Promise<{ model?: string; platformVersion?: string }>;
};
const uaData = (): UAData | undefined =>
  typeof navigator !== "undefined" ? (navigator as Navigator & { userAgentData?: UAData }).userAgentData : undefined;

// ---------- Android ----------

// Samsung: "SM-A155F" -> key "A155". Most sold Galaxy models (EMEA / MENA / Europe).
const SAMSUNG: Record<string, string> = {
  A035: "Galaxy A03", A037: "Galaxy A03s", A045: "Galaxy A04", A047: "Galaxy A04s", A055: "Galaxy A05", A057: "Galaxy A05s",
  A065: "Galaxy A06", A125: "Galaxy A12", A127: "Galaxy A12", A135: "Galaxy A13", A137: "Galaxy A13", A145: "Galaxy A14",
  A146: "Galaxy A14 5G", A155: "Galaxy A15", A156: "Galaxy A15 5G", A165: "Galaxy A16", A166: "Galaxy A16 5G",
  A225: "Galaxy A22", A226: "Galaxy A22 5G", A235: "Galaxy A23", A236: "Galaxy A23 5G", A245: "Galaxy A24",
  A253: "Galaxy A25 5G", A256: "Galaxy A25 5G", A325: "Galaxy A32", A326: "Galaxy A32 5G", A336: "Galaxy A33 5G",
  A346: "Galaxy A34 5G", A356: "Galaxy A35 5G", A515: "Galaxy A51", A525: "Galaxy A52", A526: "Galaxy A52 5G",
  A528: "Galaxy A52s 5G", A536: "Galaxy A53 5G", A546: "Galaxy A54 5G", A556: "Galaxy A55 5G",
  G990: "Galaxy S21 FE", G991: "Galaxy S21", G996: "Galaxy S21+", G998: "Galaxy S21 Ultra",
  S711: "Galaxy S23 FE", S721: "Galaxy S24 FE", S901: "Galaxy S22", S906: "Galaxy S22+", S908: "Galaxy S22 Ultra",
  S911: "Galaxy S23", S916: "Galaxy S23+", S918: "Galaxy S23 Ultra", S921: "Galaxy S24", S926: "Galaxy S24+",
  S928: "Galaxy S24 Ultra", S931: "Galaxy S25", S936: "Galaxy S25+", S938: "Galaxy S25 Ultra",
  F711: "Galaxy Z Flip3", F721: "Galaxy Z Flip4", F731: "Galaxy Z Flip5", F741: "Galaxy Z Flip6",
  F926: "Galaxy Z Fold3", F936: "Galaxy Z Fold4", F946: "Galaxy Z Fold5", F956: "Galaxy Z Fold6",
};

// Xiaomi / Redmi / POCO model codes (prefix match, most sold models).
const XIAOMI: [RegExp, string][] = [
  [/^23053RN02/, "Redmi 12"],
  [/^22120RN86|^2212ARNC4/, "Redmi 12C"],
  [/^23106RN0D|^23108RN04|^23100RN82/, "Redmi 13C"],
  [/^220333QA|^220333QB/, "Redmi 10C"],
  [/^M2006C3L/, "Redmi 9A"],
  [/^M2006C3M/, "Redmi 9C"],
  [/^23021RAA|^23028RA60/, "Redmi Note 12"],
  [/^22111317/, "Redmi Note 12 5G"],
  [/^23129RAA4|^23124RA7E/, "Redmi Note 13"],
  [/^2312DRAAB/, "Redmi Note 13 5G"],
  [/^23117RA68/, "Redmi Note 13 Pro"],
  [/^2312DRA50/, "Redmi Note 13 Pro 5G"],
  [/^23090RA98/, "Redmi Note 13 Pro+ 5G"],
  [/^2201117T/, "Redmi Note 11"],
  [/^2201116T/, "Redmi Note 11 Pro"],
  [/^M2101K7A/, "Redmi Note 10"],
  [/^M2101K7B/, "Redmi Note 10S"],
  [/^M2101K6/, "Redmi Note 10 Pro"],
  [/^M2003J15S/, "Redmi Note 9"],
  [/^M2003J6B2/, "Redmi Note 9 Pro"],
  [/^M1908C3J/, "Redmi Note 8"],
];

// Names already readable in the user agent ("Redmi Note 9 Pro", "Pixel 8", "Infinix X6831"...).
const READABLE = /^(redmi|poco|xiaomi|mi\s|galaxy|pixel|oneplus|nokia|motorola|moto\s|infinix|tecno|itel|honor|huawei|realme|oppo|vivo|nothing|xperia|zte|lenovo|tcl|nubia|asus|zenfone|rog\s|fairphone|blackview|ulefone|doogee|umidigi|cubot|oukitel|meizu|sharp|lg-|alcatel)/i;

function tidy(s: string) {
  return s.replace(/\s+/g, " ").replace(/_/g, " ").trim();
}

/** Friendly name for an Android model string, or null when unknown. Exported for tests. */
export function androidFriendlyName(rawModel: string): string | null {
  let m = tidy(rawModel.replace(/^SAMSUNG\s+/i, "").replace(/\s+Build\/.*$/i, ""));
  if (!m || m.length < 2 || /^(K|wv|Mobile|Android|Linux|U)$/i.test(m)) return null;

  const sm = /^SM-([A-Z])(\d{3})/i.exec(m);
  if (sm) return SAMSUNG[`${sm[1].toUpperCase()}${sm[2]}`] ?? "Samsung Galaxy";

  for (const [re, name] of XIAOMI) if (re.test(m)) return name;
  if (READABLE.test(m)) {
    // Capitalise "redmi note 9" -> "Redmi Note 9", keep codes as they are.
    return m.replace(/\b([a-z])([a-z]+)\b/g, (_w, a: string, b: string) => a.toUpperCase() + b);
  }
  if (/^Pixel\b/i.test(m)) return m;

  // Unknown Xiaomi-family codes: "2312DRA50G", "23122PCD1G", "M2102J20SG".
  const xi = /^(\d{4}[0-9A-Z]|M\d{4}[A-Z]\d+)([A-Z]{1,2})?/.exec(m);
  if (/^\d{5}[0-9A-Z]{3,6}$/.test(m) || /^\d{4}[A-Z][0-9A-Z]{4,6}$/.test(m) || /^M\d{4}[A-Z]\d+[0-9A-Z]*$/.test(m)) {
    const series = xi?.[2] ?? "";
    if (/^RK/.test(series) || /^P/.test(series)) return "POCO";
    if (/^R/.test(series)) return "Redmi";
    return "Xiaomi";
  }
  if (/^CPH\d{4}/i.test(m)) return "OPPO";
  if (/^RMX\d{4}/i.test(m)) return "realme";
  if (/^V\d{4}[A-Z]?$/i.test(m)) return "vivo";
  if (/^[A-Z]{3}-[A-Z]{1,3}\d{1,2}[A-Z]?$/.test(m)) return "HUAWEI";
  return null;
}

function modelFromUA(ua: string): string | null {
  // "Linux; Android 14; 23129RAA4G Build/UKQ1..." or "Android 13; SAMSUNG SM-A145F)"
  const match = /Android[^;)]*;\s*(?:[a-z]{2}[-_][A-Za-z]{2};\s*)?([^;)]+?)\s*(?:Build\/|;|\))/i.exec(ua);
  return match ? match[1] : null;
}

// ---------- Windows ----------

async function windowsName(): Promise<string> {
  try {
    const v = await uaData()?.getHighEntropyValues?.(["platformVersion"]);
    const major = Number((v?.platformVersion || "").split(".")[0]);
    if (major >= 13) return "Windows 11";
    if (major > 0) return "Windows 10";
  } catch {
    /* ignore */
  }
  return "Windows";
}

/** Friendly device name for the visitor, or null when unknown. */
export async function detectDeviceName(platform: AppPlatform): Promise<string | null> {
  if (platform === "windows") return windowsName();
  let model: string | null = null;
  try {
    const v = await uaData()?.getHighEntropyValues?.(["model"]);
    if (v?.model) model = v.model;
  } catch {
    /* ignore */
  }
  if (!model) model = modelFromUA(navigator.userAgent || "");
  return model ? androidFriendlyName(model) : null;
}
