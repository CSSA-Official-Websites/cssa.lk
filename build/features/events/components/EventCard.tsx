import DialogClose from '@/components/ui/DialogClose';
import ExpandButton from '@/components/ui/ExpandButton';
import type { EventItem } from '../types';

export default function EventCard({ item }: { item: EventItem }) {
  return (
    <article className="card" data-event-href={item.href}>
      <ExpandButton
        label={item.ariaLabel ?? 'Expand card'}
        hasPopup={Boolean(item.body)}
      />
      <h3>{item.title}</h3>
      {item.body && (
        <dialog className="card-dialog" aria-label={item.title}>
          <DialogClose variant="icon" />
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </dialog>
      )}
    </article>
  );
}
