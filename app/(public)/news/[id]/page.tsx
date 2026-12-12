import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PageShell from '@/components/layout/PageShell';
import { newsItems } from '@/features/news/data/newsItems';
import styles from '@/features/news/newsDetail.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return newsItems.map((item) => ({ id: item.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const item = newsItems.find((entry) => entry.id === id);
  return { title: item ? `${item.title} — CSSA` : 'News — CSSA' };
}

export default async function NewsDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = newsItems.find((entry) => entry.id === id);
  if (!item) notFound();

  return (
    <PageShell>
      <main className={styles.detail}>
        <a className={styles.back} href="/news">← Back to news</a>
        <p className={styles.meta}>{item.category}</p>
        <h1 className={styles.title}>{item.title}</h1>
        {item.image && (
          <img
            className={styles.image}
            src={item.image.src}
            alt={item.image.alt}
            width={1600}
            height={893}
            decoding="async"
          />
        )}
        <p className={styles.body}>{item.body}</p>
        {item.link && (
          <a className={styles.link} href={item.link.href}>
            {item.link.label} <span>{item.link.arrow}</span>
          </a>
        )}
      </main>
    </PageShell>
  );
}
