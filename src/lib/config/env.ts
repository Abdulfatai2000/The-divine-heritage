import { z } from 'zod';

/**
 * Environment configuration schema.
 * Enforces type safety and documents required vs optional environment variables.
 */
const envSchema = z.object({
  // Runtime environment
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  // Application canonical URL
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),

  // Database Connection (PostgreSQL - Pending Provider Confirmation)
  DATABASE_URL: z.string().optional(),
  DATABASE_POOL_MIN: z.coerce.number().default(2),
  DATABASE_POOL_MAX: z.coerce.number().default(10),

  // Security & Authentication
  AUTH_SECRET: z.string().min(16).optional(),
  AUTH_SESSION_MAX_AGE: z.coerce.number().default(86400),

  // Paystack Integration
  NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY: z.string().optional(),
  PAYSTACK_SECRET_KEY: z.string().optional(),
  PAYSTACK_WEBHOOK_SECRET: z.string().optional(),

  // Brevo Transactional & Newsletter Integration
  BREVO_API_KEY: z.string().optional(),
  BREVO_SENDER_EMAIL: z.string().email().optional(),
  BREVO_SENDER_NAME: z.string().default('The Divine Heritage'),
  BREVO_NEWSLETTER_LIST_ID: z.coerce.number().optional(),

  // Digital Asset Storage / CDN
  STORAGE_PROVIDER: z.string().default('s3-compatible'),
  STORAGE_BUCKET_NAME: z.string().optional(),
  STORAGE_ENDPOINT: z.string().optional(),
  STORAGE_ACCESS_KEY_ID: z.string().optional(),
  STORAGE_SECRET_ACCESS_KEY: z.string().optional(),
  DIGITAL_DOWNLOAD_LINK_EXPIRY_SECONDS: z.coerce.number().default(3600),
});

/**
 * Validated environment object
 */
export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  DATABASE_URL: process.env.DATABASE_URL,
  DATABASE_POOL_MIN: process.env.DATABASE_POOL_MIN,
  DATABASE_POOL_MAX: process.env.DATABASE_POOL_MAX,
  AUTH_SECRET: process.env.AUTH_SECRET,
  AUTH_SESSION_MAX_AGE: process.env.AUTH_SESSION_MAX_AGE,
  NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
  PAYSTACK_SECRET_KEY: process.env.PAYSTACK_SECRET_KEY,
  PAYSTACK_WEBHOOK_SECRET: process.env.PAYSTACK_WEBHOOK_SECRET,
  BREVO_API_KEY: process.env.BREVO_API_KEY,
  BREVO_SENDER_EMAIL: process.env.BREVO_SENDER_EMAIL,
  BREVO_SENDER_NAME: process.env.BREVO_SENDER_NAME || 'The Divine Heritage',
  BREVO_NEWSLETTER_LIST_ID: process.env.BREVO_NEWSLETTER_LIST_ID,
  STORAGE_PROVIDER: process.env.STORAGE_PROVIDER || 's3-compatible',
  STORAGE_BUCKET_NAME: process.env.STORAGE_BUCKET_NAME,
  STORAGE_ENDPOINT: process.env.STORAGE_ENDPOINT,
  STORAGE_ACCESS_KEY_ID: process.env.STORAGE_ACCESS_KEY_ID,
  STORAGE_SECRET_ACCESS_KEY: process.env.STORAGE_SECRET_ACCESS_KEY,
  DIGITAL_DOWNLOAD_LINK_EXPIRY_SECONDS: process.env.DIGITAL_DOWNLOAD_LINK_EXPIRY_SECONDS || 3600,
});
