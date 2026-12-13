import type { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
  {
    id: 'agm',
    title: 'AGM meeting',
    category: 'Association',
    body: "The association's Annual General Meeting.",
    description: [
      "The Annual General Meeting is a key association event where CSSA members come together around the organization's direction, activities, and community. It reflects the student-led nature of the Computer Science Students' Association.",
      'CSSA continues to bring computer science students together through educational activities, student leadership, industry connections, and community initiatives.',
    ],
    image: { src: '/assets/News/AGM.png', alt: 'AGM meeting' },
    gallery: [
      { src: '/assets/News/AGM.png', alt: 'AGM meeting announcement', caption: 'AGM meeting announcement' },
      { src: '/assets/CSSA.png', alt: 'CSSA visual identity', caption: 'CSSA visual identity' },
      { src: '/assets/cssa-logo-navy.png', alt: 'CSSA navy logo', caption: 'CSSA navy logo' },
    ],
  },
  {
    id: 'event-site',
    title: 'The event site is live.',
    category: 'CodeSplash',
    body: "Visit the dedicated CodeSplash site for the event's official information.",
    description: [
      'CodeSplash 2026 is a national-level hackathon organized by CSSA at the University of Kelaniya. The dedicated event site provides official information for university and school participants across Sri Lanka.',
      'The event brings together young innovators, algorithmic problem solvers, and engineers through competition, problem solving, and collaboration. Its programme includes university, school, and Agentic AI participation phases.',
    ],
    gallery: [
      { src: '/assets/CodeSplash/og-card.png', alt: 'CodeSplash 2026 national-level hackathon promotional image', caption: 'CodeSplash 2026 promotional image' },
      { src: '/assets/CodeSplash/oc-naveen-jayathissa.webp', alt: 'Naveen Jayathissa, CSSA President', caption: 'Naveen Jayathissa — CSSA President' },
      { src: '/assets/CodeSplash/oc-thanuj-abeyrathne.webp', alt: 'Thanuj Abeyrathne, CSSA Secretary', caption: 'Thanuj Abeyrathne — CSSA Secretary' },
    ],
    link: { label: 'codesplash.cssa.lk', href: 'https://codesplash.cssa.lk', arrow: '↗' },
  },
  {
    id: 'student-run',
    title: 'Student-run. Non-profit. Educational.',
    category: 'Association',
    body: 'The pioneer subject association of the Faculty of Computing and Technology, University of Kelaniya.',
    description: [
      'CSSA is a student-run, non-profit subject association formed to help computer science undergraduates go further. Its work connects learning with activities, events, industry contact, and a supportive student community.',
      'As the pioneer subject association of the Faculty of Computing and Technology, CSSA gives students a platform to develop technical skills, leadership, collaboration, and professional connections.',
    ],
    gallery: [
      { src: '/assets/cssa-logo-navy.png', alt: 'CSSA navy logo', caption: 'CSSA navy logo' },
      { src: '/assets/cssa-wordmark.svg', alt: 'CSSA wordmark', caption: 'CSSA wordmark' },
      { src: '/assets/CSSA%20Blur.png', alt: 'CSSA blurred visual mark', caption: 'CSSA visual mark' },
    ],
    link: { label: 'About CSSA', href: '/#about', arrow: '→' },
  },
  {
    id: 'computer-science',
    title: 'Built around computer science.',
    category: 'Community',
    body: 'Events, technical practice, industry contact, and community at Kelaniya.',
    description: [
      "CSSA's activities are built around computer science and the needs of its student community. The association creates opportunities for technical practice, competitions, workshops, seminars, career discussions, and industry networking.",
      'Its programme also includes culture, sport, and outreach, helping students build skills and relationships beyond the classroom while strengthening the wider CSSA community.',
    ],
    gallery: [
      { src: '/assets/CSSA.png', alt: 'CSSA visual identity', caption: 'CSSA visual identity' },
      { src: '/assets/cssa-logo-navy.png', alt: 'CSSA navy logo', caption: 'CSSA navy logo' },
      { src: '/assets/cssa-wordmark.svg', alt: 'CSSA wordmark', caption: 'CSSA wordmark' },
    ],
    link: { label: 'See CSSA activities', href: '/#activities', arrow: '→' },
  },
];
