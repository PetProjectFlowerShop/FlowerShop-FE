import type { CheckoutFormOutput } from '@/schemas/checkoutSchema';

export type StepStatus = 'completed' | 'active' | 'upcoming';

export type OrderDelivery = Omit<CheckoutFormOutput['delivery'], 'cityRef' | 'streetRef'>;
