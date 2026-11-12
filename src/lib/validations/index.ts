import { z } from 'zod';

export const enquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Please provide a valid email address'),
  subject: z.string().min(3, 'Subject must be at least 3 characters').max(200),
  type: z.enum([
    'GENERAL',
    'SPEAKING_INVITATION',
    'BOOK_ORDER',
    'PROGRAMME_INQUIRY',
  ]),
  message: z.string().min(10, 'Message must be at least 10 characters').max(5000),
});

export const newsletterSchema = z.object({
  email: z.string().email('Please provide a valid email address'),
});

export const checkoutItemSchema = z.object({
  variantId: z.string().min(1, 'Variant ID is required'),
  quantity: z.number().int().positive('Quantity must be greater than 0'),
});

export const checkoutSchema = z.object({
  email: z.string().email('Valid email is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  phone: z.string().optional(),
  items: z.array(checkoutItemSchema).min(1, 'Cart cannot be empty'),
  discountCode: z.string().optional(),
  shippingAddress: z
    .object({
      addressLine1: z.string().min(3, 'Address line 1 is required'),
      addressLine2: z.string().optional(),
      city: z.string().min(2, 'City is required'),
      state: z.string().min(2, 'State is required'),
      country: z.string().default('Nigeria'),
      postalCode: z.string().optional(),
    })
    .optional(),
});

export const adminLoginSchema = z.object({
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
});
