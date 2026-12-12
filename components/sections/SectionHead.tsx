'use client';

import CarouselArrows from '@/components/ui/CarouselArrows';

type SectionHeadProps = {
  title: string;
  carouselNavId?: string;
  prevLabel?: string;
  nextLabel?: string;
  onPrev?: () => void;
  onNext?: () => void;
};

export default function SectionHead({ title, carouselNavId, prevLabel, nextLabel, onPrev, onNext }: SectionHeadProps) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {carouselNavId && prevLabel && nextLabel && onPrev && onNext && (
        <CarouselArrows
          navId={carouselNavId}
          prevLabel={prevLabel}
          nextLabel={nextLabel}
          onPrev={onPrev}
          onNext={onNext}
        />
      )}
    </div>
  );
}
