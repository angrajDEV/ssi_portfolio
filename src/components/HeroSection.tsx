import { ArrowRight, Braces, Wifi } from "lucide-react";

/** Hero section with server-rack atmospheric backdrop and interactive orbital diagram. */
export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-start overflow-hidden border-b border-white/10 bg-[#080D17]"
    >
      {/* Atmospheric server-room lighting & architectural rack silhouettes */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_46%,rgba(56,189,248,0.14),rgba(15,23,42,0.45)_45%,rgba(8,13,23,0.98)_82%)]" />
        <ServerRackBackdrop />
        <div className="bg-tech-grid absolute inset-0 opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080D17] via-[#080D17]/80 to-transparent" />
      </div>

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 pb-24 pt-20 md:grid-cols-12 md:pb-28 md:pt-28 lg:px-8 lg:pb-32 lg:pt-32">
        {/* Left copy block */}
        <div className="space-y-8 md:col-span-6">
          <div className="flex items-center gap-3">
            <span className="h-px w-6 bg-slate-500/70" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-slate-300">
              SSI — YOUR NETWORK, OUR PASSION
            </span>
          </div>

          <h1 className="text-5xl font-semibold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
            Technology
            <br />
            solutions that
            <br />
            <span className="text-sky-300">connect and</span>
            <br />
            <span className="text-sky-300">protect.</span>
          </h1>

          <p className="max-w-lg text-base leading-relaxed text-slate-300 sm:text-lg">
            From surveillance and network infrastructure to software development,
            SSI brings essential technology together.
          </p>

          <div className="pt-2">
            <a
              href="#services"
              className="inline-flex items-center gap-2.5 rounded-lg bg-[#0F489A] px-6 py-3.5 text-sm font-medium text-white shadow-lg shadow-blue-950/50 transition-colors hover:bg-[#1559BA] focus:outline-none focus:ring-2 focus:ring-sky-300/60 sm:text-base"
            >
              <span>Explore services</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Right connected systems orbital diagram */}
        <div className="flex flex-col items-center justify-center md:col-span-6">
          <div className="relative flex h-[360px] w-[360px] items-center justify-center sm:h-[430px] sm:w-[430px] lg:h-[470px] lg:w-[470px]">
            {/* Outer concentric ring — clockwise symmetrical dots */}
            <div className="animate-orbit-outer absolute inset-3 rounded-full border border-slate-500/25">
              <div className="absolute inset-0 -rotate-[25deg]">
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                  <span className="animate-pulse-node block h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.95)]" />
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                  <span className="animate-pulse-node block h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.95)]" />
                </span>
              </div>
            </div>

            {/* Middle concentric ring — clockwise symmetrical dots */}
            <div className="animate-orbit-middle absolute inset-14 rounded-full border border-slate-400/20">
              <div className="absolute inset-0 rotate-[35deg]">
                <span className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2">
                  <span className="animate-pulse-node block h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_10px_rgba(186,230,253,0.95)]" />
                </span>
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2">
                  <span className="animate-pulse-node block h-2 w-2 rounded-full bg-sky-200 shadow-[0_0_10px_rgba(186,230,253,0.95)]" />
                </span>
              </div>
            </div>

            {/* Inner concentric ring */}
            <div className="absolute inset-24 rounded-full border border-sky-400/15 bg-sky-400/[0.015]" />

            {/* Floating WiFi node (top-left, symmetrical with Code node) */}
            <div className="absolute left-3 top-14 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-500/35 bg-[#0C1424]/90 text-sky-300 shadow-lg backdrop-blur-sm sm:left-4 sm:top-16">
              <Wifi className="h-5 w-5" />
            </div>

            {/* Floating Code node (bottom-right, symmetrical with WiFi node) */}
            <div className="absolute bottom-14 right-3 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-500/35 bg-[#0C1424]/90 text-sky-300 shadow-lg backdrop-blur-sm sm:bottom-16 sm:right-4">
              <Braces className="h-5 w-5" />
            </div>

            {/* Center Surveillance Camera with 30deg forward/backward sweep */}
            <svg
              viewBox="0 0 260 150"
              className="relative h-52 w-80 overflow-visible drop-shadow-[0_14px_26px_rgba(0,0,0,0.65)] sm:h-60 sm:w-96"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient
                  id="camBody"
                  x1="60"
                  y1="44"
                  x2="150"
                  y2="88"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#263348" />
                  <stop offset="55%" stopColor="#162033" />
                  <stop offset="100%" stopColor="#0D1422" />
                </linearGradient>
                <linearGradient
                  id="scanBeam"
                  x1="142"
                  y1="66"
                  x2="248"
                  y2="66"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.22" />
                  <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </linearGradient>
                <radialGradient id="camLens" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#93C5FD" />
                  <stop offset="38%" stopColor="#2563EB" />
                  <stop offset="80%" stopColor="#0F172A" />
                  <stop offset="100%" stopColor="#080D17" />
                </radialGradient>
              </defs>

              {/* Fixed L-shaped mount bracket */}
              <path
                d="M90 82 L82 99 L112 99"
                stroke="#64748B"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M80 99 L114 99"
                stroke="#94A3B8"
                strokeOpacity="0.45"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Pivoting camera head + scanning beam (30 deg forward & backward) */}
              <g
                className="animate-camera-sweep"
                style={{ transformOrigin: "92px 80px" }}
              >
                {/* Conical scanning light beam */}
                <polygon
                  points="146,56 248,26 248,108 146,74"
                  fill="url(#scanBeam)"
                />

                {/* Camera body */}
                <rect
                  x="62"
                  y="44"
                  width="86"
                  height="38"
                  rx="11"
                  transform="rotate(-4 105 63)"
                  fill="url(#camBody)"
                  stroke="#64748B"
                  strokeOpacity="0.65"
                  strokeWidth="1.4"
                />

                {/* Outer lens bezel */}
                <circle
                  cx="143"
                  cy="62"
                  r="15.5"
                  fill="#0A111E"
                  stroke="#94A3B8"
                  strokeOpacity="0.7"
                  strokeWidth="1.5"
                />
                <circle
                  cx="143"
                  cy="62"
                  r="11.5"
                  fill="#050911"
                  stroke="#334155"
                  strokeWidth="1"
                />
                {/* Glowing lens optic */}
                <circle cx="143" cy="62" r="8" fill="url(#camLens)" />
                <circle cx="145" cy="59.5" r="2" fill="#E0F2FE" opacity="0.85" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Subtle SVG architectural server rack perspective backdrop. */
