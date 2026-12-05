import type { PackagingType } from '@/types/product';
import type { SelectChangeEvent } from '@mui/material';
import { CustomSelect } from '../common/CustomSelect';

type PackagingTypeSelectProps = {
  value: PackagingType;
  options: PackagingType[];
  onChange: (value: PackagingType) => void;
  size?: 'small' | 'normal';
};

export function PackagingTypeSelect({ value, options, onChange, size }: PackagingTypeSelectProps) {
  const selectOptions = options.map((option) => {
    const priceLabel = option.price > 0 ? `+${option.price}$` : 'Free';

    return {
      value: String(option.id),
      label: `${option.name} (${priceLabel})`,
    };
  });

  const handleChange = (event: SelectChangeEvent) => {
    const selectedOption = options.find((option) => String(option.id) === event.target.value);

    if (selectedOption) {
      onChange(selectedOption);
    }
  };
  console.log(selectOptions);

  return (
    <CustomSelect
      value={String(value.id)}
      options={selectOptions}
      onChange={handleChange}
      size={size}
    />
  );
}
