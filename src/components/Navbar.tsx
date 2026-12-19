import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { NAV_LINKS } from "@/data/ssiContent";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  activeSection: string;
}

/** Sticky top navigation bar with active section indicator and mobile menu. */
export function Navbar({ activeSection }: NavbarProps) {
  const isMobile = useIsMobile();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080D17]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <BrandLogo />

        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-slate-900/60 text-slate-200 hover:bg-slate-800"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        ) : (
          <NavigationMenu>
            <NavigationMenuList className="gap-7">
              {NAV_LINKS.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <NavigationMenuItem key={item.sectionId}>
                    <NavigationMenuLink
                      href={item.href}
                      className={cn(
                        "relative py-1.5 text-sm font-medium transition-colors",
                        isActive
                          ? "text-sky-300"
                          : "text-slate-300 hover:text-white"
                      )}
                    >
                      {item.label}
                      {isActive && (
                        <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] rounded-full bg-sky-300" />
                      )}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        )}
      </div>

      {isMobile && mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#0A101D] px-6 py-4"
        >
          <ul className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.sectionId;
              return (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-sky-400/10 text-sky-300"
                        : "text-slate-300 hover:bg-white/5 hover:text-white"
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
