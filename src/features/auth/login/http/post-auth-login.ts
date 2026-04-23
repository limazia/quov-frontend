import type { AxiosResponse } from "axios";

import { api } from "@/shared/lib/axios";

import type { LoginFormValues } from "../login-form.schema";

/** Exemplo; sem backend costuma retornar 404. */
export function postAuthLogin(
  body: LoginFormValues,
): Promise<AxiosResponse<unknown>> {
  return api.post("/auth/login", body);
}
