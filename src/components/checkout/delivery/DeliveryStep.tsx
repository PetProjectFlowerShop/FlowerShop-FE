import type { StepStatus } from '@/types/checkout';
import { StepHeader } from '../StepHeader';
import { StepContainer } from '../StepContainer';
import { DeliveryForm } from './DeliveryForm';
import { DeliverySummary } from './DeliverySummary';

type DeliveryStepProps = {
  status: StepStatus;
  onNext: () => Promise<void>;
  onEdit: () => void;
};

export const DeliveryStep = ({ status, onNext, onEdit }: DeliveryStepProps) => {
  if (status === 'upcoming') {
    return (
      <StepContainer>
        <StepHeader number={2} title="Delivery" status="upcoming" />
      </StepContainer>
    );
  }
  if (status === 'completed') {
    return (
      <StepContainer>
        <DeliverySummary onEdit={onEdit} />
      </StepContainer>
    );
  }
  return (
    <StepContainer active>
      <DeliveryForm onNext={onNext} />
    </StepContainer>
  );
};