function ServerRackBackdrop() {
  return (
    <svg
      viewBox="0 0 1200 640"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full opacity-35"
      fill="none"
    >
      {/* Ceiling light strips */}
      <path d="M580 55 L760 80" stroke="#94A3B8" strokeWidth="3" strokeOpacity="0.25" />
      <path d="M870 96 L1010 116" stroke="#94A3B8" strokeWidth="2.5" strokeOpacity="0.2" />
      <path d="M310 110 L460 128" stroke="#94A3B8" strokeWidth="2.5" strokeOpacity="0.16" />

      {/* Server cabinet row */}
      <g stroke="#334155" strokeOpacity="0.45" fill="#0B1220" fillOpacity="0.72">
        <polygon points="560,160 660,180 660,550 560,595" />
        <polygon points="665,181 755,198 755,515 665,548" />
        <polygon points="760,199 840,214 840,485 760,513" />
        <polygon points="845,215 915,228 915,458 845,483" />
        <polygon points="920,229 980,240 980,435 920,456" />
        <polygon points="985,241 1038,251 1038,415 985,433" />
      </g>

      {/* Subtle rack LEDs */}
      <g fill="#38BDF8" fillOpacity="0.35">
        <circle cx="620" cy="240" r="1.8" />
        <circle cx="620" cy="285" r="1.8" />
        <circle cx="715" cy="260" r="1.5" />
        <circle cx="715" cy="315" r="1.5" />
        <circle cx="805" cy="275" r="1.5" />
        <circle cx="882" cy="290" r="1.3" />
      </g>
    </svg>
  );
}
