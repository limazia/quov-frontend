import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";

import { Logo } from "@/assets/logos/logo";
import { cn } from "@/shared/utils/cn";

type NavLinkItem = { to: string; label: string; end?: boolean };

const NAV_LINKS: NavLinkItem[] = [
  { to: "/", label: "Início", end: true },
  { to: "/help", label: "Ajuda" },
  { to: "/terms", label: "Termos" },
];

export function PublicNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="sticky top-0 z-40 pt-4 px-4">
      <header
        className={cn(
          "mx-auto w-full max-w-[960px] transition-all duration-300 ease-out",
          "rounded-full border flex items-center justify-between gap-3",
          "pl-4 pr-2 h-12",
          scrolled
            ? "border-border bg-background/70 backdrop-blur-md shadow-[0_8px_24px_-12px_rgba(0,0,0,0.6)]"
            : "border-transparent bg-transparent",
        )}
      >
        <Link
          to="/"
          className="text-foreground hover:opacity-80 transition-opacity shrink-0"
        >
          <Logo />
        </Link>

        <nav className="flex items-center gap-1 group/nav">
          {NAV_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                cn(
                  "text-sm px-3 py-1.5 rounded-full transition-opacity",
                  // Fade non-hovered items when the nav is hovered
                  "group-hover/nav:opacity-60 hover:!opacity-100",
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1 shrink-0">
          <Link
            to="/login"
            className="text-sm text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-full transition-colors"
          >
            Entrar
          </Link>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 bg-foreground text-background text-sm font-medium rounded-full px-4 h-8 hover:bg-foreground/90 transition-colors"
          >
            Começar
          </Link>
        </div>
      </header>
    </div>
  );
}
