import { Link, useNavigate } from "react-router-dom";

import { useQuovActions } from "@/shared/store";

import { AuthShell } from "@/features/auth/components/auth.shell";

import { useLoginForm } from "./use-login-form";

import { Button, Input, Label, PasswordInput } from "@/components";

export function LoginPage() {
  const navigate = useNavigate();
  const actions = useQuovActions();

  const { form, onSubmit, submitError, isSubmitting } = useLoginForm({
    onSuccess: () => {
      actions.signIn();
      navigate("/app");
    },
  });

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AuthShell
      title="Entrar"
      subtitle="Bem-vindo de volta à Quov."
      footer={
        <>
          Não tem uma conta?{" "}
          <Link to="/register" className="text-foreground hover:underline">
            Criar conta
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="login-email">E-mail</Label>
          <Input
            id="login-email"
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

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">Senha</Label>

            <Link
              to="/forgot-password"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Esqueceu?
            </Link>
          </div>

          <PasswordInput
            id="login-password"
            placeholder="••••••••"
            autoComplete="current-password"
            showRequirementsPopover={false}
            aria-invalid={errors.password ? true : undefined}
            {...register("password")}
          />
          {errors.password?.message ? (
            <p className="text-xs text-destructive">
              {errors.password.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <p className="text-xs text-destructive">{submitError}</p>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Entrando…" : "Entrar"}
        </Button>
      </form>
    </AuthShell>
  );
}
