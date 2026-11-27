"use client";

// Loads /api/public-stats once per page (shared by the hero chips and the charts).
import { useEffect, useState } from "react";
import type { PublicStats } from "@/lib/publicStats";

let inflight: Promise<PublicStats | null> | null = null;

function load(): Promise<PublicStats | null> {
  inflight ??= fetch("/api/public-stats")
    .then((r) => (r.ok ? (r.json() as Promise<PublicStats>) : null))
    .catch(() => null);
  return inflight;
}

export function usePublicStats(): { data: PublicStats | null; loading: boolean; failed: boolean } {
  const [state, setState] = useState<{ data: PublicStats | null; loading: boolean; failed: boolean }>({ data: null, loading: true, failed: false });
  useEffect(() => {
    let alive = true;
    load().then((d) => alive && setState({ data: d, loading: false, failed: !d }));
    return () => {
      alive = false;
    };
  }, []);
  return state;
}
