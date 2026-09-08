# QuantumLens Automated Windows Installation Script (PowerShell)
# Usage: iex (irm https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.ps1)

$ErrorActionPreference = "Stop"

Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host " 👁️ QuantumLens Installer (Windows PowerShell)" -ForegroundColor Green
Write-Host " Enterprise Cryptographic Discovery & PQC Analysis Tool" -ForegroundColor Cyan
Write-Host "==================================================================" -ForegroundColor Cyan
Write-Host ""

# 1. Check Execution Privileges & Python
Write-Host "[1/5] Checking Python environment..." -ForegroundColor Yellow
try {
    $pythonVersion = & python --version 2>&1
    Write-Host "  Found Python: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "  [ERROR] Python is not detected in PATH. Please install Python 3.9+ from https://python.org" -ForegroundColor Red
    exit 1
}

# 2. Check Git
Write-Host "[2/5] Checking Git toolchain..." -ForegroundColor Yellow
try {
    $gitVersion = & git --version 2>&1
    Write-Host "  Found Git: $gitVersion" -ForegroundColor Green
} catch {
    Write-Host "  [WARNING] Git not found. Proceeding with pip installation..." -ForegroundColor Yellow
}

# 3. Target Install Path / Repo Clone
$installDir = Join-Path $env:USERPROFILE ".quantumlens"
Write-Host "[3/5] Setting up QuantumLens repository in $installDir..." -ForegroundColor Yellow

if (Test-Path $installDir) {
    Write-Host "  Existing installation detected. Updating..." -ForegroundColor Yellow
    Set-Location $installDir
    try { & git pull } catch { Write-Host "  Skipping git pull." }
} else {
    Write-Host "  Cloning QuantumLens repository..." -ForegroundColor Yellow
    try {
        & git clone https://github.com/omn7/cyberpunk.git $installDir
        Set-Location $installDir
    } catch {
        Write-Host "  Git clone failed or unavailable. Downloading zip..." -ForegroundColor Yellow
        $zipUrl = "https://github.com/omn7/cyberpunk/archive/refs/heads/main.zip"
        $zipPath = Join-Path $env:TEMP "cyberpunk-main.zip"
        Invoke-WebRequest -Uri $zipUrl -OutFile $zipPath
        Expand-Archive -Path $zipPath -DestinationPath $env:USERPROFILE -Force
        Rename-Item -Path (Join-Path $env:USERPROFILE "cyberpunk-main") -NewName ".quantumlens" -Force
        Set-Location $installDir
    }
}

# 4. Install Python Dependencies & CLI Shortcut
Write-Host "[4/5] Installing Python dependencies & CLI bundle..." -ForegroundColor Yellow
& python -m pip install --upgrade pip --quiet
& python -m pip install -e . --quiet

# 5. Path Registration
Write-Host "[5/5] Registering global environment executable path..." -ForegroundColor Yellow
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
$pythonScripts = & python -c "import sysconfig; print(sysconfig.get_path('scripts'))" 2>&1
$userScripts = & python -c "import site, os; print(os.path.join(os.path.dirname(site.getusersitepackages()), 'Scripts'))" 2>&1

foreach ($scriptDir in @($userScripts, $pythonScripts)) {
    if ($scriptDir -and (Test-Path $scriptDir)) {
        if ($userPath -notlike "*$scriptDir*") {
            Write-Host "  Adding $scriptDir to User PATH..." -ForegroundColor Yellow
            [Environment]::SetEnvironmentVariable("Path", "$userPath;$scriptDir", "User")
            $env:Path = "$env:Path;$scriptDir"
            $userPath = "$userPath;$scriptDir"
        }
    }
}

Write-Host ""
Write-Host "==================================================================" -ForegroundColor Green
Write-Host " 🎉 QuantumLens installed successfully!" -ForegroundColor Green
Write-Host "==================================================================" -ForegroundColor Green
Write-Host " Run the tool anywhere using:" -ForegroundColor White
Write-Host "   quantumlens" -ForegroundColor Cyan
Write-Host "   qlens" -ForegroundColor Cyan
Write-Host "   python -m quantum_lens" -ForegroundColor Cyan
Write-Host ""
Write-Host " To start scanning current directory & launch web dashboard:" -ForegroundColor White
Write-Host "   quantumlens" -ForegroundColor Yellow
Write-Host "==================================================================" -ForegroundColor Green
