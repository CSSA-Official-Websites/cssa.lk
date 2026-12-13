'use client';

import { useMemo, useRef, useState } from 'react';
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
    ...(item.description ?? []),
    ...(item.gallery?.map((image) => `${image.alt} ${image.caption}`) ?? []),
  ].join(' '));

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
        <h1 id="news-heading">News from CSSA</h1>
        <p>
          Updates, announcements, and stories from the Computer Science
          Students&apos; Association at the University of Kelaniya.
        </p>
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
              strokeWidth="2"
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
              placeholder="Search by title, category, or description"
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
            <p>Search all CSSA news</p>
          </div>
        </div>
      </section>

      <section className={styles.list} aria-label="CSSA news articles">
        <div className={styles.listInner}>
          {visibleItems.map((item) => (
            <article className={styles.card} key={item.id}>
              <div>
                <div className={styles.cardHeader}>
                  <h2>{item.title}</h2>
                  <span className={styles.category}>{item.category}</span>
                </div>
                <p className={styles.summary}>{item.body}</p>
              </div>

              {item.description && (
                <div className={styles.description}>
                  {item.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}

              {item.gallery && (
                <div className={styles.gallery} aria-label={`${item.title} image gallery`}>
                  {item.gallery.map((image) => (
                    <figure key={image.src}>
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={1200}
                        height={800}
                        loading="lazy"
                        decoding="async"
                      />
                      <figcaption>{image.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              )}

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
