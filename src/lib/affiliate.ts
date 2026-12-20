// Affiliate partner offers (Surfshark). Shared by the admin, the API and the public site.
// Safe to import from client components (no server-only code here).
//
// How it works:
//  - Settings live in Firestore `config/affiliate`. When the doc is missing, DEFAULT_AFFILIATE
//    applies, so the offers are ON by default.
//  - Every link on the site goes through /api/aff/<offer>?p=<placement>, which counts the click
//    and redirects to the tracking link with aff_sub=<placement> and aff_sub2=<country>, so the
//    Surfshark (HasOffers) dashboard shows which spot and country each sale came from.
//  - Visitors in countries where VPN use or VPN advertising is banned or restricted never see
//    the offers (excludedCountries, editable in the admin).

export const AFF_PARTNER = "Surfshark";

export type OfferKey = "vpn" | "antivirus" | "adblock" | "antiscam";
export const OFFER_KEYS: OfferKey[] = ["vpn", "antivirus", "adblock", "antiscam"];

/** Where offers can appear on the website. */
export type AffPlacement = "afterTest" | "resultsCard" | "emptySlots" | "blog";
export const AFF_PLACEMENTS: { value: AffPlacement; label: string; hint: string }[] = [
  { value: "afterTest", label: "After the speed test (pop-up)", hint: "A VPN offer with the visitor's own IP, provider and country, a few seconds after a test finishes. Bottom sheet on phones, centred card on desktop. Max once per visitor per period below." },
  { value: "resultsCard", label: "Under the test results", hint: "A Surfshark card under the results, next to the review and account prompts." },
  { value: "emptySlots", label: "Empty ad spaces", hint: "Fills in-content, footer and side-rail spots (left rail: VPN, right rail: Antivirus) that have no ad of their own (your AdSense and booked ads always come first)." },
  { value: "blog", label: "Blog articles & guides", hint: "Offer boxes inside the VPN, antivirus, ad-block and scam-protection articles, and the VPN + Antivirus banner on the Good internet speed guide." },
];

/** Tracking links from the Surfshark affiliate approval email (aff_id 52145). */
export const DEFAULT_LINKS: Record<OfferKey, string> = {
  vpn: "https://get.surfshark.net/aff_c?offer_id=2065&aff_id=52145",
  antivirus: "https://get.surfshark.net/aff_c?offer_id=2071&aff_id=52145",
  adblock: "https://get.surfshark.net/aff_c?offer_id=2070&aff_id=52145",
  antiscam: "https://get.surfshark.net/aff_c?offer_id=2069&aff_id=52145",
};

export const OFFER_NAMES: Record<OfferKey, string> = {
  vpn: "Surfshark VPN",
  antivirus: "Surfshark Antivirus",
  adblock: "Surfshark Adblock",
  antiscam: "Surfshark Scam Protection",
};

/**
 * Countries where VPN use is banned or restricted, or where advertising VPNs is illegal
 * (e.g. Russia bans VPN advertising since 2024). Visitors from these countries see no offer.
 * Editable in the admin.
 */
export const DEFAULT_EXCLUDED = ["CN", "RU", "BY", "IR", "KP", "TM", "IQ", "AE", "OM", "MM"];

export type AffiliateSettings = {
  /** Master switch (ON by default). */
  enabled: boolean;
  offers: Record<OfferKey, { enabled: boolean; link: string }>;
  placements: Record<AffPlacement, boolean>;
  excludedCountries: string[];
  /** The after-test pop-up shows at most once per visitor every N hours. */
  popupEveryHours: number;
};

export const DEFAULT_AFFILIATE: AffiliateSettings = {
  enabled: true,
  offers: {
    vpn: { enabled: true, link: DEFAULT_LINKS.vpn },
    antivirus: { enabled: true, link: DEFAULT_LINKS.antivirus },
    adblock: { enabled: true, link: DEFAULT_LINKS.adblock },
    antiscam: { enabled: true, link: DEFAULT_LINKS.antiscam },
  },
  placements: { afterTest: true, resultsCard: true, emptySlots: true, blog: true },
  excludedCountries: DEFAULT_EXCLUDED,
  popupEveryHours: 24,
};

/** Merge stored (possibly partial / older) settings over the defaults. */
export function normalizeAffiliate(raw: unknown): AffiliateSettings {
  const r = (raw && typeof raw === "object" ? raw : {}) as Partial<AffiliateSettings>;
  const offers = { ...DEFAULT_AFFILIATE.offers };
  for (const k of OFFER_KEYS) {
    const o = r.offers?.[k];
    if (o) offers[k] = { enabled: o.enabled !== false, link: safeLink(o.link) || DEFAULT_LINKS[k] };
  }
  const placements = { ...DEFAULT_AFFILIATE.placements };
  for (const p of AFF_PLACEMENTS) if (typeof r.placements?.[p.value] === "boolean") placements[p.value] = r.placements[p.value];
  const excluded = Array.isArray(r.excludedCountries)
    ? r.excludedCountries.map((c) => String(c).trim().toUpperCase()).filter((c) => /^[A-Z]{2}$/.test(c))
    : DEFAULT_EXCLUDED;
  const hours = Number(r.popupEveryHours);
  return {
    enabled: r.enabled !== false,
    offers,
    placements,
    excludedCountries: Array.from(new Set(excluded)),
    popupEveryHours: Number.isFinite(hours) && hours >= 1 ? Math.min(Math.round(hours), 24 * 30) : DEFAULT_AFFILIATE.popupEveryHours,
  };
}

/** Only https links are accepted as tracking links. */
export function safeLink(v: unknown): string {
  const s = String(v ?? "").trim();
  try {
    const u = new URL(s);
    return u.protocol === "https:" ? u.toString() : "";
  } catch {
    return "";
  }
}

/** What the public site receives (no links: clicks go through /api/aff). */
export type PublicAffiliate = {
  /** true when offers may be shown to this visitor (master on + country allowed). */
  show: boolean;
  countryCode: string;
  offers: Record<OfferKey, boolean>;
  placements: Record<AffPlacement, boolean>;
  popupEveryHours: number;
};

export const affHref = (offer: OfferKey, placement: string) => `/api/aff/${offer}?p=${encodeURIComponent(placement)}`;

/** Which offer a filled ad space promotes, so the site doesn't repeat one product everywhere. */
export function offerForSlot(placement: string, nth = 0): OfferKey {
  if (placement === "sidebarLeft" || placement === "afterResults" || placement === "top") return "vpn";
  if (placement === "sidebarRight" || placement === "footer") return "antivirus";
  const cycle: OfferKey[] = ["vpn", "antivirus", "adblock", "antiscam"];
  return cycle[nth % cycle.length];
}
