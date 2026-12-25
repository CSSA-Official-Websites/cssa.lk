import ExpandButton from '@/components/ui/ExpandButton';
import type { EventItem } from '../types';

export default function EventCard({ item }: { item: EventItem }) {
  return (
    <article className="card">
      <ExpandButton
        label={item.ariaLabel ?? 'Expand card'}
        href={item.href ?? `/events/${item.id}`}
      />
      <div className="card-skeleton" aria-hidden="true" />
      {item.image && <img className="card-image" src={item.image.src} alt={item.image.alt} width={item.image.width} height={item.image.height} loading="lazy" decoding="async" />}
      <h3>{item.title}</h3>
    </article>
  );
}
