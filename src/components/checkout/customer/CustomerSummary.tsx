import { ButtonText } from '@/components/common/ButtonText';
import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import ModeEditOutlinedIcon from '@mui/icons-material/ModeEditOutlined';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { useFormContext, useWatch } from 'react-hook-form';
import { StepHeader } from '../StepHeader';

type CustomerSummaryProps = {
  onEdit: () => void;
};

export const CustomerSummary = ({ onEdit }: CustomerSummaryProps) => {
  const { control } = useFormContext<CheckoutFormInput>();
  const customer = useWatch({ control, name: 'customer' });
  const recipient = useWatch({ control, name: 'recipient' });
  const greetingCard = useWatch({ control, name: 'greetingCard' });
  const details = [
    { label: 'Full name:', value: customer.name },
    { label: 'Your phone:', value: customer.phone },
    { label: 'Email:', value: customer.email },
    ...(recipient.isAnotherRecipient
      ? [
          { label: 'Recipient name:', value: recipient.name },
          { label: 'Recipient phone:', value: recipient.phone },
        ]
      : []),
    ...(greetingCard.enabled ? [{ label: 'Your greeting card:', value: greetingCard.text }] : []),
  ];
  return (
    <Box display="flex" flexDirection="column" gap={6} width="100%">
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <StepHeader number={1} status="completed" title="Customer Details" />
        <ButtonText onClick={onEdit} startIcon={<ModeEditOutlinedIcon color="action" />}>
          Edit
        </ButtonText>
      </Stack>
      <Stack spacing={2}>
        {details.map(({ label, value }) => (
          <Grid container key={label}>
            <Grid size={6}>
              <Typography>{label}</Typography>
            </Grid>
            <Grid size={6}>
              <Typography>{value}</Typography>
            </Grid>
          </Grid>
        ))}
      </Stack>
    </Box>
  );
};
