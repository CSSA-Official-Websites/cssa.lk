export default function Header() {
  return (
    <header className="nav">
      <a className="brand" href="/" aria-label="CSSA home">
        <img src="/assets/cssa-logo-navy.png" alt="CSSA" />
      </a>
      <nav className="nav-links" aria-label="Primary">
        <a href="/events">Events</a>
        <a href="/community">Community</a>
        <a href="/news">News</a>
      </nav>
      <a className="nav-contact" href="#contact">Contact ↗</a>
      <details className="mobile-menu">
        <summary aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <line x1="4" y1="7" x2="20" y2="7" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <line x1="4" y1="17" x2="20" y2="17" />
          </svg>
        </summary>
        <nav className="mobile-menu-links" aria-label="Mobile primary">
          <a href="/events">Events</a>
          <a href="/community">Community</a>
          <a href="/news">News</a>
          <a href="#contact">Contact</a>
        </nav>
      </details>
    </header>
  );
}
