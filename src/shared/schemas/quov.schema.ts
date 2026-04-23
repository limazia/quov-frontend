import { z } from "zod";

export const transactionSchema = z.object({
  id: z.string(),
  kind: z.enum(["sent", "received"]),
  alias: z.string(),
  amount: z.number(),
  fee: z.number(),
  at: z.string(),
  msg: z.string(),
  status: z.enum(["completed", "pending", "failed"]),
});

export type Transaction = z.infer<typeof transactionSchema>;

export const withdrawalSchema = z.object({
  id: z.string(),
  pixKey: z.string(),
  amount: z.number(),
  status: z.enum(["pending", "completed", "rejected"]),
  at: z.string(),
});

export type Withdrawal = z.infer<typeof withdrawalSchema>;

export const quovUserSchema = z.object({
  name: z.string(),
  email: z.email(),
  alias: z.string(),
  publicKey: z.string(),
  aliasPublic: z.boolean(),
  emailNotifications: z.boolean(),
});

export type QuovUser = z.infer<typeof quovUserSchema>;

export const quovStateSchema = z.object({
  authed: z.boolean(),
  onboarded: z.boolean(),
  user: quovUserSchema,
  balance: z.number(),
  transactions: z.array(transactionSchema),
  withdrawals: z.array(withdrawalSchema),
});

export type QuovState = z.infer<typeof quovStateSchema>;
