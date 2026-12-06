import type { StepStatus } from '@/types/checkout';
import { StepHeader } from '../StepHeader';
import { StepContainer } from '../StepContainer';
import { PaymentForm } from './PaymentForm';

type PaymentStepProps = {
  status: StepStatus;
};

export const PaymentStep = ({ status }: PaymentStepProps) => {
  if (status === 'upcoming') {
    return (
      <StepContainer>
        <StepHeader number={3} title="Payment" status="upcoming" />
      </StepContainer>
    );
  }

  return (
    <StepContainer active>
      <PaymentForm />
    </StepContainer>
  );
};
