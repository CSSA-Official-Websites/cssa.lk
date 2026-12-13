export type NewsLink = {
  label: string;
  href: string;
  arrow: '↗' | '→';
};

export type NewsGalleryItem = {
  src: string;
  alt: string;
  caption: string;
};

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  body: string;
  description?: string[];
  image?: {
    src: string;
    alt: string;
  };
  gallery?: NewsGalleryItem[];
  link?: NewsLink;
};
