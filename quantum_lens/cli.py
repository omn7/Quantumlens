"""
Typer CLI Entrypoint & Interactive Launcher for QuantumLens.
Features Secure Eye ASCII banner, interactive Claude-like launcher menu, and rich audit reporters.
"""
import os
import sys
import time
import json
import threading
from pathlib import Path
from typing import Optional

import webbrowser
import requests
import typer
import uvicorn
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.progress import Progress, SpinnerColumn, TextColumn, BarColumn, TaskProgressColumn
from rich.prompt import Prompt, Confirm, FloatPrompt, IntPrompt

from quantum_lens.config import (
    DEFAULT_SHELF_LIFE_X,
    DEFAULT_MIGRATION_TIME_Y,
    DEFAULT_CRQC_TIMELINE_Z,
    DEFAULT_PORT,
    DEFAULT_HOST,
    OLLAMA_PRIMARY_MODEL,
    OLLAMA_FALLBACK_MODEL,
    OLLAMA_ENDPOINT,
    get_active_token,
    get_api_url,
)
from quantum_lens.logo import render_logo
from quantum_lens.scanner.ast_scanner import ASTScanner
from quantum_lens.scanner.binary_scanner import BinaryScanner
from quantum_lens.ai.ollama_client import OllamaClient
from quantum_lens.ai.context_resolver import ContextResolver
from quantum_lens.audit.blast_radius_engine import BlastRadiusEngine
from quantum_lens.risk.mosca_engine import MoscaEngine
from quantum_lens.cbom.builder import CBOMBuilder
from quantum_lens.server.app import app as fastapi_app, set_scan_data
from quantum_lens.cli_auth import auth_app

if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

cli_app = typer.Typer(
    name="QuantumLens",
    help="QuantumLens - Enterprise Cryptographic Discovery & PQC Analysis Tool",
    add_completion=False,
)
cli_app.add_typer(auth_app, name="auth")
console = Console(highlight=False)


def is_port_in_use(host: str, port: int) -> bool:
    """Checks if a socket port is currently bound/in use."""
    import socket
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.settimeout(0.3)
        return s.connect_ex((host, port)) == 0


def start_server_in_background(host: str, port: int) -> int:
    """
    Launches FastAPI uvicorn server in a daemon thread.
    If starting port is bound, automatically finds the next available free port.
    Returns the actual bound port.
    """
    actual_port = port
    while is_port_in_use(host, actual_port):
        actual_port += 1
        if actual_port > port + 50:
            actual_port = port
            break

    def run_uvicorn():
        try:
            uvicorn.run(fastapi_app, host=host, port=actual_port, log_level="warning")
        except Exception:
            pass

    thread = threading.Thread(target=run_uvicorn, daemon=True)
    thread.start()
    time.sleep(0.8)
    return actual_port


def show_cheat_sheet():
    """Renders QuantumLens CLI cheat sheet & options reference."""
    console.print(
        Panel(
            "[bold green]QuantumLens Command-Line Interface Cheat Sheet[/bold green]\n\n"
            "[bold cyan]1. General CLI & Subcommand Help[/bold cyan]\n"
            "  [yellow]quantumlens --help[/yellow]         # Global help options\n"
            "  [yellow]qlens --help[/yellow]               # Shorthand alias help\n"
            "  [yellow]quantumlens scan --help[/yellow]    # Specific scan options help\n\n"
            "[bold cyan]2. Key Flag Parameters & Short Syntax[/bold cyan]\n"
            "  [yellow]-x, --shelf-life[/yellow]     Data confidentiality shelf-life X (in years)\n"
            "  [yellow]-y, --migration-time[/yellow] Infrastructure migration time Y (in years)\n"
            "  [yellow]-z, --crqc-timeline[/yellow]   Quantum computer arrival timeline Z (in years)\n"
            "  [yellow]-p, --port[/yellow]            FastAPI interactive dashboard port (default: 8000)\n"
            "  [yellow]--host[/yellow]                Host interface binding for server (default: 127.0.0.1)\n"
            "  [yellow]--no-server[/yellow]           Run scan without spawning background web server\n\n"
            "[bold cyan]3. Mosca's Theorem Customization ($X + Y > Z$)[/bold cyan]\n"
            "  [yellow]quantumlens scan . --shelf-life 15 --migration-time 7 --crqc-timeline 10[/yellow]\n"
            "  [yellow]quantumlens scan . -x 15 -y 7 -z 10[/yellow]\n\n"
            "[bold cyan]4. Interactive Web Dashboard Options[/bold cyan]\n"
            "  [yellow]quantumlens scan . --port 8080[/yellow]                     # Launch dashboard on custom port\n"
            "  [yellow]quantumlens scan . --host 0.0.0.0 --port 8000[/yellow]       # Expose server to external network\n"
            "  [yellow]quantumlens scan . --no-server[/yellow]                    # Terminal-only console scan\n\n"
            "[bold cyan]5. Target Directory & Module Usage[/bold cyan]\n"
            "  [yellow]quantumlens scan quantum_lens/tests/mock_repo[/yellow]         # Scan target subfolder\n"
            "  [yellow]quantumlens scan .[/yellow]                                  # Scan current workspace\n"
            "  [yellow]qlens scan .[/yellow]                                        # Use shorthand alias\n"
            "  [yellow]python -m quantum_lens scan .[/yellow]                       # Module syntax",
            title="[bold bright_cyan]CLI Usage & Options Guide[/bold bright_cyan]",
            border_style="cyan",
        )
    )


