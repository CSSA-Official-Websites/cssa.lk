import { useEffect, type RefObject } from 'react';
import { EventDialogController } from '../lib/EventDialogController';

export function useEventDialogs(sectionRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const controller = new EventDialogController(matchMedia('(prefers-reduced-motion: reduce)').matches);
    section.querySelectorAll<HTMLElement>('.carousel > .card').forEach((card) => {
      const dialog = card.querySelector<HTMLDialogElement>('.card-dialog');
      controller.attach(card, dialog);
    });

    return () => controller.destroy();
  }, [sectionRef]);
}
