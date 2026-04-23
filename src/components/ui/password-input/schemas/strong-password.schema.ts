import { z } from "zod";

export const PASSWORD_MIN_LENGTH = 12;

export function getPasswordCriteria(password: string) {
  return {
    length: password.length >= PASSWORD_MIN_LENGTH,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    digit: /\d/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
}

export function newPasswordPairSchema() {
  return z
    .object({
      password: z
        .string()
        .min(PASSWORD_MIN_LENGTH, `Mínimo ${PASSWORD_MIN_LENGTH} caracteres`)
        .regex(/[a-z]/, "Deve conter letra minúscula")
        .regex(/[A-Z]/, "Deve conter letra maiúscula")
        .regex(/\d/, "Deve conter um número")
        .regex(/[^A-Za-z0-9]/, "Deve conter um símbolo"),
      confirmPassword: z.string().min(1, "Confirmação é obrigatória"),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: "Senhas não conferem",
      path: ["confirmPassword"],
    });
}
