import { PostHogProvider } from "@posthog/react";

import { env } from "@/env";

export function PostHogProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const isDevelopment = env?.VITE_NODE_ENV === "development";
  if (isDevelopment) return <>{children}</>;

  return (
    <PostHogProvider
      apiKey={env?.VITE_POSTHOG_KEY ?? ""}
      options={{
        api_host: env?.VITE_POSTHOG_HOST,
        defaults: "2025-05-24",
        disable_session_recording: isDevelopment,
      }}
    >
      {children}
    </PostHogProvider>
  );
}
