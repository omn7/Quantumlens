#!/usr/bin/env bash
# QuantumLens Automated macOS / Linux Installation Script
# Usage: curl -fsSL https://raw.githubusercontent.com/omn7/cyberpunk/main/scripts/install.sh | bash

set -e

CYAN='\033[0;36m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${CYAN}==================================================================${NC}"
echo -e "${GREEN} 👁️ QuantumLens Installer (macOS / Linux)${NC}"
echo -e "${CYAN} Enterprise Cryptographic Discovery & PQC Analysis Tool${NC}"
echo -e "${CYAN}==================================================================${NC}"
echo ""

# 1. Check Python
echo -e "${YELLOW}[1/5] Checking Python environment...${NC}"
if command -v python3 &>/dev/null; then
    PYTHON_CMD="python3"
elif command -v python &>/dev/null; then
    PYTHON_CMD="python"
else
    echo -e "${RED}[ERROR] Python 3 is not installed or not in PATH. Please install Python 3.9+${NC}"
    exit 1
fi
echo -e "${GREEN}  Found Python: $($PYTHON_CMD --version)${NC}"

# 2. Check Git
echo -e "${YELLOW}[2/5] Checking Git toolchain...${NC}"
if command -v git &>/dev/null; then
    echo -e "${GREEN}  Found Git: $(git --version)${NC}"
else
    echo -e "${YELLOW}  [WARNING] Git not found.${NC}"
fi

# 3. Setup Target Directory
INSTALL_DIR="$HOME/.quantumlens"
echo -e "${YELLOW}[3/5] Setting up QuantumLens repository in $INSTALL_DIR...${NC}"

if [ -d "$INSTALL_DIR" ]; then
    echo -e "${YELLOW}  Existing installation detected. Updating...${NC}"
    cd "$INSTALL_DIR"
    git pull || true
else
    echo -e "${YELLOW}  Cloning QuantumLens repository...${NC}"
    if command -v git &>/dev/null; then
        git clone https://github.com/omn7/cyberpunk.git "$INSTALL_DIR"
        cd "$INSTALL_DIR"
    else
        echo -e "${YELLOW}  Downloading archive...${NC}"
        mkdir -p "$INSTALL_DIR"
        curl -fsSL https://github.com/omn7/cyberpunk/archive/refs/heads/main.tar.gz | tar -xz -C "$INSTALL_DIR" --strip-components=1
        cd "$INSTALL_DIR"
    fi
fi

# 4. Install Python Dependencies & Package
echo -e "${YELLOW}[4/5] Installing Python dependencies & CLI bundle...${NC}"
$PYTHON_CMD -m pip install --upgrade pip --quiet
$PYTHON_CMD -m pip install -e . --quiet

# 5. PATH Registration
echo -e "${YELLOW}[5/5] Registering global environment executable path...${NC}"
USER_BIN="$HOME/.local/bin"
mkdir -p "$USER_BIN"

if [[ ":$PATH:" != *":$USER_BIN:"* ]]; then
    SHELL_PROFILE=""
    if [ -f "$HOME/.zshrc" ]; then
        SHELL_PROFILE="$HOME/.zshrc"
    elif [ -f "$HOME/.bashrc" ]; then
        SHELL_PROFILE="$HOME/.bashrc"
    fi

    if [ -n "$SHELL_PROFILE" ]; then
        echo "export PATH=\"$USER_BIN:\$PATH\"" >> "$SHELL_PROFILE"
        echo -e "${GREEN}  Added $USER_BIN to $SHELL_PROFILE${NC}"
    fi
fi

echo ""
echo -e "${GREEN}==================================================================${NC}"
echo -e "${GREEN} 🎉 QuantumLens installed successfully!${NC}"
echo -e "${GREEN}==================================================================${NC}"
echo -e " Run the tool anywhere using:"
echo -e "   ${CYAN}quantumlens${NC}"
echo -e "   ${CYAN}qlens${NC}"
echo -e "   ${CYAN}python3 -m quantum_lens${NC}"
echo ""
echo -e " To start scanning current directory & launch web dashboard:"
echo -e "   ${YELLOW}quantumlens${NC}"
echo -e "${GREEN}==================================================================${NC}"
