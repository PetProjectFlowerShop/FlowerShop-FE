import { TextField, InputAdornment, IconButton } from '@mui/material';

import { Icon } from '@/components/common/Icon';

type Props = {
  value: string;
  onChange: (value: string) => void;
  onFocus: () => void;
  onKeyDown: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onClear: () => void;
};

export function SearchInput({ value, onChange, onFocus, onKeyDown, onClear }: Props) {
  return (
    <TextField
      placeholder="Search flowers..."
      value={value}
      variant="outlined"
      onFocus={onFocus}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyDown}
      slotProps={{
        input: {
          sx: {
            '& .MuiOutlinedInput-input': {
              paddingRight: 0.5,
              paddingLeft: 2,
            },
          },
          startAdornment: (
            <InputAdornment
              position="start"
              sx={{
                transform: (theme) => `translateX(${theme.spacing(3)})`,
              }}
            >
              <Icon name="search" width={24} height={24} />
            </InputAdornment>
          ),
          endAdornment: (
            <InputAdornment position="end">
              {value && (
                <IconButton
                  type="button"
                  onClick={onClear}
                  edge="end"
                  aria-label="Clear search"
                  sx={{
                    transform: (theme) => `translateX(${theme.spacing(-3)})`,
                    '&:hover': {
                      color: 'text.primary',
                    },
                  }}
                >
                  <Icon name="close" width={24} height={24} />
                </IconButton>
              )}
            </InputAdornment>
          ),
        },
      }}
    />
  );
}
