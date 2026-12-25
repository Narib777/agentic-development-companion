#!/bin/bash
# Install Node.js via nvm on Linux
# Chapter 2: Setting Up Your AI Development Environment

set -e

echo "Installing nvm (Node Version Manager)..."
INSTALLER=$(mktemp)
curl -fsSL -o "$INSTALLER" https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh
echo "Downloaded to $INSTALLER. Read it before running it: it runs as you and edits your shell profile."
read -r -p "Run it now? [y/N] " answer || answer=""
if [ "$answer" != "y" ]; then
    echo "Nothing was run."
    exit 0
fi
bash "$INSTALLER"

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

echo "Installing Node.js 20..."
nvm install 20
nvm use 20

echo "Verifying installation..."
node --version
npm --version

echo "Node.js installation complete."