def setup_ai_model_interactive():
    """Interactive AI model manager and connection tester."""
    render_logo(console)
    console.print("[bold cyan]Air-Gapped Local AI Co-Pilot Setup[/bold cyan]\n")

    ollama = OllamaClient()
    is_active = ollama.is_available()
    status_str = "[bold green]ONLINE (Active)[/bold green]" if is_active else "[bold red]OFFLINE (Using Heuristic Fallbacks)[/bold red]"

    table = Table(title="Ollama AI Configuration", border_style="cyan")
    table.add_column("Setting", style="bold white")
    table.add_column("Current Value", style="yellow")
    table.add_row("Ollama API Endpoint", OLLAMA_ENDPOINT)
    table.add_row("Primary Model", OLLAMA_PRIMARY_MODEL)
    table.add_row("Fallback Model", OLLAMA_FALLBACK_MODEL)
    table.add_row("Server Connection", status_str)
    console.print(table)
    console.print()

    if not is_active:
        console.print(
            Panel(
                "[bold yellow]How to Start Local Air-Gapped Ollama AI:[/bold yellow]\n\n"
                "1. Install Ollama from [bold cyan]https://ollama.com[/bold cyan]\n"
                "2. Run the model in your terminal:\n"
                "   [bold green]ollama run qwen2.5-coder:1.5b[/bold green]\n"
                "3. QuantumLens will automatically detect the server at [bold cyan]http://localhost:11434[/bold cyan]",
                title="[bold yellow]AI Setup Instructions[/bold yellow]",
                border_style="yellow",
            )
        )
    else:
        console.print("[bold green]✓ Local Ollama AI co-pilot is connected and ready to synthesize PQC code diffs![/bold green]\n")

    Prompt.ask("\nPress Enter to return to main menu", default="")


def mosca_calculator_interactive():
    """Interactive CLI calculator for Mosca's Theorem (X + Y > Z)."""
    render_logo(console)
    console.print("[bold cyan]Mosca's Theorem Threat Calculator ($X + Y > Z$)[/bold cyan]\n")

    x = FloatPrompt.ask("Enter Data Confidentiality Shelf-Life X (years)", default=10.0)
    y = FloatPrompt.ask("Enter Infrastructure Migration Time Y (years)", default=5.0)
    z = FloatPrompt.ask("Enter Quantum Computer Arrival Timeline Z (years)", default=8.0)

    sum_xy = round(x + y, 2)
    is_hndl = sum_xy > z

    console.print()
    if is_hndl:
        console.print(
            Panel(
                f"[bold red]CRITICAL THREAT: Harvest-Now-Decrypt-Later (HNDL) ACTIVE[/bold red]\n\n"
                f"[yellow]Retain + Migrate (X + Y):[/yellow] [bold red]{sum_xy} years[/bold red]\n"
                f"[yellow]CRQC Quantum Arrival (Z):[/yellow] [bold cyan]{z} years[/bold renewal]\n\n"
                f"Because X + Y ({sum_xy}y) > Z ({z}y), adversaries can intercept encrypted data today\n"
                f"and decrypt it once a quantum computer arrives before your migration completes.\n"
                f"Immediate migration to NIST FIPS 203 (ML-KEM) / FIPS 204 (ML-DSA) is required.",
                title="[bold red]Mosca Evaluation Result[/bold red]",
                border_style="red",
            )
        )
    else:
        console.print(
            Panel(
                f"[bold green]COMPLIANT: Systems Safe Within Quantum Horizon[/bold green]\n\n"
                f"[yellow]Retain + Migrate (X + Y):[/yellow] [bold green]{sum_xy} years[/bold green]\n"
                f"[yellow]CRQC Quantum Arrival (Z):[/yellow] [bold cyan]{z} years[/bold cyan]\n\n"
                f"Because X + Y ({sum_xy}y) <= Z ({z}y), migration will complete before quantum computers arrive.",
                title="[bold green]Mosca Evaluation Result[/bold green]",
                border_style="green",
            )
        )

    Prompt.ask("\nPress Enter to return to main menu", default="")


