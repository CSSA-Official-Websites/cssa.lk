'use client';

import { useRef, type MouseEvent } from 'react';
import DialogClose from '@/components/ui/DialogClose';
import ExpandButton from '@/components/ui/ExpandButton';
import type { NewsItem } from '../types';

export default function NewsCard({ item }: { item: NewsItem }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const open = () => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  const handleCardClick = (event: MouseEvent<HTMLElement>) => {
    if (dialogRef.current?.contains(event.target as Node)) return;
    open();
  };

  const handleDialogClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };

  return (
    <article className="card" onClick={handleCardClick}>
      <ExpandButton
        label="Expand card"
        hasPopup
        onClick={(event) => {
          event.stopPropagation();
          open();
        }}
      />
      <div className="card-skeleton" aria-hidden="true" />
      {item.image && <img className="card-image" src={item.image.src} alt={item.image.alt} />}
      <h3>{item.title}</h3>
      <dialog ref={dialogRef} className="card-dialog" aria-label={item.title} onClick={handleDialogClick}>
        <DialogClose glyph={item.closeGlyph} />
        <div className="card-top">{item.category}</div>
        <h3>{item.title}</h3>
        <p>{item.body}</p>
        {item.link && (
          <a className="card-link" href={item.link.href}>
            {item.link.label} <span>{item.link.arrow}</span>
          </a>
        )}
      </dialog>
    </article>
  );
}
