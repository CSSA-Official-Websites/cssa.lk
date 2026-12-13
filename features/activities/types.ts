export type ActivityImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type ActivityTileData = {
  id: string;
  title: string;
  description: string;
  featured?: boolean;
  images: ActivityImage[];
};
