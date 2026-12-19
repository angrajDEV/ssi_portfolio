import { APPROACH_STEPS } from "@/data/ssiContent";

/** Section 02: Four-stage methodology grid on a deep navy surface. */
export function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative scroll-mt-16 border-y border-white/10 bg-[#0B1426] py-24 md:py-28"
    >
      <div
        className="bg-tech-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 md:grid-cols-12 md:items-start">
        <div className="space-y-4 md:col-span-5">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
            OUR APPROACH
          </p>
          <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-white sm:text-4xl">
            A clearer path
            <br />
            from idea to
            <br />
            impact<span className="text-sky-300">.</span>
          </h2>
          <p className="max-w-sm pt-2 text-sm leading-relaxed text-slate-400">
            Every project starts with a conversation. Here is a proposed way we
            can move forward together.
          </p>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 md:col-span-7">
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="relative border-l border-sky-300/20 pl-6"
            >
              <span
                className="absolute -left-[4.5px] top-1 h-2 w-2 rounded-full bg-sky-300 shadow-[0_0_8px_rgba(125,211,252,0.8)]"
                aria-hidden="true"
              />
              <p className="font-mono-tech text-[11px] text-sky-300/90">
                {step.number}
              </p>
              <h3 className="mt-2 text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
