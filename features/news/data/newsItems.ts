import type { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
  {
    id: 'agm',
    title: 'AGM meeting',
    category: 'Association',
    body: "The association's Annual General Meeting.",
    image: { src: '/assets/News/agm.webp', alt: 'AGM meeting' },
    gallery: [
      { src: '/assets/News/agm-announcement.webp', alt: 'AGM meeting announcement' },
      { src: '/assets/News/agm.webp', alt: 'AGM meeting' },
    ],
  },
  {
    id: 'event-site',
    title: 'The event site is live.',
    category: 'CodeSplash',
    body: "Visit the dedicated CodeSplash site for the event's official information.",
    image: { src: '/assets/CodeSplash/codesplash-card.webp', alt: 'CodeSplash' },
    gallery: [
      { src: '/assets/CodeSplash/codesplash-card.webp', alt: 'CodeSplash 2026 national-level hackathon promotional image' },
      { src: '/assets/CodeSplash/codesplash-01.webp', alt: 'CodeSplash participants on stage' },
      { src: '/assets/CodeSplash/codesplash-02.webp', alt: 'CodeSplash stage' },
    ],
    link: { label: 'codesplash.cssa.lk', href: 'https://codesplash.cssa.lk', arrow: '↗' },
  },
  {
    id: 'student-run',
    title: 'Student-run. Non-profit. Educational.',
    category: 'Association',
    body: 'The pioneer subject association of the Faculty of Computing and Technology, University of Kelaniya.',
    gallery: [
      { src: '/assets/Cricket/cricket-group.webp', alt: 'CSSA members group photo at Cricket Fiesta' },
      { src: '/assets/Navigator/navigator-audience.webp', alt: 'Navigator 3.0 audience in the auditorium' },
      { src: '/assets/Sahurda/sahurda-outreach.webp', alt: 'Outreach group photo outdoors' },
    ],
    link: { label: 'About CSSA', href: '/#about', arrow: '→' },
  },
  {
    id: 'computer-science',
    title: 'Built around computer science.',
    category: 'Community',
    body: 'Events, technical practice, industry contact, and community at Kelaniya.',
    gallery: [
      { src: '/assets/CodeSplash/codesplash-06.webp', alt: 'Student presenting a technical project' },
      { src: '/assets/CodeSplash/codesplash-05.webp', alt: 'Student presenting a decision support system' },
      { src: '/assets/Accelerator/accelerator-group.webp', alt: 'ACCELERATOR session group photo' },
    ],
    link: { label: 'See CSSA activities', href: '/#activities', arrow: '→' },
  },
];
