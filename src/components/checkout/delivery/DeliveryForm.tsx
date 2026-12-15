import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  FormControl,
  Grid,
  Stack,
  Typography,
  TextField,
  MenuItem,
} from '@mui/material';
import { Controller, useFormContext, useWatch } from 'react-hook-form';
import { TextFieldElement } from 'react-hook-form-mui';
import { StepHeader } from '../StepHeader';
import { deliveryTimeSlots } from '@/schemas/checkoutSchema';

type DeliveryFormProps = {
  onNext: () => Promise<void>;
};

const cities = ['Kyiv', 'Lviv', 'Odesa', 'Dnipro'];

const streetsByCity: Record<string, string[]> = {
  Kyiv: ['Khreshchatyk', 'Velyka Vasylkivska'],
  Lviv: ['Svobody Ave', 'Shevchenka'],
  Odesa: ['Deribasivska', 'Shevchenka Ave'],
  Dnipro: ['Dmytra Yavornytskoho Ave', 'Shevchenka'],
};

export const DeliveryForm = ({ onNext }: DeliveryFormProps) => {
  const { control, setValue, watch } = useFormContext<CheckoutFormInput>();
  const typeDelivery = useWatch({ control, name: 'delivery.type' });

  // const city = useWatch({ control, name: 'delivery.city' });
  const city = watch('delivery.city');
  const streets = city ? (streetsByCity[city] ?? []) : [];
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
                  sx={{
                    mr: 5,
                    height: 40,
                    bgcolor: field.value === option.value ? '#dadecd' : 'background.paper',
                  }}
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
            {/* <TextFieldElement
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
            /> */}

            <Controller
              name="delivery.city"
              // control={control}
              render={({ field, fieldState }) => (
                <Autocomplete
                  options={cities}
                  value={field.value || null}
                  onChange={(_, value) => {
                    field.onChange(value ?? '');

                    // Reset the street when the city changes.
                    setValue('delivery.street', '', {
                      shouldValidate: true,
                      shouldDirty: true,
                    });
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="City"
                      placeholder="Select a city"
                      required
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message}
                    />
                  )}
                />
              )}
            />

            <Controller
              name="delivery.street"
              // control={control}
              render={({ field, fieldState }) => (
                <Autocomplete
                  options={streets}
                  value={field.value || null}
                  disabled={!city}
                  onChange={(_, value) => field.onChange(value ?? '')}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      label="Street"
                      placeholder="Select a street"
                      required
                      error={!!fieldState.error}
                      helperText={fieldState.error?.message}
                    />
                  )}
                />
              )}
            />

            <Grid container spacing={5}>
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
                  slotProps={{
                    htmlInput: {
                      maxLength: 20,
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
                  slotProps={{
                    htmlInput: {
                      maxLength: 20,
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
                  slotProps={{
                    htmlInput: {
                      maxLength: 20,
                    },
                  }}
                  fullWidth
                />
              </Grid>
            </Grid>
          </>
        ) : (
          <Box
            sx={{
              m: 0,
              border: '1px solid',
              borderColor: 'primary.dark',
              borderRadius: 5,
              p: 4,
            }}
          >
            <Typography variant="body">
              <Typography component="div" fontWeight={600} mb={3}>
                Our Store
              </Typography>
              <Typography component="div">12 Kvitkova St., Kyiv</Typography>
            </Typography>
          </Box>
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

          {/* <TextFieldElement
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
          /> */}

          <Controller
            name="delivery.deliveryTimeSlot"
            // control={control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                select
                label="Order Time"
                required
                fullWidth
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
              >
                {deliveryTimeSlots.map((time) => (
                  <MenuItem key={time} value={time}>
                    {time}
                  </MenuItem>
                ))}
              </TextField>
            )}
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
          slotProps={{
            htmlInput: {
              maxLength: 300,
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
