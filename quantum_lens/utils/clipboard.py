"""
Cross-platform Clipboard Integration & Top-Right Corner HUD Renderer for QuantumLens.
"""
import sys
import subprocess
from typing import Optional
from rich.console import Console
from rich.panel import Panel
from rich.align import Align


def copy_to_clipboard(text: str) -> int:
    """
    Copies the given text string to system clipboard cross-platform.
    Returns the number of lines copied.
    """
    if not text:
        return 0

    lines = len(text.splitlines())
    if lines == 0 and len(text) > 0:
        lines = 1

    try:
        if sys.platform == "win32":
            p = subprocess.Popen(["clip.exe"], stdin=subprocess.PIPE, shell=True)
            p.communicate(input=text.encode("utf-8"))
        elif sys.platform == "darwin":
            p = subprocess.Popen(["pbcopy"], stdin=subprocess.PIPE)
            p.communicate(input=text.encode("utf-8"))
        else:
            try:
                p = subprocess.Popen(["xclip", "-selection", "clipboard"], stdin=subprocess.PIPE)
                p.communicate(input=text.encode("utf-8"))
            except FileNotFoundError:
                p = subprocess.Popen(["wl-copy"], stdin=subprocess.PIPE)
                p.communicate(input=text.encode("utf-8"))
    except Exception:
        pass

    return lines


def get_clipboard_text() -> str:
    """Reads current clipboard text string cross-platform."""
    try:
        if sys.platform == "win32":
            p = subprocess.Popen(
                ["powershell", "-NoProfile", "-Command", "Get-Clipboard"],
                stdout=subprocess.PIPE,
                stderr=subprocess.PIPE,
                text=True,
                encoding="utf-8",
                errors="replace",
            )
            out, _ = p.communicate()
            return out.strip() if out else ""
        elif sys.platform == "darwin":
            p = subprocess.Popen(["pbpaste"], stdout=subprocess.PIPE, text=True)
            out, _ = p.communicate()
            return out.strip() if out else ""
        else:
            try:
                p = subprocess.Popen(["xclip", "-selection", "clipboard", "-o"], stdout=subprocess.PIPE, text=True)
                out, _ = p.communicate()
                return out.strip() if out else ""
            except FileNotFoundError:
                p = subprocess.Popen(["wl-paste"], stdout=subprocess.PIPE, text=True)
                out, _ = p.communicate()
                return out.strip() if out else ""
    except Exception:
        return ""


def render_copied_hud(console: Console, num_lines: int, label: str = "copied to clipboard"):
    """
    Renders a Claude Code style top-right corner notification pill showing copied line count.
    """
    if num_lines <= 0:
        return

    line_str = "line" if num_lines == 1 else "lines"
    hud_text = f"[bold bright_green][+] Copied {num_lines} {line_str} {label}[/bold bright_green]"
    
    panel = Panel(
        hud_text,
        border_style="cyan",
        expand=False,
        padding=(0, 1),
    )
    console.print(Align.right(panel))
