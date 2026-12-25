'use client';

import ExpandButton from '@/components/ui/ExpandButton';
import type { NewsItem } from '../types';

export default function NewsCard({ item }: { item: NewsItem }) {
  return (
    <article className="card">
      <ExpandButton label="Expand card" href={`/news/${item.id}`} />
      <div className="card-skeleton" aria-hidden="true" />
      {item.image && <img className="card-image" src={item.image.src} alt={item.image.alt} width={1600} height={893} loading="lazy" decoding="async" />}
      <h3>{item.title}</h3>
    </article>
  );
}