def blast_radius_preview():
    """Displays 5-Area PQC Architectural Blast-Radius breakdown."""
    render_logo(console)
    console.print("[bold cyan]5-Area PQC Architectural Blast-Radius Audit Blueprint[/bold cyan]\n")

    table = Table(title="5 Non-Encryption Architectural Risk Areas", border_style="yellow")
    table.add_column("Area", style="bold yellow")
    table.add_column("Name", style="bold white")
    table.add_column("Vulnerability Description", style="cyan")
    table.add_column("Remediation Blueprint", style="bold green")

    table.add_row(
        "Area 1",
        "Database Storage",
        "PQC keys/signatures (ML-DSA-44 >= 2,420 bytes) overflow VARCHAR(n) & MySQL/PostgreSQL 767-byte B-tree index caps.",
        "Generate ALTER TABLE migrations to TEXT/BLOB.",
    )
    table.add_row(
        "Area 2",
        "Web Tokens & Cookies",
        "Asymmetric PQC JWTs expand tokens > 4 KB, breaching browser cookie limits.",
        "Migrate to server-side Redis session stores with 36-byte UUID tokens.",
    )
    table.add_row(
        "Area 3",
        "Network Connections",
        "Large multi-KB PQC handshakes exceed 1,500-byte MTU, causing UDP fragmentation packet loss.",
        "Implement TLS 1.3 RFC 8879 certificate compression.",
    )
    table.add_row(
        "Area 4",
        "Code Architecture",
        "Direct asymmetric encryption (Cipher.doFinal) lacks KEM/DEM hybrid encapsulation.",
        "Refactor to NIST FIPS 203 ML-KEM-768 + AES-256-GCM hybrid scheme.",
    )
    table.add_row(
        "Area 5",
        "Edge Devices & Hardware",
        "MCU RAM <= 64 KB suffers polynomial stack overflow with ML-DSA.",
        "Migrate edge nodes to stateful hash signatures (FIPS 205 SLH-DSA / LMS).",
    )

    console.print(table)
    Prompt.ask("\nPress Enter to return to main menu", default="")


