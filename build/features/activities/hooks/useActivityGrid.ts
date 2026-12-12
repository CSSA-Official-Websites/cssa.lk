import { useEffect, type RefObject } from 'react';
import { ActivityGridController } from '../lib/ActivityGridController';

export function useActivityGrid(gridRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const controller = new ActivityGridController(grid, matchMedia('(prefers-reduced-motion: reduce)').matches);
    controller.start();
    return () => controller.destroy();
  }, [gridRef]);
}
