import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/PageShell';
import StoreProduct from '@/features/store/components/StoreProduct';
import { getStoreItem, storeItems } from '@/features/store/data/storeItems';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return storeItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const item = getStoreItem(slug);
  if (!item) return { title: 'Store — CSSA' };
  return { title: `${item.name} — CSSA Store`, description: item.description };
}

export default async function StoreItemPage({ params }: Params) {
  const { slug } = await params;
  const item = getStoreItem(slug);
  if (!item) notFound();

  return (
    <PageShell>
      <StoreProduct item={item} />
    </PageShell>
  );
}
