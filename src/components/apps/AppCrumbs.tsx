import Link from "next/link";
import { ChevronRight } from "lucide-react";

/** Breadcrumbs for the dark hero of the app pages. Pass localized hrefs; the last item is the current page. */
export default function AppCrumbs({ crumbs }: { crumbs: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center justify-center gap-1.5 text-sm text-slate-400 lg:justify-start">
        {crumbs.map((c, i) => (
          <li key={`${c.label}-${i}`} className="inline-flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-600 rtl:rotate-180" aria-hidden="true" />}
            {c.href && i < crumbs.length - 1 ? (
              <Link href={c.href} className="transition-colors hover:text-white">
                {c.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-slate-200">
                {c.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
