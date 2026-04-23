import { Link } from "react-router-dom";
import { ArrowLeftIcon, CheckIcon } from "lucide-react";

import { AuthShell } from "@/features/auth/components/auth.shell";

import { useForgotPasswordForm } from "./use-forgot-password-form";

import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components";

export function ForgotPage() {
  const {
    form,
    onSubmit,
    submitError,
    sent,
    submittedEmail,
    isSubmitting,
  } = useForgotPasswordForm();

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AuthShell
      title="Redefinir senha"
      subtitle={
        sent
          ? "Verifique sua caixa de entrada para o link de acesso."
          : "Vamos enviar um link seguro para redefinir a senha."
      }
      footer={
        <Link
          to="/login"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 transition-colors"
        >
          <ArrowLeftIcon className="size-3.5" /> Voltar para entrar
        </Link>
      }
    >
      {!sent ? (
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="forgot-email">E-mail</Label>
            <Input
              id="forgot-email"
              type="email"
              placeholder="voce@exemplo.com"
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              {...register("email")}
            />
            {errors.email?.message ? (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            ) : null}
          </div>

          {submitError ? (
            <p className="text-xs text-destructive">{submitError}</p>
          ) : null}

          <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? "Enviando…" : "Enviar link de redefinição"}
          </Button>
        </form>
      ) : (
        <Card className="p-6">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 text-green-500">
              <CheckIcon className="size-4" />
            </div>
            <div>
              <div className="text-foreground text-sm">Link enviado</div>
              <div className="text-xs text-muted-foreground mt-1">
                <span className="font-mono text-foreground/80">
                  {submittedEmail}
                </span>{" "}
                receberá um link de redefinição de senha em até um minuto.
              </div>
            </div>
          </div>
        </Card>
      )}
    </AuthShell>
  );
}
