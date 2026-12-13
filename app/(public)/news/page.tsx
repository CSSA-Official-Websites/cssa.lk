import type { Metadata } from 'next';
import PageShell from '@/components/layout/PageShell';
import NewsListing from '@/features/news/components/NewsListing';

export const metadata: Metadata = {
  title: 'News — CSSA',
  description: 'Updates, announcements, and stories from CSSA at the University of Kelaniya.',
};

export default function NewsPage() {
  return (
    <PageShell>
      <NewsListing />
    </PageShell>
  );
}
