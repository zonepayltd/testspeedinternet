"use client";

// "Ready-made ads" gallery on Admin → Ads: one-click, responsive house ads
// ("Advertise with us" / "Add your product here"). They're added switched OFF
// the admin turns each one on with its switch in the list.
import { useEffect, useState } from "react";
import { ChevronDown, LayoutPanelLeft, Maximize2, Plus, RectangleHorizontal, Sparkles } from "lucide-react";
import { Button, Card, api, useAdminUI } from "@/components/admin/ui";
import PromoAd from "@/components/ads/PromoAd";
import type { Placement, PromoVariant } from "@/lib/adsModel";

const TEMPLATES: { variant: PromoVariant; name: string; sub: string }[] = [
  { variant: "brand", name: "Advertise with us", sub: "Invites companies to book an ad. Opens your contact form with “Advertising” selected." },
  { variant: "product", name: "Add your product here", sub: "Invites sellers to feature a product. Opens your contact form with “Advertising” selected." },
];

const SPOTS: { key: string; label: string; icon: typeof RectangleHorizontal; placements: Placement[] }[] = [
  { key: "inContent", label: "In-content banner", icon: RectangleHorizontal, placements: ["inContent"] },
  { key: "afterResults", label: "After speed-test results", icon: RectangleHorizontal, placements: ["afterResults"] },
  { key: "rails", label: "Left + right side rails", icon: LayoutPanelLeft, placements: ["sidebarLeft", "sidebarRight"] },
  { key: "interstitial", label: "Full-screen interstitial", icon: Maximize2, placements: ["interstitial"] },
  { key: "app", label: "Android app (home + results)", icon: RectangleHorizontal, placements: ["appHome", "appResults"] },
];

const PLACEMENT_NAME: Record<string, string> = {
  inContent: "In-content",
  afterResults: "After results",
  sidebarLeft: "Left rail",
  sidebarRight: "Right rail",
  interstitial: "Interstitial",
  appHome: "App home",
  appResults: "App results",
};

const KEY = "tsi-admin-readymade-open";

export default function ReadyMadeAds({ onAdded }: { onAdded: () => void }) {
  const { toast } = useAdminUI();
  const [open, setOpen] = useState(true);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (localStorage.getItem(KEY) === "0") setOpen(false);
    } catch {
      /* ignore */
    }
  }, []);
  const toggle = () => {
    setOpen((o) => {
      try {
        localStorage.setItem(KEY, o ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !o;
    });
  };

  const add = async (variant: PromoVariant, name: string, placements: Placement[], key: string) => {
    setBusy(key);
    try {
      for (const placement of placements) {
        await api("/api/admin/ads", {
          method: "POST",
          json: {
            name: `${name} · ${PLACEMENT_NAME[placement] || placement}`,
            type: "promo",
            variant,
            placement,
            scope: "all",
            pathPrefix: "",
            locales: [],
            device: "all",
            startAt: 0,
            endAt: 0,
            enabled: false, // added OFF, switch it on in the list
            order: 100, // paid ads (lower number) always win
            title: "",
            description: "",
            buttonText: "",
            link: "",
            html: "",
            image: "",
            alt: "",
            adsenseSlot: "",
            width: 0,
            height: 0,
          },
        });
      }
      toast(`“${name}” added (switched off): turn it on with its switch in the list below`);
      onAdded();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(null);
    }
  };

  return (
    <Card
      className="mt-6"
      title="Ready-made ads"
      icon={Sparkles}
      description="Polished, responsive house ads in one click, translated into all site languages, light & dark. They're added switched off; turn them on in the list."
      actions={
        <button type="button" onClick={toggle} className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white" aria-expanded={open}>
          {open ? "Hide" : "Show"}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      }
      bodyClassName={open ? "p-5" : "hidden"}
    >
      <div className="grid gap-6 xl:grid-cols-2">
        {TEMPLATES.map((tpl) => (
          <div key={tpl.variant} className="rounded-2xl border border-slate-200 p-4 dark:border-white/[0.08]">
            <div className="mb-3 flex items-start justify-between gap-3">
              <div>
                <p className="flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                  <span className={`h-2.5 w-2.5 rounded-full ${tpl.variant === "product" ? "bg-emerald-500" : "bg-brand-500"}`} />
                  {tpl.name}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{tpl.sub}</p>
              </div>
            </div>

            {/* Live previews: banner + rail */}
            <div className="flex gap-3">
              <div className="min-w-0 flex-1 rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03]">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Banner · desktop & phone</p>
                <PromoAd variant={tpl.variant} compact preview />
              </div>
              <div className="hidden shrink-0 rounded-xl bg-slate-50 p-3 dark:bg-white/[0.03] sm:block">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">Side rail</p>
                <div className="h-[230px] w-[100px] overflow-hidden">
                  <div className="origin-top-left scale-[0.625] rtl:origin-top-right">
                    <div style={{ width: 160 }}>
                      <PromoAd variant={tpl.variant} vertical preview />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {SPOTS.map((s) => {
                const k = `${tpl.variant}-${s.key}`;
                return (
                  <Button key={s.key} size="sm" icon={busy === k ? undefined : Plus} loading={busy === k} disabled={!!busy} onClick={() => add(tpl.variant, tpl.name, s.placements, k)}>
                    {s.label}
                  </Button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
