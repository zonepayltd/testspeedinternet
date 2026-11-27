import type { LucideIcon } from "lucide-react";

// Round gradient icon used across the speed guide (instead of square tiles).
const TONES = {
  blue: "from-brand-500 to-indigo-600 shadow-brand-600/25",
  cyan: "from-cyan-400 to-sky-600 shadow-sky-600/25",
  violet: "from-violet-500 to-fuchsia-600 shadow-violet-600/25",
  green: "from-emerald-400 to-teal-600 shadow-emerald-600/25",
  amber: "from-amber-400 to-orange-500 shadow-orange-500/25",
  rose: "from-rose-400 to-pink-600 shadow-rose-600/25",
} as const;
export type BubbleTone = keyof typeof TONES;
export const BUBBLE_TONES: BubbleTone[] = ["blue", "violet", "rose", "green", "amber", "cyan"];

export default function IconBubble({ icon: Icon, tone = "blue", size = "md" }: { icon: LucideIcon; tone?: BubbleTone; size?: "sm" | "md" | "lg" }) {
  const box = size === "lg" ? "h-14 w-14" : size === "sm" ? "h-9 w-9" : "h-12 w-12";
  const ico = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-5 w-5";
  return (
    <span className={`inline-flex ${box} shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-white shadow-lg ring-4 ring-white dark:ring-ink-900 ${TONES[tone]}`}>
      <Icon className={ico} strokeWidth={2.2} aria-hidden="true" />
    </span>
  );
}
