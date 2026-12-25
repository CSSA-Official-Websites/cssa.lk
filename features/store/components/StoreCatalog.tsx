import Link from 'next/link';
import styles from '../store.module.css';
import { storeItems } from '../data/storeItems';

export default function StoreCatalog() {
  return (
    <main className={styles.catalogPage}>
      <div className={styles.catalogHero}>
        <h1 className={styles.catalogTitle}>Association essentials, made for campus.</h1>
        <p className={styles.catalogSub}>The CSSA shirt and hoodie, available to students through the association.</p>
      </div>

      <div className={styles.catalogGrid}>
        {storeItems.map((item) => (
          <Link key={item.slug} href={`/store/${item.slug}`} prefetch={false} className={styles.productTile}>
            <div className={styles.tileMedia}>
              <img src={item.image} alt={item.alt} width={896} height={1200} decoding="async" />
            </div>
            <div className={styles.tileBody}>
              <h2>{item.name}</h2>
              <p>{item.summary}</p>
              <span className={styles.tileLink}>
                View item
                <svg className={styles.arrowIcon} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </Link>
        ))}
      </div>

      <div className={styles.catalogNote}>
        <h2>How to order</h2>
        <p>
          Pick an item, choose your size, and send the details to the CSSA committee on WhatsApp. Collection is arranged
          through the association at the Faculty of Computing and Technology.
        </p>
        <a
          className={styles.textAction}
          href="https://www.whatsapp.com/channel/0029VbAsW1ZEKyZFUFmbOn0Q"
          target="_blank"
          rel="noreferrer"
        >
          Message CSSA on WhatsApp
        </a>
      </div>
    </main>
  );
}
