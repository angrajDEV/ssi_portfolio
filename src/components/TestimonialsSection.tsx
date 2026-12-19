import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Quote,
  Star,
  X,
} from "lucide-react";
import { TESTIMONIAL_ITEMS, type TestimonialItem } from "@/data/ssiContent";
import { cn } from "@/lib/utils";

const HOVER_EXPAND_MS = 500;
const PANEL_REVEAL_DELAY_MS = 320;
const COLLAPSE_DURATION_MS = 380;

type ExpandPhase = "entering" | "card-open" | "panel-open" | "closing";

interface ExpandedCardState {
  item: TestimonialItem;
  dx: number;
  dy: number;
  scaleX: number;
  scaleY: number;
  sourceRect: {
    left: number;
    right: number;
    top: number;
    bottom: number;
    centerX: number;
  };
}

interface PortraitPalette {
  bgFrom: string;
  bgTo: string;
  skin: string;
  hair: string;
  suit: string;
  shirt: string;
  style: "short" | "bob" | "parted" | "bun" | "textured" | "long";
}

const PORTRAIT_PALETTES: Record<number, PortraitPalette> = {
  1: {
    bgFrom: "#13233D",
    bgTo: "#09101D",
    skin: "#D99B78",
    hair: "#1B2230",
    suit: "#1E293B",
    shirt: "#CBD5E1",
    style: "short",
  },
  2: {
    bgFrom: "#162A45",
    bgTo: "#0A1120",
    skin: "#E6B69A",
    hair: "#2D1E1B",
    suit: "#182235",
    shirt: "#E2E8F0",
    style: "bob",
  },
  3: {
    bgFrom: "#112138",
    bgTo: "#080E1A",
    skin: "#C98A66",
    hair: "#171C26",
    suit: "#1B263B",
    shirt: "#BAE6FD",
    style: "parted",
  },
  4: {
    bgFrom: "#172742",
    bgTo: "#0A1221",
    skin: "#D29370",
    hair: "#141821",
    suit: "#1E293B",
    shirt: "#E0F2FE",
    style: "bun",
  },
  5: {
    bgFrom: "#132640",
    bgTo: "#080F1C",
    skin: "#DDA583",
    hair: "#1F2633",
    suit: "#0F172A",
    shirt: "#CBD5E1",
    style: "textured",
  },
  6: {
    bgFrom: "#152946",
    bgTo: "#09111F",
    skin: "#DFAA8A",
    hair: "#231B1C",
    suit: "#1E293B",
    shirt: "#E2E8F0",
    style: "long",
  },
};

