import { useEffect, useRef, type RefObject } from 'react';
import { CenteredCarouselController, type CenteredCarouselOptions } from './CenteredCarouselController';

export function useCenteredCarousel(sectionRef: RefObject<HTMLElement | null>, options: CenteredCarouselOptions) {
  const controllerRef = useRef<CenteredCarouselController | null>(null);
  const { gapVariable, autoMs, lockMs, slideMs } = options;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const track = section.querySelector<HTMLElement>('[data-carousel]');
    if (!track) return;

    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controller = new CenteredCarouselController(track, reduce, { gapVariable, autoMs, lockMs, slideMs });
    controllerRef.current = controller;
    controller.start();
    return () => {
      controller.destroy();
      controllerRef.current = null;
    };
  }, [sectionRef, gapVariable, autoMs, lockMs, slideMs]);

  return {
    onPrev: () => controllerRef.current?.previous(),
    onNext: () => controllerRef.current?.next(),
  };
}
