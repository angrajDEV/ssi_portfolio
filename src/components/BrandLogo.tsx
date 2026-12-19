import { cn } from "@/lib/utils";

interface BrandLogoProps {
  className?: string;
}

/** Displays the SSI wordmark paired with the two-line brand tagline. */
export function BrandLogo({ className }: BrandLogoProps) {
  return (
    <a
      href="#top"
      className={cn("inline-flex items-center gap-3 group", className)}
      aria-label="SSI Technology Solutions home"
    >
      <span className="text-xl font-bold tracking-tight text-white">
        SSI<span className="text-sky-300">.</span>
      </span>
      <span className="h-6 w-px bg-slate-700/80" aria-hidden="true" />
      <span className="flex flex-col text-[9px] font-medium uppercase leading-[1.25] tracking-[0.14em] text-slate-400 transition-colors group-hover:text-slate-300">
        <span>YOUR NETWORK.</span>
        <span>OUR PASSION.</span>
      </span>
    </a>
  );
}
