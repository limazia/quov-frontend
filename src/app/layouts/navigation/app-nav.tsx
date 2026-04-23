import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { LogOutIcon, SettingsIcon } from "lucide-react";

import { useQuovStore } from "@/shared/store";
import { cn } from "@/shared/utils/cn";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Logo } from "@/assets/logos/logo";
import { Button } from "@/components";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

type NavLinkDef = { to: string; label: string; exact?: boolean };

const LINKS: NavLinkDef[] = [
  { to: "/app", label: "Início", exact: true },
  { to: "/app/send", label: "Enviar" },
  { to: "/app/withdraw", label: "Sacar" },
  { to: "/app/wallet", label: "Carteira" },
  { to: "/app/history", label: "Histórico" },
];

export function AppNav() {
  const loc = useLocation();
  const navigate = useNavigate();
  const { user, actions } = useQuovStore();

  const isActive = (l: NavLinkDef) =>
    l.exact ? loc.pathname === l.to : loc.pathname.startsWith(l.to);

  return (
    <header className="hidden border-b border-border sticky top-0 bg-background/90 backdrop-blur z-30 md:block">
      <div className="mx-auto max-w-[960px] px-6 h-20 flex items-center gap-6">
        <Link to="/app" className="text-foreground">
          <Logo />
        </Link>
        <nav className="flex items-center gap-1 ml-2">
          {LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.exact}
              className={cn(
                "text-sm px-3 py-1.5 rounded-md transition-colors",
                isActive(l)
                  ? "text-foreground bg-muted"
                  : "text-muted-foreground hover:text-foreground/90",
              )}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="flex items-center gap-2 py-6 hover:bg-transparent hover:border-transparent data-[state=open]:bg-transparent data-[state=open]:border-transparent"
              >
                <Avatar>
                  <AvatarImage
                    src={(user as any)?.avatar ?? ""}
                    alt={user.alias ?? ""}
                    className="grayscale"
                  />
                  <AvatarFallback>
                    {user.alias?.[0]?.toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>

                <span className="text-xs text-muted-foreground font-mono hidden sm:inline">
                  {user.alias}
                </span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-[200px] mt-2">
              <DropdownMenuLabel className="p-3">
                <div className="text-xs text-muted-foreground font-normal">
                  Conectado como
                </div>
                <div className="text-sm text-foreground font-mono truncate">
                  {user.alias}
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => navigate("/app/settings")}>
                <SettingsIcon className="size-4" />
                Configurações
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                onClick={() => {
                  actions.signOut();
                  navigate("/");
                }}
              >
                <LogOutIcon className="size-4" />
                Sair
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
