import { useState } from 'react';
import './Header.css';

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a className="header__brand" href="#top" aria-label="Divya Patel, back to top">
        DP<span>.</span>
      </a>

      <button
        className="header__toggle"
        type="button"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen((value) => !value)}
      >
        <span className="visually-hidden">{open ? 'Close menu' : 'Open menu'}</span>
        <span className="header__bars" aria-hidden="true" />
      </button>

      <nav
        id="main-nav"
        className={`header__nav${open ? ' is-open' : ''}`}
        aria-label="Main"
      >
        <ul className="header__links">
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
