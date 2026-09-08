import CodeBlock from '../components/CodeBlock'
import { BookOpen, Shield, Layers, Database, Clock, Brain, Globe, Cpu, Zap, Binary, Activity, Code2, Server } from 'lucide-react'
import './Docs.css'

export default function Docs() {
  return (
    <main className="docs-page-container" style={{ padding: '3.5rem 0 6rem', marginTop: '80px' }}>
      <div className="container">
        <div className="docs-layout">

          {/* ─── Full Page Height Sidebar Nav ─── */}
          <aside className="docs-sidebar">
            <div className="docs-sidebar-inner">
              <div className="docs-sidebar-header">
                <div className="docs-sidebar-title-row">
                  <BookOpen size={16} style={{ color: 'var(--docs-accent)' }} />
                  <span className="docs-sidebar-tag">Documentation</span>
                </div>
                <span className="docs-sidebar-version">v1.6</span>
              </div>

              <div className="docs-sidebar-scrollable">
                <div className="docs-nav-group">
                  <span className="docs-nav-group-title">Getting Started</span>
                  <nav>
                    <a href="#overview"><Activity size={15} /> Overview</a>
                    <a href="#architecture"><Layers size={15} /> Architecture</a>
                  </nav>
                </div>

                <div className="docs-nav-group">
                  <span className="docs-nav-group-title">Core Engines</span>
                  <nav>
                    <a href="#scanner"><Code2 size={15} /> Code Scanner</a>
                    <a href="#mosca"><Clock size={15} /> Mosca Theorem</a>
                    <a href="#blast-radius"><Zap size={15} /> Blast Radius</a>
                    <a href="#cbom"><Shield size={15} /> CycloneDX CBOM</a>
                  </nav>
                </div>

                <div className="docs-nav-group">
                  <span className="docs-nav-group-title">Integrations &amp; API</span>
                  <nav>
                    <a href="#ai-copilot"><Brain size={15} /> AI Co-Pilot</a>
                    <a href="#api"><Server size={15} /> API Reference</a>
                  </nav>
                </div>
              </div>

              <div className="docs-sidebar-footer">
                <div className="docs-footer-status">
                  <span className="docs-footer-dot" />
                  <span>Quantum Ready</span>
                </div>
                <a href="/dashboard" className="docs-sidebar-cta">
                  Launch Dashboard &rarr;
                </a>
              </div>
            </div>
          </aside>

          {/* ─── Main Documentation Content ─── */}
          <div className="docs-content">

            {/* Top Hero Section (Beast Insights inspired) */}
            <div className="docs-hero">
              <div className="docs-badge-row">
                <span className="docs-pill-badge">
                  <span className="docs-pill-dot" />
                  NIST FIPS 203 / 204 / 205 READY
                </span>
                <span className="docs-pill-badge" style={{ borderColor: 'rgba(255,255,255,0.1)', color: 'var(--docs-text-muted)' }}>
                  OWASP CYCLONEDX v1.6
                </span>
              </div>
              <h1 className="docs-main-title">
                Cryptographic Discovery &amp; <span className="docs-title-muted">PQC Migration Engine.</span>
              </h1>
              <p className="docs-main-subtitle">
                Complete technical specification for discovering classical primitives across enterprise repositories, evaluating Mosca's Theorem inequalities, and resolving non-encryption architectural blast radii.
              </p>
            </div>

            <h2 id="overview">
              <Activity size={20} style={{ color: 'var(--docs-accent)' }} />
              Overview
            </h2>
            <p>
              <strong>QuantumLens</strong> is an enterprise-grade cryptographic discovery and post-quantum migration analysis engine.
              It scans codebases across 10+ programming languages, identifies vulnerable classical cryptographic primitives, evaluates quantum risk
              using Mosca's Theorem mathematical inequality, performs a 5-area architectural blast-radius audit, and generates OWASP CycloneDX v1.6
              Cryptographic Bills of Material (CBOM).
            </p>
            <p>
              Engineered for DevSecOps, enterprise security architects, and compliance auditors preparing for the mandatory NIST post-quantum
              cryptography migration timeline.
            </p>

            <h2 id="architecture">
              <Layers size={20} style={{ color: 'var(--docs-accent)' }} />
              Architecture
            </h2>
            <p>QuantumLens is architected as a modular pythonic security pipeline with six core components:</p>
            <ul>
              <li><strong>AST Pattern Matcher</strong> — Static code analysis engine powered by regex rules &amp; YAML definitions</li>
              <li><strong>Binary Symbol Analyzer</strong> — ELF/PE symbol parser via <code>pyelftools</code> and <code>pefile</code></li>
              <li><strong>Mosca Theorem Engine</strong> — Real-time X+Y&gt;Z inequality calculator and Crypto-Agility scoring</li>
              <li><strong>5-Area Blast Radius Audit</strong> — Non-encryption architectural vulnerability calculator</li>
              <li><strong>CycloneDX CBOM Builder</strong> — OWASP CycloneDX v1.6 Cryptographic BOM document generator</li>
              <li><strong>AI Context Resolver</strong> — Ollama LLM integration for dynamic variable resolution and patch diff synthesis</li>
            </ul>

            <h3>Supported Languages &amp; Formats</h3>
            <p>
              Python, Java, C, C++, JavaScript, TypeScript, Go, Rust, SQL schemas, YAML/INI configs, and embedded C headers.
              Binary analysis supports Linux ELF binaries and Windows PE executables (.exe / .dll).
            </p>

            <h2 id="scanner">
              <Code2 size={20} style={{ color: 'var(--docs-accent)' }} />
              Code Scanner Engine
            </h2>
            <p>
              The scanner executes two-phase analysis: <strong>AST pattern matching</strong> on source files and
              <strong>binary symbol inspection</strong> on compiled binaries. Rules are defined in <code>scanner/rules/crypto_rules.yaml</code>.
            </p>

            <h3>Detection Capabilities</h3>
            <ul>
              <li>RSA (1024, 2048, 4096-bit), ECC (P-256, P-384, secp256k1), Diffie-Hellman key exchanges</li>
              <li>AES-128/256 (CBC, GCM, ECB modes), Triple-DES, Blowfish</li>
              <li>SHA-1, MD5, SHA-256, SHA-384, SHA-512 cryptographic hash functions</li>
              <li>JWT signature algorithms (RS256, ES256, HS256)</li>
              <li>OpenSSL, MbedTLS, BoringSSL binary symbols</li>
              <li>Dynamic cipher variables resolved via AI co-pilot</li>
            </ul>

            <h2 id="mosca">
              <Clock size={20} style={{ color: 'var(--docs-accent)' }} />
              Mosca's Theorem Risk Engine
            </h2>
            <p>
              Mosca's Theorem provides a mathematical framework for determining <strong>when</strong> an organization must
              begin migrating to post-quantum cryptography:
            </p>

            <CodeBlock language="text" filename="Mosca's Inequality Formula" code={`If X + Y > Z, then the system is under active HNDL (Harvest Now, Decrypt Later) threat.

Where:
  X = Data Shelf-Life    — Years data must remain confidential (e.g. medical, finance)
  Y = Migration Time     — Years required to complete PQC infrastructure migration
  Z = CRQC Arrival       — Estimated years until Cryptographically Relevant Quantum Computer

Example Calculation:
  X = 10 years (long-term patient health records)
  Y = 5 years  (enterprise infrastructure migration window)
  Z = 8 years  (estimated CRQC quantum computer arrival)
  
  X + Y = 15 > Z = 8  →  CRITICAL: Active HNDL Threat Detected`} />

            <p>
              The Crypto-Agility Score (0–100) rates migration readiness based on the proportion of quantum-safe algorithms in active use.
            </p>

            <h2 id="blast-radius">
              <Zap size={20} style={{ color: 'var(--docs-accent)' }} />
              5-Area Blast Radius Engine
            </h2>
            <p>
              PQC migration goes beyond algorithm swapping. Larger key sizes and signature payloads break infrastructure assumptions in 5 key areas:
            </p>

            <ol>
              <li><strong>Area 1 — Database Storage:</strong> VARCHAR(255) columns overflow on ML-DSA signatures (~2,420 bytes). B-tree indexes overflow on multi-KB keys.</li>
              <li><strong>Area 2 — Web Tokens &amp; Cookies:</strong> Asymmetric JWT tokens signed with ML-DSA exceed 4 KB browser cookie limits.</li>
              <li><strong>Area 3 — Network Protocols:</strong> PQC handshakes (3,000–5,000+ bytes) exceed 1,500-byte Ethernet MTUs, causing fragmentation and dropped TLS connections.</li>
              <li><strong>Area 4 — Code Architecture:</strong> ML-KEM is strictly a Key Encapsulation Mechanism and requires hybrid KEM/DEM payload wrappers.</li>
              <li><strong>Area 5 — Edge Devices:</strong> ML-DSA requires 30–60 KB active stack RAM, exceeding the 32 KB limit on microcontrollers.</li>
            </ol>

            <h2 id="cbom">
              <Shield size={20} style={{ color: 'var(--docs-accent)' }} />
              CycloneDX v1.6 CBOM
            </h2>
            <p>
              QuantumLens outputs standardized OWASP CycloneDX v1.6 Cryptographic Bills of Material — cataloging cryptographic assets, classical and quantum security levels, NIST PQC target mappings, and code location evidence.
            </p>

            <h2 id="ai-copilot">
              <Brain size={20} style={{ color: 'var(--docs-accent)' }} />
              AI Co-Pilot Integration
            </h2>
            <p>
              QuantumLens integrates with local air-gapped <strong>Ollama LLMs</strong> to resolve dynamic cipher variables and synthesize PQC migration code diffs with hybrid KEM/DEM constructions.
            </p>

            <h2 id="api">
              <Server size={20} style={{ color: 'var(--docs-accent)' }} />
              API Reference
            </h2>
            <p>When the web dashboard is running, the following REST API endpoints are available on localhost:8000:</p>

            <div className="table-wrapper">
              <table className="command-table">
                <thead><tr><th>Method</th><th>Endpoint</th><th>Description</th></tr></thead>
                <tbody>
                  <tr><td><code>GET</code></td><td><code>/api/scan-results</code></td><td>Returns findings, KPI metrics, blast alerts, and full CBOM JSON</td></tr>
                  <tr><td><code>POST</code></td><td><code>/api/recalculate</code></td><td>Recalculates Mosca risk with new X, Y, Z slider parameter values</td></tr>
                  <tr><td><code>POST</code></td><td><code>/api/ai/refactor</code></td><td>Triggers AI co-pilot PQC code refactoring diff generation</td></tr>
                </tbody>
              </table>
            </div>

            <h3>POST /api/recalculate — Request Body Format</h3>
            <CodeBlock language="json" filename="recalculate-request.json" code={`{
  "shelf_life_x": 12.0,
  "migration_time_y": 4.0,
  "crqc_timeline_z": 10.0
}`} />

          </div>
        </div>
      </div>
    </main>
  )
}
