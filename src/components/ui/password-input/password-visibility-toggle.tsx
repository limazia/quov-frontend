import type { ComponentProps } from "react";

import { cn } from "@/utils/cn";

import { Button } from "@/components/ui/button";

export type PasswordVisibilityToggleProps = ComponentProps<typeof Button>;

export function PasswordVisibilityToggle({
  className,
  type = "button",
  variant = "ghost",
  size = "icon",
  ...props
}: PasswordVisibilityToggleProps) {
  return (
    <Button
      type={type}
      variant={variant}
      size={size}
      className={cn(
        "absolute right-2 top-1/2 z-10 size-8 min-h-8 w-8 -translate-y-1/2 rounded-xl border-0 bg-transparent shadow-none hover:bg-transparent",
        "text-foreground/35 group-focus-within:text-foreground",
        "active:bg-transparent active:text-foreground",
        "focus-visible:ring-2 focus-visible:ring-ring/40",
        className,
      )}
      {...props}
    />
  );
}
