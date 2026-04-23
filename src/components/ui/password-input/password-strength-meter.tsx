import { useCallback, useMemo, useState, type ReactNode } from "react";
import { Check, Minus } from "lucide-react";

import { cn } from "@/shared/utils/cn";
import {
  getPasswordCriteria,
  PASSWORD_MIN_LENGTH,
} from "./schemas/strong-password.schema";

import {
  Popover,
  PopoverAnchor,
  PopoverContent,
} from "@/components/ui/popover";

const REQUIREMENTS: {
  key: keyof ReturnType<typeof getPasswordCriteria>;
  label: string;
}[] = [
  { key: "length", label: `Pelo menos ${PASSWORD_MIN_LENGTH} caracteres` },
  { key: "lower", label: "Uma letra minúscula" },
  { key: "upper", label: "Uma letra maiúscula" },
  { key: "digit", label: "Um número" },
  { key: "special", label: "Um símbolo (!@#$%…)" },
];

function strengthLabel(score: number, passwordLength: number): string {
  if (passwordLength === 0) return "";
  if (score <= 1) return "Muito fraca";
  if (score === 2) return "Fraca";
  if (score === 3) return "Média";
  if (score === 4) return "Boa";
  return "Forte";
}

function barColorForScore(score: number): string {
  if (score <= 2) return "bg-destructive";
  if (score === 3) return "bg-amber-500";
  if (score === 4) return "bg-lime-600";
  return "bg-emerald-600";
}

export interface PasswordStrengthTooltipBarProps {
  password: string;
  srDescriptionId?: string;
  children: ReactNode;
}

export function PasswordStrengthTooltipBar({
  password,
  srDescriptionId = "password-strength-sr",
  children,
}: PasswordStrengthTooltipBarProps) {
  const [open, setOpen] = useState(false);
  const criteria = getPasswordCriteria(password);
  const score = REQUIREMENTS.filter(({ key }) => criteria[key]).length;
  const label = strengthLabel(score, password.length);

  const srSummary = useMemo(() => {
    const c = getPasswordCriteria(password);
    const sc = REQUIREMENTS.filter(({ key }) => c[key]).length;
    const lbl = strengthLabel(sc, password.length);
    if (password.length === 0) {
      return "Clique ou foque no campo de senha para ver os requisitos.";
    }
    if (sc === 5) {
      return `Força da senha: ${lbl}. Todos os requisitos foram atendidos.`;
    }
    const missing = REQUIREMENTS.filter(({ key }) => !c[key]).map(
      ({ label: l }) => l,
    );
    return `Força da senha: ${lbl}. Ainda falta: ${missing.join(", ")}.`;
  }, [password]);

  /** Defer open so Radix does not treat the same pointer event as "outside" and close immediately. */
  const scheduleOpen = useCallback(() => {
    window.setTimeout(() => {
      setOpen(true);
    }, 0);
  }, []);

  const handleFocusCapture = useCallback(() => {
    scheduleOpen();
  }, [scheduleOpen]);

  const handlePointerDownCapture = useCallback(() => {
    scheduleOpen();
  }, [scheduleOpen]);

  const handleBlurCapture = useCallback(
    (e: React.FocusEvent<HTMLDivElement>) => {
      const fieldRoot = e.currentTarget;
      requestAnimationFrame(() => {
        const active = document.activeElement;
        if (!active) {
          setOpen(false);
          return;
        }
        if (fieldRoot.contains(active)) return;
        const inPopover =
          active.closest("[data-slot='popover-content']") != null;
        if (inPopover) return;
        setOpen(false);
      });
    },
    [],
  );

  return (
    <>
      <div id={srDescriptionId} className="sr-only" aria-live="polite">
        {srSummary}
      </div>
      <Popover open={open} onOpenChange={setOpen} modal={false}>
        <PopoverAnchor asChild>
          <div className="w-full space-y-2">
            <div
              onFocusCapture={handleFocusCapture}
              onPointerDownCapture={handlePointerDownCapture}
              onBlurCapture={handleBlurCapture}
            >
              {children}
            </div>
            <div className="flex gap-1 px-0.5" role="presentation" aria-hidden>
              {REQUIREMENTS.map(({ key }, index) => (
                <div
                  key={key}
                  className={cn(
                    "h-1.5 min-w-0 flex-1 rounded-full transition-colors duration-200",
                    index < score ? barColorForScore(score) : "bg-muted",
                  )}
                />
              ))}
            </div>
          </div>
        </PopoverAnchor>
        <PopoverContent
          side="bottom"
          align="start"
          sideOffset={8}
          className="max-w-[min(18rem,calc(100vw-2rem))] px-3 py-2.5 text-left"
          onOpenAutoFocus={(ev) => {
            ev.preventDefault();
          }}
          onCloseAutoFocus={(ev) => {
            ev.preventDefault();
          }}
        >
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-3 text-[0.7rem] font-medium uppercase tracking-wide text-muted-foreground">
              <span>Requisitos</span>
              {label ? (
                <span
                  className={cn(
                    "normal-case",
                    score <= 2 && "text-destructive",
                    score === 3 && "text-amber-600",
                    score >= 4 && "text-emerald-600",
                  )}
                >
                  {label}
                </span>
              ) : null}
            </div>
            <ul className="space-y-1 text-xs text-muted-foreground">
              {REQUIREMENTS.map(({ key, label: reqLabel }) => {
                const ok = criteria[key];
                return (
                  <li key={key} className="flex items-start gap-1.5">
                    {ok ? (
                      <Check
                        className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                        aria-hidden
                      />
                    ) : (
                      <Minus
                        className="mt-0.5 size-3.5 shrink-0 opacity-40"
                        aria-hidden
                      />
                    )}
                    <span className={cn(ok && "font-medium text-foreground")}>
                      {reqLabel}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </PopoverContent>
      </Popover>
    </>
  );
}
