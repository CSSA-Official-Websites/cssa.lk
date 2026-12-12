'use client';

import { useRef } from 'react';
import SectionHead from '@/components/sections/SectionHead';
import { useCenteredCarousel } from '@/components/ui/useCenteredCarousel';
import { eventItems } from '../data/eventItems';
import { useEventDialogs } from '../hooks/useEventDialogs';
import EventCard from './EventCard';
import '../events.module.css';

export default function EventsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { onPrev, onNext } = useCenteredCarousel(sectionRef, {
    gapVariable: '--event-card-gap',
    autoMs: 7200,
    lockMs: 2000,
    slideMs: '2s',
  });
  useEventDialogs(sectionRef);

  return (
    <section className="events" id="events" ref={sectionRef}>
      <SectionHead
        title="Events"
        carouselNavId="events-track"
        prevLabel="Previous events"
        nextLabel="Next events"
        onPrev={onPrev}
        onNext={onNext}
      />
      <div className="carousel" id="events-track" data-carousel>
        {eventItems.map((item) => (
          <EventCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
