import { PlusIcon, XIcon } from "lucide-react";

import { cn } from "@/shared/utils/cn";

interface FaqItemProps {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}

export function FaqItem({ q, a, open, onToggle }: FaqItemProps) {
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-6 py-5 text-left hover:text-foreground transition-colors"
      >
        <span
          className={cn("text-sm", open ? "text-foreground" : "text-foreground/90")}
        >
          {q}
        </span>
        {open ? (
          <XIcon className="size-4 shrink-0 text-foreground transition-colors" />
        ) : (
          <PlusIcon className="size-4 shrink-0 text-muted-foreground transition-colors" />
        )}
      </button>
      {open ? (
        <div className="pb-6 pr-10 text-sm text-muted-foreground leading-relaxed">
          {a}
        </div>
      ) : null}
    </div>
  );
}
