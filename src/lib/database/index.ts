import { env } from '@/lib/config/env';

/**
 * Database client placeholder and connection management.
 * NOTE: Concrete database driver / ORM (e.g. Drizzle, Prisma, Kysely) will be initialized
 * here once the PostgreSQL hosting provider is officially confirmed by the project owner.
 */

export interface DatabaseConnection {
  isConnected: boolean;
  provider: 'postgresql';
}

export function getDatabaseConnection(): DatabaseConnection {
  const isConfigured = Boolean(env.DATABASE_URL);
  
  if (!isConfigured && env.NODE_ENV === 'production') {
    console.warn(
      '[Database Warning]: DATABASE_URL is not set. Database operations will fail.'
    );
  }

  return {
    isConnected: isConfigured,
    provider: 'postgresql',
  };
}

export * from './types';
