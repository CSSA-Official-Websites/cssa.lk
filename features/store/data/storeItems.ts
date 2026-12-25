// shortcut: item names, descriptions and availability are placeholder copy until the committee confirms the real range
export type StoreItem = {
  slug: string;
  name: string;
  summary: string;
  description: string;
  price: string;
  sizes?: string[];
  image: string;
  detailImage: string;
  alt: string;
  detailAlt: string;
};

export const storeItems: StoreItem[] = [
  {
    slug: 'cssa-shirt',
    name: 'CSSA Shirt',
    summary: 'The official association tee',
    description:
      'A relaxed black crew-neck tee with a woven CSSA label at the collar. Made for club days, workshops, and events across the Faculty of Computing and Technology.',
    price: 'Price on request',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/Store/shirt.webp',
    detailImage: '/assets/Store/shirt-detail.webp',
    alt: 'CSSA shirt on a mannequin, front view',
    detailAlt: 'Close-up of the shirt collar and woven label',
  },
  {
    slug: 'cssa-hoodie',
    name: 'CSSA Hoodie',
    summary: 'Heavyweight layer for campus and events',
    description:
      'A heavyweight black hoodie with a brushed interior and a clean front profile. Built for early mornings, late workshops, and cooler evenings on campus.',
    price: 'Price on request',
    sizes: ['S', 'M', 'L', 'XL'],
    image: '/assets/Store/hoodie.webp',
    detailImage: '/assets/Store/hoodie-back.webp',
    alt: 'CSSA hoodie, front view',
    detailAlt: 'CSSA hoodie, back view',
  },
];

export function getStoreItem(slug: string) {
  return storeItems.find((item) => item.slug === slug);
}
