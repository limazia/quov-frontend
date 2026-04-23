import { forwardRef } from "react";

import { Input } from "./input";
import { cn } from "@/shared/utils/cn";

type AmountInputProps = React.ComponentProps<"input"> & {
  currency?: string;
};

export const AmountInput = forwardRef<HTMLInputElement, AmountInputProps>(
  function AmountInput({ className, currency = "R$", ...rest }, ref) {
    return (
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-sm">
          {currency}
        </span>
        <Input
          ref={ref}
          type="number"
          inputMode="decimal"
          step="0.01"
          placeholder="0,00"
          className={cn("pl-10 font-mono text-lg", className)}
          {...rest}
        />
      </div>
    );
  },
);
