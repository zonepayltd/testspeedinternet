"use client";

import { useEffect, useState } from "react";
import type { PublicAffiliate } from "@/lib/affiliate";

// One request per page load, shared by every offer on the page.
let pending: Promise<PublicAffiliate | null> | null = null;
const load = () =>
  (pending ??= fetch("/api/affiliate", { cache: "no-store" })
    .then((r) => (r.ok ? (r.json() as Promise<PublicAffiliate>) : null))
    .catch(() => null));

/** Partner-offer settings for this visitor, or null while loading / unavailable. */
export function useAffiliate(): PublicAffiliate | null {
  const [state, setState] = useState<PublicAffiliate | null>(null);
  useEffect(() => {
    let alive = true;
    load().then((s) => alive && setState(s));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}
