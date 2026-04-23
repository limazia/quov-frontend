import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

type Tone = "default" | "success" | "danger" | "warn" | "muted";

const TONES: Record<Tone, string> = {
  default: "bg-secondary text-secondary-foreground",
  success: "bg-green-500/10 text-green-500 border border-green-500/20",
  danger: "bg-red-500/10 text-red-500 border border-red-500/20",
  warn: "bg-amber-500/10 text-amber-500 border border-amber-500/20",
  muted: "bg-card text-muted-foreground border border-border",
};

interface QuovBadgeProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

export function QuovBadge({ children, tone = "default", className }: QuovBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs rounded-full px-2 py-0.5",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
