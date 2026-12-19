import { ArrowRight } from "lucide-react";
import {
  SERVICE_DETAIL_ITEMS,
  type ServiceCategory,
} from "@/data/ssiContent";

interface ServiceDetailsSectionProps {
  onEnquireService: (service: ServiceCategory) => void;
}

/** Detailed breakdown rows for each of the three SSI service lines. */
export function ServiceDetailsSection({
  onEnquireService,
}: ServiceDetailsSectionProps) {
  return (
    <section
      aria-label="Service specifications"
      className="bg-[#080D17] pb-20 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="divide-y divide-white/10 border-t border-white/10">
          {SERVICE_DETAIL_ITEMS.map((service) => (
            <div
              key={service.id}
              id={service.id}
              className="grid scroll-mt-20 gap-8 py-14 md:grid-cols-12 md:gap-12 md:py-16"
            >
              <div className="space-y-3 md:col-span-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
                  {service.eyebrow}
                </p>
                <h3 className="text-xl font-semibold leading-snug text-white sm:text-2xl">
                  {service.title}
                </h3>
              </div>

              <div className="space-y-6 md:col-span-7">
                <p className="text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {service.summary}
                </p>

                <div className="border-l-2 border-sky-300/45 pl-4">
                  <h4 className="text-sm font-semibold text-white">
                    {service.highlightTitle}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {service.highlightDescription}
                  </p>
                </div>

                <div>
                  <a
                    href="#contact"
                    onClick={() => onEnquireService(service.serviceOption)}
                    className="group inline-flex items-center gap-2 border-b border-sky-300/60 pb-0.5 text-sm font-medium text-sky-300 transition-colors hover:border-sky-200 hover:text-sky-200"
                  >
                    <span>Enquire about this service</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
