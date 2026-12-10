import { getAccessories } from '@/api/accessory';
import { useDrawer } from '@/hooks/useDrawer';
import { useEnrichedCart } from '@/hooks/useEnrichedCart';
import { useCartStore } from '@/store/cart.store';
import { Box, Button, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { CartAccessories } from './CartAccessories';
import { CartItemView } from './CartItemView';

export function CartForm() {
  const {
    data: accessories,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['accessories'],
    queryFn: getAccessories,
  });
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
          {isPending && <Typography>Loading accessories...</Typography>}

          {isError && <Typography color="error">Failed to load accessories.</Typography>}

          {accessories && accessories.length > 0 && <CartAccessories accessories={accessories} />}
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
