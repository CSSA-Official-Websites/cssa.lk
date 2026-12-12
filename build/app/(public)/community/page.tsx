import PageShell from '@/components/layout/PageShell';
import About from '@/components/sections/About';
import ActivitiesSection from '@/features/activities/components/ActivitiesSection';

export default function CommunityPage() {
  return (
    <PageShell>
      <About />
      <ActivitiesSection />
    </PageShell>
  );
}
