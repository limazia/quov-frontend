import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

interface SectionHeaderProps {
  eyebrow?: ReactNode;
  title?: ReactNode;
  desc?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  desc,
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div className={cn("flex items-end justify-between gap-4 mb-4", className)}>
      <div>
        {eyebrow ? (
          <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground mb-1">
            {eyebrow}
          </div>
        ) : null}
        {title ? <h2 className="text-lg text-foreground">{title}</h2> : null}
        {desc ? <p className="text-sm text-muted-foreground mt-1">{desc}</p> : null}
      </div>
      {action}
    </div>
  );
}
