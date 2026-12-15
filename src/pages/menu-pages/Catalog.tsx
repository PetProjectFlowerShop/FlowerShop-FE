import { getProductFilters } from '@/api/flowers';
import catalogBaner from '@/assets/images/catalog-banner.webp';
import { DynamicBreadcrumbs } from '@/components/common/DynamicBreadcrumbs';
import TitleWithImageSection from '@/components/common/TitleWithImageSection';
import { Filter } from '@/components/Filter/Filter';
import { FilterContent } from '@/components/Filter/FilterContent';
import { SelectedFilterTags } from '@/components/Filter/SelectedFilterTags/SelectedFilterTags';
import RecentlyViewedSection from '@/components/home/RecentlyViewedSection';
import RecommendationsSection from '@/components/home/RecommendationsSection';
import { PageLayout } from '@/components/layouts/PageLayout';
import { SectionContainer } from '@/components/layouts/SectionContainer';
import { ProductList } from '@/components/ProductList/ProductList';
import { Sort } from '@/components/Sort/Sort';
import { staticFilters } from '@/config/staticFilters';
import { useRecentlyStore } from '@/store/recently.store';
import { Box, Stack } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

export function Catalog() {
  const catalogTopRef = useRef<HTMLElement>(null);
  const location = useLocation();
  const shouldScrollToResults = (location.state as { scrollToCatalogResults?: boolean } | null)
    ?.scrollToCatalogResults;

  const viewedProducts = useRecentlyStore((store) => store.items);
  const { data: apiFilters, isLoading } = useQuery({
    queryKey: ['product-filters'],
    queryFn: getProductFilters,
    staleTime: Infinity,
  });

  useLayoutEffect(() => {
    if (!shouldScrollToResults || isLoading) return;

    catalogTopRef.current?.scrollIntoView({
      behavior: 'instant',
      block: 'start',
    });
    // Slightly scroll up to keep the header visible after scrolling to catalog results.
    window.scrollBy({
      top: -2,
      behavior: 'instant',
    });
  }, [shouldScrollToResults, location.key, isLoading]);

  if (isLoading) {
    return <>... Loading</>;
  }

  const filtersData = {
    ...staticFilters,
    flowerTypes: apiFilters?.flowerTypes ?? [],
    colors: apiFilters?.colors ?? [],
    bouquetTypes: apiFilters?.bouquetTypes ?? [],
    occasions: apiFilters?.occasions ?? [],
  };

  return (
    <>
      <DynamicBreadcrumbs mb={2} />
      <PageLayout>
        <TitleWithImageSection title="Flower Catalog" imageSrc={catalogBaner} imageAlt="Flowers" />
        <Box
          component="section"
          ref={catalogTopRef}
          sx={{
            scrollMarginTop: {
              xs: '180px',
              tablet: '180px',
              desktop: '120px',
            },
          }}
        >
          <SectionContainer
            sx={{
              display: { xs: 'flex', desktop: 'grid' },
              flexDirection: 'column',
              gridTemplateColumns: { desktop: '306px minmax(0, 1fr)' },
              gap: 6,
            }}
          >
            <Box display={{ xs: 'none', desktop: 'flex' }} flexDirection="column">
              <FilterContent defaultExpanded filtersData={filtersData} />
            </Box>
            <Stack
              spacing={{ xs: 4, tablet: 0 }}
              flexDirection={{ tablet: 'row' }}
              justifyContent={{ tablet: 'space-between' }}
              display={{ desktop: 'none' }}
            >
              <Box sx={{ width: { tablet: '243px' } }}>
                <Filter filtersData={filtersData} />
              </Box>

              <Box sx={{ width: { tablet: '243px' } }}>
                <Sort />
              </Box>
            </Stack>
            <Stack spacing={6}>
              <Stack flexDirection="row" justifyContent="space-between" spacing={0} gap={6}>
                <SelectedFilterTags filtersData={filtersData} />
                <Box
                  display={{ xs: 'none', desktop: 'flex' }}
                  width="100%"
                  maxWidth={{ desktop: '243px' }}
                  marginLeft="auto"
                >
                  <Sort />
                </Box>
              </Stack>
              <ProductList scrollTargetRef={catalogTopRef} />
            </Stack>
          </SectionContainer>
        </Box>
        <section>
          <SectionContainer>
            {viewedProducts.length > 0 ? (
              <RecentlyViewedSection />
            ) : (
              <RecommendationsSection title="Recommendations" />
            )}
          </SectionContainer>
        </section>
      </PageLayout>
    </>
  );
}
