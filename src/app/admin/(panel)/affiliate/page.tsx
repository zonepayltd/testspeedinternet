"use client";

// Admin: partner offers (Surfshark affiliate). Master switch, products, where they show,
// excluded countries, pop-up frequency, and click stats (sales are in the partner dashboard).
import { useCallback, useEffect, useMemo, useState } from "react";
import { BadgeDollarSign, ExternalLink, Globe, Info, Link2, MousePointerClick, RotateCcw, Save, ShieldCheck, X } from "lucide-react";
import { BarList, Button, Card, Flag, PageHeader, Segmented, Skeleton, StatCard, Toggle, api, fmtNum, inputCls, useAdminUI } from "@/components/admin/ui";
import {
  AFF_PLACEMENTS,
  DEFAULT_AFFILIATE,
  DEFAULT_EXCLUDED,
  DEFAULT_LINKS,
  OFFER_KEYS,
  OFFER_NAMES,
  safeLink,
  type AffiliateSettings,
  type OfferKey,
} from "@/lib/affiliate";

type Stats = {
  days: number;
  clicks: number;
  clicksTotal: number;
  series: { day: string; clicks: number }[];
  byOffer: Record<string, number>;
  byPlacement: Record<string, number>;
  byCountry: Record<string, number>;
};
type Resp = { ok: boolean; settings: AffiliateSettings; firebase: boolean; stats: Stats | null };

const OFFER_DESC: Record<OfferKey, string> = {
  vpn: "Hides the IP and encrypts traffic. Used in the after-test pop-up, side rails and most banners.",
  antivirus: "Real-time malware protection for Windows, macOS and Android.",
  adblock: "Blocks ads, trackers and cookie pop-ups (CleanWeb).",
  antiscam: "Warns about scam texts, calls, emails and websites.",
};

const PLACEMENT_LABEL: Record<string, string> = {
  afterTest: "After-test pop-up",
  resultsCard: "Results card",
  "slot-top": "Top banner",
  "slot-inContent": "In-content",
  "slot-afterResults": "After results banner",
  "slot-footer": "Footer banner",
  "slot-sidebarLeft": "Left rail",
  "slot-sidebarRight": "Right rail",
  "slot-inArticle": "Blog in-article",
};
const placementLabel = (p: string) => PLACEMENT_LABEL[p] || (p.startsWith("blog-") ? `Blog: ${p.slice(5)}` : p);

const top = (c: Record<string, number> | undefined, n = 10) =>
  Object.entries(c || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, n);

