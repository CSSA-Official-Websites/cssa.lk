'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { newsItems } from '../data/newsItems';
import styles from '../newsListing.module.css';

const normalize = (value: string) =>
  value.trim().toLowerCase().replace(/\s+/g, ' ');

const getSearchableText = (item: (typeof newsItems)[number]) =>
  normalize([
    item.title,
    item.category,
    item.body,
    ...(item.gallery?.map((image) => image.alt) ?? []),
  ].join(' '));

function NewsGallery({ title, images }: { title: string; images: { src: string; alt: string }[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const imgs = galleryRef.current?.querySelectorAll('img');
    if (imgs && Array.from(imgs).some((img) => img.complete && img.naturalWidth > 0)) setLoaded(true);
  }, []);

  useEffect(() => {
    if (paused || images.length < 2) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActive((i) => (i + 1) % images.length), 3500);
    return () => clearInterval(id);
  }, [paused, images.length]);

  return (
    <div
      ref={galleryRef}
      className={`${styles.gallery} ${loaded ? styles.galleryLoaded : ''}`}
      aria-label={`${title} image gallery`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {images.map((image, index) => (
        <img
          key={image.src}
          className={index === active ? styles.slideActive : undefined}
          src={image.src}
          alt={image.alt}
          width={1200}
          height={800}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(true)}
        />
      ))}
    </div>
  );
}

export default function NewsListing() {
  const [query, setQuery] = useState('');
  const searchRef = useRef<HTMLInputElement>(null);
  const normalizedQuery = normalize(query);
  const visibleItems = useMemo(
    () =>
      newsItems.filter((item) =>
        getSearchableText(item).includes(normalizedQuery)
      ),
    [normalizedQuery]
  );

  const clearSearch = () => {
    setQuery('');
    searchRef.current?.focus();
  };

  return (
    <main>
      <section className={styles.hero} aria-labelledby="news-heading">
        <h1 id="news-heading">Latest from CSSA</h1>
      </section>

      <section className={styles.search} aria-label="Search CSSA news">
        <div className={styles.searchInner}>
          <label className={styles.searchLabel} htmlFor="news-search">
            Search news
          </label>
          <div className={styles.searchField}>
            <svg
              className={styles.searchIcon}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              ref={searchRef}
              id="news-search"
              type="search"
              placeholder="Search news"
              autoComplete="off"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
            <button
              className={styles.clearSearch}
              type="button"
              aria-label="Clear search"
              hidden={!query}
              onClick={clearSearch}
            >
              ×
            </button>
          </div>
          <div className={styles.searchMeta}>
            <p aria-live="polite">
              {visibleItems.length}{' '}
              {visibleItems.length === 1 ? 'news article' : 'news articles'}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.list} aria-label="CSSA news articles">
        <div className={styles.listInner}>
          {visibleItems.map((item) => (
            <article className={styles.card} key={item.id}>
              <h2>{item.title}</h2>

              {item.gallery && <NewsGallery title={item.title} images={item.gallery} />}

              {item.link &&
                (item.link.href.startsWith('http') ? (
                  <a
                    className={styles.cardLink}
                    href={item.link.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {item.link.label}{' '}
                    <span aria-hidden="true">{item.link.arrow}</span>
                  </a>
                ) : (
                  <Link className={styles.cardLink} href={item.link.href}>
                    {item.link.label}{' '}
                    <span aria-hidden="true">{item.link.arrow}</span>
                  </Link>
                ))}
            </article>
          ))}

          {visibleItems.length === 0 && (
            <div className={styles.emptyState}>
              <h2>No news found</h2>
              <p>Try a different title, category, or keyword.</p>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
