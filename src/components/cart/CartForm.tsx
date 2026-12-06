import { useEnrichedCart } from '@/hooks/useEnrichedCart';
import { useCartStore } from '@/store/cart.store';
import { Box, Button, Typography } from '@mui/material';
import { CartItemView } from './CartItemView';
import { CartAccessories } from './CartAccessories';
import { MOCK_ACCESSORIES } from '@/api/mock-data/mockAccessories';
import { useDrawer } from '@/hooks/useDrawer';
import { useNavigate } from 'react-router-dom';

export function CartForm() {
  const { enrichedCartItems, isLoading } = useEnrichedCart();
  const totalSum = useCartStore((state) => state.getTotalSum());

  const { closeDrawer } = useDrawer();
  const navigate = useNavigate();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (enrichedCartItems.length == 0) {
    return (
      <Box>
        <Typography variant="h2Fixed" component="div">
          Cart
        </Typography>
        <Typography variant="body" component="div" sx={{ my: 2 }}>
          Your cart is empty. Let’s find something beautiful.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={() => {
            closeDrawer();
            navigate('/catalog');
          }}
        >
          To catalog
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h2Fixed">Cart</Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <Box sx={{ maxHeight: '440px', overflowY: 'auto', mb: 3, pr: 1 }}>
          {enrichedCartItems.map((item) => {
            if (item.type === 'product') {
              return (
                <CartItemView
                  key={`${item.product?.id}_${item.packagingType.id}`}
                  type={item.type}
                  product={item.product}
                  packagingType={item.packagingType}
                  selectedQuantity={item.selectedQuantity}
                />
              );
            }

            return (
              <CartItemView
                key={`${item.product.id}_no-packaging`}
                type={item.type}
                product={item.product}
                selectedQuantity={item.selectedQuantity}
              />
            );
          })}
        </Box>

        <Box sx={{ mt: 2 }}>
          <CartAccessories accessories={MOCK_ACCESSORIES} />
        </Box>

        <Box
          sx={{
            borderTop: 1,
            borderColor: 'divider',
            display: 'flex',
            justifyContent: 'space-between',
            my: 2,
            pt: 2,
          }}
        >
          <Typography variant="body">Total:</Typography>
          <Typography variant="h4">${totalSum}</Typography>
        </Box>

        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={() => {
            closeDrawer();
            navigate('/checkout');
          }}
        >
          Submit the order
        </Button>
      </Box>
    </Box>
  );
}
