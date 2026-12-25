#!/bin/bash
# Check for problematic patterns specific to this project
# Add new patterns here as the team learns from incidents

ERRORS=0

# Check for force unwraps in Swift (common crash source)
if grep -rn "!" --include="*.swift" . | grep -v "IBOutlet" | grep -v "import"; then
    echo "[!]  Warning: Force unwraps found (potential crash)"
    ERRORS=$((ERRORS + 1))
fi

# Check for hardcoded HTTP URLs (security issue)
if grep -rn "http://" --include="*.swift" --include="*.ts" .; then
    echo "[!]  Warning: Hardcoded HTTP URLs found (use HTTPS)"
    ERRORS=$((ERRORS + 1))
fi

# Check for hardcoded API keys (security critical)
if grep -rni "api_key\s*=" --include="*.py" --include="*.ts" .; then
    echo "[ALERT] Error: Possible hardcoded API key found"
    ERRORS=$((ERRORS + 1))
fi

if [ $ERRORS -gt 0 ]; then
    echo ""
    echo "Found $ERRORS pattern violation(s). Please fix before committing."
fi

exit $ERRORS
