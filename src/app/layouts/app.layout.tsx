import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useQuovStore } from "@/shared/store";

import { AppNav } from "./navigation/app-nav";
import { AppMobileHeader } from "./navigation/app-mobile-header";
import { AppBottomNav } from "./navigation/app-bottom-nav";
import { PublicFooter } from "./navigation";

export function AppLayout() {
  const { authed, onboarded } = useQuovStore();
  const loc = useLocation();

  if (!authed) return <Navigate to="/login" replace />;
  if (!onboarded && loc.pathname.startsWith("/app"))
    return <Navigate to="/onboarding" replace />;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <AppMobileHeader />
      <AppNav />

      <main className="flex-1 pb-20 md:pb-0">
        <div className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 md:py-10">
          <Outlet />
        </div>
      </main>

      <AppBottomNav />
      <div className="hidden md:block">
        <PublicFooter />
      </div>
    </div>
  );
}
