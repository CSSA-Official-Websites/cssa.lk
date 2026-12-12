'use client';

import { useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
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
          aria-controls="mobile-menu-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </button>
        <nav id="mobile-menu-links" className="mobile-menu-links" aria-label="Mobile primary" hidden={!menuOpen}>
          <a href="/events" onClick={closeMenu}>Events</a>
          <a href="/community" onClick={closeMenu}>Community</a>
          <a href="/news" onClick={closeMenu}>News</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
