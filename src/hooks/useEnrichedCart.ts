import { useQuery } from '@tanstack/react-query';

import { getAccessories } from '@/api/accessory';
import { getProductByIds } from '@/api/flowers';
import { useCartStore } from '@/store/cart.store';

export function useEnrichedCart() {
  const items = useCartStore((state) => state.items);

  const cartItems = Object.values(items);

  const productIds = [
    ...new Set(cartItems.filter((item) => item.type === 'product').map((item) => item.productId)),
  ];

  const accessoryIds = [
    ...new Set(cartItems.filter((item) => item.type === 'accessory').map((item) => item.productId)),
  ];

  const productsQuery = useQuery({
    queryKey: ['cart-products', productIds.join(',')],
    queryFn: () => getProductByIds({ ids: productIds }),
    enabled: productIds.length > 0,
  });

  const accessoriesQuery = useQuery({
    queryKey: ['accessories'],
    queryFn: getAccessories,
    enabled: accessoryIds.length > 0,
  });

  const isLoading =
    (productIds.length > 0 && productsQuery.isLoading) ||
    (accessoryIds.length > 0 && accessoriesQuery.isLoading);

  if (isLoading) {
    return {
      enrichedCartItems: [],
      isLoading: true,
      error: productsQuery.error ?? accessoriesQuery.error,
    };
  }
  const enrichedCartItems = cartItems.map((cartItem) => {
    if (cartItem.type === 'accessory') {
      const accessory = accessoriesQuery.data?.find(
        (accessory) => accessory.id === cartItem.productId
      );

      if (!accessory) {
        throw new Error(`Accessory ${cartItem.productId} from cart was not found`);
      }

      return {
        ...cartItem,
        product: accessory,
      };
    }

    const product = productsQuery.data?.find((product) => product.id === cartItem.productId);

    if (!product) {
      throw new Error(`Product ${cartItem.productId} from cart was not returned by API`);
    }

    return {
      ...cartItem,
      product,
    };
  });

  return {
    enrichedCartItems,
    isLoading: false,
    error: productsQuery.error ?? accessoriesQuery.error,
  };
}
