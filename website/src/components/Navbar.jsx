import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Eye, ExternalLink, Menu, X } from 'lucide-react'

import { SiGithub, SiNpm } from 'react-icons/si'

export default function Navbar() {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/docs', label: 'Docs' },
    { to: '/setup', label: 'Setup' },
    { to: '/community', label: 'Community' },
  ];

  return (
    <nav className="navbar">
      <div className="container nav-container">
        <div className="nav-logo-wrapper">
          <Link to="/" className="nav-logo" onClick={() => setIsMobileMenuOpen(false)}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: '38px',
              height: '38px',
              border: '1px solid var(--border-active)',
              backgroundColor: 'var(--bg-card)',
              color: 'var(--color-primary)'
            }}>
              <Eye className="w-5 h-5" />
            </div>
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: '400' }}>
              Quantum<span style={{ color: 'var(--color-primary)' }}>Lens</span>
            </span>
            <span className="technical-stamp" style={{ margin: 0, padding: '0.15rem 0.4rem', fontSize: '0.55rem' }}>v1.6</span>
          </Link>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        <div className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          {links.map((l) => (
            <Link 
              key={l.to} 
              to={l.to} 
              className={`nav-link ${pathname === l.to ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}

          <div className="nav-social-btns flex gap-2">
            <a 
              href="https://www.npmjs.com/package/quantumlens" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary btn-sm flex items-center gap-1"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
            >
              <SiNpm size={15} />
              <span>NPM</span>
            </a>
            <a 
              href="https://github.com/quantumlens/quantumlens" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary btn-sm flex items-center gap-1"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
            >
              <SiGithub size={15} />
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
