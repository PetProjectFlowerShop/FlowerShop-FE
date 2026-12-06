import { CheckoutFlow } from '@/components/checkout/CheckoutFlow';
import { DynamicBreadcrumbs } from '@/components/common/DynamicBreadcrumbs';
import { SectionHeader } from '@/components/common/SectionHeader';
import { PageLayout } from '@/components/layouts/PageLayout';
import { SectionContainer } from '@/components/layouts/SectionContainer';

export function CheckoutPage() {
  return (
    <>
      <DynamicBreadcrumbs mb={{ xs: 2 }} />
      <PageLayout>
        <SectionContainer>
          <SectionHeader title="Order process" mb={{ xs: 7 }} />

          <CheckoutFlow />
        </SectionContainer>
      </PageLayout>
    </>
  );
}
