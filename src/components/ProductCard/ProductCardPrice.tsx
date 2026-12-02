import { Stack, Typography } from '@mui/material';

type ProductCardPriceProps = {
  discountPercent?: number;
  price: number;
  currencySymbol?: string;
  size?: 'default' | 'large';
  selectedQuantity?: number;
};

export const ProductCardPrice = ({
  discountPercent,
  price,
  currencySymbol = '$',
  size = 'default',
  selectedQuantity = 1,
}: ProductCardPriceProps) => {
  const newPrice = discountPercent ? Math.round(price * (1 - discountPercent / 100)) : undefined;
  return (
    <Stack direction="row" spacing={1.5} alignItems="baseline">
      {newPrice && (
        <Typography
          variant={size === 'large' ? 'caption' : 'button'}
          component="span"
          color="text.disabled"
          sx={{ textDecoration: 'line-through' }}
        >
          {currencySymbol}
          {price * selectedQuantity}
        </Typography>
      )}

      <Typography
        variant={size === 'large' ? 'h4' : 'button'}
        component="span"
        color={newPrice ? 'primary.main' : 'text.primary'}
      >
        {currencySymbol}
        {newPrice ? newPrice * selectedQuantity : price * selectedQuantity}
      </Typography>
    </Stack>
  );
};
