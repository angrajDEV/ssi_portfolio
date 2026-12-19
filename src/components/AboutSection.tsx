import { Headphones, Layers, ShieldCheck } from "lucide-react";
import { ABOUT_PILLARS, type AboutPillar } from "@/data/ssiContent";

function PillarIcon({ icon }: { icon: AboutPillar["icon"] }) {
  switch (icon) {
    case "layers":
      return <Layers className="h-4 w-4 text-sky-300" />;
    case "shield":
      return <ShieldCheck className="h-4 w-4 text-sky-300" />;
    case "headphones":
      return <Headphones className="h-4 w-4 text-sky-300" />;
  }
}

/** About Us section introducing SSI Technology Solutions and core principles. */
export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-white/10 bg-[#080D17] py-20 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-12 md:items-start">
        <div className="space-y-4 md:col-span-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
            ABOUT US
          </p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
            Built on clarity,
            <br />
            security, and trust<span className="text-sky-300">.</span>
          </h2>
          <p className="pt-2 text-sm leading-relaxed text-slate-300">
            SSI Technology Solutions brings essential physical security, network
            infrastructure, and software engineering together under one roof.
          </p>
          <p className="text-sm leading-relaxed text-slate-400">
            Whether securing a facility, upgrading enterprise connectivity, or
            building tailored applications, our focus stays simple: practical
            architecture that works reliably every day.
          </p>
        </div>

        <div className="grid gap-4 md:col-span-7">
          {ABOUT_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-start gap-4 rounded-xl border border-white/10 bg-[#111827]/90 p-5 transition-colors hover:border-sky-300/30"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#0B111E]">
                <PillarIcon icon={pillar.icon} />
              </div>
              <div>
                <h3 className="text-base font-semibold text-white">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
