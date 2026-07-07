import { z } from "zod";

export const startupInputSchema = z.object({
  startupName: z.string().min(2).max(80),
  pitch: z.string().min(8).max(220),
  problem: z.string().min(12).max(1200),
  targetCustomers: z.string().min(3).max(500),
  solution: z.string().min(12).max(1200),
  country: z.string().min(2).max(80),
  industry: z.string().min(2).max(80),
  revenueModel: z.string().min(2).max(120),
  website: z.string().url().optional().or(z.literal("")),
  competitors: z.string().max(600).optional(),
  mode: z.enum(["founder", "investor", "developer"]).default("founder"),
  model: z.string().min(3).default("llama-3.3-70b-versatile")
});
