import { neon } from '@neondatabase/serverless';
import { drizzle, NeonHttpDatabase } from 'drizzle-orm/neon-http';
import { sql } from 'drizzle-orm';
import * as schema from './schema';

export * from './schema';
export * from './types';
export * from './repositories';

let dbInstance: NeonHttpDatabase<typeof schema> | null = null;

/**
 * Returns the active Drizzle ORM client connected to Neon PostgreSQL.
 * Throws a descriptive error if DATABASE_URL is not configured.
 */
export function getDb(): NeonHttpDatabase<typeof schema> {
  if (dbInstance) return dbInstance;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      '[Database Error]: DATABASE_URL is not configured. Please supply a valid Neon PostgreSQL connection string.'
    );
  }

  const client = neon(connectionString);
  dbInstance = drizzle(client, { schema });
  return dbInstance;
}

/**
 * Checks whether DATABASE_URL is present in the current runtime environment.
 */
export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

/**
 * Performs a database health check by querying the database engine.
 */
export async function checkDatabaseHealth(): Promise<{
  ok: boolean;
  configured: boolean;
  provider: string;
  latencyMs?: number;
  error?: string;
}> {
  if (!isDatabaseConfigured()) {
    return {
      ok: false,
      configured: false,
      provider: 'Neon PostgreSQL',
      error: 'DATABASE_URL is not configured.',
    };
  }

  const startTime = Date.now();
  try {
    const db = getDb();
    await db.execute(sql`SELECT 1`);
    return {
      ok: true,
      configured: true,
      provider: 'Neon PostgreSQL',
      latencyMs: Date.now() - startTime,
    };
  } catch (err: unknown) {
    return {
      ok: false,
      configured: true,
      provider: 'Neon PostgreSQL',
      latencyMs: Date.now() - startTime,
      error: err instanceof Error ? err.message : 'Database connectivity check failed.',
    };
  }
}
