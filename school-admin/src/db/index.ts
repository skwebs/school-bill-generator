import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { getServerEnv } from "@/lib/env";

/**
 * Create the database client on demand so missing environment configuration
 * can be handled by the calling route instead of failing during module import.
 */
export function getDb() {
  const sql = neon(getServerEnv().DATABASE_URL);
  return drizzle(sql, { schema });
}
