import { Link } from 'react-router-dom'
import { Eye, ExternalLink } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem', border: 'none' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '36px',
                height: '36px',
                border: '1px solid var(--border-active)',
                backgroundColor: 'var(--bg-card)',
                color: 'var(--color-primary)'
              }}>
                <Eye className="w-5 h-5" />
              </div>
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: 'var(--text-primary)' }}>
                Quantum<span style={{ color: 'var(--color-primary)' }}>Lens</span>
              </span>
            </Link>
            <p>
              Post-quantum cryptographic discovery & risk engine. Discover classical ciphers, quantify Mosca Theorem HNDL threats, and generate CycloneDX v1.6 CBOM.
            </p>
          </div>

          <div className="footer-links-col">
            <h5>Project</h5>
            <ul>
              <li>
                <a href="https://github.com/quantumlens/quantumlens" target="_blank" rel="noreferrer" className="flex items-center gap-1">
                  Repository <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://www.npmjs.com/package/quantumlens" target="_blank" rel="noreferrer" className="flex items-center gap-1" style={{ color: 'var(--color-primary)' }}>
                  NPM Registry <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://github.com/quantumlens/quantumlens/blob/main/LICENSE" target="_blank" rel="noreferrer">
                  MIT License
                </a>
              </li>
              <li>
                <a href="https://cyclonedx.org/" target="_blank" rel="noreferrer" className="flex items-center gap-1">
                  CycloneDX CBOM Spec <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-links-col">
            <h5>Standards & Resources</h5>
            <ul>
              <li>
                <a href="https://csrc.nist.gov/projects/post-quantum-cryptography" target="_blank" rel="noreferrer" className="flex items-center gap-1">
                  NIST PQC Standards <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <a href="https://owasp.org" target="_blank" rel="noreferrer" className="flex items-center gap-1">
                  OWASP Security <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
              <li>
                <Link to="/docs#mosca">Mosca Theorem Formula</Link>
              </li>
              <li>
                <Link to="/docs#blast-radius">5-Area Blast Radius</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© {new Date().getFullYear()} QuantumLens CLI & Engine. Open-source under MIT License.</div>
        </div>
      </div>
    </footer>
  );
}
