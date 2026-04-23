import type { AxiosResponse } from "axios";

import { api } from "@/shared/lib/axios";

import type { ForgotPasswordFormValues } from "../forgot-password-form.schema";

/** Exemplo; sem backend costuma retornar 404. */
export function postAuthForgotPassword(
  body: ForgotPasswordFormValues,
): Promise<AxiosResponse<unknown>> {
  return api.post("/auth/forgot-password", body);
}
