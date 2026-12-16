#!/bin/bash
# Complete environment verification for agentic development
# Chapter 2: Setting Up Your AI Development Environment

echo "=== Agentic Development Environment Check ==="
echo ""

# 1. Node.js
echo "1. Node.js"
if command -v node &> /dev/null; then
    echo "   [PASS] node $(node --version)"
else
    echo "   [FAIL] Node.js not found"
fi

# 2. Git
echo "2. Git"
if command -v git &> /dev/null; then
    echo "   [PASS] git $(git --version | cut -d' ' -f3)"
else
    echo "   [FAIL] Git not found"
fi

# 3. Claude Code CLI
echo "3. Claude Code CLI"
if command -v claude &> /dev/null; then
    echo "   [PASS] claude $(claude --version 2>/dev/null || echo 'installed')"
else
    echo "   [FAIL] Claude Code not found (run: npm install -g @anthropic-ai/claude-code)"
fi

# 4. API Key
echo "4. Anthropic API Key"
if [ -n "$ANTHROPIC_API_KEY" ]; then
    echo "   [PASS] ANTHROPIC_API_KEY is set (${ANTHROPIC_API_KEY:0:10}...)"
else
    echo "   [FAIL] ANTHROPIC_API_KEY not set"
fi

# 5. Cursor IDE
echo "5. Cursor IDE"
if [ -d "/Applications/Cursor.app" ] || command -v cursor &> /dev/null; then
    echo "   [PASS] Cursor is installed"
else
    echo "   [INFO] Cursor not found (optional but recommended)"
fi

echo ""
echo "=== Check Complete ==="
