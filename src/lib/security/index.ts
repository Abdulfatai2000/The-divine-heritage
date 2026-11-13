import crypto from 'crypto';

export * from './passwords';

/**
 * Generates a cryptographically secure random token (e.g. for session tokens or download entitlements)
 */
export function generateSecureToken(byteLength: number = 32): string {
  return crypto.randomBytes(byteLength).toString('hex');
}

/**
 * Compares two strings in constant time to prevent timing attacks
 */
export function safeCompare(a: string, b: string): boolean {
  if (typeof a !== 'string' || typeof b !== 'string') {
    return false;
  }
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) {
    return false;
  }
  return crypto.timingSafeEqual(bufA, bufB);
}

/**
 * Hashes a string using SHA256 with an optional salt
 */
export function hashString(value: string, salt: string = ''): string {
  return crypto
    .createHash('sha256')
    .update(value + salt)
    .digest('hex');
}