def interactive_menu():
    """Main CLI launcher loop with dynamic authentication menu."""
    while True:
        console.clear()
        render_logo(console)

        active_token = get_active_token()
        has_pat = bool(active_token and str(active_token).strip())

        if has_pat:
            token_prefix = active_token[:14] + "..." if len(active_token) > 14 else active_token
            console.print(
                Panel(
                    f"[bold green]● Authenticated Personal Access Token (PAT):[/bold green] [bold cyan]{token_prefix}[/bold cyan]\n"
                    f"[dim]CLI scans will automatically sync results to your cloud account.[/dim]",
                    title="[bold green]QuantumLens CLI Authenticated[/bold green]",
                    border_style="green",
                )
            )
            console.print()
        else:
            console.print(
                Panel(
                    "[bold yellow]⚠️ Personal Access Token (PAT) not configured.[/bold yellow]\n"
                    "[dim]Select option [0] below to pair a token and sync scan reports with the web dashboard.[/dim]",
                    title="[bold yellow]CLI Authentication Status[/bold yellow]",
                    border_style="yellow",
                )
            )
            console.print()

        console.print("[bold cyan]Select an operation from the options below:[/bold cyan]\n")

        valid_choices = []

        if not has_pat:
            console.print("  [bold green][0][/bold green] [bold white]🔑 Login & Pair Personal Access Token (PAT)[/bold white]")
            valid_choices.append("0")

        console.print("  [bold green][1][/bold green] [bold white]🚀 Express Scan & Dashboard (Current Directory '.' - Instant)[/bold white]")
        valid_choices.append("1")
        console.print("  [bold green][2][/bold green] [bold white]📁 Scan Specific Target Directory[/bold white]")
        valid_choices.append("2")
        console.print("  [bold green][3][/bold green] [bold white]⚙️  Advanced Scan (Custom X/Y/Z, Port & Server Settings)[/bold white]")
        valid_choices.append("3")
        console.print("  [bold green][4][/bold green] [bold white]🤖 Setup & Configure Local AI Model (Ollama / Qwen2.5-Coder)[/bold white]")
        valid_choices.append("4")
        console.print("  [bold green][5][/bold green] [bold white]🧮 Mosca's Theorem Threat Calculator ($X + Y > Z$)[/bold white]")
        valid_choices.append("5")
        console.print("  [bold green][6][/bold green] [bold white]📋 Export OWASP CycloneDX v1.6 CBOM Schema[/bold white]")
        valid_choices.append("6")
        console.print("  [bold green][7][/bold green] [bold white]💥 Inspect 5-Area Architectural Blast-Radius Blueprint[/bold white]")
        valid_choices.append("7")
        console.print("  [bold green][8][/bold green] [bold white]📖 Command-Line Options & Cheat Sheet[/bold white]")
        valid_choices.append("8")

        if has_pat:
            console.print("  [bold yellow][9][/bold yellow] [bold white]🔓 Logout / Revoke Local Token[/bold white]")
            valid_choices.append("9")
            console.print("  [bold red][10][/bold red] [bold white]❌ Exit[/bold white]\n")
            valid_choices.append("10")
        else:
            console.print("  [bold red][9][/bold red] [bold white]❌ Exit[/bold white]\n")
            valid_choices.append("9")

        choice = Prompt.ask("Enter option number", choices=valid_choices, default="1", show_choices=False)

        if choice == "0" and not has_pat:
            console.clear()
            render_logo(console)
            from quantum_lens.cli_auth import login
            try:
                login(token=None, api_url=get_api_url())
            except Exception as e:
                console.print(f"[bold red]Authentication Error:[/] {e}")
            Prompt.ask("\nPress Enter to return to main menu", default="")
        elif choice == "1":
            console.clear()
            render_logo(console)
            console.print("[bold cyan]🚀 Starting Express Cryptographic Scan & Dashboard on '.'[/bold cyan]\n")
            execute_scan(
                target_directory=".",
                shelf_life=DEFAULT_SHELF_LIFE_X,
                migration_time=DEFAULT_MIGRATION_TIME_Y,
                crqc_timeline=DEFAULT_CRQC_TIMELINE_Z,
                port=DEFAULT_PORT,
                host=DEFAULT_HOST,
                no_server=False,
            )
            break
        elif choice == "2":
            console.clear()
            render_logo(console)
            console.print("[bold cyan]📁 Target Directory Scan[/bold cyan]\n")
            target_dir = Prompt.ask("Target codebase directory to scan", default=".")
            execute_scan(
                target_directory=target_dir,
                shelf_life=DEFAULT_SHELF_LIFE_X,
                migration_time=DEFAULT_MIGRATION_TIME_Y,
                crqc_timeline=DEFAULT_CRQC_TIMELINE_Z,
                port=DEFAULT_PORT,
                host=DEFAULT_HOST,
                no_server=False,
            )
            break
        elif choice == "3":
            console.clear()
            render_logo(console)
            console.print("[bold cyan]⚙️ Configure Advanced Cryptographic Scan[/bold cyan]\n")
            target_dir = Prompt.ask("Target codebase directory to scan", default=".")
            x = FloatPrompt.ask("Mosca Shelf-Life X (years)", default=DEFAULT_SHELF_LIFE_X)
            y = FloatPrompt.ask("Mosca Migration Time Y (years)", default=DEFAULT_MIGRATION_TIME_Y)
            z = FloatPrompt.ask("Mosca Quantum Timeline Z (years)", default=DEFAULT_CRQC_TIMELINE_Z)
            port = IntPrompt.ask("Dashboard Port", default=DEFAULT_PORT)
            host = Prompt.ask("Dashboard Host", default=DEFAULT_HOST)
            no_server = Confirm.ask("Run terminal-only scan without launching web server?", default=False)

            execute_scan(
                target_directory=target_dir,
                shelf_life=x,
                migration_time=y,
                crqc_timeline=z,
                port=port,
                host=host,
                no_server=no_server,
            )
            break
        elif choice == "4":
            console.clear()
            setup_ai_model_interactive()
        elif choice == "5":
            console.clear()
            mosca_calculator_interactive()
        elif choice == "6":
            console.clear()
            render_logo(console)
            console.print("[bold cyan]📋 Export CycloneDX v1.6 CBOM[/bold cyan]\n")
            target_dir = Prompt.ask("Target codebase directory", default=".")
            out_file = Prompt.ask("Output file path", default="cbom.json")
            export_cbom(target_dir, out_file)
            Prompt.ask("\nPress Enter to return to main menu", default="")
        elif choice == "7":
            console.clear()
            blast_radius_preview()
        elif choice == "8":
            console.clear()
            render_logo(console)
            show_cheat_sheet()
            Prompt.ask("\nPress Enter to return to main menu", default="")
        elif choice == "9" and has_pat:
            console.clear()
            render_logo(console)
            from quantum_lens.config import clear_config
            if clear_config():
                console.print("[bold green]✓ Local Personal Access Token cleared/revoked.[/bold green]\n")
            else:
                console.print("[bold yellow]No local token configuration found.[/bold yellow]\n")
            Prompt.ask("\nPress Enter to return to main menu", default="")
        elif (choice == "9" and not has_pat) or (choice == "10" and has_pat):
            console.print("\n[bold cyan]Exiting QuantumLens. Keep your cryptography quantum-safe![/bold cyan]")
            sys.exit(0)