export default function AffiliatePage() {
  const { toast } = useAdminUI();
  const [range, setRange] = useState<"7" | "30" | "90">("30");
  const [data, setData] = useState<Resp | null>(null);
  const [form, setForm] = useState<AffiliateSettings>(DEFAULT_AFFILIATE);
  const [saving, setSaving] = useState(false);
  const [country, setCountry] = useState("");
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const d = await api<Resp>(`/api/admin/affiliate?days=${range}`);
      setData(d);
      setForm(d.settings);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Couldn't load", "error");
    } finally {
      setLoading(false);
    }
  }, [range, toast]);
  useEffect(() => {
    load();
  }, [load]);

  const dirty = useMemo(() => data && JSON.stringify(data.settings) !== JSON.stringify(form), [data, form]);
  const badLinks = OFFER_KEYS.filter((k) => !safeLink(form.offers[k].link));

  const save = async () => {
    if (badLinks.length) return toast("Tracking links must start with https://", "error");
    setSaving(true);
    try {
      const d = await api<{ settings: AffiliateSettings }>("/api/admin/affiliate", { method: "PUT", json: form });
      setForm(d.settings);
      setData((prev) => (prev ? { ...prev, settings: d.settings } : prev));
      toast("Saved. The website picks it up within a minute.");
    } catch (e) {
      toast(e instanceof Error ? e.message : "Save failed", "error");
    } finally {
      setSaving(false);
    }
  };

  const setOffer = (k: OfferKey, patch: Partial<AffiliateSettings["offers"][OfferKey]>) =>
    setForm((f) => ({ ...f, offers: { ...f.offers, [k]: { ...f.offers[k], ...patch } } }));
  const addCountry = () => {
    const cc = country.trim().toUpperCase();
    if (!/^[A-Z]{2}$/.test(cc)) return toast("Use a 2-letter country code, e.g. RU", "error");
    setForm((f) => ({ ...f, excludedCountries: Array.from(new Set([...f.excludedCountries, cc])) }));
    setCountry("");
  };

  const s = data?.stats;
  const regionName = useMemo(() => {
    try {
      const dn = new Intl.DisplayNames(["en"], { type: "region" });
      return (cc: string) => (cc === "XX" ? "Unknown" : dn.of(cc) || cc);
    } catch {
      return (cc: string) => cc;
    }
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Affiliate offers"
        description="Surfshark partner offers on the website: VPN, Antivirus, Adblock and Scam protection. Every click is counted here; sales and commission are in the Surfshark (HasOffers) dashboard."
        icon={BadgeDollarSign}
        actions={
          <>
            <Segmented value={range} onChange={setRange} options={[{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "90", label: "90 days" }]} />
            <Button variant="primary" icon={Save} loading={saving} disabled={!dirty || saving} onClick={save}>
              Save changes
            </Button>
          </>
        }
      />

      {data && !data.firebase && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20">
          Firebase isn&apos;t connected, so settings can&apos;t be saved and the defaults (all offers ON) are used.
        </p>
      )}

      {/* Master switch */}
      <Card bodyClassName="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${form.enabled ? "bg-teal-500 text-white" : "bg-slate-200 text-slate-500 dark:bg-white/10"}`}>
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Show Surfshark offers on the website</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{form.enabled ? "ON: offers show in the spots switched on below." : "OFF: no partner offer appears anywhere on the site."}</p>
            </div>
          </div>
          <Toggle checked={form.enabled} onChange={(v) => setForm((f) => ({ ...f, enabled: v }))} label="Show Surfshark offers" />
        </div>
      </Card>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Clicks" value={fmtNum(s?.clicks)} icon={MousePointerClick} tone="cyan" loading={loading} hint={s ? `last ${s.days} days · ${fmtNum(s.clicksTotal)} all time` : undefined} />
        {OFFER_KEYS.slice(0, 3).map((k) => (
          <StatCard key={k} label={`${OFFER_NAMES[k]} clicks`} value={fmtNum(s?.byOffer?.[k] ?? 0)} icon={Link2} tone={k === "vpn" ? "green" : k === "antivirus" ? "violet" : "blue"} loading={loading} hint={`last ${range} days`} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Clicks by spot" description="Also sent to Surfshark as aff_sub, so sales per spot show in your partner dashboard." icon={MousePointerClick}>
          {loading && !data ? <Skeleton className="h-40" /> : <BarList items={top(s?.byPlacement).map(([p, n]) => ({ key: p, label: placementLabel(p), value: n }))} />}
        </Card>
        <Card title="Clicks by country" description="Sent to Surfshark as aff_sub2." icon={Globe}>
          {loading && !data ? (
            <Skeleton className="h-40" />
          ) : (
            <BarList
              items={top(s?.byCountry).map(([cc, n]) => ({
                key: cc,
                label: (
                  <span className="inline-flex items-center gap-2">
                    {cc !== "XX" && <Flag cc={cc} />}
                    {regionName(cc)}
                  </span>
                ),
                value: n,
              }))}
            />
          )}
        </Card>
      </div>

      {/* Products */}
      <Card title="Products" description="Turn each product on or off and set its tracking link (from your Surfshark approval email)." icon={Link2}>
        <div className="grid gap-4 md:grid-cols-2">
          {OFFER_KEYS.map((k) => {
            const o = form.offers[k];
            const bad = !safeLink(o.link);
            return (
              <div key={k} className="rounded-xl p-4 ring-1 ring-slate-200 dark:ring-white/10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white">{OFFER_NAMES[k]}</p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{OFFER_DESC[k]}</p>
                  </div>
                  <Toggle checked={o.enabled} onChange={(v) => setOffer(k, { enabled: v })} label={`Show ${OFFER_NAMES[k]}`} />
                </div>
                <label className="mt-3 block text-xs font-medium text-slate-600 dark:text-slate-300">
                  Tracking link
                  <input value={o.link} onChange={(e) => setOffer(k, { link: e.target.value })} className={`${inputCls} mt-1 font-mono text-xs ${bad ? "ring-rose-400" : ""}`} spellCheck={false} />
                </label>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <a href={safeLink(o.link) || "#"} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-medium text-brand-600 hover:underline dark:text-brand-300">
                    Test link <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                  {o.link !== DEFAULT_LINKS[k] && (
                    <button type="button" onClick={() => setOffer(k, { link: DEFAULT_LINKS[k] })} className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-800 dark:hover:text-white">
                      <RotateCcw className="h-3 w-3" aria-hidden="true" /> Reset to default
                    </button>
                  )}
                  <span className="ms-auto font-medium text-slate-500">{fmtNum(s?.byOffer?.[k] ?? 0)} clicks</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Placements */}
      <Card title="Where offers show" description="Each spot can be switched off on its own." icon={MousePointerClick}>
        <ul className="divide-y divide-slate-100 dark:divide-white/[0.06]">
          {AFF_PLACEMENTS.map((p) => (
            <li key={p.value} className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
              <div>
                <p className="font-medium text-slate-900 dark:text-white">{p.label}</p>
                <p className="mt-0.5 max-w-2xl text-sm text-slate-500 dark:text-slate-400">{p.hint}</p>
                {p.value === "afterTest" && (
                  <label className="mt-2 inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    Show at most once every
                    <input
                      type="number"
                      min={1}
                      max={720}
                      value={form.popupEveryHours}
                      onChange={(e) => setForm((f) => ({ ...f, popupEveryHours: Math.max(1, Number(e.target.value) || 1) }))}
                      className={`${inputCls} w-20`}
                    />
                    hours per visitor
                  </label>
                )}
              </div>
              <Toggle checked={form.placements[p.value]} onChange={(v) => setForm((f) => ({ ...f, placements: { ...f.placements, [p.value]: v } }))} label={p.label} />
            </li>
          ))}
        </ul>
      </Card>

      {/* Countries */}
      <Card
        title="Hidden in these countries"
        description="Visitors from these countries never see an offer: VPN use is banned or restricted there, or advertising VPNs is illegal (Russia since 2024)."
        icon={Globe}
        actions={
          <Button size="sm" variant="ghost" icon={RotateCcw} onClick={() => setForm((f) => ({ ...f, excludedCountries: DEFAULT_EXCLUDED }))}>
            Defaults
          </Button>
        }
      >
        <div className="flex flex-wrap gap-2">
          {form.excludedCountries.map((cc) => (
            <span key={cc} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 py-1 pe-1.5 ps-2.5 text-sm text-slate-700 dark:bg-white/[0.06] dark:text-slate-200">
              <Flag cc={cc} />
              {regionName(cc)}
              <button type="button" aria-label={`Remove ${cc}`} onClick={() => setForm((f) => ({ ...f, excludedCountries: f.excludedCountries.filter((c) => c !== cc) }))} className="rounded-full p-0.5 text-slate-400 hover:bg-slate-200 hover:text-slate-700 dark:hover:bg-white/10">
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </span>
          ))}
        </div>
        <div className="mt-3 flex max-w-xs gap-2">
          <input value={country} onChange={(e) => setCountry(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addCountry()} placeholder="Country code, e.g. TR" maxLength={2} className={`${inputCls} uppercase`} />
          <Button onClick={addCountry}>Add</Button>
        </div>
      </Card>

      <p className="flex items-start gap-2 text-sm text-slate-500 dark:text-slate-400">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        Every offer is labelled &quot;Sponsored&quot; with a commission disclosure, and links use rel=&quot;sponsored nofollow&quot; as search engines require. Surfshark&apos;s terms forbid misleading claims (e.g. promising faster speeds) and bidding on the Surfshark brand name in search ads.
      </p>
    </div>
  );
}
