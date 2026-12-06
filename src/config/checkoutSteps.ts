export const CHECKOUT_STEPS = {
  CUSTOMER: 'customer',
  DELIVERY: 'delivery',
  PAYMENT: 'payment',
} as const;

export type CheckoutStep = (typeof CHECKOUT_STEPS)[keyof typeof CHECKOUT_STEPS];
