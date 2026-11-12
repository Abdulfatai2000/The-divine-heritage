import { describe, it, expect } from 'vitest';
import { enquirySchema, newsletterSchema, checkoutSchema } from '@/lib/validations';

describe('Validation Schemas', () => {
  it('validates correct enquiry submissions', () => {
    const validEnquiry = {
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'Keynote Invitation',
      type: 'SPEAKING_INVITATION',
      message: 'We would be honored to host Mr Emmanuel for our conference.',
    };
    const result = enquirySchema.safeParse(validEnquiry);
    expect(result.success).toBe(true);
  });

  it('rejects enquiry with invalid email or too short message', () => {
    const invalidEnquiry = {
      name: 'J',
      email: 'invalid-email',
      subject: 'Hi',
      type: 'GENERAL',
      message: 'short',
    };
    const result = enquirySchema.safeParse(invalidEnquiry);
    expect(result.success).toBe(false);
  });

  it('validates newsletter email', () => {
    expect(newsletterSchema.safeParse({ email: 'reader@domain.com' }).success).toBe(true);
    expect(newsletterSchema.safeParse({ email: 'not-an-email' }).success).toBe(false);
  });

  it('validates checkout schema and requires non-empty items', () => {
    const validCheckout = {
      email: 'customer@domain.com',
      firstName: 'Jane',
      lastName: 'Smith',
      items: [{ variantId: 'v1', quantity: 1 }],
    };
    expect(checkoutSchema.safeParse(validCheckout).success).toBe(true);

    const emptyCartCheckout = {
      ...validCheckout,
      items: [],
    };
    expect(checkoutSchema.safeParse(emptyCartCheckout).success).toBe(false);
  });
});

