export type NewsLink = {
  label: string;
  href: string;
  arrow: '↗' | '→';
};

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  body: string;
  closeGlyph: 'x' | '×';
  image?: {
    src: string;
    alt: string;
  };
  link?: NewsLink;
};