function ClientPortrait({
  variant,
  name,
  className,
}: {
  variant: number;
  name: string;
  className?: string;
}) {
  const p = PORTRAIT_PALETTES[variant] ?? PORTRAIT_PALETTES[1];

  return (
    <svg
      viewBox="0 0 360 270"
      preserveAspectRatio="xMidYMid slice"
      className={cn("h-full w-full", className)}
      role="img"
      aria-label={`${name} portrait`}
    >
      <defs>
        <linearGradient id={`bg-${variant}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={p.bgFrom} />
          <stop offset="100%" stopColor={p.bgTo} />
        </linearGradient>
        <radialGradient id={`glow-${variant}`} cx="50%" cy="35%" r="55%">
          <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.24" />
          <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="270" fill={`url(#bg-${variant})`} />
      <rect width="360" height="270" fill={`url(#glow-${variant})`} />

      {/* Subtle architectural grid lines */}
      <path
        d="M0 68 H360 M0 135 H360 M0 202 H360 M90 0 V270 M180 0 V270 M270 0 V270"
        stroke="#94A3B8"
        strokeOpacity="0.06"
        strokeWidth="1"
      />

      {/* Shoulders & blazer */}
      <path
        d="M78 270 C84 208 118 184 180 184 C242 184 276 208 282 270 Z"
        fill={p.suit}
      />
      {/* Shirt collar V */}
      <polygon points="160,185 180,228 200,185" fill={p.shirt} />
      {/* Lapels */}
      <polygon
        points="148,186 180,232 162,246 136,206"
        fill="#0F172A"
        fillOpacity="0.35"
      />
      <polygon
        points="212,186 180,232 198,246 224,206"
        fill="#0F172A"
        fillOpacity="0.35"
      />

      {/* Neck */}
      <rect x="163" y="150" width="34" height="40" rx="14" fill={p.skin} />
      <path
        d="M163 165 Q180 176 197 165"
        fill="#000000"
        fillOpacity="0.14"
      />

      {/* Back hair for long/bob/bun */}
      {p.style === "long" && (
        <path
          d="M128 90 C124 132 124 182 138 204 L222 204 C236 182 236 132 232 90 Z"
          fill={p.hair}
        />
      )}
      {p.style === "bob" && (
        <path
          d="M130 92 C126 130 128 162 140 174 L220 174 C232 162 234 130 230 92 Z"
          fill={p.hair}
        />
      )}
      {p.style === "bun" && (
        <circle cx="180" cy="48" r="21" fill={p.hair} />
      )}

      {/* Ears */}
      <circle cx="137" cy="120" r="8.5" fill={p.skin} />
      <circle cx="223" cy="120" r="8.5" fill={p.skin} />

      {/* Face */}
      <rect x="138" y="66" width="84" height="98" rx="40" fill={p.skin} />

      {/* Top hair styles */}
      {p.style === "short" && (
        <path
          d="M136 106 C135 66 155 50 182 50 C209 50 225 68 223 106 C218 82 203 74 180 76 C157 78 143 84 136 106 Z"
          fill={p.hair}
        />
      )}
      {p.style === "parted" && (
        <path
          d="M136 108 C133 64 155 46 184 48 C211 50 226 68 223 106 C217 80 196 70 171 76 C153 80 142 88 136 108 Z"
          fill={p.hair}
        />
      )}
      {p.style === "textured" && (
        <path
          d="M135 104 C133 62 154 44 180 46 C208 46 226 62 224 104 C216 78 201 68 180 70 C159 72 144 80 135 104 Z"
          fill={p.hair}
        />
      )}
      {(p.style === "bob" || p.style === "bun" || p.style === "long") && (
        <path
          d="M135 108 C135 64 156 50 180 50 C204 50 225 64 225 108 C214 78 195 72 180 78 C165 72 146 78 135 108 Z"
          fill={p.hair}
        />
      )}

      {/* Subtle facial features */}
      <g fill="#1E293B" fillOpacity="0.72">
        <ellipse cx="162" cy="115" rx="3.6" ry="4" />
        <ellipse cx="198" cy="115" rx="3.6" ry="4" />
      </g>
      <path
        d="M153 104 Q162 101 170 104 M190 104 Q198 101 207 104"
        stroke="#1E293B"
        strokeOpacity="0.55"
        strokeWidth="2.3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M170 140 Q180 146 190 140"
        stroke="#7C2D12"
        strokeOpacity="0.45"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Horizontal testimonial slider with 2-stage hover expansion: photo card first, then right info panel. */
export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const hoverTimerRef = useRef<number | null>(null);
  const panelTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const openedAtRef = useRef<number>(0);
  const hasEnteredCardRef = useRef<boolean>(false);

  const [hoveringId, setHoveringId] = useState<string | null>(null);
  const [expandedState, setExpandedState] = useState<ExpandedCardState | null>(
    null
  );
  const [phase, setPhase] = useState<ExpandPhase>("entering");

  function clearHoverTimer() {
    if (hoverTimerRef.current !== null) {
      window.clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }

  function clearPanelTimer() {
    if (panelTimerRef.current !== null) {
      window.clearTimeout(panelTimerRef.current);
      panelTimerRef.current = null;
    }
  }

  function clearCloseTimer() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function clearPendingFrame() {
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }

  function openExpanded(item: TestimonialItem, cardElement: HTMLElement) {
    clearCloseTimer();
    clearPanelTimer();
    clearPendingFrame();

    const rect = cardElement.getBoundingClientRect();
    const isDesktop = window.innerWidth >= 768;
    const stageOneW = window.innerWidth * (isDesktop ? 0.36 : 0.92);
    const stageOneH = window.innerHeight * (isDesktop ? 0.52 : 0.72);

    const dx = rect.left + rect.width / 2 - window.innerWidth / 2;
    const dy = rect.top + rect.height / 2 - window.innerHeight / 2;
    const scaleX = Math.max(rect.width / stageOneW, 0.25);
    const scaleY = Math.max(rect.height / stageOneH, 0.25);

    openedAtRef.current = Date.now();
    hasEnteredCardRef.current = false;
    setHoveringId(null);
    setPhase("entering");
    setExpandedState({
      item,
      dx,
      dy,
      scaleX,
      scaleY,
      sourceRect: {
        left: rect.left,
        right: rect.right,
        top: rect.top,
        bottom: rect.bottom,
        centerX: rect.left + rect.width / 2,
      },
    });

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = window.requestAnimationFrame(() => {
        setPhase("card-open");
        rafRef.current = null;

        panelTimerRef.current = window.setTimeout(() => {
          setPhase("panel-open");
          panelTimerRef.current = null;
        }, PANEL_REVEAL_DELAY_MS);
      });
    });
  }

  function handleCardMouseEnter(
    item: TestimonialItem,
    cardElement: HTMLElement
  ) {
    if (expandedState) {
      return;
    }
    clearHoverTimer();
    setHoveringId(item.id);

    hoverTimerRef.current = window.setTimeout(() => {
      hoverTimerRef.current = null;
      openExpanded(item, cardElement);
    }, HOVER_EXPAND_MS);
  }

  function handleCardMouseLeave() {
    clearHoverTimer();
    setHoveringId(null);
  }

  function closeExpanded() {
    clearHoverTimer();
    clearPanelTimer();
    clearPendingFrame();
    setHoveringId(null);

    if (!expandedState || phase === "closing") {
      return;
    }

    setPhase("closing");
    clearCloseTimer();
    closeTimerRef.current = window.setTimeout(() => {
      setExpandedState(null);
      setPhase("entering");
      closeTimerRef.current = null;
    }, COLLAPSE_DURATION_MS);
  }

  function slideTrack(direction: "left" | "right") {
    const container = trackRef.current;
    if (!container) {
      return;
    }
    const step = Math.max(container.clientWidth * 0.65, 300);
    container.scrollBy({
      left: direction === "right" ? step : -step,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeExpanded();
      }
    }

    if (expandedState) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [expandedState, phase]);

  useEffect(() => {
    return () => {
      clearHoverTimer();
      clearPanelTimer();
      clearCloseTimer();
      clearPendingFrame();
    };
  }, []);

  const isLifted = phase === "card-open" || phase === "panel-open";
  const isPanelOpen = phase === "panel-open";

  return (
    <section
      id="testimonials"
      className="relative scroll-mt-16 border-t border-white/10 bg-[#0B1426] py-20 md:py-24"
    >
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-55"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
              TESTIMONIALS
            </p>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Voices from our partners<span className="text-sky-300">.</span>
            </h2>
            <p className="max-w-lg text-sm text-slate-400">
              Slide right to explore client stories. Hover over any card for
              0.5 seconds to view full project details.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => slideTrack("left")}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-slate-300 transition-colors hover:border-sky-300/50 hover:text-white"
              aria-label="Slide testimonials left"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => slideTrack("right")}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#111827] text-slate-300 transition-colors hover:border-sky-300/50 hover:text-white"
              aria-label="Slide testimonials right"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal slider track */}
        <div
          ref={trackRef}
          className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2"
        >
          {TESTIMONIAL_ITEMS.map((item) => {
            const isHovering = hoveringId === item.id;
            const isSourceHidden = expandedState?.item.id === item.id;
            return (
              <article
                key={item.id}
                onMouseEnter={(event) =>
                  handleCardMouseEnter(item, event.currentTarget)
                }
                onMouseLeave={handleCardMouseLeave}
                onClick={(event) => openExpanded(item, event.currentTarget)}
                className={cn(
                  "group relative aspect-[4/3] w-[320px] shrink-0 cursor-pointer snap-start overflow-hidden rounded-xl border bg-[#080D17] transition-all duration-300 sm:w-[360px]",
                  isSourceHidden && "opacity-0",
                  isHovering
                    ? "border-sky-300/60 shadow-[0_0_28px_rgba(56,189,248,0.18)]"
                    : "border-white/10 hover:border-sky-300/35"
                )}
              >
                <ClientPortrait
                  variant={item.avatarVariant}
                  name={item.name}
                  className="absolute inset-0 h-full w-full transition-transform duration-500 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050912]/95 via-[#050912]/60 to-transparent px-5 pb-4 pt-12">
                  <h3 className="text-base font-semibold tracking-tight text-white">
                    {item.name}
                  </h3>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Expanded 70% viewport card with 2-stage photo lift -> right info panel reveal */}
      {expandedState && (
        <div
          className={cn(
            "fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-500 ease-out",
            isLifted
              ? "bg-[#040811]/70 backdrop-blur-md"
              : "bg-[#040811]/0 backdrop-blur-none"
          )}
          onClick={closeExpanded}
          onMouseMove={(event) => {
            if (
              !isPanelOpen ||
              event.target !== event.currentTarget ||
              Date.now() - openedAtRef.current <= 800
            ) {
              return;
            }

            if (hasEnteredCardRef.current) {
              closeExpanded();
              return;
            }

            const { sourceRect } = expandedState;
            const { clientX, clientY } = event;
            const movedOutVertically =
              clientY < sourceRect.top - 16 ||
              clientY > sourceRect.bottom + 16;
            const movedOutward =
              sourceRect.centerX < window.innerWidth / 2
                ? clientX < sourceRect.left - 16
                : clientX > sourceRect.right + 16;

            if (movedOutVertically || movedOutward) {
              closeExpanded();
            }
          }}
        >
          <div
            onMouseEnter={() => {
              hasEnteredCardRef.current = true;
            }}
            onMouseMove={() => {
              hasEnteredCardRef.current = true;
            }}
            onMouseLeave={() => {
              if (
                phase === "panel-open" &&
                Date.now() - openedAtRef.current > 800
              ) {
                closeExpanded();
              }
            }}
            onClick={(event) => event.stopPropagation()}
            style={{
              transform: isLifted
                ? "translate3d(0px, 0px, 0) scale(1, 1)"
                : `translate3d(${expandedState.dx}px, ${expandedState.dy}px, 0) scale(${expandedState.scaleX}, ${expandedState.scaleY})`,
              opacity: isLifted ? 1 : 0.88,
              transitionDuration: isPanelOpen ? "460ms" : "340ms",
              transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
            }}
            className={cn(
              "relative flex h-[76vh] w-[92vw] origin-center flex-col overflow-y-auto rounded-2xl border border-sky-300/35 bg-[#0E1627] shadow-[0_24px_80px_rgba(0,0,0,0.8)] transition-[width,transform,opacity] will-change-transform md:h-[52vh] md:min-h-[420px] md:flex-row md:overflow-hidden",
              isPanelOpen ? "md:w-[70vw]" : "md:w-[36vw]"
            )}
            role="dialog"
            aria-modal="true"
            aria-label={`Testimonial from ${expandedState.item.name}`}
          >
            <button
              type="button"
              onClick={closeExpanded}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-[#080D17]/80 text-slate-300 transition-colors hover:border-sky-300/50 hover:text-white md:hidden"
              aria-label="Close testimonial"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Stage 1: Full-bleed photo card (fixed 36vw landscape on desktop) */}
            <div className="relative h-64 w-full shrink-0 overflow-hidden border-b border-white/10 bg-[#080D17] md:h-full md:w-[36vw] md:border-b-0 md:border-r">
              <ClientPortrait
                variant={expandedState.item.avatarVariant}
                name={expandedState.item.name}
                className="absolute inset-0 h-full w-full"
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050912]/95 via-[#050912]/65 to-transparent p-6 pt-16 md:p-7 md:pt-20">
                <div
                  className={cn(
                    "flex items-center gap-1 text-sky-300 transition-opacity duration-300",
                    isLifted ? "opacity-100" : "opacity-0"
                  )}
                >
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-3.5 w-3.5 fill-sky-300 text-sky-300"
                    />
                  ))}
                </div>
                <h3 className="mt-2 text-2xl font-semibold text-white">
                  {expandedState.item.name}
                </h3>
                <p
                  className={cn(
                    "mt-1 text-sm text-slate-200 transition-opacity duration-300",
                    isLifted ? "opacity-100 delay-100" : "opacity-0"
                  )}
                >
                  {expandedState.item.role} &middot;{" "}
                  {expandedState.item.company}
                </p>
                <p
                  className={cn(
                    "mt-1 inline-flex items-center gap-1.5 text-xs text-slate-300 transition-opacity duration-300",
                    isLifted ? "opacity-100 delay-100" : "opacity-0"
                  )}
                >
                  <MapPin className="h-3.5 w-3.5 text-sky-300" />
                  <span>{expandedState.item.location}</span>
                </p>
              </div>
            </div>

            {/* Stage 2: Right information panel sliding open from the photo */}
            <div
              style={{
                transitionDuration: "460ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={cn(
                "overflow-hidden transition-[width,opacity] md:h-full",
                isPanelOpen
                  ? "opacity-100 md:w-[34vw]"
                  : "pointer-events-none opacity-0 md:w-0"
              )}
            >
              <div
                className={cn(
                  "flex h-full flex-col justify-between p-6 transition-transform duration-500 ease-out md:w-[34vw] md:p-8 lg:p-10",
                  isPanelOpen ? "translate-x-0" : "-translate-x-6"
                )}
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-sky-300">
                      {expandedState.item.service}
                    </span>
                    <Quote className="h-6 w-6 shrink-0 text-sky-300/40" />
                  </div>

                  <blockquote className="text-lg font-medium leading-relaxed text-white sm:text-xl md:text-2xl">
                    &ldquo;{expandedState.item.quote}&rdquo;
                  </blockquote>

                  <div className="border-l-2 border-sky-300/45 pl-4">
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Project Outcome
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {expandedState.item.outcome}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-slate-400">
                      Measured Impact
                    </p>
                    <p className="mt-1 text-lg font-semibold text-sky-300">
                      {expandedState.item.metric}
                    </p>
                  </div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.16em] text-slate-400">
                    Move cursor outside card to close
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
