import { useDrawer } from '@/hooks/useDrawer.ts';
import { useEnrichedCart } from '@/hooks/useEnrichedCart';
import { useCartStore } from '@/store/cart.store';
import { Box, Button, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ProductItem from '../ProductItem';

import { ButtonText } from '@/components/common/ButtonText';
import ModeEditOutlinedIcon from '@mui/icons-material/ModeEditOutlined';

export function CheckoutProductList() {
  const navigate = useNavigate();
  const { toggleDrawer } = useDrawer();
  const { enrichedCartItems, isLoading } = useEnrichedCart();

  const removeFromCart = useCartStore((state) => state.removeFromCart);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (enrichedCartItems.length == 0) {
    return (
      <Box>
        <Typography variant="body" component="div" sx={{ my: 2 }}>
          Your cart is empty.
        </Typography>
        <Button
          variant="contained"
          color="primary"
          onClick={() => {
            navigate('/catalog');
          }}
        >
          Return to catalog
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ mb: 5 }} display="flex" justifyContent="space-between" alignItems="center">
        <Typography variant="h4">Your Order</Typography>
        <ButtonText
          aria-label={`Edit`}
          onClick={toggleDrawer('cart', true)}
          startIcon={<ModeEditOutlinedIcon color="action" />}
        >
          Edit
        </ButtonText>
      </Box>
      <Box>
        {enrichedCartItems.map((item) => (
          <ProductItem
            key={`${item.productId}_${item.type === 'product' ? item.packagingType.id : 'no-packaging'}`}
            item={item}
            withBorder
            onRemove={removeFromCart}
          />
        ))}
      </Box>
    </Box>
  );
}
