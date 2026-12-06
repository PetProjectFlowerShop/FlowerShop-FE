import type { StepStatus } from '@/types/checkout';
import { CustomerForm } from './CustomerForm';
import { CustomerSummary } from './CustomerSummary';
import { StepContainer } from '../StepContainer';

type CustomerStepProps = {
  status: StepStatus;
  onNext: () => Promise<void>;
  onEdit: () => void;
};

export const CustomerStep = ({ status, onNext, onEdit }: CustomerStepProps) => {
  if (status === 'completed') {
    return (
      <StepContainer>
        <CustomerSummary onEdit={onEdit} />
      </StepContainer>
    );
  }
  return (
    <StepContainer active>
      <CustomerForm onNext={onNext} />
    </StepContainer>
  );
};
