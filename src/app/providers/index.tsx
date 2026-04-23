import { setDefaultOptions } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Helmet, HelmetProvider } from "react-helmet-async";

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import {
  ComposeProviders,
  QueryClientProviderWrapper,
  ProgressProviderWrapper,
  ThemeProviderWrapper,
} from "./wrappers";
import { QuovStoreProvider } from "@/shared/store";

setDefaultOptions({ locale: ptBR });

// Providers que NÃO dependem do Router (rotas em AppRoutes via RouterProvider)
const OuterProviders = ComposeProviders([
  HelmetProvider as any,
  TooltipProvider,
  QueryClientProviderWrapper,
  ProgressProviderWrapper,
  ThemeProviderWrapper,
]);

// Estado global; RouterProvider fica em AppRoutes (fora deste Compose)
const InnerProviders = ComposeProviders([QuovStoreProvider]);

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <OuterProviders>
      <InnerProviders>
        <Helmet titleTemplate="%s | Quov" />

        {children}

        <Toaster
          position="top-right"
          expand
          closeButton={false}
          duration={5000}
          toastOptions={{
            duration: 5000,
          }}
        />
      </InnerProviders>
    </OuterProviders>
  );
}
