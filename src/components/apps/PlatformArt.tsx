// Shared artwork for the app pages and the footer: platform logos and device mockups
// (drawn in CSS + SVG, no images to load). Server-safe: no hooks.
import { ArrowDown, ArrowUp, Gauge, Globe, History, Zap } from "lucide-react";

export function AndroidLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M17.6 9.48l1.84-3.18a.4.4 0 00-.7-.4l-1.86 3.22a11.4 11.4 0 00-9.76 0L5.26 5.9a.4.4 0 10-.7.4L6.4 9.48A10.8 10.8 0 001 18h22a10.8 10.8 0 00-5.4-8.52zM7 15.25a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5zm10 0a1.25 1.25 0 110-2.5 1.25 1.25 0 010 2.5z" />
    </svg>
  );
}

export function WindowsLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M3 5.1 10.4 4v7.2H3V5.1zm0 13.8 7.4 1.1v-7.1H3v6zm8.3 1.2L21 21.5V12.9h-9.7v7.2zm0-16.2v7.3H21V2.5l-9.7 1.4z" />
    </svg>
  );
}

function Arc({ id, size = 200, value = 0.68, big = "286.4", unit = "Mbps", status }: { id: string; size?: number; value?: number; big?: string; unit?: string; status?: string }) {
  const R = 78;
  const C = Math.PI * R * 1.5; // 270° arc
  return (
    <svg viewBox={`0 0 200 ${status ? 180 : 160}`} className="mx-auto w-full" style={{ maxWidth: size }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="100" r={R} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="12" strokeLinecap="round" strokeDasharray={`${C} 999`} transform="rotate(135 100 100)" />
      <circle cx="100" cy="100" r={R} fill="none" stroke={`url(#${id})`} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${C * value} 999`} transform="rotate(135 100 100)" className="motion-safe:animate-[pulse_3s_ease-in-out_infinite]" />
      <text x="100" y="104" textAnchor="middle" fontSize="38" fontWeight="800" fill="#fff">{big}</text>
      <text x="100" y="126" textAnchor="middle" fontSize="12" fill="#94a3b8">{unit}</text>
      {status && <text x="100" y="168" textAnchor="middle" fontSize="11" fill="#67e8f9">{status}</text>}
    </svg>
  );
}

type PhoneText = { status: string; unit: string; download: string; upload: string; ping: string; server: string };

/** Phone mockup with a speed gauge. */
export function PhoneMockup({ t, className = "w-[260px] sm:w-[290px]" }: { t: PhoneText; className?: string }) {
  return (
    <div className={`relative mx-auto ${className}`} aria-hidden="true">
      <div className="absolute -inset-10 rounded-full bg-brand-500/30 blur-3xl" />
      <div className="relative rounded-[2.75rem] bg-slate-900 p-2.5 shadow-2xl shadow-black/50 ring-1 ring-white/15">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-[radial-gradient(120%_80%_at_50%_0%,#1e3a8a_0%,#0b1023_60%)] px-5 pb-6 pt-8" dir="ltr">
          <div className="absolute left-1/2 top-2.5 h-5 w-24 -translate-x-1/2 rounded-full bg-slate-900" />
          <div className="flex items-center justify-between text-[11px] font-semibold text-white/80">
            <span className="flex items-center gap-1.5"><Gauge className="h-3.5 w-3.5 text-cyan-300" /> TestSpeedInternet</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px] shadow-emerald-400" />
          </div>
          <div className="mt-4">
            <Arc id="phone-g" status={t.status} unit={t.unit} />
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            {(
              [
                [t.download, "286", ArrowDown, "text-cyan-300"],
                [t.upload, "94.2", ArrowUp, "text-violet-300"],
                [t.ping, "12", Zap, "text-emerald-300"],
              ] as const
            ).map(([label, v, I, c]) => (
              <div key={label} className="rounded-xl bg-white/[0.06] px-1 py-2 ring-1 ring-white/10">
                <I className={`mx-auto h-3.5 w-3.5 ${c}`} />
                <p className="mt-1 text-sm font-bold text-white">{v}</p>
                <p className="truncate text-[9px] uppercase tracking-wide text-white/50">{label}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-white/[0.05] px-3 py-2 text-[10px] text-white/60 ring-1 ring-white/10">
            <Globe className="h-3.5 w-3.5 text-sky-300" /> {t.server}
          </div>
        </div>
      </div>
    </div>
  );
}

type WindowText = { status: string; download: string; upload: string; ping: string; jitter: string; server: string; history: string };

/** Windows desktop app window with gauge, results and recent tests. */
export function DesktopMockup({ t, className = "" }: { t: WindowText; className?: string }) {
  const history: [string, string, string][] = [
    ["09:41", "286", "94.2"],
    ["Yesterday", "241", "88.7"],
    ["Mon", "198", "71.3"],
  ];
  return (
    <div className={`relative mx-auto w-full max-w-[560px] ${className}`} aria-hidden="true">
      <div className="absolute -inset-10 rounded-full bg-brand-500/25 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl bg-[#0b1023] shadow-2xl shadow-black/60 ring-1 ring-white/15">
        {/* Title bar */}
        <div className="flex h-9 items-center gap-2 border-b border-white/10 bg-white/[0.04] ps-3" dir="ltr">
          <span className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-brand-500 to-indigo-600">
            <Gauge className="h-3 w-3 text-white" />
          </span>
          <span className="text-[11px] font-semibold text-white/75">TestSpeedInternet</span>
          <span className="ms-auto flex h-full text-white/50">
            <span className="flex w-10 items-center justify-center"><span className="h-px w-2.5 bg-current" /></span>
            <span className="flex w-10 items-center justify-center"><span className="h-2.5 w-2.5 border border-current" /></span>
            <span className="flex w-10 items-center justify-center text-[13px]">✕</span>
          </span>
        </div>
        {/* Body */}
        <div className="grid grid-cols-[1.15fr_0.85fr] gap-4 bg-[radial-gradient(120%_90%_at_30%_0%,#1e3a8a_0%,#0b1023_65%)] p-5" dir="ltr">
          <div>
            <Arc id="desk-g" size={220} status={t.status} />
            <div className="mt-2 grid grid-cols-4 gap-1.5 text-center">
              {(
                [
                  [t.download, "286", "text-cyan-300"],
                  [t.upload, "94.2", "text-violet-300"],
                  [t.ping, "12", "text-emerald-300"],
                  [t.jitter, "1.8", "text-amber-300"],
                ] as const
              ).map(([label, v, c]) => (
                <div key={label} className="rounded-lg bg-white/[0.06] px-1 py-1.5 ring-1 ring-white/10">
                  <p className={`text-xs font-bold ${c}`}>{v}</p>
                  <p className="truncate text-[8px] uppercase tracking-wide text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2.5">
            <div className="rounded-xl bg-white/[0.05] p-3 ring-1 ring-white/10">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold text-white/60"><Globe className="h-3 w-3 text-sky-300" /> {t.server}</p>
              <p className="mt-1 text-xs font-bold text-white">Madrid · 8 ms</p>
            </div>
            <div className="flex-1 rounded-xl bg-white/[0.05] p-3 ring-1 ring-white/10">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold text-white/60"><History className="h-3 w-3 text-violet-300" /> {t.history}</p>
              <ul className="mt-2 space-y-1.5">
                {history.map(([d, dl, ul]) => (
                  <li key={d} className="flex items-center justify-between text-[10px]">
                    <span className="text-white/50">{d}</span>
                    <span className="font-semibold text-cyan-200">↓ {dl}</span>
                    <span className="font-semibold text-violet-200">↑ {ul}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 py-2 text-center text-xs font-extrabold tracking-wide text-white shadow-lg shadow-brand-900/40">GO</div>
          </div>
        </div>
      </div>
      {/* Stand */}
      <div className="relative mx-auto h-4 w-28 bg-gradient-to-b from-white/15 to-white/5" style={{ clipPath: "polygon(12% 0, 88% 0, 100% 100%, 0 100%)" }} />
      <div className="relative mx-auto h-1.5 w-44 rounded-full bg-white/10" />
    </div>
  );
}
