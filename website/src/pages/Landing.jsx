import { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Shield, Search, BarChart3, FileCode2, Brain, Layers, Cpu, Clock, 
  Database, Globe, Zap, ArrowRight, Copy, Check, Terminal as TerminalIcon,
  CheckCircle2, Lock, Package, Key, ShieldCheck, Sparkles, Activity,
  Sliders, TrendingUp, AlertTriangle, ChevronRight, ChevronDown, FileJson
} from 'lucide-react'
import './Landing.css'
import SpotlightCard from '../components/SpotlightCard'

const PIP_INSTALL_CMD = "pip install quantumlens";
const WINDOWS_INSTALL_CMD = "powershell -c \"iwr https://quantumlens.io/install.ps1 | iex\"";
const UNIX_INSTALL_CMD = "curl -fsSL https://quantumlens.io/install.sh | bash";

export default function Landing() {
  const [copiedText, setCopiedText] = useState('');
  const [featuresTab, setFeaturesTab] = useState('core'); // core, mosca, blast
  
  // Cryptographic Overview Simulation State
  const [simPreset, setSimPreset] = useState('finance'); // finance, healthcare, gov, modern, custom
  const [simX, setSimX] = useState(15); // Shelf life X (years)
  const [simY, setSimY] = useState(5);  // Migration time Y (years)
  const [simZ, setSimZ] = useState(8);  // CRQC arrival Z (years)
  const [isSimRunning, setIsSimRunning] = useState(false);

  // Derived simulation metrics
  const totalXY = simX + simY;
  const hndlExposure = Math.max(0, totalXY - simZ);
  const isVulnerable = totalXY > simZ;
  const agilityScore = isVulnerable ? Math.max(42, 98 - hndlExposure * 3) : 98;
  const criticalAssets = isVulnerable ? Math.min(36, 10 + hndlExposure * 2) : 2;
  const eccAssets = isVulnerable ? 14 : 4;
  const pqcAssets = isVulnerable ? Math.max(4, 46 - criticalAssets - eccAssets) : 40;
  const totalAssets = criticalAssets + eccAssets + pqcAssets;
  const criticalPercent = Math.round((criticalAssets / totalAssets) * 100);
  const eccPercent = Math.round((eccAssets / totalAssets) * 100);
  const pqcPercent = 100 - criticalPercent - eccPercent;

  const handleSelectPreset = (preset) => {
    setSimPreset(preset);
    if (preset === 'finance') {
      setSimX(15); setSimY(5); setSimZ(8);
    } else if (preset === 'healthcare') {
      setSimX(20); setSimY(4); setSimZ(9);
    } else if (preset === 'gov') {
      setSimX(25); setSimY(7); setSimZ(7);
    } else if (preset === 'modern') {
      setSimX(2); setSimY(1); setSimZ(10);
    }
  };

  const triggerSimPulse = () => {
    setIsSimRunning(true);
    setTimeout(() => {
      setIsSimRunning(false);
    }, 600);
  };
  
  // OS Quick Install Toggles
  const [installerOS, setInstallerOS] = useState('pip'); // pip, windows, unix
  const [isInstalling, setIsInstalling] = useState(false);
  const [installLines, setInstallLines] = useState([]);
  const installTerminalBottomRef = useRef(null);

  // Copy to clipboard utility
  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(id);
      setTimeout(() => setCopiedText(''), 2000);
    });
  };

  // Run Automated Installer Simulation
  const startInstallSimulation = async (os) => {
    if (isInstalling) return;
    setIsInstalling(true);
    setInstallLines([]);

    const log = (text, type = 'text', delay = 300) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          setInstallLines((prev) => [...prev, { text, type }]);
          resolve();
        }, delay);
      });
    };

    if (os === 'pip') {
      await log('$ ' + PIP_INSTALL_CMD, 'in', 120);
      await log('Collecting quantumlens...', 'text', 200);
      await log('Downloading quantumlens-1.6.0-py3-none-any.whl (2.4 MB)', 'muted', 280);
      await log('Installing dependencies: pyelftools, pefile, cyclonedx-python-lib, quantumlens', 'text', 350);
      await log('✓ Successfully installed quantumlens-1.6.0', 'ok', 220);
      await log('qlens --version => QuantumLens Engine v1.6.0', 'muted', 150);
      await log('✓ QuantumLens CLI registered. Run "quantumlens scan ." to audit your codebase.', 'warn', 250);
    } else if (os === 'windows') {
      await log('PowerShell - Global Setup Sequence Initiated', 'text', 100);
      await log('PS C:\\> ' + WINDOWS_INSTALL_CMD, 'in', 200);
      await log('quantumlens-installer: Fetching authenticated binary...', 'text', 280);
      await log('✓ Verified SHA-256 signature for quantumlens-win64.exe', 'ok', 200);
      await log('✓ Registered executable path: C:\\Program Files\\QuantumLens\\bin', 'ok', 280);
      await log('quantumlens scan --version => QuantumLens Engine v1.6.0', 'muted', 150);
      await log('✓ Installation complete! Run "quantumlens scan ." in PowerShell.', 'warn', 250);
    } else {
      await log('Bash - Linux / macOS Installer Sequence Started', 'text', 100);
      await log('$ ' + UNIX_INSTALL_CMD, 'in', 200);
      await log('quantumlens-installer: Checking environment (python3, gcc)...', 'text', 280);
      await log('✓ System requirements verified.', 'ok', 200);
      await log('sudo cp quantumlens /usr/local/bin/quantumlens', 'muted', 180);
      await log('✓ Executable permissions granted (chmod +x)', 'ok', 200);
      await log('quantumlens --version => QuantumLens Engine v1.6.0', 'muted', 150);
      await log('✓ Installation complete. Run "quantumlens scan ." to start audit.', 'warn', 250);
    }

    setIsInstalling(false);
  };

  useEffect(() => {
    if (installTerminalBottomRef.current) {
      installTerminalBottomRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [installLines]);

  return (
    <main className="landing-page-container" style={{ marginTop: '80px' }}>
      {/* Ambient Radial Background Orbs */}
      <div className="landing-bg-glow-hero" />
      <div className="landing-bg-glow-side" />

      {/* ─── BLOCK 1: 2-COLUMN HERO SECTION (Left Headline + Right Interface Preview) ─── */}
      <section className="landing-block" style={{ paddingTop: '3.5rem', paddingBottom: '3rem' }}>
        <div className="container">
          <div className="landing-hero-grid">
            
            {/* Left Column: Headline, Subtitle, Minimal CTAs */}
            <div className="landing-hero-left">
              <h1 className="hero-main-heading">
                <span className="hero-line-large">Discover Every Cipher.</span>
                <span className="hero-line-small">Eliminate Quantum Risk.</span>
              </h1>

              <p className="hero-main-subtitle">
                Automated static AST &amp; binary cryptographic discovery across 10+ languages, 
                Mosca's Theorem Harvest-Now-Decrypt-Later risk calculation, and instant CycloneDX v1.6 CBOM generation.
              </p>

              {/* Minimal & Clean Buttons */}
              <div className="hero-btn-group">
                <Link to="/dashboard" className="btn-minimal-primary">
                  <span>Launch Live Dashboard</span>
                  <ArrowRight size={15} />
                </Link>

                <a href="#installation" className="btn-minimal-secondary">
                  <TerminalIcon size={15} />
                  <span>One-Command Install</span>
                </a>

                <Link to="/docs" className="btn-minimal-accent">
                  <Sparkles size={15} />
                  <span>Cryptographic Docs</span>
                </Link>
              </div>
            </div>

            {/* Right Column: Cross-Diagonal UI Showcase (Blue UI Page + Bluish-White Purple Page) */}
            <div className="landing-hero-right">
              <div className="diagonal-showcase-wrapper">
                
                {/* 1. Deep Royal Blue UI Page (Top / Back Diagonal) */}
                <div className="diagonal-page-blue">
                  <div className="blue-page-header">
                    <div className="blue-page-title-row">
                      <span className="blue-pulse-dot" />
                      <span>Live Cryptographic Scanner</span>
                    </div>
                    <span className="blue-tag-target">NIST FIPS 203 Target</span>
                  </div>

                  <div className="blue-code-snippet">
                    <div><span className="blue-code-in">$ quantumlens scan .</span> --mode=deep</div>
                    <div>[INFO] AST Parser mapped 42 classical primitives</div>
                    <div><span className="blue-code-alert">[ALERT] HNDL Threat Window: 7.0 Years</span></div>
                    <div><span className="blue-code-ok">[CBOM] Serialized CycloneDX v1.6 Spec</span></div>
                  </div>

                  <div className="blue-mini-stats">
                    <div className="blue-stat-box">
                      <span className="blue-stat-val">42</span>
                      <span className="blue-stat-lbl">Primitives</span>
                    </div>
                    <div className="blue-stat-box">
                      <span className="blue-stat-val">10+</span>
                      <span className="blue-stat-lbl">Languages</span>
                    </div>
                    <div className="blue-stat-box">
                      <span className="blue-stat-val">94.2%</span>
                      <span className="blue-stat-lbl">Agility</span>
                    </div>
                  </div>
                </div>

                {/* 2. Bluish-White with Subtle Purple Shades UI Page (Bottom / Front Cross Diagonal) */}
                <div className="diagonal-page-white">
                  <div className="sample-interface-steps">
                    
                    {/* Step 1: Failed / Vulnerable Classical Primitive */}
                    <div className="sample-subcard">
                      <div className="sample-card-header">
                        <span className="sample-card-title">Detected Legacy Primitive</span>
                        <span className="sample-pill-badge badge-decline">✕ Vulnerable</span>
                      </div>
                      <div className="sample-props-grid">
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Primitive</span>
                          <span className="sample-prop-val">RSA-2048</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Location</span>
                          <span className="sample-prop-val">auth/jwt.py</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Threat</span>
                          <span className="sample-prop-val val-alert">HNDL Risk</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Target</span>
                          <span className="sample-prop-val">FIPS 203</span>
                        </div>
                      </div>
                    </div>

                    {/* Connector Arrow */}
                    <div className="sample-step-arrow">
                      <ChevronDown size={18} />
                    </div>

                    {/* Step 2: QuantumLens Synthesis Engine */}
                    <div className="sample-subcard" style={{ background: '#f8faff', borderColor: '#c7d2fe' }}>
                      <div className="sample-card-header">
                        <span className="sample-card-title">QuantumLens Engine</span>
                        <span className="sample-pill-badge badge-engine">Smart Analysis</span>
                      </div>
                      <div className="sample-props-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Scanner</span>
                          <span className="sample-prop-val">AST Matcher</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Mosca Matrix</span>
                          <span className="sample-prop-val">X+Y &gt; Z</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Remediation</span>
                          <span className="sample-prop-val">ML-KEM-768</span>
                        </div>
                      </div>
                      
                      {/* Animated Progress Bar */}
                      <div className="sample-progress-track">
                        <div className="sample-progress-fill" />
                      </div>
                      <div className="sample-progress-status">
                        <span>Analyzing</span>
                        <span>Synthesizing Wrapper</span>
                        <span>Verified</span>
                      </div>
                    </div>

                    {/* Connector Arrow */}
                    <div className="sample-step-arrow">
                      <ChevronDown size={18} />
                    </div>

                    {/* Step 3: Recovered / Post-Quantum Secured Code */}
                    <div className="sample-subcard" style={{ borderColor: '#bbf7d0' }}>
                      <div className="sample-card-header">
                        <span className="sample-card-title">NIST Post-Quantum Secured</span>
                        <span className="sample-pill-badge badge-success">✓ Quantum Safe</span>
                      </div>
                      <div className="sample-props-grid">
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Algorithm</span>
                          <span className="sample-prop-val">ML-KEM-768</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Standard</span>
                          <span className="sample-prop-val">FIPS 203</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Blast Audit</span>
                          <span className="sample-prop-val val-success">Zero Drop</span>
                        </div>
                        <div className="sample-prop-col">
                          <span className="sample-prop-label">Agility</span>
                          <span className="sample-prop-val val-success">94.2%</span>
                        </div>
                      </div>
                    </div>

                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─── BLOCK 2: CRYPTOGRAPHIC POSTURE SHOWCASE (Bluish-White with Purple Tint) ─── */}
      <section className="landing-block">
        <div className="container">
          
          <div className="posture-showcase-container">
            
            {/* Top Bar inside Showcase */}
            <div className="posture-top-row">
              <div className="posture-top-left">
                <span className="posture-top-title">Cryptographic Posture Overview</span>
                <div className="posture-live-pill">
                  <span className="posture-live-dot" />
                  <span>Live Simulation</span>
                </div>
              </div>

              <div className="posture-top-right">
                <div className="posture-filter-btn">
                  <Clock size={13} />
                  <span>Active Parameters</span>
                </div>
                <Link to="/dashboard" className="posture-filter-btn" style={{ borderColor: '#c7d2fe', color: '#4f46e5' }}>
                  <Sliders size={13} />
                  <span>Launch Deep Inspector</span>
                </Link>
              </div>
            </div>

            {/* Interactive Simulation Controls Bar */}
            <div className="posture-sim-bar">
              <div className="sim-scenarios-row">
                <div className="sim-scenarios-label">
                  <Activity size={15} color="#6366f1" />
                  <span>Mosca Simulation Scenario</span>
                </div>
                <div className="sim-scenarios-pills">
                  <button 
                    className={`sim-btn-preset ${simPreset === 'finance' ? 'active' : ''}`}
                    onClick={() => handleSelectPreset('finance')}
                  >
                    Banking / Financial Core
                  </button>
                  <button 
                    className={`sim-btn-preset ${simPreset === 'healthcare' ? 'active' : ''}`}
                    onClick={() => handleSelectPreset('healthcare')}
                  >
                    Healthcare EHR Records
                  </button>
                  <button 
                    className={`sim-btn-preset ${simPreset === 'gov' ? 'active' : ''}`}
                    onClick={() => handleSelectPreset('gov')}
                  >
                    Government Identity
                  </button>
                  <button 
                    className={`sim-btn-preset ${simPreset === 'modern' ? 'active' : ''}`}
                    onClick={() => handleSelectPreset('modern')}
                  >
                    Zero-Trust PQC API
                  </button>
                </div>
              </div>

              <div className="sim-sliders-row">
                <div className="sim-slider-group">
                  <div className="sim-slider-header">
                    <span>Shelf-Life (X):</span>
                    <strong>{simX} Years</strong>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="30" 
                    value={simX} 
                    onChange={(e) => { setSimX(Number(e.target.value)); setSimPreset('custom'); }}
                    className="sim-range-input" 
                  />
                </div>

                <div className="sim-slider-group">
                  <div className="sim-slider-header">
                    <span>Migration Time (Y):</span>
                    <strong>{simY} Years</strong>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="15" 
                    value={simY} 
                    onChange={(e) => { setSimY(Number(e.target.value)); setSimPreset('custom'); }}
                    className="sim-range-input" 
                  />
                </div>

                <div className="sim-slider-group">
                  <div className="sim-slider-header">
                    <span>CRQC Arrival (Z):</span>
                    <strong>{simZ} Years</strong>
                  </div>
                  <input 
                    type="range" 
                    min="3" 
                    max="20" 
                    value={simZ} 
                    onChange={(e) => { setSimZ(Number(e.target.value)); setSimPreset('custom'); }}
                    className="sim-range-input" 
                  />
                </div>

                <button 
                  className={`sim-pulse-btn ${isSimRunning ? 'running' : ''}`}
                  onClick={triggerSimPulse}
                  title="Recalculate Cryptographic Vectors"
                >
                  <Activity size={14} />
                  <span>{isSimRunning ? 'Simulating...' : 'Simulate Scan'}</span>
                </button>
              </div>
            </div>

            {/* 3-Column Bluish-White Grid Driven by Live Simulation */}
            <div className="posture-grid">
              
              {/* Card 1: Primitives Breakdown */}
              <div className="posture-module-card">
                <div>
                  <div className="posture-card-heading-row">
                    <span className="posture-card-title">Cryptographic Inventory</span>
                    {isVulnerable ? (
                      <span className="sample-pill-badge badge-decline">{criticalAssets} Critical</span>
                    ) : (
                      <span className="sample-pill-badge badge-success">Quantum Safe</span>
                    )}
                  </div>
                  <div className="posture-big-number">{totalAssets} Assets Mapped</div>
                  
                  {/* Segmented Palette Bar */}
                  <div className="posture-seg-bar">
                    <div className="seg-indigo" style={{ width: `${criticalPercent}%` }} title={`RSA Classical (${criticalPercent}%)`} />
                    <div className="seg-purple" style={{ width: `${eccPercent}%` }} title={`ECC Classical (${eccPercent}%)`} />
                    <div className="seg-cyan" style={{ width: `${pqcPercent}%` }} title={`NIST PQC Target (${pqcPercent}%)`} />
                  </div>

                  <div className="posture-list">
                    <div className="posture-row">
                      <span>RSA-2048 / 4096 (Classical)</span>
                      <strong style={{ color: criticalAssets > 5 ? '#dc2626' : '#64748b' }}>{criticalAssets} Assets</strong>
                    </div>
                    <div className="posture-row">
                      <span>ECDSA / ECDH P-256 (ECC)</span>
                      <strong style={{ color: '#a855f7' }}>{eccAssets} Assets</strong>
                    </div>
                    <div className="posture-row">
                      <span>ML-KEM / ML-DSA (NIST PQC)</span>
                      <strong style={{ color: '#16a34a' }}>{pqcAssets} Assets</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Mosca Theorem Risk Window */}
              <div className="posture-module-card">
                <div>
                  <div className="posture-card-heading-row">
                    <span className="posture-card-title">Mosca's Theorem (X + Y &gt; Z)</span>
                    {isVulnerable ? (
                      <span className="sample-pill-badge badge-decline">Active HNDL</span>
                    ) : (
                      <span className="sample-pill-badge badge-success">Protected</span>
                    )}
                  </div>
                  <div className="posture-big-number" style={{ color: isVulnerable ? '#dc2626' : '#16a34a' }}>
                    {hndlExposure} Years <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: 500 }}>{isVulnerable ? 'HNDL Window' : 'Margin of Safety'}</span>
                  </div>

                  {/* Simulated Dynamic Line Curve */}
                  <div style={{ height: '70px', width: '100%', margin: '0.5rem 0' }}>
                    <svg viewBox="0 0 300 70" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                      <defs>
                        <linearGradient id="curveGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor={isVulnerable ? "#dc2626" : "#16a34a"} stopOpacity="0.25" />
                          <stop offset="100%" stopColor={isVulnerable ? "#dc2626" : "#16a34a"} stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      <path d="M 0 55 Q 40 35, 80 40 T 160 20 T 230 45 T 300 10 L 300 70 L 0 70 Z" fill="url(#curveGrad)" />
                      <path d="M 0 55 Q 40 35, 80 40 T 160 20 T 230 45 T 300 10" fill="none" stroke={isVulnerable ? "#dc2626" : "#16a34a"} strokeWidth="2.2" />
                    </svg>
                  </div>

                  <div className="posture-list">
                    <div className="posture-row">
                      <span>Shelf-Life (X) + Migration (Y)</span>
                      <strong>{totalXY}.0 Years</strong>
                    </div>
                    <div className="posture-row">
                      <span>CRQC Threat Arrival (Z)</span>
                      <strong>{simZ}.0 Years</strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 3: 5-Area Blast Radius Readiness */}
              <div className="posture-module-card">
                <div>
                  <div className="posture-card-heading-row">
                    <span className="posture-card-title">Infrastructure Blast Radius</span>
                    <span className={`sample-pill-badge ${agilityScore >= 85 ? 'badge-success' : 'badge-decline'}`}>
                      {agilityScore >= 85 ? `${agilityScore}% Agility` : 'Action Required'}
                    </span>
                  </div>
                  <div className="posture-big-number">
                    {agilityScore} <span style={{ fontSize: '0.95rem', color: '#64748b', fontWeight: 500 }}>/ 100 Agility</span>
                  </div>

                  <div className="posture-list" style={{ gap: '0.65rem' }}>
                    <div className="posture-row">
                      <span>Database VARCHAR Caps</span>
                      <strong style={{ color: isVulnerable && simX > 15 ? '#d97706' : '#16a34a' }}>
                        {isVulnerable && simX > 15 ? 'WARN' : 'SAFE'}
                      </strong>
                    </div>
                    <div className="posture-row">
                      <span>JWT Cookie 4 KB Limit</span>
                      <strong style={{ color: isVulnerable && simY > 4 ? '#d97706' : '#16a34a' }}>
                        {isVulnerable && simY > 4 ? '1 WARN' : 'PASS'}
                      </strong>
                    </div>
                    <div className="posture-row">
                      <span>Network MTU 1500 Fragment</span>
                      <strong style={{ color: isVulnerable ? '#d97706' : '#16a34a' }}>
                        {isVulnerable ? '1 WARN' : 'PASS'}
                      </strong>
                    </div>
                    <div className="posture-row">
                      <span>Edge MCU RAM Footprint</span>
                      <strong style={{ color: isVulnerable && simX > 20 ? '#dc2626' : '#16a34a' }}>
                        {isVulnerable && simX > 20 ? 'FAIL' : 'OK'}
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Standards Row inside Container */}
            <div className="posture-standards-footer">
              <div>Standard: <strong>NIST FIPS 203 / 204 / 205</strong></div>
              <div>CBOM: <strong>OWASP CycloneDX v1.6</strong></div>
              <div>Discovery: <strong>ELF &amp; PE Binaries + AST</strong></div>
              <div>Status: <strong style={{ color: isVulnerable ? '#dc2626' : '#16a34a' }}>{isVulnerable ? 'HNDL Risk Active' : 'Quantum Safe'}</strong></div>
            </div>

          </div>

        </div>
      </section>


      {/* ─── BLOCK 3: 4-STEP WORKFLOW PIPELINE ─── */}
      <section className="landing-block">
        <div className="container">
          <div className="block-header-center">
            <div className="block-tag">
              <Zap size={13} />
              <span>Workflow Pipeline</span>
            </div>
            <h2 className="block-heading">Four Steps to <span className="text-accent-cyan">Post-Quantum Agility</span></h2>
            <p className="block-subtitle">
              From automated repository discovery to validated NIST FIPS compliance in an integrated developer pipeline.
            </p>
          </div>

          <div className="workflow-step-grid">
            {[
              {
                num: '01',
                title: 'Scan Code & Binaries',
                desc: 'Point QuantumLens at codebases across 10+ languages or compiled ELF/PE binaries for automated discovery.',
                icon: Search,
              },
              {
                num: '02',
                title: 'Evaluate Mosca Risk',
                desc: 'Computes inequality X + Y > Z to identify active Harvest-Now-Decrypt-Later windows and agility scores.',
                icon: Clock,
              },
              {
                num: '03',
                title: 'Generate CycloneDX CBOM',
                desc: 'Exports valid OWASP CycloneDX v1.6 Cryptographic Bills of Materials with NIST target mappings.',
                icon: FileCode2,
              },
              {
                num: '04',
                title: 'Synthesize Migration Diffs',
                desc: 'Air-gapped AI Co-Pilot generates drop-in hybrid KEM/DEM wrappers and FIPS-203 refactoring patches.',
                icon: Brain,
              },
            ].map((s) => {
              const IconComp = s.icon
              return (
                <SpotlightCard key={s.num} className="workflow-step-card" spotlightColor="rgba(56, 189, 248, 0.25)">
                  <div className="workflow-step-icon">
                    <IconComp size={20} />
                  </div>
                  <span className="workflow-step-num">Step {s.num}</span>
                  <h3 className="workflow-step-title">{s.title}</h3>
                  <p className="workflow-step-desc">{s.desc}</p>
                </SpotlightCard>
              )
            })}
          </div>
        </div>
      </section>


      {/* ─── BLOCK 4: CODE REMEDIATION ENGINE (Bluish-White with Purple Tint) ─── */}
      <section className="landing-block">
        <div className="container">
          <div className="remediation-block-card">
            
            <div className="remediation-top-header">
              <div className="remediation-header-text">
                <span className="remediation-tag-pill">Code Remediation Engine</span>
                <h2 className="remediation-title-clean">
                  Turn Classical Vulnerabilities into <span className="text-accent-indigo">Quantum-Safe Code</span>
                </h2>
                <p className="remediation-desc-clean">
                  A detected classical cipher isn't a dead end. QuantumLens inspects protocol context, 
                  evaluates parameter weights, and synthesizes NIST FIPS-203 hybrid ML-KEM refactoring diffs.
                </p>
              </div>

              <Link to="/docs#ai-copilot" className="btn-minimal-primary" style={{ alignSelf: 'center' }}>
                <span>Inspect AI Heuristics</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            {/* 3-Step Flow Diagram */}
            <div className="remediation-3step-row">
              <div className="remediation-step-item">
                <div className="remediation-step-item-title" style={{ color: '#dc2626' }}>❌ Legacy Primitive</div>
                <div className="remediation-step-item-desc">RSA-2048 / ECDH P-256 Key Exchange</div>
              </div>

              <div className="remediation-arrow">
                <ArrowRight size={20} />
              </div>

              <div className="remediation-step-item" style={{ background: '#eef2ff', borderColor: '#c7d2fe' }}>
                <div className="remediation-step-item-title" style={{ color: '#4f46e5' }}>⚡ QuantumLens Synthesis Engine</div>
                <div className="remediation-step-item-desc">AST Parser + Local Ollama Hybrid Wrapper Synthesis</div>
              </div>

              <div className="remediation-arrow">
                <ArrowRight size={20} />
              </div>

              <div className="remediation-step-item">
                <div className="remediation-step-item-title" style={{ color: '#16a34a' }}>✓ NIST PQC Target</div>
                <div className="remediation-step-item-desc">FIPS 203 ML-KEM-768 Hybrid Encapsulation</div>
              </div>
            </div>

            {/* Side-by-Side Code Diffs */}
            <div className="remediation-diff-grid">
              <div className="remediation-diff-box">
                <div className="diff-box-top">
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8' }}>Legacy Asymmetric Wrapper</span>
                  <span className="diff-tag-legacy">Vulnerable RSA / HNDL</span>
                </div>
                <pre className="diff-code-body">
                  <code>{`// Classical RSA Key Exchange (Critical Quantum Threat)
KeyFactory kf = KeyFactory.getInstance("RSA");
PrivateKey rsaKey = kf.generatePrivate(new RSAPrivateKeySpec(mod, exp));

Cipher cipher = Cipher.getInstance("RSA/ECB/OAEPWithSHA-256");
cipher.init(Cipher.DECRYPT_MODE, rsaKey);
byte[] sharedSecret = cipher.doFinal(encData);`}</code>
                </pre>
              </div>

              <div className="remediation-diff-box">
                <div className="diff-box-top">
                  <span style={{ fontSize: '0.8rem', fontWeight: 500, color: '#94a3b8' }}>QuantumLens NIST PQC Wrapper</span>
                  <span className="diff-tag-pqc">NIST FIPS 203 ML-KEM</span>
                </div>
                <pre className="diff-code-body">
                  <code>{`// Post-Quantum ML-KEM-768 Hybrid Wrapper (Quantum Safe)
MLKEMParameterSpec params = MLKEMParameterSpec.ml_kem_768;
KEM kem = KEM.getInstance("ML-KEM", "BCPQC");
KEM.Decapsulator decaps = kem.newDecapsulator(kemPrivateKey, params);

SecretKey sharedSecret = decaps.decapsulate(encapsulatedCiphertext);
// Zero database column expansion & MTU compliant`}</code>
                </pre>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─── BLOCK 5: ONE-COMMAND AUTOMATED INSTALLER ─── */}
      <section id="installation" className="landing-block">
        <div className="container">
          <div className="block-header-center">
            <div className="block-tag">
              <Package size={13} />
              <span>Automated Setup</span>
            </div>
            <h2 className="block-heading">One-Command <span className="text-accent-cyan">System Setup</span></h2>
            <p className="block-subtitle">
              Install QuantumLens via pip or fetch precompiled CLI binaries directly to your workstation or CI/CD container.
            </p>
          </div>

          <div className="installer-clean-container">
            
            {/* Minimal OS Tabs */}
            <div className="installer-tabs-clean">
              <button 
                className={`installer-tab-btn-clean ${installerOS === 'pip' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('pip'); startInstallSimulation('pip'); }}
              >
                <Package size={14} />
                <span>PIP (Python 3.10+)</span>
              </button>

              <button 
                className={`installer-tab-btn-clean ${installerOS === 'windows' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('windows'); startInstallSimulation('windows'); }}
              >
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                  <path d="M0 3.449L9.75 2.1v9.45H0V3.449zM0 12.45h9.75v9.45L0 20.551v-8.1zM10.95 1.95L24 0v11.55H10.95V1.95zM10.95 12.45H24v11.55l-13.05-1.95v-9.6z"/>
                </svg>
                <span>Windows PowerShell</span>
              </button>

              <button 
                className={`installer-tab-btn-clean ${installerOS === 'unix' ? 'active' : ''}`}
                onClick={() => { setInstallerOS('unix'); startInstallSimulation('unix'); }}
              >
                <svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor">
                  <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.11 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.1 16.67C20.08 16.74 19.67 18.11 18.71 19.5M15.97 4.17C16.63 3.37 17.07 2.28 16.95 1C15.85 1.04 14.51 1.73 13.73 2.64C13.07 3.41 12.49 4.52 12.64 5.78C13.87 5.87 15.12 5.17 15.97 4.17Z"/>
                </svg>
                <span>macOS / Linux Bash</span>
              </button>
            </div>

            {/* Command Copy Strip */}
            <div className="installer-cmd-strip">
              <span className="installer-cmd-code">
                <code>
                  {installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD}
                </code>
              </span>
              <button 
                className="hero-copy-btn" 
                onClick={() => handleCopy(
                  installerOS === 'pip' ? PIP_INSTALL_CMD : installerOS === 'windows' ? WINDOWS_INSTALL_CMD : UNIX_INSTALL_CMD,
                  'cmd-install'
                )}
                title="Copy Command"
              >
                {copiedText === 'cmd-install' ? <Check size={14} /> : <Copy size={14} />}
              </button>
            </div>

            {/* Simulation Terminal Log */}
            {installLines.length > 0 && (
              <div className="sim-term-window">
                <div className="sim-term-bar">
                  <div className="sim-term-dots">
                    <span className="sim-term-dot" style={{ background: '#ef4444' }} />
                    <span className="sim-term-dot" style={{ background: '#f59e0b' }} />
                    <span className="sim-term-dot" style={{ background: '#10b981' }} />
                  </div>
                  <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontFamily: 'var(--landing-mono)' }}>
                    install-simulation.log
                  </span>
                </div>
                <div className="sim-term-content">
                  {installLines.map((line, idx) => (
                    <div key={idx} className={`term-${line.type}`}>
                      {line.text}
                    </div>
                  ))}
                  <div ref={installTerminalBottomRef} />
                </div>
              </div>
            )}

            {/* Checklist */}
            <div className="installer-check-grid">
              <div className="installer-check-row">
                <CheckCircle2 size={15} color="#10b981" />
                <span>Registers global <code>quantumlens</code> &amp; <code>qlens</code> CLI commands</span>
              </div>
              <div className="installer-check-row">
                <CheckCircle2 size={15} color="#10b981" />
                <span>Includes ELF &amp; PE binary export table symbol parsers</span>
              </div>
              <div className="installer-check-row">
                <CheckCircle2 size={15} color="#10b981" />
                <span>Initializes real-time Mosca Theorem risk calculator</span>
              </div>
              <div className="installer-check-row">
                <CheckCircle2 size={15} color="#10b981" />
                <span>Generates valid OWASP CycloneDX v1.6 CBOM schemas</span>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ─── BLOCK 6: CORE CAPABILITIES TABS ─── */}
      <section id="capabilities" className="landing-block" style={{ paddingBottom: '6rem' }}>
        <div className="container">
          <div className="block-header-center">
            <div className="block-tag">
              <Layers size={13} />
              <span>Core Capabilities</span>
            </div>
            <h2 className="block-heading">Enterprise <span className="text-accent-cyan">Cryptographic Intelligence</span></h2>
            <p className="block-subtitle">
              Engineered for DevSecOps, enterprise security architects, and compliance teams preparing for Quantum Day.
            </p>
          </div>

          {/* Minimal Pill Switcher */}
          <div className="caps-pills-container">
            <button 
              className={`caps-pill-item ${featuresTab === 'core' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('core')}
            >
              <Search size={15} />
              <span>Code &amp; Binary Scanner</span>
            </button>
            <button 
              className={`caps-pill-item ${featuresTab === 'mosca' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('mosca')}
            >
              <Clock size={15} />
              <span>Mosca Theorem Engine</span>
            </button>
            <button 
              className={`caps-pill-item ${featuresTab === 'blast' ? 'active' : ''}`}
              onClick={() => setFeaturesTab('blast')}
            >
              <ShieldCheck size={15} />
              <span>5-Area Blast Radius</span>
            </button>
          </div>

          {/* Capabilities Grid */}
          <div className="caps-grid-row">
            {featuresTab === 'core' && (
              <>
                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Search size={20} />
                  </div>
                  <h3 className="caps-item-title">Multi-Language AST Scanner</h3>
                  <p className="caps-item-desc">
                    Parses syntax trees for Python, Java (JCA), C/C++ (OpenSSL/mbedTLS), Go, Rust, and SQL schemas.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> Detects hardcoded keys, obsolete IVs, and weak modes</li>
                    <li><span className="caps-bullet-point">&bull;</span> Scans both source code files and binary libraries</li>
                    <li><span className="caps-bullet-point">&bull;</span> 100% offline static analysis with zero telemetry</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Cpu size={20} />
                  </div>
                  <h3 className="caps-item-title">ELF &amp; PE Binary Symbol Audit</h3>
                  <p className="caps-item-desc">
                    Parses compiled Linux ELF shared libraries and Windows PE executables to catalog cryptographic exports.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> Inspects OpenSSL, MbedTLS, and BoringSSL symbols</li>
                    <li><span className="caps-bullet-point">&bull;</span> Maps dynamically loaded cryptographic libraries</li>
                    <li><span className="caps-bullet-point">&bull;</span> No source code required for pre-compiled audits</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <FileCode2 size={20} />
                  </div>
                  <h3 className="caps-item-title">CycloneDX v1.6 CBOM Serializer</h3>
                  <p className="caps-item-desc">
                    Exports official OWASP standard Cryptographic Bills of Materials for automated audit and pipeline integration.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> Machine-readable JSON output for CI/CD gates</li>
                    <li><span className="caps-bullet-point">&bull;</span> Catalogs classical &amp; quantum security bits</li>
                    <li><span className="caps-bullet-point">&bull;</span> Direct algorithm target mappings to NIST standards</li>
                  </ul>
                </div>
              </>
            )}

            {featuresTab === 'mosca' && (
              <>
                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Clock size={20} />
                  </div>
                  <h3 className="caps-item-title">Mosca X + Y &gt; Z Inequality</h3>
                  <p className="caps-item-desc">
                    Computes whether confidential data will be compromised before post-quantum migration can be completed.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> X = Shelf-Life (years data must stay secret)</li>
                    <li><span className="caps-bullet-point">&bull;</span> Y = Migration Time (years to complete rollout)</li>
                    <li><span className="caps-bullet-point">&bull;</span> Z = CRQC Arrival (years to quantum computer break)</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Shield size={20} />
                  </div>
                  <h3 className="caps-item-title">HNDL Threat Assessment</h3>
                  <p className="caps-item-desc">
                    Quantifies Harvest-Now-Decrypt-Later windows where adversary surveillance captures ciphertext today.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> Flags vulnerable RSA, Diffie-Hellman, and ECC links</li>
                    <li><span className="caps-bullet-point">&bull;</span> Interactive sliders in live web dashboard</li>
                    <li><span className="caps-bullet-point">&bull;</span> Instant recalculations of enterprise vulnerability</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Globe size={20} />
                  </div>
                  <h3 className="caps-item-title">NIST FIPS Standards Mapping</h3>
                  <p className="caps-item-desc">
                    Pre-configured mappings for NIST's final post-quantum cryptography standards released in 2024.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> FIPS 203: ML-KEM (Module-Lattice Key Encapsulation)</li>
                    <li><span className="caps-bullet-point">&bull;</span> FIPS 204: ML-DSA (Module-Lattice Signatures)</li>
                    <li><span className="caps-bullet-point">&bull;</span> FIPS 205: SLH-DSA (Stateless Hash Signatures)</li>
                  </ul>
                </div>
              </>
            )}

            {featuresTab === 'blast' && (
              <>
                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Database size={20} />
                  </div>
                  <h3 className="caps-item-title">Database &amp; Token Inflation</h3>
                  <p className="caps-item-desc">
                    Audits SQL columns and HTTP cookie caps against PQC key and signature byte expansion.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> VARCHAR(255) overflows on 2,420-byte ML-DSA keys</li>
                    <li><span className="caps-bullet-point">&bull;</span> JWT cookies exceeding 4 KB browser limits</li>
                    <li><span className="caps-bullet-point">&bull;</span> Schema migration recommendations provided</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Zap size={20} />
                  </div>
                  <h3 className="caps-item-title">Network &amp; Protocol Fragmentation</h3>
                  <p className="caps-item-desc">
                    Detects handshake fragmentation hazards when large PQC payloads exceed Ethernet MTU limits.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> Multi-kilobyte PQC cert chains exceeding 1500 MTU</li>
                    <li><span className="caps-bullet-point">&bull;</span> UDP packet drops in DTLS / QUIC handshakes</li>
                    <li><span className="caps-bullet-point">&bull;</span> TCP MSS configuration validation</li>
                  </ul>
                </div>

                <div className="caps-card-box">
                  <div className="caps-icon-sq">
                    <Cpu size={20} />
                  </div>
                  <h3 className="caps-item-title">Embedded MCU Stack Limits</h3>
                  <p className="caps-item-desc">
                    Checks embedded firmware memory footprints against PQC operational stack RAM demands.
                  </p>
                  <ul className="caps-bullets-list">
                    <li><span className="caps-bullet-point">&bull;</span> ML-DSA requires 30-60 KB active RAM for signatures</li>
                    <li><span className="caps-bullet-point">&bull;</span> Flags stack overflow hazards on 32 KB chips</li>
                    <li><span className="caps-bullet-point">&bull;</span> Recommends lightweight SLH-DSA alternatives</li>
                  </ul>
                </div>
              </>
            )}
          </div>

        </div>
      </section>

    </main>
  );
}
