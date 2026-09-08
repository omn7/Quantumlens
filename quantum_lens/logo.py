"""
ASCII Art Logo and Banner definitions for QuantumLens.
"""
from rich.console import Console
from rich.panel import Panel
from rich.text import Text

QUANTUM_LENS_ASCII = r"""
  ██████╗  ██╗   ██╗  █████╗  ███╗   ██╗ ████████╗ ██╗   ██╗ ███╗   ███╗
 ██╔════██╗ ██║   ██║ ██╔══██╗ ████╗  ██║ ╚══██╔══╝ ██║   ██║ ████╗ ████║
 ██║    ██║ ██║   ██║ ███████║ ██╔██╗ ██║    ██║    ██║   ██║ ██╔████╔██║
 ██║    ██║ ██║   ██║ ██╔══██║ ██║╚██╗██║    ██║    ██║   ██║ ██║╚██╔╝██║
 ╚██████╔╝  ╚██████╔╝ ██║  ██║ ██║ ╚████║    ██║    ╚██████╔╝ ██║ ╚═╝ ██║
  ╚═════╝    ╚═════╝  ╚═╝  ╚═╝ ╚═╝  ╚═══╝    ╚═╝     ╚═════╝  ╚═╝     ╚═╝

                ██╗     ███████╗███╗   ██╗███████╗
                ██║     ██╔════╝████╗  ██║██╔════╝
                ██║     █████╗  ██╔██╗ ██║███████╗
                ██║     ██╔══╝  ██║╚██╗██║╚════██║
                ███████╗███████╗██║ ╚████║███████║
                ╚══════╝╚══════╝╚═╝  ╚═══╝╚══════╝
"""


def render_logo(console: Console):
    """Renders the clean QUANTUM LENS ASCII logo with cyberpunk gradient styling."""
    console.print(f"[bold bright_cyan]{QUANTUM_LENS_ASCII}[/bold bright_cyan]")
    
    banner_text = Text()
    banner_text.append(" 👁️ ", style="bold green")
    banner_text.append("Enterprise Cryptographic Discovery & Post-Quantum Cryptography (PQC) Analysis Tool", style="bold white")
    banner_text.append("\n [NIST FIPS 203 | 204 | 205] • [OWASP CycloneDX v1.6 CBOM] • [Air-Gapped Ollama AI]", style="dim cyan")
    
    console.print(
        Panel(
            banner_text,
            border_style="bright_cyan",
            expand=False,
        )
    )
    console.print()
