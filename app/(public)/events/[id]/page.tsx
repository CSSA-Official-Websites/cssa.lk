import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/PageShell';
import { eventItems } from '@/features/events/data/eventItems';
import styles from '@/features/events/eventDetail.module.css';

export const dynamicParams = false;

const detailItems = eventItems.filter((item) => !item.href);

export function generateStaticParams() {
  return detailItems.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = detailItems.find((entry) => entry.id === id);
  return { title: item ? `${item.title} — CSSA` : 'Events — CSSA' };
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = detailItems.find((entry) => entry.id === id);
  if (!item) notFound();

  return (
    <PageShell>
      <main className={styles.detail}>
        <a className={styles.back} href="/events">← Back to events</a>
        <h1 className={styles.title}>{item.title}</h1>
        {item.image && (
          <img
            className={styles.image}
            src={item.image.src}
            alt={item.image.alt}
            width={item.image.width}
            height={item.image.height}
            decoding="async"
          />
        )}
        <p className={styles.body}>{item.body}</p>
      </main>
    </PageShell>
  );
}
