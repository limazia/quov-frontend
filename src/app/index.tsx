import { EnvConfigBanner } from "@/components/env-config-banner";

import { AppProviders } from "./providers";
import { AppRoutes } from "./router/app-routes";

export function App() {
  return (
    <AppProviders>
      <EnvConfigBanner />
      <AppRoutes />
    </AppProviders>
  );
}
