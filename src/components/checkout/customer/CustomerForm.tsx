import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import { Box, Button, Chip, FormControl, Stack, Typography } from '@mui/material';
import {
  CheckboxElement,
  Controller,
  TextFieldElement,
  useFormContext,
  useWatch,
} from 'react-hook-form-mui';
import { StepHeader } from '../StepHeader';

type CustomerFormProps = {
  onNext: () => Promise<void>;
};

export const CustomerForm = ({ onNext }: CustomerFormProps) => {
  const { control } = useFormContext<CheckoutFormInput>();
  const isAnotherRecipient = useWatch({
    control,
    name: 'recipient.isAnotherRecipient',
  });
  const isGreetingCard = useWatch({
    control,
    name: 'greetingCard.enabled',
  });
  return (
    <Box display="flex" flexDirection="column" gap={6} width="100%">
      <StepHeader number={1} title="Customer Details" status="active" />
      <Controller
        name="recipient.isAnotherRecipient"
        control={control}
        render={({ field }) => (
          <FormControl sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <Typography component="div" id="recipient-label">
              Recipient *
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }} role="group" aria-labelledby="recipient-label">
              {[
                { label: 'Me', value: false },
                { label: 'Another person', value: true },
              ].map((option) => (
                <Chip
                  key={option.label}
                  label={option.label}
                  clickable
                  variant={field.value === option.value ? 'filled' : 'outlined'}
                  onClick={() => field.onChange(option.value)}
                />
              ))}
            </Box>
          </FormControl>
        )}
      />
      <Stack spacing={5}>
        <TextFieldElement
          name="customer.name"
          label="Full name"
          placeholder="Enter your full name"
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          required
          fullWidth
        />
        <TextFieldElement
          name="customer.email"
          label="Email"
          placeholder="Enter your email"
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          type="email"
          required
          fullWidth
        />
        <TextFieldElement
          name="customer.phone"
          label="Your phone"
          placeholder="+380..."
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          required
          fullWidth
        />
        <CheckboxElement
          name="customer.dontCall"
          label="Don't call me to confirm the order"
          labelProps={{
            sx: {
              gap: 0,
            },
          }}
        />
        {isAnotherRecipient && (
          <>
            <TextFieldElement
              name="recipient.name"
              label="Recipient's Name"
              placeholder="Enter recipient's name"
              sx={{
                '& .MuiInputLabel-root': {
                  typography: 'body',
                },
              }}
              required
              fullWidth
            />
            <TextFieldElement
              name="recipient.phone"
              label="Recipient's Phone"
              placeholder="Enter recipient's phone"
              sx={{
                '& .MuiInputLabel-root': {
                  typography: 'body',
                },
              }}
              required
              fullWidth
            />
          </>
        )}
      </Stack>
      <CheckboxElement
        name="greetingCard.enabled"
        label="Add a free greeting card with a personal message"
        labelProps={{
          sx: {
            gap: 0,
          },
        }}
      />
      {isGreetingCard && (
        <TextFieldElement
          name="greetingCard.text"
          placeholder="Write your personal message..."
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          label="Your greeting card"
          helperText="Up to 300 characters"
          slotProps={{
            formHelperText: {
              sx: {
                ml: 4,
              },
            },
          }}
          multiline
          fullWidth
        />
      )}

      <Button
        type="button"
        onClick={onNext}
        variant="contained"
        color="secondary"
        sx={{ marginTop: 3, maxWidth: { tablet: '300px' } }}
      >
        Go to delivery
      </Button>
    </Box>
  );
};
