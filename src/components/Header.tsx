import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Mail, Menu, X } from 'lucide-react';
import { WakeUpLogo } from './WakeUpLogo';

const NAV_ITEMS = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
  { to: '/faq', label: 'FAQ' },
];

interface HeaderProps {
  onContactSupport: () => void;
}

export function Header({ onContactSupport }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <NavLink to="/faq" className="brand-link" aria-label="WakeUp Legal & Support Home">
            <WakeUpLogo size={30} />
            <span className="brand-badge">
              <span>WakeUp</span>
              <span className="brand-tag">Legal &amp; Support</span>
            </span>
          </NavLink>

          <nav className="desktop-nav" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onContactSupport}
            >
              <Mail size={15} aria-hidden="true" />
              <span>Contact Support</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-nav-panel${mobileOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) => `mobile-nav-link${isActive ? ' active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            {item.label}
          </NavLink>
        ))}

        <div className="mobile-nav-divider" />

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => {
            setMobileOpen(false);
            onContactSupport();
          }}
        >
          <Mail size={15} aria-hidden="true" />
          <span>Contact Support</span>
        </button>
      </nav>
    </>
  );
}
