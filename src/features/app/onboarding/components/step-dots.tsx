import { cn } from "@/shared/utils/cn";

interface StepDotsProps {
  step: number;
  total: number;
}

export function StepDots({ step, total }: StepDotsProps) {
  return (
    <div className="flex items-center gap-3 text-xs text-muted-foreground font-mono mb-8">
      <span className="text-foreground/80">
        Etapa {step} de {total}
      </span>
      <div className="flex-1 flex gap-1">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-px flex-1",
              i < step ? "bg-foreground" : "bg-border",
            )}
          />
        ))}
      </div>
    </div>
  );
}
