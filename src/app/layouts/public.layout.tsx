import { Outlet } from "react-router-dom";

import { PublicNav } from "./navigation/public-nav";
import { PublicFooter } from "./navigation/public-footer";

export function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <PublicNav />

      <main className="flex-1">
        <Outlet />
      </main>

      <PublicFooter />
    </div>
  );
}
