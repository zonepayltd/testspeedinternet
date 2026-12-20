// Icons for the partner offers (generic shapes, no partner logo files needed).
import { Ban, ShieldAlert, ShieldCheck, Bug } from "lucide-react";
import type { OfferKey } from "@/lib/affiliate";

export const OFFER_ICON: Record<OfferKey, typeof ShieldCheck> = {
  vpn: ShieldCheck,
  antivirus: Bug,
  adblock: Ban,
  antiscam: ShieldAlert,
};

/** Surfshark's teal, used for the offer icons and buttons. */
export const OFFER_TONE: Record<OfferKey, string> = {
  vpn: "from-teal-400 to-cyan-600",
  antivirus: "from-emerald-400 to-teal-600",
  adblock: "from-sky-400 to-indigo-600",
  antiscam: "from-amber-400 to-orange-600",
};

export function OfferIcon({ offer, className = "h-12 w-12", icon = "h-6 w-6" }: { offer: OfferKey; className?: string; icon?: string }) {
  const Icon = OFFER_ICON[offer];
  return (
    <span className={`flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${OFFER_TONE[offer]} text-white shadow-lg shadow-teal-900/20 ${className}`}>
      <Icon className={icon} aria-hidden="true" />
    </span>
  );
}
