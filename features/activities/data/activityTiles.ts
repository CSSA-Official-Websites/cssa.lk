import type { ActivityTileData } from '../types';

export const activityTiles: ActivityTileData[] = [
  {
    id: 'hackathons',
    title: 'Hackathons & competitions',
    description: 'Coding competitions and hackathons.',
    featured: true,
    images: [
      { src: '/assets/CodeSplash/codesplash-cover.webp', alt: 'CodeSplash hackathon', width: 1280, height: 720 },
      { src: '/assets/CodeSplash/codesplash-01.webp', alt: 'CodeSplash participants on stage', width: 2048, height: 1365 },
      { src: '/assets/CodeSplash/codesplash-card.webp', alt: 'CodeSplash promotional artwork', width: 1200, height: 630 },
    ],
  },
  {
    id: 'talks',
    title: 'Tech talks & seminars',
    description: 'Expert talks and seminars.',
    images: [
      { src: '/assets/Navigator/navigator-panel.webp', alt: 'Navigator 3.0 panel discussion', width: 2048, height: 1365 },
      { src: '/assets/Navigator/navigator-audience.webp', alt: 'Navigator 3.0 auditorium audience', width: 1600, height: 1066 },
      { src: '/assets/Accelerator/accelerator-panel.webp', alt: 'ACCELERATOR panel speakers', width: 2048, height: 1365 },
    ],
  },
  {
    id: 'workshops',
    title: 'Hands-on workshops',
    description: 'Practical technical sessions.',
    images: [
      { src: '/assets/CodeSplash/codesplash-06.webp', alt: 'Student presenting a technical project', width: 2048, height: 1365 },
      { src: '/assets/CodeSplash/codesplash-05.webp', alt: 'Student presenting a decision support system', width: 2048, height: 1365 },
      { src: '/assets/Navigator/navigator-stage.webp', alt: 'Session participants on stage', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'careers',
    title: 'Industry & careers',
    description: 'Panels, career sessions, and networking.',
    images: [
      { src: '/assets/Accelerator/accelerator-group.webp', alt: 'ACCELERATOR group photo', width: 2048, height: 1365 },
      { src: '/assets/Accelerator/accelerator-speaker.webp', alt: 'ACCELERATOR speaker at podium', width: 2048, height: 1365 },
      { src: '/assets/Navigator/navigator-panel.webp', alt: 'Industry panel discussion', width: 2048, height: 1365 },
    ],
  },
  {
    id: 'culture',
    title: 'Culture & sport',
    description: 'Musical events and sports.',
    images: [
      { src: '/assets/Algo/algoridma-cover.webp', alt: 'Kandyan dancers performing', width: 2048, height: 1365 },
      { src: '/assets/Cricket/cricket-celebration.webp', alt: 'Cricket Fiesta players celebrating', width: 1600, height: 1066 },
      { src: '/assets/Cricket/cricket-group.webp', alt: 'Cricket Fiesta group photo', width: 1600, height: 1066 },
    ],
  },
  {
    id: 'outreach',
    title: 'Outreach',
    description: 'School education and non-profit initiatives.',
    images: [
      { src: '/assets/Sahurda/sahurda-classroom.webp', alt: 'Students learning in a classroom', width: 2048, height: 1536 },
      { src: '/assets/Sahurda/sahurda-outreach.webp', alt: 'Outreach group photo outdoors', width: 2048, height: 1536 },
      { src: '/assets/Sahurda/sahurda-artwork.webp', alt: 'Sahurda Piyapath artwork', width: 960, height: 960 },
    ],
  },
];
