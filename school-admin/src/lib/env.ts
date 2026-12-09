import { z } from "zod";

const coreServerEnvSchema = z.object({
  DATABASE_URL: z.string().url(),
  BETTER_AUTH_SECRET: z.string().min(32),
  BETTER_AUTH_URL: z.string().url().optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
});

const schoolIntegrationEnvSchema = z.object({
  SDB_WORKER_URL: z.string().url(),
  SDB_SCHOOL_ACCESS_CODE: z.string().min(1),
  SDB_WORKER_SECRET: z.string().min(32),
});

/** Core configuration required by authentication and database code. */
export function getServerEnv() {
  const parsed = coreServerEnvSchema.safeParse({
    DATABASE_URL: process.env.DATABASE_URL,
    BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET,
    BETTER_AUTH_URL: process.env.BETTER_AUTH_URL,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

  if (!parsed.success) {
    throw new Error(
      "Server environment is incomplete. Configure database and authentication variables.",
    );
  }

  return parsed.data;
}

/** Integration credentials are loaded only by server-side school API calls. */
export function getSchoolIntegrationEnv() {
  const parsed = schoolIntegrationEnvSchema.safeParse({
    SDB_WORKER_URL: process.env.SDB_WORKER_URL,
    SDB_SCHOOL_ACCESS_CODE: process.env.SDB_SCHOOL_ACCESS_CODE,
    SDB_WORKER_SECRET: process.env.SDB_WORKER_SECRET,
  });

  if (!parsed.success) {
    throw new Error(
      "School integration environment is incomplete. Configure the private Worker URL and credentials.",
    );
  }

  return parsed.data;
}
