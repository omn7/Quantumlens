"""
Typer CLI Entrypoint for Enterprise Cryptographic Discovery & Analysis Tool (ECDAT).
"""
import os
import sys
import time
import threading
from pathlib import Path
from typing import Optional

import typer
import uvicorn
from rich.console import Console
from rich.panel import Panel
from rich.table import Table
from rich.progress import Progress, SpinnerColumn, TextColumn

from ecdat.config import (
    DEFAULT_SHELF_LIFE_X,
    DEFAULT_MIGRATION_TIME_Y,
    DEFAULT_CRQC_TIMELINE_Z,
    DEFAULT_PORT,
    DEFAULT_HOST,
)
from ecdat.scanner.ast_scanner import ASTScanner
from ecdat.scanner.binary_scanner import BinaryScanner
from ecdat.ai.ollama_client import OllamaClient
from ecdat.ai.context_resolver import ContextResolver
from ecdat.audit.blast_radius_engine import BlastRadiusEngine
from ecdat.risk.mosca_engine import MoscaEngine
from ecdat.cbom.builder import CBOMBuilder
from ecdat.server.app import app as fastapi_app, set_scan_data

# Set UTF-8 encoding for Windows standard output streams
if hasattr(sys.stdout, "reconfigure"):
    try:
        sys.stdout.reconfigure(encoding="utf-8")
        sys.stderr.reconfigure(encoding="utf-8")
    except Exception:
        pass

cli_app = typer.Typer(
    name="ecdat",
    help="Enterprise Cryptographic Discovery & Analysis Tool (ECDAT)",
    add_completion=False,
)
console = Console(highlight=False)


@cli_app.callback(invoke_without_command=True)
def main_callback(ctx: typer.Context):
    """
    Enterprise Cryptographic Discovery & Analysis Tool (ECDAT)
    """
    if ctx.invoked_subcommand is None:
        ctx.invoke(scan, target_directory=".", shelf_life=DEFAULT_SHELF_LIFE_X, migration_time=DEFAULT_MIGRATION_TIME_Y, crqc_timeline=DEFAULT_CRQC_TIMELINE_Z, port=DEFAULT_PORT, host=DEFAULT_HOST, no_server=False)


