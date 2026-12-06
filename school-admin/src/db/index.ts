import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { getServerEnv } from "@/lib/env";

const sql = neon(getServerEnv().DATABASE_URL);

export const db = drizzle(sql, { schema });
