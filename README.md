# 👁️ QuantumLens

> **Enterprise Cryptographic Discovery & Post-Quantum Cryptography (PQC) Analysis Tool**

[![NIST PQC](https://img.shields.io/badge/NIST%20PQC-FIPS%20203%20%7C%20204%20%7C%20205-06b6d4?style=for-the-badge)](https://csrc.nist.gov/projects/post-quantum-cryptography)
[![OWASP CycloneDX](https://img.shields.io/badge/CBOM-OWASP%20CycloneDX%20v1.6-10b981?style=for-the-badge)](https://cyclonedx.org/)
[![Python](https://img.shields.io/badge/Python-3.9%2B-3776ab?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![Local AI](https://img.shields.io/badge/Air--Gapped%20AI-Ollama%20%2B%20Qwen2.5--Coder-f59e0b?style=for-the-badge)](https://ollama.com)

---

## 📌 Overview

**QuantumLens** is a CLI-first cryptographic scanner coupled with an interactive web dashboard designed to discover cryptographic assets across enterprise codebases, audit non-encryption architectural blast-radii against post-quantum standards, evaluate **Mosca’s Theorem ($X + Y > Z$)**, generate official **OWASP CycloneDX v1.6 Cryptographic Bills of Materials (CBOM)**, and provide local, air-gapped AI assistance via **Ollama**.

---

## 🚀 Key Features

- **🔍 AST Static & Binary Discovery Engine**:
  - Scans Java (JCA), Python (`cryptography`/`hashlib`), Go (`crypto/*`), C/C++ (OpenSSL/mbedTLS), and SQL.
  - Audits dynamic shared binaries (`pyelftools`/`pefile`) for cryptographic libraries (`libcrypto`, `bcrypt.dll`, `libssl`).

- **⚡ 5-Area PQC Architectural Blast-Radius Audit**:
  1. **Database Storage (The Parking Spot Problem)**: Flags `VARCHAR(n)` < 2,420 bytes for keys/signatures and B-tree index caps; generates SQL `ALTER TABLE` migrations.
  2. **Web Tokens & Cookies (The Postal Weight Limit)**: Flags asymmetric JWTs expanding cookies > 4 KB; provides server-side opaque UUID token session store blueprints.
  3. **Network Connections (The Chopped-Up Mail Delivery)**: Flags UDP protocols and TLS configs lacking RFC 8879 cert compression causing packet drops.
  4. **Code Architecture (Envelopes vs. Secret Safes)**: Flags direct asymmetric encryption (`Cipher.doFinal`) lacking KEM/DEM hybrid encapsulation (ML-KEM-768 + AES-256-GCM).
  5. **Edge Devices & Hardware (Heavy Software on a Calculator)**: Flags MCU RAM $\le 64$ KB vulnerable to ML-DSA polynomial stack overflow; suggests LMS/XMSS (FIPS 205).

- **⏳ Mosca’s Theorem Risk Evaluator**:
  - Formula: Evaluates $X + Y > Z$ where $X$ = Data Shelf-Life, $Y$ = Migration Time, $Z$ = CRQC Quantum Arrival.
  - Flags **CRITICAL (HNDL Active - Harvest Now, Decrypt Later)** when $X + Y > Z$.
  - Calculates system **Crypto-Agility Index (0–100)**.
  - Maps legacy ciphers to NIST FIPS 203 (ML-KEM), 204 (ML-DSA), and 205 (SLH-DSA).

- **🤖 Air-Gapped Local AI Co-Pilot (Ollama)**:
  - Connects to local Ollama (`qwen2.5-coder:1.5b`) with JSON output enforcement.
  - Solves dynamic variable resolution, data retention classification, and synthesizes PQC refactoring diffs.
  - **Deterministic Offline Fallback**: Works completely offline using heuristic lookup tables if Ollama is unreachable.

- **📊 Interactive Web Dashboard**:
  - Served locally via FastAPI (`http://localhost:8000`).
  - Interactive Mosca timeline slider ($X+Y$ vs $Z$) with live recalculation.
  - Filterable CycloneDX 1.6 CBOM grid and Monaco-style code diff modal.

---

## 🛠️ Installation Guide

Choose your operating system or package manager to install **QuantumLens** instantly:

### 🪟 Windows (PowerShell)
```powershell
iex (irm https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.ps1)
```

### 🍎 macOS / 🐧 Linux (Bash)
```bash
curl -fsSL https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.sh | bash
```

### 📦 NPM (Node.js Package via GitHub)
```bash
npm install -g git+https://github.com/omn7/cyberpunk.git
```

#### 📋 What the script does:
- [x] Checks Python 3.9+ & Git toolchain availability
- [x] Pulls and compiles the latest `quantumlens` CLI bundle
- [x] Registers the global environment executable path (`quantumlens` & `qlens`)
- [x] Initializes local configuration templates & dependencies

---

## 🔄 How to Update QuantumLens

To update an existing installation to the latest version, choose any of the methods below:

### Method 1: Using the Built-In CLI Command (Recommended)
Run directly from your terminal:
```bash
quantumlens update
# or
qlens update
```
*(Or select option `[7]` from the interactive menu).*

### Method 2: Re-run 1-Line Installer
Re-running the installation command automatically updates your existing installation:
- **Windows PowerShell**:
  ```powershell
  iex (irm https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.ps1)
  ```
- **macOS / Linux Bash**:
  ```bash
  curl -fsSL https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.sh | bash
  ```

### Method 3: Via NPM
```bash
npm install -g git+https://github.com/omn7/cyberpunk.git
```

---

## 💻 Usage Guide

Once installed, you can use either the shortcut **`quantumlens`** or **`qlens`**.

### 1. Scan Current Directory (Default)
```bash
quantumlens
# or
qlens
```

### 2. Scan a Specific Project Folder
```bash
quantumlens ./quantum_lens/tests/mock_repo
# or
qlens C:\path\to\your\project
```

### 3. Customize Mosca Timeline Sliders & Port
```bash
qlens ./quantum_lens/tests/mock_repo --shelf-life 10 --migration-time 5 --crqc-timeline 8 --port 8000
```

### 4. Run Scan Without Dashboard Server (CLI Output Only)
```bash
qlens ./quantum_lens/tests/mock_repo --no-server
```

---

## ⚙️ Command-Line Options Reference

| Flag | Short | Default | Description |
| :--- | :--- | :--- | :--- |
| `target_directory` | N/A | `.` | Path to target project folder (defaults to current directory) |
| `--shelf-life` | `-x` | `10.0` | Mosca Theorem Data Shelf-Life $X$ (in years) |
| `--migration-time` | `-y` | `5.0` | Mosca Theorem System Migration Time $Y$ (in years) |
| `--crqc-timeline` | `-z` | `8.0` | CRQC Quantum Computer Arrival Timeline $Z$ (in years) |
| `--port` | `-p` | `8000` | Port for local interactive web dashboard |
| `--host` | N/A | `127.0.0.1` | Host interface for dashboard web server |
| `--no-server` | N/A | `False` | Run analysis and print console tables without spawning web server |

---

## 🌐 Interactive Web Dashboard

When QuantumLens completes scanning, open your browser to:

👉 **`http://localhost:8000`**

### Dashboard Features:
1. **Executive KPI Cards**: Real-time asset count, HNDL risk tally, 5-area alert totals, and Crypto-Agility Index score.
2. **Mosca Timeline Slider**: Adjust sliders for $X$, $Y$, and $Z$ to dynamically recalculate threat badges and bar charts.
3. **5-Area Scorecard**: View architectural blast-radius alerts and click **Remediation Blueprint** for automated fix scripts (`ALTER TABLE`, Redis UUID session stores, RFC 8879 TLS compression, KEM/DEM wrappers).
4. **CBOM Data Table**: Search and filter cryptographic assets serialized in OWASP CycloneDX v1.6 JSON format.
5. **AI Code Diff Viewer**: Click **AI Refactor** next to any item to generate PQC refactored code and unified Git diffs.

---

## 🤖 Optional: Setting Up Air-Gapped Ollama AI

QuantumLens integrates with local Ollama for AI-assisted code refactoring:

1. Download and install [Ollama](https://ollama.com).
2. Pull the model:
   ```bash
   ollama run qwen2.5-coder:1.5b
   ```
3. QuantumLens will automatically detect Ollama at `http://localhost:11434`.

*If Ollama is not running, QuantumLens will automatically use built-in offline heuristics.*

---

## 📂 Project Structure

```text
cyberpunk/
├── setup.py                        # Package installation & console script entrypoint
├── README.md                       # Documentation and usage guide
└── quantum_lens/
    ├── __init__.py
    ├── __main__.py                 # Module entrypoint (python -m quantum_lens)
    ├── cli.py                      # Typer CLI entrypoint & rich console renderer
    ├── config.py                   # Default thresholds, parameters & PQC mappings
    ├── scanner/
    │   ├── ast_scanner.py          # Static AST pattern matching engine
    │   ├── binary_scanner.py       # ELF/PE dynamic symbol inspector
    │   └── rules/
    │       └── crypto_rules.yaml   # Semgrep rules for Java, Python, Go, C/C++, SQL
    ├── ai/
    │   ├── ollama_client.py        # Air-gapped Ollama client with JSON enforcement
    │   └── context_resolver.py     # Variable resolution, shelf-life classification & PQC diffs
    ├── audit/
    │   └── blast_radius_engine.py  # 5-area non-encryption architectural audit engine
    ├── risk/
    │   └── mosca_engine.py         # Mosca's Theorem (X+Y>Z) & agility scoring engine
    ├── cbom/
    │   └── builder.py              # OWASP CycloneDX v1.6 CBOM serializer & validator
    ├── server/
    │   ├── app.py                  # FastAPI web application & REST API endpoints
    │   └── templates/
    │       └── index.html          # Interactive dark-mode dashboard (Tailwind + Chart.js)
    └── tests/
        └── mock_repo/              # Test files triggering all 5 blast-radius checks
```

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.
