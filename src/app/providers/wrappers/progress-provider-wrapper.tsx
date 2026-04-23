import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { ProgressProvider, useProgress } from "@bprogress/react";

export function ProgressProviderWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProgressProvider
      height="2px"
      options={{ showSpinner: false }}
      shallowRouting
    >
      {children}
    </ProgressProvider>
  );
}

export function RouterProgress() {
  const location = useLocation();
  const { start, stop } = useProgress();
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    start();

    const timer = setTimeout(() => {
      stop();
    }, 300);

    return () => clearTimeout(timer);
  }, [location.pathname, location.search]);

  return null;
}
