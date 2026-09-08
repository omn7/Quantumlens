import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Eye, Menu, X, User, Key, LogIn, LogOut, ShieldCheck, ChevronDown, UserPlus, LayoutDashboard } from 'lucide-react'

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

export default function Navbar() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [user, setUser] = useState(null);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const checkUser = () => {
      const savedUser = localStorage.getItem("qlens_user_session") || localStorage.getItem("qlens_user");
      if (savedUser) {
        try {
          setUser(JSON.parse(savedUser));
        } catch (e) {
          setUser(null);
        }
      } else {
        setUser(null);
      }
    };

    checkUser();
    window.addEventListener("storage", checkUser);
    return () => window.removeEventListener("storage", checkUser);
  }, [pathname]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("qlens_user_session");
    localStorage.removeItem("qlens_user");
    setUser(null);
    setIsProfileOpen(false);
    navigate("/");
  };

  const navLinks = [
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
          {navLinks.map((l) => (
            <Link 
              key={l.to} 
              to={l.to} 
              className={`nav-link ${pathname === l.to ? 'active' : ''}`}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {l.label}
            </Link>
          ))}

          <div className="nav-social-btns flex items-center gap-3">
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

            {/* Profile Dropdown Container */}
            <div ref={dropdownRef} style={{ position: 'relative' }}>
              <button
                type="button"
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.4rem 0.75rem',
                  backgroundColor: user ? 'rgba(0, 240, 255, 0.08)' : 'var(--bg-card)',
                  border: user ? '1px solid var(--color-primary)' : '1px solid var(--border-color)',
                  borderRadius: '4px',
                  color: user ? 'var(--color-primary)' : 'var(--color-text)',
                  cursor: 'pointer',
                  fontSize: '0.85rem',
                  fontWeight: 500,
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: user ? 'var(--color-primary)' : 'rgba(255, 255, 255, 0.1)',
                  color: user ? '#000000' : 'var(--color-text)',
                  fontWeight: 700,
                  fontSize: '0.75rem'
                }}>
                  {user ? (user.name ? user.name[0].toUpperCase() : 'U') : <User className="w-3.5 h-3.5" />}
                </div>

                <span>{user ? user.name.split(' ')[0] : 'Profile'}</span>
                <ChevronDown className="w-3.5 h-3.5" style={{ transform: isProfileOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.2s ease' }} />
              </button>

              {/* Profile Dropdown Menu */}
              {isProfileOpen && (
                <div style={{
                  position: 'absolute',
                  right: 0,
                  top: 'calc(100% + 8px)',
                  width: '260px',
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-color)',
                  borderRadius: '6px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
                  padding: '0.5rem',
                  zIndex: 1000,
                  backdropFilter: 'blur(10px)'
                }}>
                  {user ? (
                    <>
                      <div style={{
                        padding: '0.75rem',
                        borderBottom: '1px solid var(--border-color)',
                        marginBottom: '0.4rem'
                      }}>
                        <div style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--color-text)' }}>
                          {user.name}
                        </div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--color-text-dim)', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {user.email}
                        </div>
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.25rem',
                          marginTop: '0.4rem',
                          padding: '0.15rem 0.4rem',
                          backgroundColor: 'rgba(0, 240, 255, 0.1)',
                          border: '1px solid var(--color-primary)',
                          color: 'var(--color-primary)',
                          fontSize: '0.65rem',
                          borderRadius: '2px',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em'
                        }}>
                          <ShieldCheck className="w-3 h-3" /> VERIFIED PAT USER
                        </div>
                      </div>

                      <Link
                        to="/settings/tokens"
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.6rem 0.75rem',
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px',
                          transition: 'background-color 0.15s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-dark)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <Key className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        PAT Access Tokens
                      </Link>

                      <Link
                        to="/dashboard"
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.6rem 0.75rem',
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px',
                          transition: 'background-color 0.15s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-dark)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LayoutDashboard className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        Security Console
                      </Link>

                      <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.4rem 0' }} />

                      <button
                        type="button"
                        onClick={handleLogout}
                        style={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.6rem 0.75rem',
                          color: 'var(--color-danger)',
                          backgroundColor: 'transparent',
                          border: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 0, 85, 0.1)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </>
                  ) : (
                    <>
                      <Link
                        to="/login"
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.65rem 0.75rem',
                          color: 'var(--color-text)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px',
                          fontWeight: 600
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-dark)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <LogIn className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        Sign In (Enterprise Login)
                      </Link>

                      <Link
                        to="/login"
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.65rem 0.75rem',
                          color: 'var(--color-text-dim)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-dark)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <UserPlus className="w-4 h-4" />
                        Create Account
                      </Link>

                      <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0.4rem 0' }} />

                      <Link
                        to="/settings/tokens"
                        onClick={() => setIsProfileOpen(false)}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.6rem',
                          padding: '0.65rem 0.75rem',
                          color: 'var(--color-text-dim)',
                          textDecoration: 'none',
                          fontSize: '0.85rem',
                          borderRadius: '4px'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-dark)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                      >
                        <Key className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                        PAT Token Management
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </nav>
  );
}
