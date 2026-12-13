import type { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
  {
    id: 'agm',
    title: 'AGM meeting',
    category: 'Association',
    body: "The association's Annual General Meeting.",
    image: { src: '/assets/News/AGM.jpg', alt: 'AGM meeting' },
    gallery: [
      { src: '/assets/News/AGM.png', alt: 'AGM meeting announcement' },
      { src: '/assets/News/AGM.jpg', alt: 'AGM meeting' },
    ],
  },
  {
    id: 'event-site',
    title: 'The event site is live.',
    category: 'CodeSplash',
    body: "Visit the dedicated CodeSplash site for the event's official information.",
    image: { src: '/assets/CodeSplash/og-card.jpg', alt: 'CodeSplash' },
    gallery: [
      { src: '/assets/CodeSplash/og-card.jpg', alt: 'CodeSplash 2026 national-level hackathon promotional image' },
      { src: '/assets/CodeSplash/001.jpg', alt: 'CodeSplash participants on stage' },
      { src: '/assets/CodeSplash/002.jpg', alt: 'CodeSplash stage' },
    ],
    link: { label: 'codesplash.cssa.lk', href: 'https://codesplash.cssa.lk', arrow: '↗' },
  },
  {
    id: 'student-run',
    title: 'Student-run. Non-profit. Educational.',
    category: 'Association',
    body: 'The pioneer subject association of the Faculty of Computing and Technology, University of Kelaniya.',
    gallery: [
      { src: '/assets/Cricket/WhatsApp%20Image%202026-12-13%20at%202.52.44%20PM%20(2).jpeg', alt: 'CSSA members group photo at Cricket Fiesta' },
      { src: '/assets/Navigator/WhatsApp%20Image%202026-12-13%20at%202.45.43%20PM.jpeg', alt: 'Navigator 3.0 audience in the auditorium' },
      { src: '/assets/Sahurda%20Piyapath/003.jpg', alt: 'Outreach group photo outdoors' },
    ],
    link: { label: 'About CSSA', href: '/#about', arrow: '→' },
  },
  {
    id: 'computer-science',
    title: 'Built around computer science.',
    category: 'Community',
    body: 'Events, technical practice, industry contact, and community at Kelaniya.',
    gallery: [
      { src: '/assets/CodeSplash/006.jpg', alt: 'Student presenting a technical project' },
      { src: '/assets/CodeSplash/005.jpg', alt: 'Student presenting a decision support system' },
      { src: '/assets/Accelerator/WhatsApp%20Image%202026-12-13%20at%203.17.10%20PM.jpeg', alt: 'ACCELERATOR session group photo' },
    ],
    link: { label: 'See CSSA activities', href: '/#activities', arrow: '→' },
  },
];
