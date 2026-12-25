#!/bin/bash
# Security vetting workflow for third-party MCP servers

# 1. Before installing, review the source
# Clone the repo instead of using npx directly for critical servers
git clone https://github.com/example/mcp-server-example
cd mcp-server-example || exit 1

# 2. Review package.json for dependencies
cat package.json | jq '.dependencies'

# 3. Search for suspicious patterns
grep -rE "eval|Function\(" src/
grep -r "child_process\|exec\|spawn" src/
grep -r "fetch\|axios\|request" src/  # Review network calls

# 4. Check what capabilities it declares
grep -A 20 "capabilities" src/index.ts

# 5. Run with verbose logging, only after you have read the output above
echo ""
echo "Next step: RUN the server with verbose logging."
echo "This executes its code, which can read your files and use your network."
echo "Do it only in a throwaway container or virtual machine."
if [ ! -t 0 ]; then
    echo "No terminal: server not run."
    exit 0
fi
read -r -p "Type yes to run it now: " answer || answer=""
if [ "$answer" != "yes" ]; then
    echo "Server not run."
    exit 0
fi
DEBUG='mcp:*' node src/index.js
