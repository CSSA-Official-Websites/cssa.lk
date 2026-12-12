'use client';

import { useRef } from 'react';
import SectionHead from '@/components/sections/SectionHead';
import { useCenteredCarousel } from '@/components/ui/useCenteredCarousel';
import { newsItems } from '../data/newsItems';
import NewsCard from './NewsCard';
import '../news.module.css';

export default function NewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { onPrev, onNext } = useCenteredCarousel(sectionRef, {
    gapVariable: '--news-card-gap',
    autoMs: 5500,
    lockMs: 1600,
    slideMs: '1.6s',
  });

  return (
    <section className="latest" id="news" ref={sectionRef}>
      <SectionHead
        title="Latest from CSSA"
        carouselNavId="news-track"
        prevLabel="Previous news"
        nextLabel="Next news"
        onPrev={onPrev}
        onNext={onNext}
      />
      <div className="carousel" id="news-track" data-carousel>
        {newsItems.map((item) => (
          <NewsCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
}
