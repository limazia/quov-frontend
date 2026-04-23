import { type Extension, extensionSchema } from "../schemas/extension.schema";

export function isValidExtension(value: string | null): value is Extension {
  return extensionSchema.safeParse(value).success;
}
