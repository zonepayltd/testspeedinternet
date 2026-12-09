"use client";

// Slim "Get the app" bottom banner. Pure view: AndroidInstallPrompt decides when it shows
// (Android visitors only, after the cookie choice, first page view of a session).
import { X } from "lucide-react";

type Props = {
  t: { title: string; text: string; get: string; close: string };
  href: string;
  onClose: () => void;
  onGet: () => void;
};

export function AppBannerView({ t, href, onClose, onGet }: Props) {
  return (
    <div role="dialog" aria-label={t.title} className="fixed inset-x-0 bottom-0 z-[85] px-3 pb-3 sm:px-4 sm:pb-4">
      <div className="animate-fade-in-up mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-2xl shadow-slate-900/15 backdrop-blur dark:border-white/10 dark:bg-ink-900/95 dark:shadow-black/50">
        <button type="button" onClick={onClose} aria-label={t.close} className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-white/10 dark:hover:text-slate-200">
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 shadow-lg shadow-brand-600/30">
          <svg viewBox="0 0 24 24" className="h-7 w-7 text-white" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 14l4-4" />
            <path d="M3.34 19a10 10 0 1 1 17.32 0" />
          </svg>
        </span>
        <div className="min-w-0 flex-1">
          <p className="line-clamp-2 text-[13px] font-bold leading-tight text-slate-900 dark:text-white">{t.title}</p>
          <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-500 dark:text-slate-400">{t.text}</p>
        </div>
        <a href={href} download onClick={onGet} className="shrink-0 rounded-full bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-md shadow-brand-600/30 hover:bg-brand-700">
          {t.get}
        </a>
      </div>
    </div>
  );
}
