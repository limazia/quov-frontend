import { Link, useNavigate } from "react-router-dom";

import { AuthShell } from "@/features/auth/components/auth.shell";

import { useRegisterForm } from "./use-register-form";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label, PasswordInput } from "@/components";

export function RegisterPage() {
  const navigate = useNavigate();

  const { form, onSubmit, submitError, isSubmitting } = useRegisterForm({
    onSuccess: () => navigate("/onboarding"),
  });

  const {
    register,
    formState: { errors },
  } = form;

  return (
    <AuthShell
      title="Criar conta"
      subtitle="Duas etapas: credenciais e uma verificação de identidade única."
      footer={
        <>
          Já tem uma conta?{" "}
          <Link to="/login" className="text-foreground hover:underline">
            Entrar
          </Link>
        </>
      }
    >
      <form onSubmit={onSubmit} className="space-y-4" noValidate>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="register-name">Nome completo</Label>
          <Input
            id="register-name"
            placeholder="Ada Lovelace"
            autoComplete="name"
            aria-invalid={errors.fullName ? true : undefined}
            {...register("fullName")}
          />
          {errors.fullName?.message ? (
            <p className="text-xs text-destructive">{errors.fullName.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="register-email">E-mail</Label>
          <Input
            id="register-email"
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
          <Label htmlFor="register-password">Senha</Label>
          <PasswordInput
            id="register-password"
            placeholder="••••••••"
            autoComplete="new-password"
            aria-invalid={errors.password ? true : undefined}
            {...register("password")}
          />
          {errors.password?.message ? (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          ) : null}
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="register-password-confirm">Confirmar senha</Label>
          <Input
            id="register-password-confirm"
            type="password"
            placeholder="••••••••"
            autoComplete="new-password"
            aria-invalid={errors.confirmPassword ? true : undefined}
            {...register("confirmPassword")}
          />
          {errors.confirmPassword?.message ? (
            <p className="text-xs text-destructive">
              {errors.confirmPassword.message}
            </p>
          ) : null}
        </div>

        {submitError ? (
          <p className="text-xs text-destructive">{submitError}</p>
        ) : null}

        <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Criando…" : "Criar conta"}
        </Button>
        <p className="text-xs text-muted-foreground text-center pt-2">
          Ao criar uma conta você concorda com nossos{" "}
          <Link
            to="/terms"
            className="text-muted-foreground hover:text-foreground underline underline-offset-2"
          >
            Termos
          </Link>{" "}
          e{" "}
          <Link
            to="/privacy"
            className="text-muted-foreground hover:text-foreground underline underline-offset-2"
          >
            Política de Privacidade
          </Link>
          .
        </p>
      </form>
    </AuthShell>
  );
}
