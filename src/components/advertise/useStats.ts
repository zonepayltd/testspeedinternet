"use client";

// Public stats for the Advertise page. The page passes the numbers it already
// loaded on the server (StatsProvider), so charts render immediately with no
// loading flash. Falls back to /api/public-stats if nothing was provided.
import { createContext, createElement, useContext, useEffect, useState, type ReactNode } from "react";
import type { PublicStats } from "@/lib/publicStats";

const Ctx = createContext<PublicStats | null>(null);

export function StatsProvider({ initial, children }: { initial: PublicStats | null; children: ReactNode }) {
  return createElement(Ctx.Provider, { value: initial }, children);
}

let inflight: Promise<PublicStats | null> | null = null;
function load(): Promise<PublicStats | null> {
  inflight ??= fetch("/api/public-stats")
    .then((r) => (r.ok ? (r.json() as Promise<PublicStats>) : null))
    .catch(() => null);
  return inflight;
}

export function usePublicStats(): { data: PublicStats | null; loading: boolean; failed: boolean } {
  const initial = useContext(Ctx);
  const [state, setState] = useState<{ data: PublicStats | null; loading: boolean; failed: boolean }>(
    initial ? { data: initial, loading: false, failed: false } : { data: null, loading: true, failed: false },
  );
  useEffect(() => {
    if (initial) return;
    let alive = true;
    load().then((d) => alive && setState({ data: d, loading: false, failed: !d }));
    return () => {
      alive = false;
    };
  }, [initial]);
  return state;
}
