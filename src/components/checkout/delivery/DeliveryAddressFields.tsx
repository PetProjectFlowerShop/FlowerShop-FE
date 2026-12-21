import { useState } from 'react';
import { Autocomplete, CircularProgress, TextField } from '@mui/material';
import { Controller, useFormContext, useWatch } from 'react-hook-form';

import type { CheckoutFormInput } from '@/schemas/checkoutSchema';
import type { NovaPoshtaCity, NovaPoshtaStreet } from '@/types/novaPoshta';

import { useDebounce } from '@/hooks/useDebounce';
import { useNovaPoshtaCities } from '@/hooks/useNovaPoshtaCities';
import { useNovaPoshtaStreets } from '@/hooks/useNovaPoshtaStreets';

export const DeliveryAddressFields = () => {
  const { control, setValue, getValues } = useFormContext<CheckoutFormInput>();

  const cityRef = useWatch({
    control,
    name: 'delivery.cityRef',
  });

  const [cityInput, setCityInput] = useState(() => getValues('delivery.city') ?? '');
  const [streetInput, setStreetInput] = useState(() => getValues('delivery.street') ?? '');

  const debouncedCityInput = useDebounce(cityInput);
  const debouncedStreetInput = useDebounce(streetInput);

  const {
    data: cities = [],
    isFetching: isCitiesLoading,
    isError: isCitiesError,
  } = useNovaPoshtaCities(debouncedCityInput);

  const {
    data: streets = [],
    isFetching: isStreetsLoading,
    isError: isStreetsError,
  } = useNovaPoshtaStreets(cityRef, debouncedStreetInput);

  const getCityLabel = (city: NovaPoshtaCity) =>
    `${city.SettlementTypeDescription} ${city.Description}`;

  const getStreetLabel = (street: NovaPoshtaStreet) =>
    `${street.StreetsType} ${street.Description}`;

  const handleCityChange = (city: NovaPoshtaCity | null) => {
    const currentCityRef = getValues('delivery.cityRef');

    if (city?.Ref === currentCityRef) return;

    setValue('delivery.city', city ? getCityLabel(city) : '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue('delivery.cityRef', city?.Ref ?? '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue('delivery.street', '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue('delivery.streetRef', '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setCityInput(city ? getCityLabel(city) : '');
    setStreetInput('');
  };

  const handleStreetChange = (street: NovaPoshtaStreet | null) => {
    setValue('delivery.street', street ? getStreetLabel(street) : '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setValue('delivery.streetRef', street?.Ref ?? '', {
      shouldValidate: true,
      shouldDirty: true,
    });

    setStreetInput(street ? getStreetLabel(street) : '');
  };

  return (
    <>
      <Controller
        name="delivery.city"
        control={control}
        render={({ field, fieldState }) => {
          const selectedCity =
            cities.find((city) => city.Ref === cityRef) ??
            (field.value && cityRef
              ? {
                  Ref: cityRef,
                  Description: field.value,
                  AreaDescription: '',
                  SettlementTypeDescription: '',
                }
              : null);

          return (
            <Autocomplete
              options={cities}
              value={selectedCity}
              inputValue={cityInput}
              getOptionLabel={getCityLabel}
              isOptionEqualToValue={(option, value) => option.Ref === value.Ref}
              filterOptions={(options) => options}
              loading={isCitiesLoading}
              noOptionsText={
                isCitiesError
                  ? 'Could not load cities'
                  : debouncedCityInput.trim().length < 2
                    ? 'Enter at least 2 characters'
                    : 'No cities found'
              }
              onInputChange={(_, value, reason) => {
                if (reason === 'input' || reason === 'clear') {
                  setCityInput(value);

                  if (value !== field.value) {
                    handleCityChange(null);
                    setCityInput(value);
                  }
                }
              }}
              onChange={(_, value) => handleCityChange(value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="City"
                  placeholder="Enter city"
                  required
                  fullWidth
                  error={!!fieldState.error || isCitiesError}
                  helperText={
                    fieldState.error?.message ??
                    (isCitiesError ? 'Could not load cities. Try again.' : '')
                  }
                  onBlur={field.onBlur}
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {isCitiesLoading && <CircularProgress size={18} />}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    },
                  }}
                />
              )}
            />
          );
        }}
      />

      <Controller
        name="delivery.street"
        control={control}
        render={({ field, fieldState }) => {
          const selectedStreet =
            streets.find((street) => street.Ref === getValues('delivery.streetRef')) ??
            (field.value && getValues('delivery.streetRef')
              ? {
                  Ref: getValues('delivery.streetRef'),
                  Description: field.value,
                  StreetsType: '',
                }
              : null);

          return (
            <Autocomplete
              options={streets}
              value={selectedStreet}
              inputValue={streetInput}
              getOptionLabel={getStreetLabel}
              isOptionEqualToValue={(option, value) => option.Ref === value.Ref}
              filterOptions={(options) => options}
              loading={isStreetsLoading}
              disabled={!cityRef}
              noOptionsText={
                isStreetsError
                  ? 'Could not load streets'
                  : !cityRef
                    ? 'Enter a city first'
                    : debouncedStreetInput.trim().length < 2
                      ? 'Enter at least 2 characters'
                      : 'No streets found'
              }
              onInputChange={(_, value, reason) => {
                if (reason === 'input' || reason === 'clear') {
                  setStreetInput(value);

                  if (value !== field.value) {
                    handleStreetChange(null);
                    setStreetInput(value);
                  }
                }
              }}
              onChange={(_, value) => handleStreetChange(value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Street"
                  placeholder="Enter street"
                  required
                  fullWidth
                  error={!!fieldState.error || isStreetsError}
                  helperText={
                    fieldState.error?.message ??
                    (isStreetsError ? 'Could not load streets. Try again.' : '')
                  }
                  onBlur={field.onBlur}
                  slotProps={{
                    input: {
                      ...params.InputProps,
                      endAdornment: (
                        <>
                          {isStreetsLoading && <CircularProgress size={18} />}
                          {params.InputProps.endAdornment}
                        </>
                      ),
                    },
                  }}
                />
              )}
            />
          );
        }}
      />
    </>
  );
};
