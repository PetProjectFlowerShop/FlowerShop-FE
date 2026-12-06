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
