import { z } from "zod";

import { newPasswordPairSchema } from "@/components/ui/password-input/schemas/strong-password.schema";

export const registerFormSchema = newPasswordPairSchema().extend({
  fullName: z.string().trim().min(2, "Informe seu nome completo"),
  email: z.email("E-mail inválido"),
});

export type RegisterFormValues = z.infer<typeof registerFormSchema>;
