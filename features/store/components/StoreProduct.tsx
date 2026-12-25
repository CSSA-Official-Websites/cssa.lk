'use client';

import { useState } from 'react';
import Link from 'next/link';
import styles from '../store.module.css';
import type { StoreItem } from '../data/storeItems';

export default function StoreProduct({ item }: { item: StoreItem }) {
  const [activeImage, setActiveImage] = useState(0);
  const [activeSize, setActiveSize] = useState(item.sizes?.[1] ?? '');
  const images = [
    { src: item.image, alt: item.alt },
    { src: item.detailImage, alt: item.detailAlt },
  ];

  const message = `Hi CSSA, I'd like to enquire about the ${item.name}${activeSize ? ` (size ${activeSize})` : ''}.`;
  const orderHref = `https://www.whatsapp.com/channel/0029VbAsW1ZEKyZFUFmbOn0Q?text=${encodeURIComponent(message)}`;

  return (
    <main className={styles.productPage}>
      <div className={styles.productHeader}>
        <Link className={styles.backLink} href="/store" prefetch={false}>
          <svg className={styles.backIcon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
            <path d="M13 8H3M7 4L3 8l4 4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          All items
        </Link>
        <h1>{item.name}</h1>
        <p className={styles.lead}>{item.summary}</p>
      </div>

      <div className={styles.layout}>
        <div className={styles.gallery}>
          <div className={styles.mainMedia}>
            <img src={images[activeImage].src} alt={images[activeImage].alt} width={896} height={1200} decoding="async" />
          </div>
          <div className={styles.thumbs} role="tablist" aria-label="Product views">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                role="tab"
                aria-selected={activeImage === index}
                aria-label={image.alt}
                className={`${styles.thumb}${activeImage === index ? ' ' + styles.thumbActive : ''}`}
                onClick={() => setActiveImage(index)}
              >
                <img src={image.src} alt="" width={896} height={1200} loading="lazy" decoding="async" />
              </button>
            ))}
          </div>
        </div>

        <div className={styles.details}>
          <p className={styles.price}>{item.price}</p>
          <p className={styles.description}>{item.description}</p>

          {item.sizes && (
            <div className={styles.option}>
              <span className={styles.optionLabel}>Size</span>
              <div className={styles.sizes}>
                {item.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    aria-pressed={activeSize === size}
                    className={`${styles.size}${activeSize === size ? ' ' + styles.sizeActive : ''}`}
                    onClick={() => setActiveSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <a className={styles.action} href={orderHref} target="_blank" rel="noreferrer">
            Enquire to order
          </a>
          <p className={styles.fulfilment}>
            Orders and collection are handled by the CSSA committee at the Faculty of Computing and Technology.
          </p>
        </div>
      </div>
    </main>
  );
}