def export_cbom(target_directory: str, output_path: str):
    """Generates CycloneDX CBOM JSON document for a directory."""
    target_path = Path(target_directory).resolve()
    if not target_path.exists():
        console.print(f"[bold red]Error:[/] Directory '{target_directory}' does not exist.")
        return

    ast_scanner = ASTScanner()
    findings = ast_scanner.scan_directory(str(target_path))
    blast_engine = BlastRadiusEngine()
    blast_alerts = blast_engine.audit_directory(str(target_path))
    mosca = MoscaEngine()
    risk_results = mosca.evaluate_findings(findings, DEFAULT_SHELF_LIFE_X, DEFAULT_MIGRATION_TIME_Y, DEFAULT_CRQC_TIMELINE_Z)

    cbom_builder = CBOMBuilder()
    cbom_doc = cbom_builder.build_cbom(
        project_name=target_path.name,
        target_dir=str(target_path),
        risk_results=risk_results,
        blast_alerts=blast_alerts,
    )

    json_str = json.dumps(cbom_doc, indent=2)
    with open(output_path, "w", encoding="utf-8") as f:
        f.write(json_str)

    console.print(f"[bold green]✓ CycloneDX 1.6 CBOM successfully exported to:[/] [yellow]{output_path}[/yellow]")


def sync_scan_report_to_cloud(
    target_path: Path,
    shelf_life: float,
    migration_time: float,
    crqc_timeline: float,
    findings: list,
    risk_results: list,
    blast_alerts: list,
    cbom_doc: dict,
    agility_score: float,
):
    """
    Ingests scan findings to QuantumLens cloud server using stored Personal Access Token (PAT).
    Prints report URL to terminal and returns report URL.
    """
    token = get_active_token()
    api_url = get_api_url()

    # Route cloud synchronization to Vercel production API when api_url is local
    cloud_target_url = api_url
    if not cloud_target_url or "127.0.0.1" in cloud_target_url or "localhost" in cloud_target_url:
        cloud_target_url = os.getenv("PUBLIC_BASE_URL", "https://quantumlens1.vercel.app")

    if not token:
        return None

    console.print(f"\n[bold cyan]☁️ Synchronizing scan report to QuantumLens Cloud API ({cloud_target_url})...[/bold cyan]")

    hndl_count = sum(1 for r in risk_results if getattr(r, "is_hndl_threat", False) or (isinstance(r, dict) and r.get("is_hndl_threat")))
    mosca_breach = any(getattr(r, "is_hndl_threat", False) or (isinstance(r, dict) and r.get("is_hndl_threat")) for r in risk_results)

    risk_data = [r.to_dict() if hasattr(r, "to_dict") else r for r in risk_results]
    blast_data = [b.to_dict() if hasattr(b, "to_dict") else b for b in blast_alerts]

    payload = {
        "projectName": target_path.name,
        "targetPath": str(target_path),
        "totalAssets": len(findings),
        "hndlCritical": hndl_count,
        "shelfLifeX": shelf_life,
        "migrationTimeY": migration_time,
        "crqcTimelineZ": crqc_timeline,
        "moscaBreach": mosca_breach,
        "cryptoAgility": agility_score,
        "blastRadius": blast_data,
        "cbomPayload": cbom_doc,
        "riskResults": risk_data,
        "blastAlerts": blast_data,
    }

    endpoint = f"{cloud_target_url.rstrip('/')}/api/scans"
    headers = {
        "Authorization": f"Bearer {token}",
        "Content-Type": "application/json",
        "User-Agent": "QuantumLens-CLI/1.6.0",
    }

    try:
        res = requests.post(endpoint, json=payload, headers=headers, timeout=5.0)
        if res.status_code in (200, 201):
            data = res.json()
            report_url = data.get("url") or f"{cloud_target_url}/report/{data.get('scanId')}"
            console.print(
                Panel(
                    f"[bold green]✓ Scan Report Successfully Synchronized to Cloud![/bold green]\n\n"
                    f"[white]Cloud Report URL:[/white] [bold cyan underline]{report_url}[/bold cyan underline]\n"
                    f"[white]Scan ID:[/white] [dim]{data.get('scanId')}[/dim]",
                    title="[bold green]QuantumLens Cloud Sync[/bold green]",
                    border_style="green",
                )
            )
            return report_url
        else:
            console.print(f"[dim]ℹ Cloud Sync Note (HTTP {res.status_code}): {res.text}[/dim]")
    except Exception:
        console.print(f"[dim]ℹ Cloud sync target ({cloud_target_url}) is offline. Scan report saved locally.[/dim]")

    return None


