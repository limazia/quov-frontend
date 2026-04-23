import { z } from "zod";

export const extensionSchema = z.enum([
  "avantpro-ml",
  "avantpro-shp",
  "avantpro-amz",
  "avantpro-shn",
  "avantpro-mgl",
  "avantpro-ttk",
]);

export const sourceSchema = z.enum(["extension", "web", "mobile"]);

export type Extension = z.infer<typeof extensionSchema>;
export type Source = z.infer<typeof sourceSchema>;
