import { ArrowRight, Braces, ShieldCheck, Wifi } from "lucide-react";
import {
  SERVICE_OVERVIEW_ITEMS,
  type ServiceOverviewItem,
} from "@/data/ssiContent";

function ServiceIcon({ icon }: { icon: ServiceOverviewItem["icon"] }) {
  switch (icon) {
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-sky-300" />;
    case "wifi":
      return <Wifi className="h-4 w-4 text-sky-300" />;
    case "code":
      return <Braces className="h-4 w-4 text-sky-300" />;
  }
}

/** Section 01: Three-card overview of SSI core technology services. */
export function WhatWeDoSection() {
  return (
    <section
      id="services"
      className="relative bg-[#080D17] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="space-y-3 md:col-span-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
              WHAT WE DO
            </p>
            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Solutions for a connected
              <br />
              world<span className="text-sky-300">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-slate-400 md:col-span-5 md:justify-self-end">
            Three essential areas of technology, brought together around your
            needs.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {SERVICE_OVERVIEW_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between rounded-xl border border-white/10 bg-[#111827]/90 p-7 transition-all duration-200 hover:border-sky-300/35 hover:bg-[#141D2F]"
            >
              <div>
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B111E]">
                    <ServiceIcon icon={item.icon} />
                  </div>
                  <span className="font-mono-tech text-[11px] text-slate-500">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-8 text-lg font-semibold leading-snug text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-8">
                <a
                  href={`#${item.targetId}`}
                  className="inline-flex items-center gap-2 border-b border-sky-300/60 pb-0.5 text-sm font-medium text-sky-300 transition-colors hover:border-sky-200 hover:text-sky-200"
                >
                  <span>View service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
