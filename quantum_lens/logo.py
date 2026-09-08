"""
ASCII Art Logo and Banner definitions for QuantumLens.
"""
from rich.console import Console

QUANTUM_LENS_ASCII = r"""
 ▄████▄   ██╗   ██╗  █████╗  ███╗   ██╗ ████████╗ ██╗   ██╗ ███╗   ███╗
██   ██   ██║   ██║ ██╔══██╗ ████╗  ██║ ╚══██╔══╝ ██║   ██║ ████╗ ████║
██   ██   ██║   ██║ ███████║ ██╔██╗ ██║    ██║    ██║   ██║ ██╔████╔██║
 ▀████▀   ╚██████╔╝ ██║  ██║ ██║╚████║    ██║    ╚██████╔╝ ██║╚██╔╝██║
      ▀█   ╚═════╝  ╚═╝  ╚═╝ ╚═╝ ╚═══╝    ╚═╝     ╚═════╝  ╚═╝ ╚═╝ ╚═╝

               ██╗     ███████╗ ████╗ ██╗  ██████╗
               ██║     ██╔════╝ ████║ ██║ ██╔════╝
               ██║     █████╗   ██╔██╗██║ ╚█████╗ 
               ███████╗███████╗ ██║╚████║ ╚════██╗
               ╚══════╝╚══════╝ ╚═╝ ╚═══╝ ██████╔╝
"""


def render_logo(console: Console):
    """Renders stacked QUANTUM / LENS ASCII logo with sub-line title & Team CyberPunk credit."""
    console.print(f"[bold bright_cyan]{QUANTUM_LENS_ASCII}[/bold bright_cyan]")
    console.print("                       [bold bright_cyan]👁️  QUANTUM LENS[/bold bright_cyan]")
    console.print("        [dim cyan]Enterprise Cryptographic Discovery & PQC Analysis Tool[/dim cyan]")
    console.print("                     [bold white]Made by Team CyberPunk[/bold white]\n")