def start_server_in_background(host: str, port: int):
    """Launches FastAPI uvicorn server in a daemon thread."""
    def run_uvicorn():
        uvicorn.run(fastapi_app, host=host, port=port, log_level="warning")

    thread = threading.Thread(target=run_uvicorn, daemon=True)
    thread.start()
    time.sleep(1.0)  # Brief pause to ensure socket bind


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
):
    """
    Executes full ECDAT cryptographic discovery, 5-area PQC blast-radius audit,
    Mosca risk evaluation, CycloneDX 1.6 CBOM output, and launches interactive UI.
    """
    target_path = Path(target_directory).resolve()

    if not target_path.exists():
        console.print(f"[bold red]Error:[/] Target path '{target_directory}' does not exist.")
        raise typer.Exit(code=1)

    console.print(
        Panel.fit(
            f"[bold cyan]ECDAT[/] Enterprise Cryptographic Discovery & Analysis Tool\n"
            f"[dim]Target Directory:[/] [yellow]{target_path}[/]\n"
            f"[dim]Mosca Parameters:[/] X={shelf_life}y, Y={migration_time}y, Z={crqc_timeline}y",
            title="[bold green]Initializing Scanner Engine[/]",
            border_style="cyan",
        )
    )

    with Progress(
        SpinnerColumn("line"),
        TextColumn("[progress.description]{task.description}"),
        console=console,
    ) as progress:

        # Step 1: AST Static Scan
        t1 = progress.add_task("[cyan]Running AST pattern & rule static scanner...", total=None)
        ast_scanner = ASTScanner()
        findings = ast_scanner.scan_directory(str(target_path))
        progress.update(t1, completed=100, description="[green]✓ AST scan complete")

        # Step 2: Binary Scanner
        t2 = progress.add_task("[cyan]Auditing dynamic ELF/PE binary symbols...", total=None)
        binary_scanner = BinaryScanner()
        binary_findings = binary_scanner.scan_directory(str(target_path))
        progress.update(t2, completed=100, description="[green]✓ Binary audit complete")

        # Step 3: AI Context & Variable Resolution
        t3 = progress.add_task("[cyan]Connecting to Air-Gapped Ollama AI Co-Pilot...", total=None)
        ollama = OllamaClient()
        resolver = ContextResolver(ollama)

        # Resolve variable ciphers
        for f in findings:
            if f.is_variable and f.variable_name:
                resolved_algo = resolver.resolve_variable_algorithm(
                    f.variable_name, f.code_snippet, f.file_path
                )
                f.algorithm = resolved_algo

        ai_status = "Ollama Active" if ollama.is_available() else "Offline Heuristic Fallback"
        progress.update(t3, completed=100, description=f"[green]✓ AI resolution complete ({ai_status})")

        # Step 4: 5-Area Blast Radius Audit
        t4 = progress.add_task("[cyan]Evaluating 5-Area PQC Architectural Blast-Radius...", total=None)
        blast_engine = BlastRadiusEngine()
        blast_alerts = blast_engine.audit_directory(str(target_path))
        progress.update(t4, completed=100, description="[green]✓ 5-Area audit complete")

        # Step 5: Mosca Theorem Risk Evaluation
        t5 = progress.add_task("[cyan]Evaluating Mosca Theorem X+Y>Z & Crypto-Agility...", total=None)
        mosca = MoscaEngine()
        risk_results = mosca.evaluate_findings(
            findings=findings,
            shelf_life_x=shelf_life,
            migration_time_y=migration_time,
            crqc_timeline_z=crqc_timeline,
        )
        agility_score = mosca.calculate_crypto_agility_score(findings, risk_results)
        progress.update(t5, completed=100, description="[green]✓ Mosca evaluation complete")

        # Step 6: OWASP CycloneDX v1.6 CBOM Builder
        t6 = progress.add_task("[cyan]Building CycloneDX v1.6 CBOM Schema...", total=None)
        cbom_builder = CBOMBuilder()
        cbom_doc = cbom_builder.build_cbom(
            project_name=target_path.name,
            target_dir=str(target_path),
            risk_results=risk_results,
            blast_alerts=blast_alerts,
        )
        progress.update(t6, completed=100, description="[green]✓ CycloneDX CBOM serialized")

    # Print Summary Console Tables
    console.print("\n[bold border]=== ECDAT Discovery & Risk Executive Summary ===[/]")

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

    # Print Blast Radius Alerts Table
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

    # Store state for web dashboard
    set_scan_data(
        target_dir=str(target_path),
        shelf_life_x=shelf_life,
        migration_time_y=migration_time,
        crqc_timeline_z=crqc_timeline,
        findings=findings,
        risk_results=risk_results,
        blast_alerts=blast_alerts,
        cbom=cbom_doc,
        agility_score=agility_score,
    )

    if not no_server:
        console.print(f"\n[bold green]Spawning background FastAPI dashboard server...[/]")
        start_server_in_background(host, port)
        dashboard_url = f"http://{host}:{port}"
        console.print(
            Panel(
                f"[bold white]Interactive Dashboard Ready![/]\n\n"
                f"Access UI in browser at: [bold cyan underline]{dashboard_url}[/]\n"
                f"Adjust Mosca sliders live & inspect OWASP CycloneDX 1.6 CBOM.\n\n"
                f"[dim]Press Ctrl+C to stop server.[/]",
                title="[bold cyan]ECDAT Dashboard Server[/]",
                border_style="green",
            )
        )
        try:
            while True:
                time.sleep(1)
        except KeyboardInterrupt:
            console.print("\n[yellow]Dashboard server stopped.[/]")


def main():
    cli_app()


if __name__ == "__main__":
    main()
