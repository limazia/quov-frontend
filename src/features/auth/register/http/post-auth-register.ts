import type { AxiosResponse } from "axios";

import { api } from "@/shared/lib/axios";

import type { RegisterFormValues } from "../register-form.schema";

/** Exemplo; sem backend costuma retornar 404. */
export function postAuthRegister(
  body: RegisterFormValues,
): Promise<AxiosResponse<unknown>> {
  return api.post("/auth/register", body);
}
