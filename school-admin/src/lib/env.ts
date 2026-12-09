import { z } from "zod";

const serverEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),

  // Private integration credentials. Never expose these through NEXT_PUBLIC_*.
  SDB_WORKER_URL: z.string().url(),
  SDB_SCHOOL_ACCESS_CODE: z.string().min(1),
  SDB_WORKER_SECRET: z.string().min(32),
});

export function getServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
    SDB_WORKER_URL: process.env.SDB_WORKER_URL,
    SDB_SCHOOL_ACCESS_CODE: process.env.SDB_SCHOOL_ACCESS_CODE,
    SDB_WORKER_SECRET: process.env.SDB_WORKER_SECRET,
  });

  if (!parsed.success) {
    throw new Error(
      "Server environment is incomplete. Configure database, authentication and school integration variables.",
    );
  }

  return parsed.data;
}
