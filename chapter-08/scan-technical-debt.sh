#!/bin/bash
# Comprehensive project scan
# Chapter 8: Build Automation and Regression Prevention

SCAN_DATE=$(date +%Y-%m-%d_%H%M)
OUTPUT=".build_tracking/scans/scan_$SCAN_DATE.md"

echo "# Project Scan - $SCAN_DATE" > "$OUTPUT"
echo "" >> "$OUTPUT"

# 1. Large files
echo "## Large Files (>400 lines)" >> "$OUTPUT"
find . -name "*.swift" -o -name "*.ts" -o -name "*.py" | while read f; do
    lines=$(wc -l < "$f" | tr -d ' ')
    if [ "$lines" -gt 400 ]; then
        echo "- \`$f\`: $lines lines" >> "$OUTPUT"
    fi
done
echo "" >> "$OUTPUT"

# 2. TODO/FIXME count
echo "## Untracked TODOs" >> "$OUTPUT"
TODO_COUNT=$(grep -rn "TODO\|FIXME" \
    --include="*.swift" --include="*.ts" --include="*.py" \
    . 2>/dev/null | grep -v "TODO(tracked)" | wc -l | tr -d ' ')
echo "Total: $TODO_COUNT" >> "$OUTPUT"
echo "" >> "$OUTPUT"

# 3. Test coverage (if available)
echo "## Test Coverage" >> "$OUTPUT"
if [ -f "coverage/coverage-summary.json" ]; then
    COVERAGE=$(jq '.total.lines.pct' coverage/coverage-summary.json)
    echo "Line coverage: ${COVERAGE}%" >> "$OUTPUT"
fi
echo "" >> "$OUTPUT"

# 4. Dependency audit
echo "## Dependency Audit" >> "$OUTPUT"
if [ -f "package.json" ]; then
    npm audit --json 2>/dev/null | jq '.metadata.vulnerabilities' >> "$OUTPUT"
fi
if [ -f "requirements.txt" ]; then
    pip-audit 2>/dev/null >> "$OUTPUT"
fi
echo "" >> "$OUTPUT"

# 5. Complexity metrics
echo "## High Complexity Files" >> "$OUTPUT"
# Use tools like radon (Python), escomplex (JS), or swiftlint complexity
echo "" >> "$OUTPUT"

echo "Scan complete: $OUTPUT"
