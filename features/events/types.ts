export type EventItem = {
  id: string;
  title: string;
  href?: string;
  body?: string;
  ariaLabel?: string;
  image?: { src: string; alt: string; width: number; height: number };
};
