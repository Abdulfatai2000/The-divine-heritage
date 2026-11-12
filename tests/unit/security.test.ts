import { describe, it, expect } from 'vitest';
import { safeCompare, generateSecureToken } from '@/lib/security';
import { verifyPaystackWebhookSignature } from '@/lib/payments';

describe('Security Utilities', () => {
  it('generates secure random hex tokens of requested byte length', () => {
    const token = generateSecureToken(16);
    expect(token).toHaveLength(32); // 16 bytes = 32 hex chars
  });

  it('performs constant-time string equality comparison', () => {
    expect(safeCompare('secret_token_123', 'secret_token_123')).toBe(true);
    expect(safeCompare('secret_token_123', 'wrong_token_456')).toBe(false);
    expect(safeCompare('short', 'longer_string')).toBe(false);
  });

  it('rejects webhook verification when secret or signature is missing', () => {
    expect(verifyPaystackWebhookSignature('{"event":"charge.success"}', null)).toBe(false);
  });
});

