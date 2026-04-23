import type { ComponentType, ReactNode, SVGProps } from "react";

import { Card } from "@/components/ui/card";
import { CopyButton } from "@/components/ui/copy-button";

type IconType = ComponentType<SVGProps<SVGSVGElement>>;

interface SupportChannelProps {
  icon: IconType;
  label: string;
  value: string;
  hint: ReactNode;
  action: ReactNode;
}

export function SupportChannel({
  icon: Icon,
  label,
  value,
  hint,
  action,
}: SupportChannelProps) {
  return (
    <Card className="p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-4">
        <span className="grid place-items-center h-9 w-9 rounded-md border border-border text-foreground/80">
          <Icon className="size-4" />
        </span>
        <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
          {label}
        </div>
      </div>
      <div className="font-mono text-base text-foreground break-all select-all mb-2">
        {value}
      </div>
      <div className="text-xs text-muted-foreground leading-relaxed">{hint}</div>
      <div className="mt-5 flex items-center gap-2">
        {action}
        <CopyButton value={value} />
      </div>
    </Card>
  );
}
