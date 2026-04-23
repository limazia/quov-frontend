import { useState } from "react";
import { z } from "zod";
import { CheckIcon, Trash2Icon, XIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/shared/utils/cn";

const CONFIRM_PHRASE = "EXCLUIR";

const deleteConfirmSchema = z.object({
  confirmation: z.literal(CONFIRM_PHRASE, {
    message: `Digite exatamente ${CONFIRM_PHRASE} em letras maiúsculas.`,
  }),
});

interface DeleteConfirmProps {
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteConfirm({ onConfirm, onCancel }: DeleteConfirmProps) {
  const [value, setValue] = useState("");
  const [touched, setTouched] = useState(false);

  const result = deleteConfirmSchema.safeParse({ confirmation: value });
  const valid = result.success;
  const error =
    !valid && touched && value.length > 0
      ? result.error.issues[0]?.message
      : null;

  const handleSubmit = () => {
    setTouched(true);
    if (valid) onConfirm();
  };

  return (
    <div className="space-y-3">
      <div>
        <label
          htmlFor="delete-confirm-input"
          className="block text-[11px] uppercase tracking-[0.14em] text-muted-foreground mb-2"
        >
          Texto de confirmação
        </label>
        <div className="relative">
          <Input
            id="delete-confirm-input"
            value={value}
            onChange={(e) => {
              setValue(e.target.value.toUpperCase());
              if (!touched) setTouched(true);
            }}
            onBlur={() => setTouched(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
              if (e.key === "Escape") onCancel();
            }}
            placeholder={CONFIRM_PHRASE}
            className={cn(
              "pr-10 font-mono tracking-[0.2em] bg-background/60",
              error &&
                "border-destructive focus-visible:border-destructive focus-visible:ring-destructive/25",
              valid &&
                "border-emerald-500/60 focus-visible:border-emerald-500/70 focus-visible:ring-emerald-500/20",
            )}
            aria-invalid={!!error}
            aria-describedby="delete-confirm-help"
            autoComplete="off"
            autoCapitalize="characters"
            spellCheck={false}
            autoFocus
          />
          {value.length > 0 ? (
            <span
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
              aria-hidden
            >
              {valid ? (
                <CheckIcon className="size-4 text-emerald-500" />
              ) : (
                <XIcon className="size-4 text-destructive/80" />
              )}
            </span>
          ) : null}
        </div>
        <p
          id="delete-confirm-help"
          className={cn(
            "mt-1.5 text-xs leading-relaxed",
            error ? "text-destructive" : "text-muted-foreground/80",
          )}
          role={error ? "alert" : undefined}
        >
          {error ??
            "Precisamos garantir que isso não foi um toque acidental."}
        </p>
      </div>

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={onCancel}
          className="w-full sm:w-auto"
        >
          Cancelar
        </Button>
        <Button
          variant="destructive"
          size="sm"
          disabled={!valid}
          onClick={handleSubmit}
          className="w-full sm:w-auto"
        >
          <Trash2Icon className="size-3.5" />
          Confirmar exclusão
        </Button>
      </div>
    </div>
  );
}
