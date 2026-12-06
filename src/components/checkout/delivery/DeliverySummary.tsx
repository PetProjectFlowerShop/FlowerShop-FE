import { ButtonText } from '@/components/common/ButtonText';
import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import ModeEditOutlinedIcon from '@mui/icons-material/ModeEditOutlined';
import { Box, Grid, Stack, Typography } from '@mui/material';
import { useFormContext, useWatch } from 'react-hook-form';
import { StepHeader } from '../StepHeader';

type DeliverySummaryProps = {
  onEdit: () => void;
};

export const DeliverySummary = ({ onEdit }: DeliverySummaryProps) => {
  const { control } = useFormContext<CheckoutFormInput>();
  const delivery = useWatch({ control, name: 'delivery' });
  const details = [
    ...(delivery.type === 'COURIER'
      ? [
          { label: 'City:', value: delivery.city },
          { label: 'Street:', value: delivery.street },
          { label: 'Building:', value: delivery.buildingNumber },
          { label: 'Entrance:', value: delivery.entranceNumber || '—' },
          { label: 'Apartment:', value: delivery.apartmentNumber || '—' },
        ]
      : [
          { label: 'Pickup:', value: 'Our Store' },
          { label: 'Store address:', value: delivery.pickupStoreAddress || '—' },
        ]),
    { label: 'Order date:', value: delivery.deliveryDate || '—' },
    { label: 'Order time:', value: delivery.deliveryTimeSlot || '—' },
    { label: 'Order comment:', value: delivery.deliveryComment || '—' },
  ];

  return (
    <Box display="flex" flexDirection="column" gap={6} width="100%">
      <Stack direction="row" justifyContent="space-between" alignItems="center">
        <StepHeader number={2} status="completed" title="Delivery" />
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
