import { getAccessories } from '@/api/accessory';
import type { ProductDetails } from '@/types/product';
import { Box, Typography } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { AccessoriesCarousel } from '../common/AccessoriesCarousel';
import { SectionContainer } from '../layouts/SectionContainer';
import { ProductGallery } from './ProductGallery/ProductGallery';
import { ProductInfo } from './ProductInfo/ProductInfo';

export function ProductDetailsSection({ data }: { data: ProductDetails }) {
  const {
    data: accessories,
    isPending,
    isError,
  } = useQuery({
    queryKey: ['accessories'],
    queryFn: getAccessories,
  });
  return (
    <section data-testid="product-details-section">
      <SectionContainer>
        <Box
          display="grid"
          gridTemplateColumns={{
            xs: '1fr',
            desktop: '1fr 1fr',
          }}
          gap={{ tablet: 3, desktop: 6 }}
          alignItems="start"
          mb={10}
        >
          <Box sx={{ position: { desktop: 'sticky' }, top: { desktop: '104px' } }}>
            <ProductGallery images={data.images} />
          </Box>
          <ProductInfo {...data} />
        </Box>
        {isPending && <Typography>Loading accessories...</Typography>}

        {isError && <Typography color="error">Failed to load accessories.</Typography>}
        {accessories && accessories.length > 0 && (
          <AccessoriesCarousel gap={6} accessories={accessories} showPagination={true} />
        )}
      </SectionContainer>
    </section>
  );
}
