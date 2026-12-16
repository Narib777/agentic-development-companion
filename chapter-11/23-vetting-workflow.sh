#!/bin/bash
# Security vetting workflow for third-party MCP servers

# 1. Before installing, review the source
# Clone the repo instead of using npx directly for critical servers
git clone https://github.com/example/mcp-server-example
cd mcp-server-example

# 2. Review package.json for dependencies
cat package.json | jq '.dependencies'

# 3. Search for suspicious patterns
grep -r "eval\|Function\(" src/
grep -r "child_process\|exec\|spawn" src/
grep -r "fetch\|axios\|request" src/  # Review network calls

# 4. Check what capabilities it declares
grep -A 20 "capabilities" src/index.ts

# 5. Run with verbose logging first
DEBUG=mcp:* node src/index.js