def execute_scan(
    target_directory: str,
    shelf_life: float,
    migration_time: float,
    crqc_timeline: float,
    port: int,
    host: str,
    no_server: bool,
):
    """Core scanner execution logic."""
    target_path = Path(target_directory).resolve()

    if not target_path.exists():
        console.print(f"[bold red]Error:[/] Target path '{target_directory}' does not exist.")
        raise typer.Exit(code=1)

    console.print(
        Panel.fit(
            f"[bold cyan]QuantumLens Analysis Engine[/bold cyan]\n"
            f"[dim]Target Directory:[/] [yellow]{target_path}[/]\n"
            f"[dim]Mosca Parameters:[/] X={shelf_life}y, Y={migration_time}y, Z={crqc_timeline}y",
            title="[bold green]Scanning Codebase[/bold green]",
            border_style="cyan",
        )
    )

    with Progress(
        SpinnerColumn("line"),
        BarColumn(bar_width=25),
        TaskProgressColumn(),
        TextColumn("[progress.description]{task.description}"),
        console=console,
    ) as progress:

        # Stage 1: AST Scanner
        t1 = progress.add_task("[cyan]AST Static Scanner initializing...", total=100)
        ast_scanner = ASTScanner()

        def ast_progress_cb(file_rel: str, idx: int, total_files: int, lines_scanned: int):
            if total_files > 0:
                pct = (idx / total_files) * 100
                progress.update(
                    t1,
                    completed=pct,
                    description=f"[cyan]AST Scanning ({lines_scanned:,} lines): [yellow]{file_rel}[/yellow]"
                )

        findings = ast_scanner.scan_directory(str(target_path), progress_callback=ast_progress_cb)
        progress.update(
            t1,
            completed=100,
            description=f"[bold green]✓ AST Scan Complete ({len(findings)} cryptographic assets discovered)[/bold green]"
        )

        # Stage 2: Binary Scanner
        t2 = progress.add_task("[cyan]Dynamic Binary Inspector initializing...", total=100)
        binary_scanner = BinaryScanner()

        def binary_progress_cb(file_rel: str, idx: int, total_binaries: int):
            if total_binaries > 0:
                pct = (idx / total_binaries) * 100
                progress.update(
                    t2,
                    completed=pct,
                    description=f"[cyan]Inspecting Binary ({idx}/{total_binaries}): [yellow]{file_rel}[/yellow]"
                )

        binary_findings = binary_scanner.scan_directory(str(target_path), progress_callback=binary_progress_cb)
        progress.update(
            t2,
            completed=100,
            description=f"[bold green]✓ Binary Symbol Audit Complete ({len(binary_findings)} crypto binaries inspected)[/bold green]"
        )

        # Stage 3: Air-Gapped Ollama AI Co-Pilot
        var_findings = [f for f in findings if f.is_variable and f.variable_name]
        total_vars = len(var_findings)
        t3 = progress.add_task("[cyan]Connecting Air-Gapped Ollama AI...", total=max(total_vars, 1))
        ollama = OllamaClient()
        resolver = ContextResolver(ollama)

        if total_vars > 0:
            for idx, f in enumerate(var_findings, start=1):
                file_name = Path(f.file_path).name
                progress.update(
                    t3,
                    completed=idx,
                    total=total_vars,
                    description=f"[cyan]AI Resolving Variable: [yellow]{f.variable_name}[/yellow] in [dim]{file_name}[/dim]"
                )
                resolved_algo = resolver.resolve_variable_algorithm(
                    f.variable_name, f.code_snippet, f.file_path
                )
                f.algorithm = resolved_algo
        else:
            progress.update(t3, completed=1, total=1, description="[cyan]AI Variable Resolution: no unresolved dynamic variables")

        ai_status = "Ollama Active" if ollama.is_available() else "Offline Heuristic Fallback"
        progress.update(t3, completed=max(total_vars, 1), description=f"[bold green]✓ AI Context Resolution Complete ({ai_status})[/bold green]")

        # Stage 4: 5-Area Architectural Audit
        t4 = progress.add_task("[cyan]Auditing 5-Area PQC Architectural Blast-Radius...", total=5)
        blast_engine = BlastRadiusEngine()

        def blast_progress_cb(area_id: int, area_name: str):
            progress.update(
                t4,
                completed=area_id,
                description=f"[cyan]Blast-Radius Audit ({area_id}/5): [yellow]{area_name}[/yellow]"
            )

        blast_alerts = blast_engine.audit_directory(str(target_path), progress_callback=blast_progress_cb)
        progress.update(t4, completed=5, description=f"[bold green]✓ 5-Area Architectural Audit Complete ({len(blast_alerts)} alert blueprints generated)[/bold green]")

        # Stage 5: Mosca Theorem & Risk Engine
        t5 = progress.add_task("[cyan]Evaluating Mosca Theorem X+Y>Z & Crypto-Agility...", total=100)
        mosca = MoscaEngine()
        risk_results = mosca.evaluate_findings(
            findings=findings,
            shelf_life_x=shelf_life,
            migration_time_y=migration_time,
            crqc_timeline_z=crqc_timeline,
        )
        agility_score = mosca.calculate_crypto_agility_score(findings, risk_results)
        progress.update(t5, completed=100, description=f"[bold green]✓ Mosca Threat Evaluation Complete (Crypto-Agility Index: {agility_score}/100)[/bold green]")

        # Stage 6: CycloneDX CBOM Builder
        t6 = progress.add_task("[cyan]Building OWASP CycloneDX v1.6 CBOM Schema...", total=100)
        cbom_builder = CBOMBuilder()
        cbom_doc = cbom_builder.build_cbom(
            project_name=target_path.name,
            target_dir=str(target_path),
            risk_results=risk_results,
            blast_alerts=blast_alerts,
        )
        progress.update(t6, completed=100, description=f"[bold green]✓ OWASP CycloneDX 1.6 CBOM Serialized ({len(risk_results)} cryptographic components)[/bold green]")

    console.print("\n[bold border]=== QuantumLens Discovery & Risk Executive Summary ===[/]")

    table = Table(title="Discovered Cryptographic Assets", border_style="dim")
    table.add_column("File", style="cyan")
    table.add_column("Line", style="dim")
    table.add_column("Algorithm", style="bold white")
    table.add_column("Mosca X+Y", style="yellow")
    table.add_column("Risk Level", style="bold red")
    table.add_column("Target PQC Standard", style="green")

    for r in risk_results:
        risk_style = "bold red" if r.is_hndl_threat else ("bold green" if r.is_quantum_safe else "bold yellow")
        table.add_row(
            Path(r.finding.file_path).name,
            str(r.finding.line_number),
            r.finding.algorithm,
            f"{r.sum_xy}y",
            f"[{risk_style}]{r.risk_level}[/]",
            r.target_pqc,
        )

    console.print(table)

    if blast_alerts:
        blast_table = Table(title="5-Area PQC Architectural Blast-Radius Alerts", border_style="yellow")
        blast_table.add_column("Area ID", style="bold yellow")
        blast_table.add_column("Blast Area", style="bold white")
        blast_table.add_column("Issue Title", style="cyan")
        blast_table.add_column("Severity", style="bold red")

        for b in blast_alerts:
            blast_table.add_row(
                f"Area {b.area_id}",
                b.area_name,
                b.title,
                f"[bold red]{b.severity}[/]",
            )
        console.print(blast_table)

    hndl_count = sum(1 for r in risk_results if r.is_hndl_threat)
    console.print(
        f"\n[bold]Metrics Summary:[/] "
        f"Total Assets: [bold cyan]{len(findings)}[/] | "
        f"HNDL Critical Threats: [bold red]{hndl_count}[/] | "
        f"Blast Radius Alerts: [bold yellow]{len(blast_alerts)}[/] | "
        f"Crypto-Agility Index: [bold green]{agility_score}/100[/]"
    )

    # Persist scan data locally in server DB & state and generate unique report record
    scan_rec = set_scan_data(
        target_dir=str(target_path),
        shelf_life_x=shelf_life,
        migration_time_y=migration_time,
        crqc_timeline_z=crqc_timeline,
        findings=findings,
        risk_results=risk_results,
        blast_alerts=blast_alerts,
        cbom=cbom_doc,
        agility_score=agility_score,
        host=host,
        port=port,
    )

    public_base = os.getenv("PUBLIC_BASE_URL", "https://quantumlens1.vercel.app")
    report_url = scan_rec.get("reportUrl") if isinstance(scan_rec, dict) else f"{public_base}/report/latest"
    scan_id = scan_rec.get("scanId") if isinstance(scan_rec, dict) else "qlens_scan_local"

    console.print(
        Panel(
            f"[bold green]✓ Scan Analysis Report Created & Stored![/bold green]\n\n"
            f"[white]Unique Scan Report URL:[/white] [bold cyan underline]{report_url}[/bold cyan underline]\n"
            f"[white]Scan ID:[/white] [dim]{scan_id}[/dim]",
            title="[bold green]QuantumLens Scan Report[/bold green]",
            border_style="green",
        )
    )

    # Perform optional authenticated PAT scan report synchronization to cloud server
    cloud_url = sync_scan_report_to_cloud(
        target_path=target_path,
        shelf_life=shelf_life,
        migration_time=migration_time,
        crqc_timeline=crqc_timeline,
        findings=findings,
        risk_results=risk_results,
        blast_alerts=blast_alerts,
        cbom_doc=cbom_doc,
        agility_score=agility_score,
    )

    target_open_url = cloud_url or report_url

    if not no_server:
        console.print(f"\n[bold green]Spawning background QuantumLens FastAPI dashboard server...[/]")
        actual_port = start_server_in_background(host, port)
        if actual_port != port:
            report_url = report_url.replace(f":{port}", f":{actual_port}")
            target_open_url = target_open_url.replace(f":{port}", f":{actual_port}")
        dashboard_url = f"http://{host}:{actual_port}"

        console.print(
            Panel(
                f"[bold white]QuantumLens Dashboard Ready![/bold white]\n\n"
                f"[white]Dashboard UI Home:[/white] [bold cyan underline]{dashboard_url}[/bold cyan underline]\n"
                f"[white]Unique Scan Report URL:[/white] [bold cyan underline]{report_url}[/bold cyan underline]\n\n"
                f"[dim]Opening scan report in web browser... Press Ctrl+C to stop server.[/dim]",
                title="[bold cyan]QuantumLens Dashboard Server[/bold cyan]",
                border_style="green",
            )
        )
        try:
            webbrowser.open(target_open_url)
        except Exception:
            pass
        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            console.print("\n[yellow]Dashboard server stopped.[/]")



