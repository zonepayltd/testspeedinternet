// Hero background for the speed guide: dotted world map + glowing fiber "cables"
// between major internet hubs, with light pulses travelling along them and
// pulsing city nodes. Same 1600×900 projection as /public/hero/world-map-*.svg.
// Pure SVG/CSS (no JS); animations turn off for reduced-motion users.

const W = 1600;
const H = 900;
const X = (lon: number) => ((lon + 180) / 360) * W;
const Y = (lat: number) => 110 + (76 - lat) * (W / 360);

const CITY = {
  sf: [-122.4, 37.8], ny: [-74, 40.7], mia: [-80.2, 25.8], sao: [-46.6, -23.5], lon: [-0.1, 51.5],
  fra: [8.7, 50.1], mad: [-3.7, 40.4], cas: [-7.6, 33.6], lag: [3.4, 6.5], cai: [31.2, 30],
  jnb: [28, -26.2], dxb: [55.3, 25.2], mos: [37.6, 55.75], bom: [72.9, 19.1], sin: [103.8, 1.35],
  hkg: [114.2, 22.3], tyo: [139.7, 35.7], syd: [151.2, -33.9],
} as const;
type City = keyof typeof CITY;

// Cable routes (subsea + backbone). Order = drawing order.
const ROUTES: [City, City][] = [
  ["ny", "lon"], ["ny", "mad"], ["mia", "sao"], ["sf", "tyo"], ["sf", "ny"], ["lon", "fra"],
  ["fra", "mos"], ["mad", "cas"], ["cas", "lag"], ["lon", "cas"], ["fra", "cai"], ["cai", "dxb"],
  ["dxb", "bom"], ["bom", "sin"], ["sin", "hkg"], ["hkg", "tyo"], ["sin", "syd"], ["lag", "jnb"],
  ["sao", "cas"], ["mos", "dxb"], ["jnb", "bom"], ["tyo", "syd"],
];

// Hubs that get a bigger pulsing node.
const HUBS: City[] = ["ny", "lon", "fra", "cas", "dxb", "sin", "tyo", "sao"];

function arc(a: City, b: City, lift = 0.22) {
  const [x1, y1] = [X(CITY[a][0]), Y(CITY[a][1])];
  const [x2, y2] = [X(CITY[b][0]), Y(CITY[b][1])];
  const dist = Math.hypot(x2 - x1, y2 - y1);
  const cx = (x1 + x2) / 2;
  const cy = (y1 + y2) / 2 - dist * lift;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

export default function HeroMap() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Base */}
      <div className="absolute inset-0 bg-[radial-gradient(100%_90%_at_70%_10%,#e0ecff_0%,#f5f9ff_45%,#ffffff_80%)] dark:bg-[radial-gradient(100%_90%_at_70%_10%,#0c1d45_0%,#070f26_50%,#050915_85%)]" />

      {/* Map + cables share one box so they line up */}
      <div className="absolute left-1/2 top-[34%] aspect-[16/9] w-[980px] -translate-x-1/2 -translate-y-1/2 sm:w-[1150px] lg:left-auto lg:top-[52%] lg:-end-[7%] lg:w-[1260px] lg:translate-x-0 xl:w-[1400px] rtl:lg:translate-x-0">
        {/* Drawn twice: stronger, crisper dots than the faint admin version */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/world-map-light.svg" alt="" className="absolute inset-0 h-full w-full dark:hidden" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/world-map-light.svg" alt="" className="absolute inset-0 h-full w-full opacity-70 dark:hidden" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/world-map-dark.svg" alt="" className="absolute inset-0 hidden h-full w-full dark:block" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/hero/world-map-dark.svg" alt="" className="absolute inset-0 hidden h-full w-full opacity-60 dark:block" draggable={false} />

        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full">
          <defs>
            <linearGradient id="hm-cable" x1="0" x2="1">
              <stop offset="0" stopColor="#3b82f6" />
              <stop offset="0.5" stopColor="#06b6d4" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
            <radialGradient id="hm-node">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset="0.35" stopColor="#38bdf8" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </radialGradient>
            <filter id="hm-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="3" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Cables */}
          <g fill="none" strokeLinecap="round">
            {ROUTES.map(([a, b], i) => {
              const d = arc(a, b, i % 3 === 0 ? 0.28 : 0.2);
              return (
                <g key={`${a}-${b}`}>
                  <path d={d} stroke="url(#hm-cable)" strokeWidth="1.3" className="opacity-40 dark:opacity-50" />
                  <path
                    d={d}
                    stroke="url(#hm-cable)"
                    strokeWidth="3"
                    pathLength={100}
                    strokeDasharray="7 93"
                    filter="url(#hm-glow)"
                    className="hm-pulse opacity-90"
                    style={{ animationDuration: `${3.2 + (i % 5) * 0.7}s`, animationDelay: `${-(i * 0.47) % 4}s` }}
                  />
                </g>
              );
            })}
          </g>

          {/* City nodes */}
          {(Object.keys(CITY) as City[]).map((c, i) => {
            const cx = X(CITY[c][0]);
            const cy = Y(CITY[c][1]);
            const hub = HUBS.includes(c);
            return (
              <g key={c}>
                {hub && <circle cx={cx} cy={cy} r="16" fill="#38bdf8" className="hm-ring" style={{ animationDelay: `${-(i * 0.6) % 3}s` }} />}
                <circle cx={cx} cy={cy} r={hub ? 9 : 6} fill="url(#hm-node)" />
                <circle cx={cx} cy={cy} r={hub ? 3.2 : 2.2} className="fill-white" />
              </g>
            );
          })}
        </svg>
      </div>

      {/* Keep the text side readable, fade into the page below */}
      <div className="absolute inset-0 bg-white/55 dark:bg-ink-950/45 lg:hidden" />
      <div className="absolute inset-y-0 start-0 hidden w-[58%] bg-gradient-to-r from-white via-white/80 to-transparent dark:from-ink-950 dark:via-ink-950/75 lg:block rtl:bg-gradient-to-l" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-white dark:to-ink-950" />

      <style>{`
        @keyframes hm-flow { from { stroke-dashoffset: 100 } to { stroke-dashoffset: 0 } }
        @keyframes hm-ring { 0% { transform: scale(.35); opacity: .55 } 100% { transform: scale(1.6); opacity: 0 } }
        .hm-pulse { animation: hm-flow 4s linear infinite }
        .hm-ring { transform-box: fill-box; transform-origin: center; animation: hm-ring 2.8s ease-out infinite }
        @media (prefers-reduced-motion: reduce) { .hm-pulse, .hm-ring { animation: none } .hm-ring { opacity: 0 } }
      `}</style>
    </div>
  );
}
