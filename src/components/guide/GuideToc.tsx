"use client";

// "On this page" bar: sticks under the header while scrolling, scrolls sideways on
// phones, and highlights the section currently on screen.
import { useEffect, useRef, useState } from "react";
import { ListTree } from "lucide-react";

export default function GuideToc({ title, items }: { title: string; items: [string, string][] }) {
  const [active, setActive] = useState(items[0]?.[0] || "");
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const els = items.map(([id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -60% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  // Keep the active pill visible in the horizontal list.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label={title} className="sticky top-16 z-30 border-y border-slate-200/70 bg-white/85 backdrop-blur-xl dark:border-white/[0.06] dark:bg-ink-950/85">
      <div className="container flex max-w-6xl items-center gap-3 py-2.5">
        <span className="hidden shrink-0 items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 md:flex [html[lang=ar]_&]:normal-case">
          <ListTree className="h-4 w-4" aria-hidden="true" />
          {title}
        </span>
        <ul ref={listRef} className="flex gap-1.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map(([id, label]) => (
            <li key={id} data-id={id} className="shrink-0">
              <a
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                className={`block rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition-colors ${
                  active === id ? "bg-brand-600 text-white shadow-sm" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white"
                }`}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