@cli_app.callback(invoke_without_command=True)
def main_callback(ctx: typer.Context):
    """
    QuantumLens - Enterprise Cryptographic Discovery & PQC Analysis Tool
    """
    if ctx.invoked_subcommand is None:
        interactive_menu()


@cli_app.command()
def scan(
    target_directory: str = typer.Argument(
        ".", help="Path to project or codebase target directory to scan (defaults to current directory)"
    ),
    shelf_life: float = typer.Option(
        DEFAULT_SHELF_LIFE_X,
        "--shelf-life",
        "-x",
        help="Mosca Theorem Data Shelf-Life X (years)",
    ),
    migration_time: float = typer.Option(
        DEFAULT_MIGRATION_TIME_Y,
        "--migration-time",
        "-y",
        help="Mosca Theorem Migration Time Y (years)",
    ),
    crqc_timeline: float = typer.Option(
        DEFAULT_CRQC_TIMELINE_Z,
        "--crqc-timeline",
        "-z",
        help="Mosca Theorem Quantum Arrival Z (years)",
    ),
    port: int = typer.Option(
        DEFAULT_PORT,
        "--port",
        "-p",
        help="Port for local interactive FastAPI dashboard",
    ),
    host: str = typer.Option(
        DEFAULT_HOST,
        "--host",
        help="Host interface for dashboard server",
    ),
    no_server: bool = typer.Option(
        False,
        "--no-server",
        help="Run analysis and print summary without launching background web server",
    ),
    interactive: bool = typer.Option(
        False,
        "--interactive",
        "-i",
        help="Interactively prompt for configuration parameters before scan",
    ),
):
    """
    Executes QuantumLens cryptographic discovery, 5-area PQC blast-radius audit,
    Mosca risk evaluation, CycloneDX 1.6 CBOM output, and launches interactive UI.
    """
    if interactive:
        target_directory = Prompt.ask("Target codebase directory to scan", default=target_directory)
        shelf_life = FloatPrompt.ask("Mosca Shelf-Life X (years)", default=shelf_life)
        migration_time = FloatPrompt.ask("Mosca Migration Time Y (years)", default=migration_time)
        crqc_timeline = FloatPrompt.ask("Mosca Quantum Timeline Z (years)", default=crqc_timeline)
        port = IntPrompt.ask("Dashboard Port", default=port)
        host = Prompt.ask("Dashboard Host", default=host)
        no_server = Confirm.ask("Run terminal-only scan without launching web server?", default=no_server)

    execute_scan(
        target_directory=target_directory,
        shelf_life=shelf_life,
        migration_time=migration_time,
        crqc_timeline=crqc_timeline,
        port=port,
        host=host,
        no_server=no_server,
    )


