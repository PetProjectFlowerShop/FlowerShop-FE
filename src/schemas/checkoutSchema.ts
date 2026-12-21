import { z } from 'zod';

const recipientSchema = z
  .object({
    isAnotherRecipient: z.boolean(),
    name: z.string().nullable(),
    phone: z.string().nullable(),
  })
  .superRefine((data, ctx) => {
    if (!data.isAnotherRecipient) return;

    if (!data.name?.trim()) {
      ctx.addIssue({
        code: 'custom',
        path: ['name'],
        message: 'Recipient name is required',
      });
    }

    if (!data.phone?.trim()) {
      ctx.addIssue({
        code: 'custom',
        path: ['phone'],
        message: 'Recipient phone is required',
      });
    }
  });

export const deliveryTimeSlots = [
  'Select time',
  '9:00-11:00',
  '11:00-13:00',
  '14:00-16:00',
  '16:00-18:00',
  '18:00-20:00',
] as const;

const courierDeliverySchema = z.object({
  type: z.literal('COURIER'),
  city: z
    .string()
    .trim()
    .min(1, 'City is required')
    .regex(/^[\p{L}\p{M}\s'-’]+$/u, 'Enter a valid city name'),
  cityRef: z.string().min(1, 'Please select a city from the suggestions'),
  street: z
    .string()
    .trim()
    .min(1, 'Street is required')
    .regex(/^[\p{L}\p{M}\p{N}\s'’\-./]+$/u, 'Enter a valid street name'),
  streetRef: z.string().min(1, 'Please select a street from the suggestions'),
  buildingNumber: z
    .string()
    .trim()
    .min(1, 'Enter building number')
    .regex(/^(?=.*\d)[\p{L}\p{N}\s/-]+$/u, 'Enter a valid building number'),
  entranceNumber: z
    .string()
    .trim()
    .max(20, 'Maximum 20 characters allowed')
    .refine(
      (value) => !value || /^(?=.*\d)[\p{L}\p{N}\s/-]+$/u.test(value),
      'Enter a valid entrance number'
    ),
  apartmentNumber: z
    .string()
    .trim()
    .max(20, 'Maximum 20 characters allowed')
    .refine(
      (value) => !value || /^(?=.*\d)[\p{L}\p{N}\s/-]+$/u.test(value),
      'Enter a valid apartment number'
    ),

  pickupStoreAddress: z.null(),

  deliveryDate: z.string().min(1, 'Delivery date is required'),
  deliveryTimeSlot: z.enum(deliveryTimeSlots).refine((value) => value !== 'Select time', {
    message: 'Select an order time',
  }),
  deliveryComment: z.string().trim().max(300, 'Maximum 300 characters allowed'),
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
  deliveryTimeSlot: z.enum(deliveryTimeSlots).refine((value) => value !== 'Select time', {
    message: 'Select an order time',
  }),
  deliveryComment: z.string().trim().max(300, 'Maximum 300 characters allowed'),
});

const deliverySchema = z.discriminatedUnion('type', [courierDeliverySchema, pickupDeliverySchema]);

export const checkoutFormSchema = z.object({
  customer: z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.email('Invalid email'),
    phone: z.string().min(1, 'Phone is required'),
    dontCall: z.boolean(),
  }),
  recipient: recipientSchema,

  greetingCard: z
    .object({
      enabled: z.boolean(),
      text: z.string().nullable(),
    })
    .refine(({ enabled, text }) => !enabled || (text?.length ?? 0) <= 300, {
      path: ['text'],
      message: 'Maximum 300 characters',
    }),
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
