"use client";

// Footer newsletter sign-up (the footer is always dark).
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, MailPlus, Send, TriangleAlert } from "lucide-react";
import { useLocale } from "@/i18n/client";
import { lp, pick } from "@/i18n/config";
import { newsletterMessages } from "@/i18n/messages/newsletter";

type State = { kind: "idle" | "busy" } | { kind: "ok"; already: boolean } | { kind: "error"; msg: string };

export default function NewsletterForm() {
  const locale = useLocale();
  const t = pick(newsletterMessages, locale);
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState(""); // honeypot
  const [state, setState] = useState<State>({ kind: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return setState({ kind: "error", msg: t.errors.email });
    setState({ kind: "busy" });
    try {
      const r = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), locale, website }),
      });
      const d = await r.json().catch(() => ({}));
      if (d.ok) {
        setState({ kind: "ok", already: !!d.already });
        setEmail("");
      } else {
        setState({ kind: "error", msg: d.error === "email" ? t.errors.email : d.error === "tooMany" ? t.errors.tooMany : t.errors.generic });
      }
    } catch {
      setState({ kind: "error", msg: t.errors.generic });
    }
  };

  const [before, after] = t.consent.split("{privacy}");
  const busy = state.kind === "busy";

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.07] to-white/[0.02] p-6 ring-1 ring-inset ring-white/10 sm:p-8">
      <div aria-hidden="true" className="pointer-events-none absolute -end-20 -top-24 h-64 w-64 rounded-full bg-brand-500/25 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 start-1/4 h-52 w-52 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="relative grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,1.05fr)] lg:gap-10">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-cyan-500 text-white shadow-lg shadow-brand-600/30 ring-1 ring-inset ring-white/20">
            <MailPlus className="h-6 w-6" aria-hidden="true" />
          </span>
          <div>
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">{t.title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{t.text}</p>
          </div>
        </div>

        <form onSubmit={submit} noValidate className="w-full">
          <div className="flex flex-col gap-2 sm:flex-row">
            <label htmlFor="nl-email" className="sr-only">{t.label}</label>
            <input
              id="nl-email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              dir="ltr"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (state.kind === "error") setState({ kind: "idle" });
              }}
              placeholder={t.placeholder}
              aria-invalid={state.kind === "error" || undefined}
              aria-describedby="nl-status"
              className="h-12 w-full min-w-0 flex-1 rounded-xl border border-white/10 bg-white/[0.06] px-4 text-sm text-white placeholder:text-slate-500 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-400/30 rtl:text-end"
            />
            {/* Honeypot, hidden from people */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} className="absolute -start-[9999px] h-0 w-0 opacity-0" aria-hidden="true" />
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-500 to-indigo-500 px-6 text-sm font-bold text-white shadow-lg shadow-brand-600/30 ring-1 ring-inset ring-white/20 transition-all hover:shadow-brand-500/50 disabled:opacity-70"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />}
              {busy ? t.sending : t.button}
            </button>
          </div>

          <div id="nl-status" aria-live="polite" className="mt-3 min-h-[1.25rem] text-sm">
            {state.kind === "ok" ? (
              <p className="flex items-center gap-2 font-medium text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                {state.already ? t.already : t.success}
              </p>
            ) : state.kind === "error" ? (
              <p className="flex items-center gap-2 font-medium text-rose-400">
                <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
                {state.msg}
              </p>
            ) : (
              <p className="text-xs text-slate-500">
                {before}
                <Link href={lp(locale, "/privacy")} className="text-slate-300 underline decoration-slate-600 underline-offset-2 hover:text-white">
                  {t.privacy}
                </Link>
                {after}
              </p>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
