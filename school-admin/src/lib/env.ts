import { z } from "zod";

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url().min(1),
});

export function getServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
  });

  if (!parsed.success) {
    throw new Error("Server environment is not configured. Set DATABASE_URL.");
  }

  return parsed.data;
}
