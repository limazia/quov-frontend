import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

interface QuovFieldProps {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
  id?: string;
  children: ReactNode;
  className?: string;
}

export function QuovField({
  label,
  hint,
  error,
  id,
  children,
  className,
}: QuovFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label ? (
        <div className="flex items-baseline justify-between mb-1.5">
          <label
            htmlFor={id}
            className="text-xs text-muted-foreground tracking-wide"
          >
            {label}
          </label>
          {hint ? (
            <span className="text-xs text-muted-foreground/60">{hint}</span>
          ) : null}
        </div>
      ) : null}
      {children}
      {error ? <p className="text-xs text-destructive">{error}</p> : null}
    </div>
  );
}
