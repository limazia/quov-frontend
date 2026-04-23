import { useEffect, useRef, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowDownIcon,
  HistoryIcon,
  HomeIcon,
  LogOutIcon,
  MoreHorizontalIcon,
  SendIcon,
  SettingsIcon,
  WalletIcon,
} from "lucide-react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";

import { useQuovStore } from "@/shared/store";
import { cn } from "@/shared/utils/cn";

type TabDef = {
  to: string;
  label: string;
  icon: typeof HomeIcon;
  exact?: boolean;
};

const TABS: TabDef[] = [
  { to: "/app", label: "Início", icon: HomeIcon, exact: true },
  { to: "/app/send", label: "Enviar", icon: SendIcon },
  { to: "/app/withdraw", label: "Sacar", icon: ArrowDownIcon },
  { to: "/app/history", label: "Histórico", icon: HistoryIcon },
];

const DRAWER_LINKS: TabDef[] = [
  { to: "/app/wallet", label: "Carteira", icon: WalletIcon },
  { to: "/app/settings", label: "Configurações", icon: SettingsIcon },
];

export function AppBottomNav() {
  const loc = useLocation();
  const navigate = useNavigate();
  const { user, actions } = useQuovStore();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 48) {
        setHidden(false);
      } else if (Math.abs(delta) > 6) {
        setHidden(delta > 0);
      }
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setHidden(false);
  }, [loc.pathname]);

  const isActive = (t: TabDef) =>
    t.exact ? loc.pathname === t.to : loc.pathname.startsWith(t.to);

  const moreActive =
    DRAWER_LINKS.some((l) => loc.pathname.startsWith(l.to)) || open;

  return (
    <>
      <nav
        aria-label="Navegação principal"
        className={cn(
          "fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 backdrop-blur transition-transform duration-300 ease-out will-change-transform md:hidden",
          hidden && !open ? "translate-y-full" : "translate-y-0",
        )}
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="grid grid-cols-5">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = isActive(t);
            return (
              <li key={t.to}>
                <NavLink
                  to={t.to}
                  end={t.exact}
                  className={cn(
                    "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] transition-colors",
                    active
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground/90",
                  )}
                >
                  <Icon
                    className={cn(
                      "size-5 transition-colors",
                      active ? "text-foreground" : "text-muted-foreground",
                    )}
                  />
                  <span>{t.label}</span>
                </NavLink>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={cn(
                "flex h-14 w-full flex-col items-center justify-center gap-0.5 text-[11px] transition-colors",
                moreActive
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground/90",
              )}
            >
              <MoreHorizontalIcon
                className={cn(
                  "size-5 transition-colors",
                  moreActive ? "text-foreground" : "text-muted-foreground",
                )}
              />
              <span>Mais</span>
            </button>
          </li>
        </ul>
      </nav>

      <Drawer open={open} onOpenChange={setOpen}>
        <DrawerContent>
          <DrawerHeader className="flex items-center gap-3 text-left">
            <span className="grid place-items-center h-10 w-10 rounded-full bg-secondary text-sm text-secondary-foreground font-mono">
              {user.alias?.[0]?.toUpperCase() || "U"}
            </span>
            <div className="min-w-0 flex-1">
              <DrawerDescription className="text-[10px] uppercase tracking-[0.18em]">
                Conectado como
              </DrawerDescription>
              <DrawerTitle className="font-mono text-sm truncate">
                {user.alias}
              </DrawerTitle>
            </div>
          </DrawerHeader>

          <div className="px-2 pb-2">
            <ul className="flex flex-col">
              {DRAWER_LINKS.map((l) => {
                const Icon = l.icon;
                const active = loc.pathname.startsWith(l.to);
                return (
                  <li key={l.to}>
                    <DrawerClose asChild>
                      <button
                        type="button"
                        onClick={() => navigate(l.to)}
                        className={cn(
                          "flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm transition-colors",
                          active
                            ? "bg-muted text-foreground"
                            : "text-foreground/80 hover:bg-muted hover:text-foreground",
                        )}
                      >
                        <Icon className="size-4" />
                        <span className="flex-1 text-left">{l.label}</span>
                      </button>
                    </DrawerClose>
                  </li>
                );
              })}
            </ul>

            <div className="my-2 h-px bg-border" />

            <DrawerClose asChild>
              <button
                type="button"
                onClick={() => {
                  actions.signOut();
                  navigate("/");
                }}
                className="flex w-full items-center gap-3 rounded-md px-3 py-3 text-sm text-destructive transition-colors hover:bg-destructive/10"
              >
                <LogOutIcon className="size-4" />
                <span className="flex-1 text-left">Sair</span>
              </button>
            </DrawerClose>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
