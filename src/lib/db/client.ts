import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

/**
 * Client Drizzle sur un binding D1. Le binding est passé par l'appelant (`env.DB`), jamais lu
 * ici : le même code sert au Worker, aux tests et aux scripts.
 */
export function createDb(binding: D1Database) {
  return drizzle(binding, { schema });
}

export type Database = ReturnType<typeof createDb>;
