'use client';

import { useEffect, useRef, useState } from 'react';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const topOpen = useRef<SVGAnimateElement>(null);
  const topClose = useRef<SVGAnimateElement>(null);
  const bottomOpen = useRef<SVGAnimateElement>(null);
  const bottomClose = useRef<SVGAnimateElement>(null);
  const middlePointsOpen = useRef<SVGAnimateElement>(null);
  const middleOpacityOpen = useRef<SVGAnimateElement>(null);
  const middlePointsClose = useRef<SVGAnimateElement>(null);
  const middleOpacityClose = useRef<SVGAnimateElement>(null);

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const animations = [topOpen.current, topClose.current, middlePointsOpen.current, middleOpacityOpen.current, middlePointsClose.current, middleOpacityClose.current, bottomOpen.current, bottomClose.current];
    animations.forEach((animation) => animation?.setAttribute('dur', reduce ? '0.01s' : '0.24s'));
    const target = menuOpen
      ? [topOpen.current, middlePointsOpen.current, middleOpacityOpen.current, bottomOpen.current]
      : [topClose.current, middlePointsClose.current, middleOpacityClose.current, bottomClose.current];
    target.forEach((animation) => animation?.beginElement());
  }, [menuOpen]);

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
        </nav>
        <a className="nav-contact" href="#contact">Contact ↗</a>
        <div className="mobile-menu">
          <button
            type="button"
            className="mobile-menu-button"
            aria-label={menuOpen ? 'Close menu' : 'Menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2 12, 16 12"
              >
                <animate
                  ref={bottomOpen}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="2 12, 16 12;2 9, 16 9;3.5 15, 15 3.5"
                />
                <animate
                  ref={bottomClose}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="3.5 15, 15 3.5;2 9, 16 9;2 12, 16 12"
                />
              </polyline>
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2 5, 16 5"
              >
                <animate
                  ref={topOpen}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="2 5, 16 5;2 9, 16 9;3.5 3.5, 15 15"
                />
                <animate
                  ref={topClose}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="3.5 3.5, 15 15;2 9, 16 9;2 5, 16 5"
                />
              </polyline>
              <polyline
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points="2 9, 16 9"
              >
                <animate
                  ref={middlePointsOpen}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="2 9, 16 9;2 9, 16 9;9 9, 9 9"
                />
                <animate
                  ref={middleOpacityOpen}
                  attributeName="opacity"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="1;1;0"
                />
                <animate
                  ref={middlePointsClose}
                  attributeName="points"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="9 9, 9 9;2 9, 16 9;2 9, 16 9"
                />
                <animate
                  ref={middleOpacityClose}
                  attributeName="opacity"
                  keyTimes="0;0.5;1"
                  dur="0.24s"
                  begin="indefinite"
                  fill="freeze"
                  calcMode="spline"
                  keySplines="0.42, 0, 1, 1;0, 0, 0.58, 1"
                  values="0;1;1"
                />
              </polyline>
            </svg>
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
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </>
  );
}
