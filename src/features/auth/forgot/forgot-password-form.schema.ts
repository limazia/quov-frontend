import { z } from "zod";

export const forgotPasswordFormSchema = z.object({
  email: z.email("E-mail inválido"),
});

export type ForgotPasswordFormValues = z.infer<
  typeof forgotPasswordFormSchema
>;
