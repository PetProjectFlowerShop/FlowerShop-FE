import { CHECKOUT_STEPS, type CheckoutStep } from '@/config/checkoutSteps';
import {
  checkoutFormSchema,
  type CheckoutFormInput,
  type CheckoutFormOutput,
} from '@/schemas/checkoutSchema';
import type { StepStatus } from '@/types/checkout';
import { zodResolver } from '@hookform/resolvers/zod';
import { Box, Button } from '@mui/material';
import { useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { CustomerStep } from './customer/CustomerStep';
import { DeliveryStep } from './delivery/DeliveryStep';
import { PaymentStep } from './payment/PaymentStep';
import { CheckoutProductList } from './products/CheckoutProductList';

export const CheckoutFlow = () => {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>(CHECKOUT_STEPS.CUSTOMER);
  const methods = useForm<CheckoutFormInput, unknown, CheckoutFormOutput>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      customer: {
        name: '',
        email: '',
        phone: '',
        dontCall: false,
      },
      recipient: {
        isAnotherRecipient: false,
        name: null,
        phone: null,
      },
      greetingCard: {
        enabled: false,
        text: null,
      },
      promoCode: null,
      delivery: {
        type: 'COURIER',
        city: '',
        street: '',
        buildingNumber: '',
        entranceNumber: '',
        apartmentNumber: '',
        pickupStoreAddress: null,
        deliveryDate: '',
        deliveryTimeSlot: '',
        deliveryComment: '',
      },
      paymentMethod: '',
    },
  });

  const steps = Object.values(CHECKOUT_STEPS);

  const getStepStatus = (step: CheckoutStep): StepStatus => {
    const currentIndex = steps.indexOf(currentStep);
    const stepIndex = steps.indexOf(step);

    if (stepIndex < currentIndex) return 'completed';
    if (stepIndex === currentIndex) return 'active';

    return 'upcoming';
  };

  const handleNext = async () => {
    if (currentStep === CHECKOUT_STEPS.PAYMENT) return;

    const fields = {
      [CHECKOUT_STEPS.CUSTOMER]: ['customer', 'recipient', 'greetingCard'],
      [CHECKOUT_STEPS.DELIVERY]: ['delivery'],
    } as const;

    const isValid = await methods.trigger(fields[currentStep]);

    if (!isValid) return;

    const nextStep = steps[steps.indexOf(currentStep) + 1];

    if (nextStep) setCurrentStep(nextStep);
  };

  const handleEdit = (step: CheckoutStep) => {
    setCurrentStep(step);
  };

  const onSubmit = (data: CheckoutFormOutput) => {
    console.log(data);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={methods.handleSubmit(onSubmit)}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              desktop: 'minmax(0, 1fr) minmax(0, 1fr)',
            },
            gap: {
              xs: 10,
              desktop: 6,
            },
          }}
        >
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 5, tablet: 8 } }}>
            <CustomerStep
              status={getStepStatus(CHECKOUT_STEPS.CUSTOMER)}
              onNext={handleNext}
              onEdit={() => handleEdit(CHECKOUT_STEPS.CUSTOMER)}
            />

            <DeliveryStep
              status={getStepStatus(CHECKOUT_STEPS.DELIVERY)}
              onNext={handleNext}
              onEdit={() => handleEdit(CHECKOUT_STEPS.DELIVERY)}
            />

            <PaymentStep status={getStepStatus(CHECKOUT_STEPS.PAYMENT)} />
          </Box>
          <CheckoutProductList />
        </Box>
        <Button type="submit">Place order</Button>
      </form>
    </FormProvider>
  );
};
