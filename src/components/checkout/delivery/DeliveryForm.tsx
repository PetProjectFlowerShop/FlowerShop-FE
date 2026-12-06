import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import { Box, Button, Chip, FormControl, Grid, Stack, Typography } from '@mui/material';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { TextFieldElement } from 'react-hook-form-mui';
import { StepHeader } from '../StepHeader';

type DeliveryFormProps = {
  onNext: () => Promise<void>;
};

export const DeliveryForm = ({ onNext }: DeliveryFormProps) => {
  const { control, setValue } = useFormContext<CheckoutFormInput>();
  const typeDelivery = useWatch({ control, name: 'delivery.type' });
  return (
    <Box display="flex" flexDirection="column" gap={6} width="100%">
      <StepHeader number={2} title="Delivery" status="active" />
      <Controller
        name="delivery.type"
        control={control}
        render={({ field }) => (
          <FormControl sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography component="div">How to deliver *</Typography>
            <Box sx={{ display: 'flex', gap: 1 }} role="group" aria-labelledby="deliveryType-label">
              {[
                { label: 'Courier', value: 'COURIER' },
                { label: 'Pickup', value: 'PICKUP' },
              ].map((option) => (
                <Chip
                  key={option.label}
                  label={option.label}
                  clickable
                  variant={field.value === option.value ? 'filled' : 'outlined'}
                  onClick={() => {
                    field.onChange(option.value);

                    if (option.value === 'PICKUP') {
                      setValue('delivery.pickupStoreAddress', '12 Kvitkova St., Kyiv', {
                        shouldValidate: true,
                      });
                    } else {
                      setValue('delivery.pickupStoreAddress', null, {
                        shouldValidate: true,
                      });
                    }
                  }}
                />
              ))}
            </Box>
          </FormControl>
        )}
      />
      <Stack spacing={5}>
        {typeDelivery === 'COURIER' ? (
          <>
            <TextFieldElement
              name="delivery.city"
              label="City"
              placeholder="Enter city"
              sx={{
                '& .MuiInputLabel-root': {
                  typography: 'body',
                },
              }}
              required
              fullWidth
            />
            <TextFieldElement
              name="delivery.street"
              label="Street"
              placeholder="Enter street"
              sx={{
                '& .MuiInputLabel-root': {
                  typography: 'body',
                },
              }}
              required
              fullWidth
            />
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, tablet: 4 }}>
                <TextFieldElement
                  name="delivery.buildingNumber"
                  label="Building"
                  placeholder="Building №"
                  sx={{
                    '& .MuiInputLabel-root': {
                      typography: 'body',
                    },
                  }}
                  required
                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, tablet: 4 }}>
                <TextFieldElement
                  name="delivery.entranceNumber"
                  label="Entrance"
                  placeholder="Entr. № (optional)"
                  sx={{
                    '& .MuiInputLabel-root': {
                      typography: 'body',
                    },
                  }}

                  fullWidth
                />
              </Grid>
              <Grid size={{ xs: 12, tablet: 4 }}>
                <TextFieldElement
                  name="delivery.apartmentNumber"
                  label="Apartment"
                  placeholder="Apt. № (optional)"
                  sx={{
                    '& .MuiInputLabel-root': {
                      typography: 'body',
                    },
                  }}

                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        ) : (
          <Box>Our Store</Box>
        )}

        <Stack direction={{ xs: 'column', tablet: 'row' }} spacing={5}>
          <TextFieldElement
            name="delivery.deliveryDate"
            label="Order Date"
            placeholder="Select date"
            sx={{
              '& .MuiInputLabel-root': {
                typography: 'body',
              },
            }}
            required
            fullWidth
          />

          <TextFieldElement
            name="delivery.deliveryTimeSlot"
            label="Order Time"
            placeholder="Select time"
            sx={{
              '& .MuiInputLabel-root': {
                typography: 'body',
              },
            }}
            required
            fullWidth
          />
        </Stack>

        <TextFieldElement
          name="delivery.deliveryComment"
          placeholder="Entry code, floor, or other details..."
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          label="Order Comment"
          multiline
          fullWidth
        />
      </Stack>

      <Button
        type="button"
        onClick={onNext}
        variant="contained"
        color="secondary"
        sx={{ marginTop: 3, maxWidth: { tablet: '300px' } }}
      >
        Go to payment
      </Button>
    </Box>
  );
};
