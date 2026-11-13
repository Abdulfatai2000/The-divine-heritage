import { hash, verify } from '@node-rs/argon2';
import crypto from 'crypto';

/**
 * Argon2id password hashing options configured for high security and serverless efficiency.
 */
const ARGON2_OPTIONS = {
  memoryCost: 65536, // 64 MB
  timeCost: 3,       // 3 iterations
  outputLen: 32,
  parallelism: 1,
};

/**
 * Hash a plaintext password using Argon2id.
 */
export async function hashPassword(password: string): Promise<string> {
  if (!password || typeof password !== 'string') {
    throw new Error('Password must be a non-empty string');
  }
  return hash(password, ARGON2_OPTIONS);
}

/**
 * Verify a plaintext password against an Argon2id hash.
 */
export async function verifyPassword(passwordHash: string, plainText: string): Promise<boolean> {
  if (!passwordHash || !plainText) {
    return false;
  }
  try {
    return await verify(passwordHash, plainText);
  } catch (error) {
    console.error('[Security Warning] Failed to verify password hash:', error);
    return false;
  }
}

/**
 * Hash a high-entropy token (session token or password reset token) with SHA-256.
 * Raw tokens are never stored in the database.
 */
export function hashToken(token: string): string {
  if (!token || typeof token !== 'string') {
    throw new Error('Token must be a non-empty string');
  }
  return crypto.createHash('sha256').update(token).digest('hex');
}

