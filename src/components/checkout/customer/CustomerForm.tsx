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

const MAX_GREETING_LENGTH = 300;
const MAX_PHONE_LENGTH = 16;

const sanitizeName = (value: string) => value.replace(/[^\p{L}\s'-]/gu, '');

const sanitizePhone = (value: string) => {
  const cleaned = value.replace(/[^\d+]/g, '');
  const hasLeadingPlus = cleaned.startsWith('+');
  const digitsOnly = cleaned.replace(/\+/g, '');
  return (
    (hasLeadingPlus ? '+' : '') +
    digitsOnly.slice(0, hasLeadingPlus ? MAX_PHONE_LENGTH - 1 : MAX_PHONE_LENGTH)
  );
};

type CustomerFormProps = {
  onNext: () => Promise<void>;
};

export const CustomerForm = ({ onNext }: CustomerFormProps) => {
  const { control, setValue } = useFormContext<CheckoutFormInput>();

  const isAnotherRecipient = useWatch({
    control,
    name: 'recipient.isAnotherRecipient',
  });
  const isGreetingCard = useWatch({
    control,
    name: 'greetingCard.enabled',
  });
  const greetingCardText = useWatch({
    control,
    name: 'greetingCard.text',
  });

  const greetingCardLength = greetingCardText?.length ?? 0;
  const isGreetingLimitReached = greetingCardLength >= MAX_GREETING_LENGTH;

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
                  sx={{
                    py: { xs: '10px', tablet: '8px' },
                    px: '10px',
                    height: 'auto',
                  }}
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
          onChange={(e) => {
            setValue('customer.name', sanitizeName(e.target.value), {
              shouldValidate: false,
            });
          }}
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
          onChange={(e) => {
            setValue('customer.phone', sanitizePhone(e.target.value), {
              shouldValidate: false,
            });
          }}
          slotProps={{
            htmlInput: {
              maxLength: MAX_PHONE_LENGTH,
              inputMode: 'tel',
            },
          }}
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
              onChange={(e) => {
                setValue('recipient.name', sanitizeName(e.target.value), {
                  shouldValidate: false,
                });
              }}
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
              onChange={(e) => {
                setValue('recipient.phone', sanitizePhone(e.target.value), {
                  shouldValidate: false,
                });
              }}
              slotProps={{
                htmlInput: {
                  maxLength: MAX_PHONE_LENGTH,
                  inputMode: 'tel',
                },
              }}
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
          onChange={(e) => {
            setValue('greetingCard.text', e.target.value.slice(0, MAX_GREETING_LENGTH), {
              shouldValidate: false,
            });
          }}
          sx={{
            '& .MuiInputLabel-root': {
              typography: 'body',
            },
          }}
          label="Your greeting card"
          helperText={
            <Box
              component="span"
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              <span>
                {isGreetingLimitReached
                  ? 'Character limit reached'
                  : `Up to ${MAX_GREETING_LENGTH} characters`}
              </span>
              <Typography
                component="span"
                variant="caption"
                color={isGreetingLimitReached ? 'error.main' : 'text.secondary'}
              >
                {greetingCardLength}/{MAX_GREETING_LENGTH}
              </Typography>
            </Box>
          }
          slotProps={{
            htmlInput: {
              maxLength: MAX_GREETING_LENGTH,
            },
            formHelperText: {
              sx: {
                ml: 4,
                mr: 0,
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
