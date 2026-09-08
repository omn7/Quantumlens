"""
ASCII Art Logo and Banner definitions for QuantumLens.
"""
from rich.console import Console

QUANTUM_LENS_ASCII = r"""
  ██████╗  ██╗   ██╗  █████╗  ███╗   ██╗ ████████╗ ██╗   ██╗ ███╗   ███╗
 ██╔════██╗ ██║   ██║ ██╔══██╗ ████╗  ██║ ╚══██╔══╝ ██║   ██║ ████╗ ████║
 ██║    ██║ ██║   ██║ ███████║ ██╔██╗ ██║    ██║    ██║   ██║ ██╔████╔██║
 ██║ █╗ ██║ ██║   ██║ ██╔══██║ ██║╚██╗██║    ██║    ██║   ██║ ██║╚██╔╝██║
 ╚██████╔╝  ╚██████╔╝ ██║  ██║ ██║ ╚████║    ██║    ╚██████╔╝ ██║ ╚═╝ ██║
  ╚═══██╗    ╚═════╝  ╚═╝  ╚═╝ ╚═╝  ╚═══╝    ╚═╝     ╚═════╝  ╚═╝     ╚═╝

                ██╗     ███████╗███╗   ██╗███████╗
                ██║     ██╔════╝████╗  ██║██╔════╝
                ██║     █████╗  ██╔██╗ ██║███████╗
                ██║     ██╔══╝  ██║╚██╗██║╚════██║
                ███████╗███████╗██║ ╚████║███████║
                ╚══════╝╚══════╝╚═╝  ╚═══╝╚══════╝
"""


def render_logo(console: Console):
    """Renders the clean QUANTUM LENS ASCII logo with Team CyberPunk credit."""
    console.print(f"[bold bright_cyan]{QUANTUM_LENS_ASCII}[/bold bright_cyan]")
    console.print("                     [bold white]Made by Team CyberPunk[/bold white]\n")

