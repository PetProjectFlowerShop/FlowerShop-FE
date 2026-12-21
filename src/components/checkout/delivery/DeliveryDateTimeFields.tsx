import { MenuItem, Stack, TextField, Typography } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { Controller } from 'react-hook-form';
import type { ReactNode } from 'react';
import dayjs from 'dayjs';

import CalendarTodayOutlinedIcon from '@mui/icons-material/CalendarTodayOutlined';

import { deliveryTimeSlots } from '@/schemas/checkoutSchema';
import type { CheckoutFormInput } from '@/schemas/checkoutSchema';

export const DeliveryDateTimeFields = () => {
  return (
    <Stack direction={{ xs: 'column', tablet: 'row' }} alignItems="flex-start" spacing={5}>
      <Controller<CheckoutFormInput, 'delivery.deliveryDate'>
        name="delivery.deliveryDate"
        render={({ field, fieldState }) => (
          <DatePicker
            label="Order Date"
            value={field.value ? dayjs(field.value) : null}
            onChange={(date) => {
              field.onChange(date?.isValid() ? date.format('YYYY-MM-DD') : '');
            }}
            format="DD.MM.YYYY"
            minDate={dayjs()}
            enableAccessibleFieldDOMStructure={false}
            slots={{
              textField: TextField,
              openPickerIcon: CalendarTodayOutlinedIcon,
            }}
            slotProps={{
              textField: {
                placeholder: 'Select date',
                required: true,
                fullWidth: true,
                error: !!fieldState.error,
                helperText: fieldState.error?.message,
                onBlur: field.onBlur,
              },
              openPickerButton: {
                sx: {
                  marginRight: '6px',
                },
              },
              day: {
                sx: {
                  fontSize: '14px !important',
                },
              },
              calendarHeader: {
                sx: {
                  '& .MuiPickersCalendarHeader-label': {
                    fontSize: '16px',
                  },
                },
              },
            }}
          />
        )}
      />
      <Controller<CheckoutFormInput, 'delivery.deliveryTimeSlot'>
        name="delivery.deliveryTimeSlot"
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            select
            label="Order Time"
            required
            fullWidth
            error={!!fieldState.error}
            helperText={fieldState.error?.message}
            sx={{
              paddingTop: '5px',
              '& .MuiOutlinedInput-root': {
                height: '52px',
              },
              '& .MuiOutlinedInput-notchedOutline legend': {
                display: 'none',
              },
              '& .MuiInputLabel-outlined': {
                transform: 'translate(0, -5px)',
              },
              '& .MuiSelect-select': {
                padding: '12px 16px 16px 16px',
              },
            }}
            slotProps={{
              select: {
                displayEmpty: true,
                renderValue: (selected): ReactNode => {
                  if (typeof selected !== 'string' || !selected) {
                    return (
                      <Typography component="span" variant="caption" color="divider">
                        Select time
                      </Typography>
                    );
                  }

                  return selected;
                },
              },
            }}
          >
            {deliveryTimeSlots
              .filter((time) => time !== 'Select time')
              .map((time) => (
                <MenuItem key={time} value={time}>
                  {time}
                </MenuItem>
              ))}
          </TextField>
        )}
      />
    </Stack>
  );
};
