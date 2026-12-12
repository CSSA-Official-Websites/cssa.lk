import PageShell from '@/components/layout/PageShell';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import NewsSection from '@/features/news/components/NewsSection';
import EventsSection from '@/features/events/components/EventsSection';
import ActivitiesSection from '@/features/activities/components/ActivitiesSection';

export default function HomePage() {
  return (
    <PageShell>
      <Hero />
      <About />
      <NewsSection />
      <EventsSection />
      <ActivitiesSection />
    </PageShell>
  );
}
