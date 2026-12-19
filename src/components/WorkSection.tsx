import { WORK_HIGHLIGHTS } from "@/data/ssiContent";

/** Our Work showcase: case study, client testimonial, and certification cards. */
export function WorkSection() {
  return (
    <section
      id="work"
      className="bg-[#080D17] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-sky-300">
            OUR WORK
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Experience in context<span className="text-sky-300">.</span>
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORK_HIGHLIGHTS.map((item) => (
            <article
              key={item.tag}
              className="rounded-xl border border-white/10 bg-[#111827]/90 p-7 transition-colors hover:border-sky-300/30"
            >
              <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-sky-300">
                {item.tag}
              </p>
              <h3 className="mt-3 text-base font-semibold text-white sm:text-lg">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
