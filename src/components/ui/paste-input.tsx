import { forwardRef } from "react";

import { Input } from "./input";
import { cn } from "@/shared/utils/cn";

type PasteInputProps = React.ComponentProps<"input"> & {
  pasteLabel?: string;
  onPaste?: () => void;
};

export const PasteInput = forwardRef<HTMLInputElement, PasteInputProps>(
  function PasteInput({ className, pasteLabel = "Colar", onPaste, ...rest }, ref) {
    const handlePaste = async () => {
      if (onPaste) {
        onPaste();
        return;
      }
      try {
        const t = await navigator.clipboard.readText();
        if (t && rest.onChange) {
          const event = {
            target: { value: t.trim() },
          } as React.ChangeEvent<HTMLInputElement>;
          rest.onChange(event);
        }
      } catch {
        // ignore
      }
    };

    return (
      <div className="relative">
        <Input
          ref={ref}
          className={cn("font-mono pr-20", className)}
          {...rest}
        />
        <button
          type="button"
          onClick={handlePaste}
          className="absolute right-1.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground hover:text-foreground px-2 py-1 rounded border border-border hover:bg-muted transition-colors"
        >
          {pasteLabel}
        </button>
      </div>
    );
  },
);
