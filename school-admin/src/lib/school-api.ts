import "server-only";

import { z } from "zod";
import { getSchoolIntegrationEnv } from "@/lib/env";

const workerResponseSchema = z.record(z.string(), z.unknown());

export async function callSchoolApi<T = Record<string, unknown>>(
  payload: Record<string, unknown>,
): Promise<T> {
  const env = getSchoolIntegrationEnv();
  const response = await fetch(env.SDB_WORKER_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-SDB-Server-Secret": env.SDB_WORKER_SECRET,
    },
    body: JSON.stringify({
      ...payload,
      accessCode: env.SDB_SCHOOL_ACCESS_CODE,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(25_000),
  });

  const raw: unknown = await response.json().catch(() => null);
  const parsed = workerResponseSchema.safeParse(raw);
  if (!parsed.success) {
    throw new Error("The school data service returned an invalid response.");
  }

  if (!response.ok || parsed.data.ok === false) {
    const message =
      typeof parsed.data.error === "string"
        ? parsed.data.error
        : "The school data service request failed.";
    throw new Error(message);
  }

  return parsed.data as T;
}
