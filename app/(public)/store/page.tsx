import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import StoreCatalog from '@/features/store/components/StoreCatalog';

export const metadata: Metadata = {
  title: 'Store — CSSA',
  description: 'CSSA essentials, including the association shirt and hoodie.',
};

export default function StorePage() {
  return (
    <PageShell>
      <StoreCatalog />
    </PageShell>
  );
}
