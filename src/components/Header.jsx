import { useState } from 'react';
import { MenuIcon, MoonIcon, SunIcon } from './Icons';

const NAV_ITEMS = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#articles', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
];

export default function Header({ theme, onToggleTheme, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a href="#top" className="brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>Sahil Deep Mehra</span>
        </a>

        <nav aria-label="Primary">
          <ul className={`nav-links ${menuOpen ? 'is-open' : ''}`} id="nav-links">
            {NAV_ITEMS.map(({ href, label }) => {
              const id = href.slice(1);
              return (
                <li key={href}>
                  <a
                    href={href}
                    className={activeSection === id ? 'active' : undefined}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            className="icon-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle color theme"
            title="Toggle theme"
          >
            {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
          </button>

          <button
            className="icon-btn menu-toggle"
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="nav-links"
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  );
}
