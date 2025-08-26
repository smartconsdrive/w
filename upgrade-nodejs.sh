#!/bin/bash

# Smart Cons - Node.js Upgrade Script for macOS
echo "🔧 Smart Cons - Node.js Upgrade Helper"
echo "======================================"
echo
echo "Current Node.js version:"
node --version
echo
echo "This script will help you upgrade to Node.js v22 LTS"
echo

# Check if Homebrew is installed
if command -v brew &> /dev/null; then
    echo "✅ Homebrew detected"
    echo "Would you like to upgrade Node.js using Homebrew? (y/n)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "📦 Installing Node.js v22 via Homebrew..."
        brew install node@22
        brew link node@22 --force
        echo "✅ Node.js upgraded!"
        echo "Please restart your terminal and run 'node --version' to verify"
        exit 0
    fi
fi

# Check if fnm is installed
if command -v fnm &> /dev/null; then
    echo "✅ fnm (Fast Node Manager) detected"
    echo "Would you like to upgrade Node.js using fnm? (y/n)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "📦 Installing Node.js v22 via fnm..."
        fnm install 22
        fnm use 22
        fnm default 22
        echo "✅ Node.js upgraded!"
        echo "Please restart your terminal and run 'node --version' to verify"
        exit 0
    fi
fi

# Check if nvm is installed
if command -v nvm &> /dev/null || [ -s "$HOME/.nvm/nvm.sh" ]; then
    echo "✅ nvm (Node Version Manager) detected"
    echo "Would you like to upgrade Node.js using nvm? (y/n)"
    read -r response
    if [[ "$response" =~ ^[Yy]$ ]]; then
        echo "📦 Installing Node.js v22 via nvm..."
        # Load nvm if it's not in PATH
        [ -s "$HOME/.nvm/nvm.sh" ] && \. "$HOME/.nvm/nvm.sh"
        nvm install 22
        nvm use 22
        nvm alias default 22
        echo "✅ Node.js upgraded!"
        echo "Please restart your terminal and run 'node --version' to verify"
        exit 0
    fi
fi

echo "❌ No Node.js version manager detected"
echo
echo "📋 Manual upgrade options:"
echo "1. Download from https://nodejs.org/ (easiest)"
echo "2. Install Homebrew first: /bin/bash -c \"\$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)\""
echo "3. Install fnm: curl -fsSL https://fnm.vercel.app/install | bash"
echo
echo "After upgrading, restart your terminal and run:"
echo "  node --version"
echo "  npm run dev"