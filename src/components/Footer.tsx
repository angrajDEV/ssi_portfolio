import { NAV_LINKS } from "@/data/ssiContent";
import { BrandLogo } from "./BrandLogo";

/** Minimal footer with SSI branding, copyright, and quick section links. */
export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080D17] py-10">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 sm:flex-row sm:items-end">
        <div className="space-y-4">
          <BrandLogo />
          <p className="text-xs text-slate-500">
            &copy; 2026 SSI. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex items-center gap-6 text-xs font-medium text-slate-400">
            {NAV_LINKS.map((item) => (
              <li key={item.sectionId}>
                <a
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
