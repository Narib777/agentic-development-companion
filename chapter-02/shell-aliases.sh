#!/bin/bash
# Claude Code shell aliases for agentic development
# Add these to your ~/.zshrc or ~/.bashrc

# Claude Code shortcuts
alias c="claude"

# Quick context loading
alias cc="claude 'Read CLAUDE.md and SESSION_STATE.md. \
Summarize current state.'"

# Start session with context
alias cs="claude 'Read CLAUDE.md and SESSION_STATE.md, \
then ask what I want to work on.'"
