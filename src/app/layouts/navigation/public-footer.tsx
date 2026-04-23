import { Link } from "react-router-dom";

import { Logo } from "@/assets/logos/logo";

export function PublicFooter() {
  return (
    <footer className="border-t border-border mt-20">
      <div className="mx-auto max-w-[960px] px-4 sm:px-6 py-5 sm:py-0 sm:h-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-muted-foreground">
        <div className="flex items-center gap-3">
          <Logo size={16} />
          <span className="text-border">·</span>
          <span>Pague e receba Pix de forma anônima</span>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link to="/help" className="hover:text-foreground transition-colors">
            Ajuda
          </Link>
          <Link to="/terms" className="hover:text-foreground transition-colors">
            Termos
          </Link>
          <Link
            to="/privacy"
            className="hover:text-foreground transition-colors"
          >
            Privacidade
          </Link>
          <span className="font-mono text-border ml-auto sm:ml-0">v0.3.1</span>
        </div>
      </div>
    </footer>
  );
}
