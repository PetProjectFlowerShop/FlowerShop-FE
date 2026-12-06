import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import {
  Box,
  FormControl,
  FormControlLabel,
  FormHelperText,
  Radio,
  RadioGroup,
  Stack,
  Typography,
} from '@mui/material';
import { Controller, useFormContext } from 'react-hook-form';
import { StepHeader } from '../StepHeader';

import AppleIcon from '@mui/icons-material/Apple';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import GooglePayIcon from '@/assets/icons/google.svg';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';

const paymentOptions = [
  {
    value: 'GOOGLE_PAY',
    title: 'Google Pay',
    description: 'Fast and secure one-click payment',
    logo: () => (
      <Box
        component="img"
        src={GooglePayIcon}
        alt="Google Pay"
        sx={{ width: 24, height: 24, objectFit: 'contain' }}
      />
    ),
  },
  {
    value: 'APPLE_PAY',
    title: 'Apple Pay',
    description: 'Pay easily with Touch ID or Face ID',
    logo: () => <AppleIcon sx={{ fontSize: 24, color: 'text.primary' }} />,
  },
  {
    value: 'CASH',
    title: 'Cash',
    description: 'Pay with cash upon receiving',
    logo: () => <AttachMoneyIcon sx={{ fontSize: 24, color: 'text.primary' }} />,
  },
  {
    value: 'CARD',
    title: 'Card',
    description: 'Secure payment via Visa or Mastercard',
    logo: () => <CreditCardIcon sx={{ fontSize: 24, color: 'text.primary' }} />,
  },
] as const;

export const PaymentForm = () => {
  const { control } = useFormContext<CheckoutFormInput>();
  return (
    <Box display="flex" flexDirection="column" gap={6} width="100%">
      <StepHeader number={3} title="Payment" status="active" />
      <Controller
        name="paymentMethod"
        control={control}
        render={({ field, fieldState: { error } }) => (
          <FormControl error={!!error} fullWidth>
            <RadioGroup
              sx={{ display: 'flex', flexDirection: 'column', gap: 6 }}
              name={field.name}
              value={field.value}
              onChange={field.onChange}
            >
              {paymentOptions.map((option) => {
                return (
                  <FormControlLabel
                    key={option.value}
                    value={option.value}
                    control={<Radio />}
                    sx={{
                      m: 0,

                      width: '100%',
                      alignItems: 'center',
                      gap: 0,
                      '& .MuiFormControlLabel-label': {
                        width: '100%',
                      },
                    }}
                    label={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        {option.logo()}

                        <Stack spacing={0.5}>
                          <Typography variant="body">{option.title}</Typography>

                          <Typography variant="caption" color="text.secondary">
                            {option.description}
                          </Typography>
                        </Stack>
                      </Stack>
                    }
                  />
                );
              })}
            </RadioGroup>

            {error && <FormHelperText>{error.message}</FormHelperText>}
          </FormControl>
        )}
      />
    </Box>
  );
};
