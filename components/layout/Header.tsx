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
      <header className="nav">
        <a className="brand" href="/" aria-label="CSSA home" onClick={closeMenu}>
          <img src="/assets/cssa-logo-navy.png" alt="CSSA" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          <a href="/events">Events</a>
          <a href="/community">Community</a>
          <a href="/news">News</a>
        </nav>
        <a className="nav-contact" href="#contact">Contact ↗</a>
        <div className="mobile-menu">
          <button
            type="button"
            className="mobile-menu-button"
            aria-label="Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-menu-panel" role="dialog" aria-modal="true" aria-label="Site menu">
          <button type="button" className="mobile-menu-close" aria-label="Close menu" onClick={closeMenu}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          </button>
          <nav className="mobile-menu-links" aria-label="Mobile primary">
            <a href="/events" onClick={closeMenu}>Events</a>
            <a href="/community" onClick={closeMenu}>Community</a>
            <a href="/news" onClick={closeMenu}>News</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
          </nav>
        </div>
      )}
    </>
  );
}
