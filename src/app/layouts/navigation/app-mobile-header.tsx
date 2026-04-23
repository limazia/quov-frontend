import { Link } from "react-router-dom";

import { Logo } from "@/assets/logos/logo";

export function AppMobileHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur md:hidden">
      <div className="flex h-12 items-center justify-center px-4">
        <Link
          to="/app"
          aria-label="Ir para o início"
          className="text-foreground"
        >
          <Logo />
        </Link>
      </div>
    </header>
  );
}
