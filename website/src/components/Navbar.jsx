import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Eye, ExternalLink, Menu, X, LogIn } from 'lucide-react'

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const NpmIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" {...props}>
    <path d="M1.763 0C.786 0 0 .786 0 1.763v20.474C0 23.214.786 24 1.763 24h20.474c.977 0 1.763-.786 1.763-1.763V1.763C24 .786 23.214 0 22.237 0zM5.13 5.323l13.837.019-.009 13.836h-3.464l.01-10.382h-3.456L12.04 19.17H5.113z" />
  </svg>
);

export default function Navbar() {
  const { pathname } = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const links = [
    { to: '/', label: 'Home' },
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/settings/tokens', label: 'PAT Tokens' },
    { to: '/login', label: 'Sign In' },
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
            <Link
              to="/login"
              className="btn btn-primary btn-sm flex items-center gap-1"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </Link>
            <a 
              href="https://github.com/quantumlens/quantumlens" 
              target="_blank" 
              rel="noreferrer" 
              className="btn btn-secondary btn-sm flex items-center gap-1"
              style={{ textTransform: 'none', letterSpacing: 'normal' }}
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
