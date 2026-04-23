import { z } from "zod";

export const userSchema = z.array(
  z.object({
    id: z.number(),
    name: z.string(),
    username: z.string(),
    email: z.string(),
    address: z.object({
      street: z.string(),
      suite: z.string(),
      city: z.string(),
      zipcode: z.string(),
      geo: z.object({ lat: z.string(), lng: z.string() }),
    }),
    phone: z.string(),
    website: z.string(),
    company: z.object({
      name: z.string(),
      catchPhrase: z.string(),
      bs: z.string(),
    }),
  }),
);

/** Lista de usuários retornada pela API (JSONPlaceholder). */
export type User = z.infer<typeof userSchema>;

export type UserRecord = User[number];
