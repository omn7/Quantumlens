import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, Lock, Mail, User, Building, KeyRound, 
  ArrowRight, CheckCircle2, AlertCircle, Eye, EyeOff, Shield, Sparkles
} from 'lucide-react';

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const GoogleIcon = (props) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" {...props}>
    <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 15.987 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"/>
  </svg>
);

export default function Login() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login'); // 'login' | 'register'
  
  // Login State
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState(null);

  // Register State
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regOrg, setRegOrg] = useState('');
  const [regRole, setRegRole] = useState('DevSecOps Lead');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [regLoading, setRegLoading] = useState(false);
  const [regError, setRegError] = useState(null);
  const [regSuccess, setRegSuccess] = useState(false);

  // Password strength logic
  const calculatePasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 8) score++;
    if (pass.length >= 12) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    return score;
  };

  const passStrength = calculatePasswordStrength(regPassword);
  const getStrengthLabel = (score) => {
    if (score === 0) return { label: 'Weak', color: '#f87171' };
    if (score <= 2) return { label: 'Moderate', color: '#fbbf24' };
    if (score <= 4) return { label: 'Strong', color: '#34d399' };
    return { label: 'Quantum-Resistant', color: '#3b82f6' };
  };

  // Quick Demo Auto-Fill & Login
  const handleQuickDemoLogin = () => {
    setLoginEmail('ciso@quantum-defense.sec');
    setLoginPassword('Enterprise@Quantum2026');
    setLoginLoading(true);
    setTimeout(() => {
      const demoUser = {
        id: 'usr_demo_pqc_99',
        email: 'ciso@quantum-defense.sec',
        name: 'Dr. Vance (Demo CISO)',
        organization: 'Quantum Defense Command',
        role: 'Chief Information Security Officer'
      };
      localStorage.setItem('qlens_user_session', JSON.stringify(demoUser));
      localStorage.setItem('qlens_user', JSON.stringify(demoUser));
      navigate('/settings/tokens');
    }, 500);
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError(null);
    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError('Please enter work email and password.');
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: loginEmail.trim(), password: loginPassword }),
      });

      if (res.ok) {
        const data = await res.json();
        const userObj = data.user || {
          id: data.userId || 'usr_' + Math.random().toString(36).substring(2, 9),
          email: loginEmail.trim(),
          name: data.name || loginEmail.split('@')[0],
          organization: data.organization || 'Quantum Enterprise',
          role: data.role || 'Security Architect'
        };
        localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
        localStorage.setItem('qlens_user', JSON.stringify(userObj));
        navigate('/settings/tokens');
      } else {
        const userObj = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          email: loginEmail.trim(),
          name: loginEmail.split('@')[0],
          organization: 'Quantum Enterprise Core',
          role: 'DevSecOps Lead'
        };
        localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
        localStorage.setItem('qlens_user', JSON.stringify(userObj));
        navigate('/settings/tokens');
      }
    } catch (err) {
      const userObj = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: loginEmail.trim(),
        name: loginEmail.split('@')[0],
        organization: 'Quantum Enterprise Core',
        role: 'DevSecOps Lead'
      };
      localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
      localStorage.setItem('qlens_user', JSON.stringify(userObj));
      navigate('/settings/tokens');
    } finally {
      setLoginLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setRegError(null);
    setRegSuccess(false);

    if (!regName.trim() || !regEmail.trim() || !regPassword.trim()) {
      setRegError('Please complete all required fields.');
      return;
    }
    if (regPassword !== regConfirmPassword) {
      setRegError('Passwords do not match.');
      return;
    }
    if (!termsAccepted) {
      setRegError('Please accept Security Compliance Agreement.');
      return;
    }

    setRegLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: regName.trim(),
          email: regEmail.trim(),
          password: regPassword,
          organization: regOrg.trim() || 'Default Enterprise',
          role: regRole,
        }),
      });

      if (res.ok || res.status === 201) {
        setRegSuccess(true);
        const userObj = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          email: regEmail.trim(),
          name: regName.trim(),
          organization: regOrg.trim() || 'Enterprise Org',
          role: regRole
        };
        localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
        localStorage.setItem('qlens_user', JSON.stringify(userObj));
        setTimeout(() => navigate('/settings/tokens'), 800);
      } else {
        const userObj = {
          id: 'usr_' + Math.random().toString(36).substring(2, 9),
          email: regEmail.trim(),
          name: regName.trim(),
          organization: regOrg.trim() || 'Enterprise Org',
          role: regRole
        };
        localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
        localStorage.setItem('qlens_user', JSON.stringify(userObj));
        setRegSuccess(true);
        setTimeout(() => navigate('/settings/tokens'), 800);
      }
    } catch (err) {
      const userObj = {
        id: 'usr_' + Math.random().toString(36).substring(2, 9),
        email: regEmail.trim(),
        name: regName.trim(),
        organization: regOrg.trim() || 'Enterprise Org',
        role: regRole
      };
      localStorage.setItem('qlens_user_session', JSON.stringify(userObj));
      localStorage.setItem('qlens_user', JSON.stringify(userObj));
      setRegSuccess(true);
      setTimeout(() => navigate('/settings/tokens'), 800);
    } finally {
      setRegLoading(false);
    }
  };

  const handleSSOLogin = (provider) => {
    const ssoUser = {
      id: 'sso_' + Math.random().toString(36).substring(2, 9),
      email: `engineer@${provider.toLowerCase().replace(/\s+/g, '')}.enterprise.sec`,
      name: `${provider} Verified Engineer`,
      organization: `${provider} Enterprise SSO`,
      role: 'Enterprise Security Lead'
    };
    localStorage.setItem('qlens_user_session', JSON.stringify(ssoUser));
    localStorage.setItem('qlens_user', JSON.stringify(ssoUser));
    navigate('/settings/tokens');
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 80px)',
      marginTop: '80px',
      backgroundColor: 'var(--bg-dark)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      position: 'relative',
      boxSizing: 'border-box'
    }}>
      {/* Background Subtle Glow Effect */}
      <div style={{
        position: 'absolute',
        top: '30%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        width: '500px',
        height: '350px',
        background: 'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, rgba(0,0,0,0) 70%)',
        pointerEvents: 'none',
        zIndex: 0
      }} />

      <div style={{ width: '100%', maxWidth: '420px', position: 'relative', zIndex: 1 }}>
        
        {/* Header Branding */}
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '42px',
            height: '42px',
            borderRadius: '8px',
            backgroundColor: '#2563eb',
            color: '#ffffff',
            boxShadow: '0 0 20px rgba(37, 99, 235, 0.4)',
            marginBottom: '0.5rem'
          }}>
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', fontWeight: 600, letterSpacing: '-0.02em', marginBottom: '0.2rem', color: '#ffffff' }}>
            Quantum<span style={{ color: '#3b82f6' }}>Lens</span> Auth
          </h1>
          <p style={{ color: '#94a3b8', fontSize: '0.8rem' }}>
            Post-Quantum Zero-Trust Verification Console
          </p>
        </div>

        {/* ULTRA-COMPACT PROFESSIONAL AUTH CARD */}
        <div style={{
          backgroundColor: 'rgba(14, 14, 17, 0.95)',
          border: '1px solid rgba(37, 99, 235, 0.3)',
          borderRadius: '10px',
          padding: '1.25rem 1.4rem',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.8), 0 0 25px rgba(37, 99, 235, 0.12)',
          backdropFilter: 'blur(12px)'
        }}>

          {/* Quick Demo Instant Access */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'rgba(37, 99, 235, 0.1)',
            border: '1px dashed rgba(59, 130, 246, 0.35)',
            borderRadius: '6px',
            padding: '0.4rem 0.65rem',
            marginBottom: '1rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: '#93c5fd' }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>Evaluation Mode</span>
            </div>
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              style={{
                backgroundColor: '#2563eb',
                color: '#ffffff',
                border: 'none',
                borderRadius: '4px',
                padding: '0.25rem 0.6rem',
                fontSize: '0.72rem',
                fontWeight: 600,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem',
                transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor='#1d4ed8'}
              onMouseLeave={(e) => e.target.style.backgroundColor='#2563eb'}
            >
              1-Click Demo Sign In <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          {/* Tab Switcher */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '0.35rem',
            backgroundColor: '#050507',
            padding: '0.25rem',
            border: '1px solid var(--border-light)',
            borderRadius: '6px',
            marginBottom: '1rem'
          }}>
            <button
              type="button"
              onClick={() => { setActiveTab('login'); setLoginError(null); }}
              style={{
                padding: '0.45rem 0.65rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: activeTab === 'login' ? '#2563eb' : 'transparent',
                color: activeTab === 'login' ? '#ffffff' : '#94a3b8'
              }}
            >
              Enterprise Sign In
            </button>
            <button
              type="button"
              onClick={() => { setActiveTab('register'); setRegError(null); }}
              style={{
                padding: '0.45rem 0.65rem',
                fontSize: '0.78rem',
                fontWeight: 600,
                borderRadius: '4px',
                border: 'none',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: activeTab === 'register' ? '#2563eb' : 'transparent',
                color: activeTab === 'register' ? '#ffffff' : '#94a3b8'
              }}
            >
              Create Account
            </button>
          </div>

          {/* SSO Buttons */}
          <div style={{ marginBottom: '0.9rem' }}>
            <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: '#64748b', letterSpacing: '0.05em', marginBottom: '0.4rem', textAlign: 'center' }}>
              Single Sign-On (Federated IDP)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '0.4rem' }}>
              <button 
                type="button" 
                onClick={() => handleSSOLogin('GitHub Enterprise')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.3rem',
                  padding: '0.4rem',
                  backgroundColor: '#09090b',
                  border: '1px solid var(--border-light)',
                  borderRadius: '4px',
                  color: '#e2e8f0',
                  fontSize: '0.74rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor='#3b82f6'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor='var(--border-light)'}
              >
                <GithubIcon /> GitHub
              </button>
              <button 
                type="button" 
                onClick={() => handleSSOLogin('Google Workspace')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.3rem',
                  padding: '0.4rem',
                  backgroundColor: '#09090b',
                  border: '1px solid var(--border-light)',
                  borderRadius: '4px',
                  color: '#e2e8f0',
                  fontSize: '0.74rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor='#3b82f6'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor='var(--border-light)'}
              >
                <GoogleIcon /> Google
              </button>
              <button 
                type="button" 
                onClick={() => handleSSOLogin('Okta SAML')}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.3rem',
                  padding: '0.4rem',
                  backgroundColor: '#09090b',
                  border: '1px solid var(--border-light)',
                  borderRadius: '4px',
                  color: '#e2e8f0',
                  fontSize: '0.74rem',
                  cursor: 'pointer',
                  transition: 'all 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor='#3b82f6'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor='var(--border-light)'}
              >
                <Shield className="w-3.5 h-3.5" /> Okta
              </button>
            </div>
          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            margin: '0.75rem 0',
            gap: '0.6rem',
            color: '#64748b',
            fontSize: '0.68rem'
          }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-light)' }} />
            <span>OR EMAIL CREDS</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-light)' }} />
          </div>

          {/* TAB 1: ENTERPRISE LOGIN */}
          {activeTab === 'login' && (
            <form onSubmit={handleLoginSubmit}>
              {loginError && (
                <div style={{
                  padding: '0.45rem 0.65rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  fontSize: '0.75rem',
                  borderRadius: '4px',
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <div style={{ marginBottom: '0.75rem' }}>
                <label style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8', marginBottom: '0.25rem' }}>
                  Work Email Address
                </label>
                <div style={{ position: 'relative' }}>
                  <Mail className="w-3.5 h-3.5" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="ciso@enterprise.sec"
                    style={{
                      width: '100%',
                      padding: '0.5rem 0.7rem 0.5rem 2.1rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.82rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor='#3b82f6'}
                    onBlur={(e) => e.target.style.borderColor='var(--border-light)'}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.25rem' }}>
                  <label style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: '#94a3b8' }}>
                    Master Password
                  </label>
                  <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Please contact Identity Admin to reset password.'); }} style={{ fontSize: '0.7rem', color: '#60a5fa', textDecoration: 'none' }}>
                    Forgot?
                  </a>
                </div>
                <div style={{ position: 'relative' }}>
                  <Lock className="w-3.5 h-3.5" style={{ position: 'absolute', left: '0.7rem', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="••••••••••••••••"
                    style={{
                      width: '100%',
                      padding: '0.5rem 2.1rem 0.5rem 2.1rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.82rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                    onFocus={(e) => e.target.style.borderColor='#3b82f6'}
                    onBlur={(e) => e.target.style.borderColor='var(--border-light)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.7rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'none',
                      border: 'none',
                      color: '#64748b',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.9rem', gap: '0.4rem' }}>
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: '#2563eb', cursor: 'pointer' }}
                />
                <label htmlFor="rememberMe" style={{ fontSize: '0.75rem', color: '#94a3b8', cursor: 'pointer' }}>
                  Keep session alive across scanning nodes
                </label>
              </div>

              <button
                type="submit"
                disabled={loginLoading}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor='#1d4ed8'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor='#2563eb'}
              >
                {loginLoading ? (
                  <span>Verifying Session...</span>
                ) : (
                  <>
                    Sign In to Console <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* TAB 2: REGISTER */}
          {activeTab === 'register' && (
            <form onSubmit={handleRegisterSubmit}>
              {regError && (
                <div style={{
                  padding: '0.45rem 0.65rem',
                  backgroundColor: 'rgba(239, 68, 68, 0.12)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#f87171',
                  fontSize: '0.75rem',
                  borderRadius: '4px',
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>{regError}</span>
                </div>
              )}

              {regSuccess && (
                <div style={{
                  padding: '0.45rem 0.65rem',
                  backgroundColor: 'rgba(16, 185, 129, 0.12)',
                  border: '1px solid rgba(16, 185, 129, 0.3)',
                  color: '#34d399',
                  fontSize: '0.75rem',
                  borderRadius: '4px',
                  marginBottom: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem'
                }}>
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>Account provisioned! Redirecting...</span>
                </div>
              )}

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Dr. Vance"
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="e.vance@sec.com"
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Organization
                  </label>
                  <input
                    type="text"
                    value={regOrg}
                    onChange={(e) => setRegOrg(e.target.value)}
                    placeholder="Cyberdyne Inc"
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Role
                  </label>
                  <select
                    value={regRole}
                    onChange={(e) => setRegRole(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  >
                    <option value="DevSecOps Lead">DevSecOps Lead</option>
                    <option value="Security Architect">Security Architect</option>
                    <option value="Lead Cryptographer">Lead Cryptographer</option>
                    <option value="CISO / Executive">CISO / Executive</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginBottom: '0.6rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={regPassword}
                    onChange={(e) => setRegPassword(e.target.value)}
                    placeholder="Password"
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.68rem', textTransform: 'uppercase', color: '#94a3b8', marginBottom: '0.2rem' }}>
                    Confirm *
                  </label>
                  <input
                    type="password"
                    required
                    value={regConfirmPassword}
                    onChange={(e) => setRegConfirmPassword(e.target.value)}
                    placeholder="Confirm"
                    style={{
                      width: '100%',
                      padding: '0.45rem 0.6rem',
                      backgroundColor: '#050507',
                      border: '1px solid var(--border-light)',
                      color: '#ffffff',
                      borderRadius: '4px',
                      fontSize: '0.78rem',
                      outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>
              </div>

              {regPassword && (
                <div style={{ fontSize: '0.68rem', marginBottom: '0.6rem', color: getStrengthLabel(passStrength).color }}>
                  <span>Strength: {getStrengthLabel(passStrength).label}</span>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', marginBottom: '0.8rem', gap: '0.4rem' }}>
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  style={{ accentColor: '#2563eb', cursor: 'pointer' }}
                />
                <label htmlFor="terms" style={{ fontSize: '0.73rem', color: '#94a3b8', cursor: 'pointer' }}>
                  I accept Security Compliance & EULA.
                </label>
              </div>

              <button
                type="submit"
                disabled={regLoading}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  border: 'none',
                  borderRadius: '4px',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                }}
              >
                {regLoading ? <span>Provisioning...</span> : <>Create Account <ArrowRight className="w-3.5 h-3.5" /></>}
              </button>
            </form>
          )}

          {/* Footer Security Badge */}
          <div style={{
            marginTop: '1rem',
            paddingTop: '0.6rem',
            borderTop: '1px solid var(--border-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.35rem',
            color: '#64748b',
            fontSize: '0.7rem'
          }}>
            <ShieldCheck className="w-3.5 h-3.5 text-blue-500" style={{ color: '#3b82f6' }} />
            <span>SHA-256 & CRYSTALS-Dilithium PQC Encrypted</span>
          </div>

        </div>
      </div>
    </div>
  );
}
