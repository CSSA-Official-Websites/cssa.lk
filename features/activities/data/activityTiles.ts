import type { ActivityTileData } from '../types';

export const activityTiles: ActivityTileData[] = [
  {
    id: 'hackathons',
    title: 'Hackathons & competitions',
    description: 'Coding competitions and hackathons.',
    featured: true,
    images: [
      { src: '/assets/CodeSplash/CS.jpg', alt: 'CodeSplash hackathon', width: 1280, height: 720 },
      { src: '/assets/CodeSplash/001.jpg', alt: 'CodeSplash participants on stage', width: 2048, height: 1365 },
      { src: '/assets/CodeSplash/og-card.jpg', alt: 'CodeSplash promotional artwork', width: 1200, height: 630 },
    ],
  },
  {
    id: 'talks',
    title: 'Tech talks & seminars',
    description: 'Expert talks and seminars.',
    images: [
      { src: '/assets/Navigator/WhatsApp%20Image%202026-12-13%20at%202.45.44%20PM.jpeg', alt: 'Navigator 3.0 panel discussion', width: 2048, height: 1365 },
      { src: '/assets/Navigator/WhatsApp%20Image%202026-12-13%20at%202.45.43%20PM.jpeg', alt: 'Navigator 3.0 auditorium audience', width: 1600, height: 1066 },
      { src: '/assets/Accelerator/WhatsApp%20Image%202026-12-13%20at%203.17.10%20PM%20(2).jpeg', alt: 'ACCELERATOR panel speakers', width: 2048, height: 1365 },
    ],
  },
  {
    id: 'workshops',
    title: 'Hands-on workshops',
    description: 'Practical technical sessions.',
    images: [
      { src: '/assets/CodeSplash/006.jpg', alt: 'Student presenting a technical project', width: 2048, height: 1365 },
      { src: '/assets/CodeSplash/005.jpg', alt: 'Student presenting a decision support system', width: 2048, height: 1365 },
      { src: '/assets/Navigator/WhatsApp%20Image%202026-12-13%20at%202.45.47%20PM.jpeg', alt: 'Session participants on stage', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'careers',
    title: 'Industry & careers',
    description: 'Panels, career sessions, and networking.',
    images: [
      { src: '/assets/Accelerator/WhatsApp%20Image%202026-12-13%20at%203.17.10%20PM.jpeg', alt: 'ACCELERATOR group photo', width: 2048, height: 1365 },
      { src: '/assets/Accelerator/WhatsApp%20Image%202026-12-13%20at%203.17.10%20PM%20(1).jpeg', alt: 'ACCELERATOR speaker at podium', width: 2048, height: 1365 },
      { src: '/assets/Navigator/WhatsApp%20Image%202026-12-13%20at%202.45.44%20PM.jpeg', alt: 'Industry panel discussion', width: 2048, height: 1365 },
    ],
  },
  {
    id: 'culture',
    title: 'Culture & sport',
    description: 'Musical events and sports.',
    images: [
      { src: '/assets/Algo/003.jpg', alt: 'Kandyan dancers performing', width: 2048, height: 1365 },
      { src: '/assets/Cricket/WhatsApp%20Image%202026-12-13%20at%202.52.46%20PM.jpeg', alt: 'Cricket Fiesta players celebrating', width: 1600, height: 1066 },
      { src: '/assets/Cricket/WhatsApp%20Image%202026-12-13%20at%202.52.44%20PM%20(2).jpeg', alt: 'Cricket Fiesta group photo', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'outreach',
    title: 'Outreach',
    description: 'School education and non-profit initiatives.',
    images: [
      { src: '/assets/Sahurda%20Piyapath/002.jpg', alt: 'Students learning in a classroom', width: 2048, height: 1536 },
      { src: '/assets/Sahurda%20Piyapath/003.jpg', alt: 'Outreach group photo outdoors', width: 2048, height: 1536 },
      { src: '/assets/Sahurda%20Piyapath/001.jpg', alt: 'Sahurda Piyapath artwork', width: 960, height: 960 },
    ],
  },
];
