"""
QuantumLens CLI Authentication Module (`qlens auth`)
Handles token login, verification probe against /api/auth/verify, status reporting, and logout.
"""
import sys
import requests
import typer
from typing import Optional
from rich.console import Console
from rich.panel import Panel
from rich.table import Table

from quantum_lens.config import (
    load_config,
    save_config,
    clear_config,
    get_active_token,
    get_api_url,
    DEFAULT_API_URL,
)

auth_app = typer.Typer(
    name="auth",
    help="Manage QuantumLens Personal Access Tokens (PAT) and CLI authentication state.",
    no_args_is_help=True,
)

console = Console()


def verify_token_remote(token: str, api_url: str) -> dict:
    """
    Issues GET probe to /api/auth/verify with Authorization header.
    Returns JSON response dict on 200 OK or raises ValueError.
    """
    clean_url = api_url.rstrip("/")
    verify_endpoint = f"{clean_url}/api/auth/verify"
    headers = {
        "Authorization": f"Bearer {token}",
        "User-Agent": "QuantumLens-CLI/1.6.0",
    }
    
    try:
        response = requests.get(verify_endpoint, headers=headers, timeout=5.0)
        if response.status_code == 200:
            return response.json()
        elif response.status_code == 401:
            raise ValueError("401 Unauthorized: Invalid or revoked Personal Access Token.")
        else:
            raise ValueError(f"HTTP {response.status_code}: {response.text}")
    except requests.exceptions.RequestException as e:
        raise ValueError(f"Failed to connect to QuantumLens API server at {clean_url}: {str(e)}")


@auth_app.command("login")
def login(
    token: Optional[str] = typer.Option(
        None,
        "--token",
        "-t",
        help="Personal Access Token (prefix qlens_pat_). If omitted, prompt securely.",
    ),
    api_url: str = typer.Option(
        DEFAULT_API_URL,
        "--api-url",
        "-u",
        help="QuantumLens Web Server Base URL",
    ),
):
    """
    Authenticates CLI against QuantumLens web server and saves token in ~/.qlens/config.json (chmod 600).
    """
    console.print("\n[bold blue]🔑 QuantumLens CLI Authentication[/bold blue]")
    
    if not token or not token.strip():
        token = typer.prompt(
            "Enter Personal Access Token (qlens_pat_...)",
            hide_input=True,
        )
        
    token = token.strip()
    if not token:
        console.print("[bold red]❌ Error: Token cannot be empty.[/bold red]")
        raise typer.Exit(code=1)
        
    console.print(f"Verifying token against [cyan]{api_url}[/cyan]...")
    
    try:
        result = verify_token_remote(token, api_url)
        user_info = result.get("user", {})
        user_name = user_info.get("name", "User")
        user_email = user_info.get("email", "unknown@quantum.lens")
        
        # Save credentials to ~/.qlens/config.json with chmod 600
        config_path = save_config({"token": token, "api_url": api_url})
        
        token_prefix = token[:13] + "..." if len(token) > 13 else token
        
        console.print(
            Panel(
                f"[bold green]✓ Authentication Successful![/bold green]\n\n"
                f"[white]Authenticated User:[/white] [bold cyan]{user_name}[/bold cyan] ({user_email})\n"
                f"[white]Token Prefix:[/white] [yellow]{token_prefix}[/yellow]\n"
                f"[white]Saved Config:[/white] [dim]{config_path}[/dim] [green](chmod 600)[/green]\n\n"
                f"[dim]Subsequent `qlens scan` runs will automatically sync results to the dashboard.[/dim]",
                title="[bold green]QuantumLens PAT Verified[/bold green]",
                border_style="green",
            )
        )
    except Exception as e:
        console.print(f"[bold red]❌ Authentication Failed:[/bold red] {str(e)}")
        raise typer.Exit(code=1)


@auth_app.command("status")
def status():
    """
    Displays current CLI authentication status, user profile, and active token prefix.
    """
    console.print("\n[bold blue]🔍 QuantumLens Authentication Status[/bold blue]")
    
    token = get_active_token()
    api_url = get_api_url()
    
    if not token:
        console.print(
            Panel(
                "[bold yellow]⚠️ No active Personal Access Token found.[/bold yellow]\n\n"
                "Run [bold cyan]qlens auth login --token <qlens_pat_...>[/bold cyan] to pair CLI with dashboard server.",
                title="[bold yellow]Unauthenticated[/bold yellow]",
                border_style="yellow",
            )
        )
        return

    try:
        result = verify_token_remote(token, api_url)
        user = result.get("user", {})
        token_prefix = token[:14] + "..." if len(token) > 14 else token
        
        table = Table(title="Active Authentication Credentials", border_style="blue")
        table.add_column("Property", style="bold cyan")
        table.add_column("Value", style="white")
        
        table.add_row("Status", "[bold green]● Active & Verified[/bold green]")
        table.add_row("User Name", user.get("name", "N/A"))
        table.add_row("User Email", user.get("email", "N/A"))
        table.add_row("User ID", user.get("id", "N/A"))
        table.add_row("Token Prefix", token_prefix)
        table.add_row("API Endpoint", api_url)
        
        console.print(table)
    except Exception as e:
        console.print(
            Panel(
                f"[bold red]❌ Stored token verification failed:[/bold red] {str(e)}\n\n"
                f"Please run [bold cyan]qlens auth login[/bold cyan] to update your Personal Access Token.",
                title="[bold red]Token Invalid[/bold red]",
                border_style="red",
            )
        )


@auth_app.command("logout")
def logout():
    """
    Clears local Personal Access Token and saved credentials from ~/.qlens/config.json.
    """
    success = clear_config()
    if success:
        console.print("[bold green]✓ Successfully logged out.[/bold green] Local configuration removed.")
    else:
        console.print("[bold yellow]ℹ No active configuration found to clear.[/bold yellow]")
