import { z } from "zod";

const required = {
  string: (key: string) => z.string().min(1, `${key} é obrigatório`),
  url: (key: string) =>
    z.url(`${key} deve ser uma URL válida`).min(1, `${key} é obrigatório`),
};

export const envSchema = z.object({
  // App
  VITE_NODE_ENV: z
    .enum(["development", "qa", "production"])
    .default("development"),

  // Server
  VITE_API_URL: required.url("VITE_API_URL"),
  VITE_API_KEY: z.string("VITE_API_KEY"),
  VITE_ENABLE_API_DELAY: z
    .string()
    .transform((value) => value === "true")
    .default(false),

  // PostHog
  VITE_POSTHOG_HOST: required.url("VITE_POSTHOG_HOST"),
  VITE_POSTHOG_KEY: required.string("VITE_POSTHOG_KEY"),

  // Quov — configuração de taxa
  VITE_QUOV_FEE_MODE: z
    .enum(["fixed", "percent", "hybrid"])
    .default("fixed"),
  VITE_QUOV_FEE_FIXED: z.coerce.number().nonnegative().default(0.5),
  VITE_QUOV_FEE_PERCENT: z.coerce.number().min(0).max(100).default(0),
  VITE_QUOV_FEE_MIN: z.coerce.number().nonnegative().default(0),
  VITE_QUOV_FEE_MAX: z.coerce.number().nonnegative().optional(),
});

export type Env = z.infer<typeof envSchema>;

const envParseResult = envSchema.safeParse(import.meta.env);
export const env: Env | undefined = envParseResult.success
  ? envParseResult.data
  : undefined;
export const envIsValid = envParseResult.success;

export function getEnvValidationMessages(): string[] {
  if (envParseResult.success) return [];
  return envParseResult.error.issues.map((issue) => {
    const path = issue.path.length ? issue.path.join(".") : "config";
    return `${path}: ${issue.message}`;
  });
}
