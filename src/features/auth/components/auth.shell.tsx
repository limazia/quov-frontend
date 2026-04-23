import type { ReactNode } from "react";

interface AuthShellProps {
  title: ReactNode;
  subtitle?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
}

export function AuthShell({
  title,
  subtitle,
  footer,
  children,
}: AuthShellProps) {
  return (
    <div className="w-full max-w-[480px] space-y-6">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-[28px] leading-tight tracking-tight text-foreground">
          {title}
        </h1>

        {subtitle && (
          <p className="text-sm text-muted-foreground mt-2">{subtitle}</p>
        )}
      </div>

      {children}

      {footer && (
        <div className="text-sm text-muted-foreground text-center">
          {footer}
        </div>
      )}
    </div>
  );
}
