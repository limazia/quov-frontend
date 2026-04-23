import type { SVGProps } from "@/shared/schemas/svg.schema";
import { cn } from "@/shared/utils/cn";

interface LogoProps extends SVGProps {
  size?: number;
  withWordmark?: boolean;
}

export function Logo({
  size = 20,
  className,
  withWordmark = true,
  ...props
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        {...props}
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M15 15 21 21"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="3" fill="currentColor" />
      </svg>
      {withWordmark ? (
        <span className="font-mono tracking-tight text-[15px] font-medium leading-none">
          quov
        </span>
      ) : null}
    </span>
  );
}
