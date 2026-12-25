'use client';

import { useEffect, useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`nav${menuOpen ? ' menu-open' : ''}`}>
        <a className="brand" href="/" aria-label="CSSA home" onClick={closeMenu}>
          <img src="/assets/cssa-logo-navy.png" alt="CSSA" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="/events">Events</a>
          <a href="/community">Community</a>
          <a href="/news">News</a>
          <a href="/store">Store</a>
        </nav>
        <a className="nav-contact" href="#contact">Contact</a>
        <div className="mobile-menu">
          <button
            type="button"
            className={`mobile-menu-button${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="hamburger" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        className={`mobile-menu-panel${menuOpen ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={menuOpen}
        aria-hidden={!menuOpen}
        aria-label="Site menu"
      >
        <nav className="mobile-menu-links" aria-label="Mobile primary">
          <a href="/events" onClick={closeMenu}>Events</a>
          <a href="/community" onClick={closeMenu}>Community</a>
          <a href="/news" onClick={closeMenu}>News</a>
          <a href="/store" onClick={closeMenu}>Store</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </>
  );
}
