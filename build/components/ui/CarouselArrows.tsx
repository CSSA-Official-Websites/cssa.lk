'use client';

type CarouselArrowsProps = {
  navId: string;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
};

export default function CarouselArrows({ navId, prevLabel, nextLabel, onPrev, onNext }: CarouselArrowsProps) {
  return (
    <div className="carousel-arrows" data-carousel-nav={navId}>
      <button type="button" data-prev aria-label={prevLabel} onClick={onPrev}>‹</button>
      <button type="button" data-next aria-label={nextLabel} onClick={onNext}>›</button>
    </div>
  );
}
