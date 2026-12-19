import { z } from 'zod';

const FULL_NAME_REGEX = /^(?:[\p{L}'-]*\p{L}[\p{L}'-]*)(?:\s+(?:[\p{L}'-]*\p{L}[\p{L}'-]*))+$/u;

const PHONE_REGEX = /^\+\d{1,15}$/;

const fullNameSchema = z
  .string()
  .trim()
  .min(1, 'Full name is required')
  .regex(FULL_NAME_REGEX, 'Enter at least first and last name using letters only');

const phoneSchema = z
  .string()
  .trim()
  .min(1, 'Phone number is required')
  .max(16, 'Maximum 16 characters including +')
  .regex(PHONE_REGEX, 'Phone must start with + and contain only digits');

const recipientSchema = z
  .object({
    isAnotherRecipient: z.boolean(),
    name: z.string().nullable(),
    phone: z.string().nullable(),
  })
  .superRefine((data, ctx) => {
    if (!data.isAnotherRecipient) return;

    const nameResult = fullNameSchema.safeParse(data.name ?? '');
    if (!nameResult.success) {
      ctx.addIssue({
        code: 'custom',
        path: ['name'],
        message: nameResult.error.issues[0]?.message ?? 'Recipient name is required',
      });
    }

    const phoneResult = phoneSchema.safeParse(data.phone ?? '');
    if (!phoneResult.success) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: phoneResult.error.issues[0]?.message ?? 'Recipient phone is required',
      });
    }
  });

const greetingCardSchema = z
  .object({
    enabled: z.boolean(),
    text: z.string().nullable(),
  })
  .superRefine(({ enabled, text }, ctx) => {
    if (!enabled) return;

    const value = text?.trim() ?? '';

    if (!value) {
      ctx.addIssue({
        code: 'custom',
        path: ['text'],
        message: 'Greeting card message is required',
      });
      return;
    }

    if (value.length > 300) {
      ctx.addIssue({
        code: 'custom',
        path: ['text'],
        message: 'Maximum 300 characters',
      });
    }
  });

const courierDeliverySchema = z.object({
  type: z.literal('COURIER'),
  city: z.string().trim().min(1, 'City is required'),
  street: z.string().trim().min(1, 'Street is required'),
  buildingNumber: z.string().trim().min(1, 'Building number is required'),
  entranceNumber: z.string().nullable(),
  apartmentNumber: z.string().nullable(),

  pickupStoreAddress: z.null(),

  deliveryDate: z.string().min(1, 'Delivery date is required'),
  deliveryTimeSlot: z.string().min(1, 'Delivery time is required'),
  deliveryComment: z.string().nullable(),
});

const pickupDeliverySchema = z.object({
  type: z.literal('PICKUP'),

  city: z.string().nullable(),
  street: z.string().nullable(),
  buildingNumber: z.string().nullable(),
  entranceNumber: z.string().nullable(),
  apartmentNumber: z.string().nullable(),

  pickupStoreAddress: z.string().trim().min(1, 'Pickup store is required'),

  deliveryDate: z.string().min(1, 'Pickup date is required'),
  deliveryTimeSlot: z.string().min(1, 'Pickup time is required'),
  deliveryComment: z.string().nullable(),
});

const deliverySchema = z.discriminatedUnion('type', [courierDeliverySchema, pickupDeliverySchema]);

export const checkoutFormSchema = z.object({
  customer: z.object({
    name: fullNameSchema,
    email: z.string().trim().min(1, 'Email is required').pipe(z.email('Invalid email')),
    phone: phoneSchema,
    dontCall: z.boolean(),
  }),
  recipient: recipientSchema,
  greetingCard: greetingCardSchema,
  promoCode: z.string().nullable(),

  delivery: deliverySchema,

  paymentMethod: z
    .enum(['GOOGLE_PAY', 'APPLE_PAY', 'CASH', 'CARD'])
    .or(z.literal(''))
    .refine((value) => value !== '', {
      message: 'Please select a payment method',
    }),
});

export type CheckoutFormInput = z.input<typeof checkoutFormSchema>;
export type CheckoutFormOutput = z.output<typeof checkoutFormSchema>;