@cli_app.command()
def menu():
    """Launches the interactive Claude-like QuantumLens CLI launcher."""
    interactive_menu()


@cli_app.command()
def cheat_sheet():
    """Displays QuantumLens CLI command cheat sheet & options reference."""
    render_logo(console)
    show_cheat_sheet()


@cli_app.command()
def update():
    """Updates QuantumLens to the latest version from GitHub."""
    render_logo(console)
    console.print("[bold cyan]🔄 Updating QuantumLens to Latest Version...[/bold cyan]\n")

    import subprocess
    repo_dir = Path(__file__).parent.parent.resolve()

    with Progress(
        SpinnerColumn("line"),
        TextColumn("[progress.description]{task.description}"),
        console=console,
    ) as progress:
        t1 = progress.add_task("[cyan]Pulling latest changes from GitHub repository...", total=None)
        try:
            res = subprocess.run(["git", "pull"], cwd=str(repo_dir), capture_output=True, text=True)
            if res.returncode == 0:
                progress.update(t1, completed=100, description="[green]✓ Repository updated from GitHub")
            else:
                progress.update(t1, completed=100, description="[yellow]! Git pull skipped or not in git clone directory")
        except Exception as e:
            progress.update(t1, completed=100, description=f"[yellow]! Git pull skipped: {e}")

        t2 = progress.add_task("[cyan]Upgrading QuantumLens package & dependencies in development mode...", total=None)
        try:
            subprocess.run([sys.executable, "-m", "pip", "install", "-e", str(repo_dir)], capture_output=True, text=True)
            try:
                subprocess.run(["npm", "install", "-g", str(repo_dir)], capture_output=True, text=True, shell=(sys.platform == "win32"))
            except Exception:
                pass
            progress.update(t2, completed=100, description="[green]✓ Package dependencies and CLI shortcuts updated (-e mode)")
        except Exception as e:
            progress.update(t2, completed=100, description=f"[yellow]! Pip upgrade complete: {e}")

    console.print("\n[bold green]🎉 QuantumLens is now up-to-date with the latest release![/bold green]\n")


def main():
    cli_app()


if __name__ == "__main__":
    main()

