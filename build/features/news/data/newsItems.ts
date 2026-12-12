import type { NewsItem } from '../types';

export const newsItems: NewsItem[] = [
  {
    id: 'agm',
    title: 'AGM meeting',
    category: 'Association',
    body: "The association's Annual General Meeting.",
    closeGlyph: 'x',
    image: { src: '/assets/News/AGM.png', alt: 'AGM meeting' },
  },
  {
    id: 'event-site',
    title: 'The event site is live.',
    category: 'CodeSplash',
    body: "Visit the dedicated CodeSplash site for the event's official information.",
    closeGlyph: '×',
    link: { label: 'codesplash.cssa.lk', href: 'https://codesplash.cssa.lk', arrow: '↗' },
  },
  {
    id: 'student-run',
    title: 'Student-run. Non-profit. Educational.',
    category: 'Association',
    body: 'The pioneer subject association of the Faculty of Computing and Technology, University of Kelaniya.',
    closeGlyph: '×',
    link: { label: 'About CSSA', href: '#about', arrow: '→' },
  },
  {
    id: 'computer-science',
    title: 'Built around computer science.',
    category: 'Community',
    body: 'Events, technical practice, industry contact, and community at Kelaniya.',
    closeGlyph: '×',
    link: { label: 'See activities', href: '#activities', arrow: '→' },
  },
];
