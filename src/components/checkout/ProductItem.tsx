import CloseIcon from '@mui/icons-material/Close';
import { Box, IconButton, Typography } from '@mui/material';

import { ProductCardPrice } from '@/components/ProductCard/ProductCardPrice';

import type { CartItemViewProps } from '@/components/cart/CartItemView';

type Props = {
  item: CartItemViewProps;
  withBorder?: boolean;
  onRemove: (cartItemId: string) => void;
};

export default function ProductItem({ item, withBorder, onRemove }: Props) {
  const { product, selectedQuantity, type } = item;
  const { name, price, imageUrl } = product;

  const discountPercent = type === 'product' ? product.discountPercent : undefined;

  const cartItemId =
    type === 'product' ? `${product.id}_${item.packagingType.id}` : `${product.id}_no-packaging`;

  const packagingName = item.type === 'product' ? item.packagingType.name : 'No packaging';

  // TODO - Temporary value. Replace this constant once the value is received from the backend.
  let MaxCount = 2;

  if (item.type === 'product' && item.product.quantity) {
    MaxCount = item.product.quantity;
  }

  const outOfStock = selectedQuantity > MaxCount ? true : false;

  return (
    <Box
      px={2}
      py={3}
      mb={withBorder ? 0 : 2}
      sx={{
        position: 'relative',
        display: 'grid',
        gridTemplateColumns: {
          xs: '120px 1fr',
          tablet: '240px 1fr',
        },
        gap: 2,
        ...(withBorder && {
          borderTop: '1px solid',
          borderBottom: '1px solid',
          borderColor: 'divider',
          marginTop: '-1px',
        }),
        ...(outOfStock && {
          bgcolor: 'action.disabledBackground',
        }),
      }}
    >
      <Box
        component="img"
        src={imageUrl}
        alt={name}
        sx={{
          width: '100%',
          height: {
            xs: '160px',
            tablet: '216px',
          },
          objectFit: 'cover',
          borderRadius: '20px',
          ...(outOfStock && {
            filter: 'grayscale(1)',
            opacity: 0.6,
          }),
        }}
      />
      <Box>
        <Typography
          variant="body"
          component="div"
          sx={{ mb: 2, width: 'calc(100% - 52px)', minHeight: 48 }}
        >
          {name}
        </Typography>

        {outOfStock && (
          <Typography variant="body" color="error.main" sx={{ display: 'block', mt: 0.5 }}>
            Out of stock
          </Typography>
        )}

        <Box sx={{ mb: 1 }} display="flex" flexDirection="column" rowGap={1}>
          <Typography variant="body" component="div">
            Wrapping:
          </Typography>
          <Typography variant="caption" component="div" color="text.secondary">
            {packagingName}
          </Typography>
        </Box>

        <Box sx={{ mb: 1 }}>
          <Typography variant="body">Amount:</Typography>
          <Typography variant="caption" color="text.secondary">
            {' '}
            {item.selectedQuantity} {item.selectedQuantity === 1 ? 'item' : 'items'}
          </Typography>
        </Box>

        <Box display="flex" gap={2} alignItems="flex-end">
          <Typography variant="body">Price: </Typography>
          <ProductCardPrice
            price={price}
            discountPercent={discountPercent}
            selectedQuantity={selectedQuantity}
          />
        </Box>
      </Box>

      {withBorder && (
        <IconButton
          onClick={() => onRemove(cartItemId)}
          aria-label={`Remove ${product.name} from cart`}
          sx={{
            position: 'absolute',
            top: '12px',
            right: '8px',
            p: 0,
          }}
        >
          <CloseIcon />
        </IconButton>
      )}
    </Box>
  );
}
