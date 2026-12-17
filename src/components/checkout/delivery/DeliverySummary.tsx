import { Fragment } from 'react';
import { ButtonText } from '@/components/common/ButtonText';
import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import ModeEditOutlinedIcon from '@mui/icons-material/ModeEditOutlined';
import { Box, Stack, Typography } from '@mui/material';
import { useFormContext, useWatch } from 'react-hook-form';
import { StepHeader } from '../StepHeader';
import dayjs from 'dayjs';

type DeliverySummaryProps = {
  onEdit: () => void;
};

export const DeliverySummary = ({ onEdit }: DeliverySummaryProps) => {
  const { control } = useFormContext<CheckoutFormInput>();
  const delivery = useWatch({ control, name: 'delivery' });
  const details = [
    ...(delivery.type === 'COURIER'
      ? [
          { label: 'City', value: delivery.city },
          { label: 'Street', value: delivery.street },
          { label: 'Building', value: delivery.buildingNumber },
          { label: 'Entrance', value: delivery.entranceNumber || '—' },
          { label: 'Apartment', value: delivery.apartmentNumber || '—' },
        ]
      : [
          { label: 'Pickup', value: 'Our Store' },
          { label: 'Store address', value: delivery.pickupStoreAddress || '—' },
        ]),
    {
      label: 'Order date',
      value: delivery.deliveryDate ? dayjs(delivery.deliveryDate).format('DD-MM-YYYY') : '',
    },
    { label: 'Order time', value: delivery.deliveryTimeSlot || '—' },
    { label: 'Order comment', value: delivery.deliveryComment || '—' },
  ];

  return (
    <Stack spacing={6} width="100%">
      <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={2}>
        <StepHeader number={2} status="completed" title="Delivery" />
        <ButtonText onClick={onEdit} startIcon={<ModeEditOutlinedIcon color="action" />}>
          Edit
        </ButtonText>
      </Stack>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: 'max-content 1fr',
          columnGap: 2,
          rowGap: 5,
        }}
      >
        {details.map(({ label, value }) => (
          <Fragment key={label}>
            <Typography variant="body" sx={{ color: 'text.secondary' }}>
              {label}:
            </Typography>

            <Typography variant="body" sx={{ overflowWrap: 'anywhere' }}>
              {value?.trim() || '-'}
            </Typography>
          </Fragment>
        ))}
      </Box>
    </Stack>
  );
};
