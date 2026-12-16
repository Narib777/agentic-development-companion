#!/bin/bash
# Check for regressions against baseline
# Chapter 8: Build Automation and Regression Prevention

BASELINE_DIR=".build_tracking/baselines"
REGRESSIONS_FOUND=0

echo "=== Regression Check ==="
echo ""

if [ ! -f "$BASELINE_DIR/baseline.txt" ]; then
    echo "ERROR: No baseline found. Run capture_baseline.sh first."
    exit 1
fi

# Read baseline values
BASELINE_TESTS_PASSED=$(grep "Tests Passed:" "$BASELINE_DIR/baseline.txt" \
    | cut -d: -f2 | tr -d ' ')
BASELINE_TESTS_FAILED=$(grep "Tests Failed:" "$BASELINE_DIR/baseline.txt" \
    | cut -d: -f2 | tr -d ' ')

# Run current build and tests
echo "Running current build..."
# [Use same project detection logic from capture script]

# Compare test results
echo ""
echo "=== Test Regression Check ==="

if [ "$CURRENT_TESTS_PASSED" -lt "$BASELINE_TESTS_PASSED" ]; then
    echo "[!]  REGRESSION: Test passes decreased"
    echo "   Baseline: $BASELINE_TESTS_PASSED passed"
    echo "   Current:  $CURRENT_TESTS_PASSED passed"
    REGRESSIONS_FOUND=$((REGRESSIONS_FOUND + 1))
fi

if [ "$CURRENT_TESTS_FAILED" -gt "$BASELINE_TESTS_FAILED" ]; then
    echo "[!]  REGRESSION: Test failures increased"
    echo "   Baseline: $BASELINE_TESTS_FAILED failed"
    echo "   Current:  $CURRENT_TESTS_FAILED failed"
    REGRESSIONS_FOUND=$((REGRESSIONS_FOUND + 1))
fi

# Check for new warnings
BASELINE_WARNINGS=$(grep -c "warning:" "$BASELINE_DIR/build_output.txt" 2>/dev/null || echo 0)
CURRENT_WARNINGS=$(grep -c "warning:" /tmp/current_build.txt 2>/dev/null || echo 0)

if [ "$CURRENT_WARNINGS" -gt "$BASELINE_WARNINGS" ]; then
    echo "[!] REGRESSION: New warnings introduced"
    echo "   Baseline: $BASELINE_WARNINGS warnings"
    echo "   Current:  $CURRENT_WARNINGS warnings"
    REGRESSIONS_FOUND=$((REGRESSIONS_FOUND + 1))
fi

echo ""
if [ $REGRESSIONS_FOUND -eq 0 ]; then
    echo "[OK] No regressions detected"
    exit 0
else
    echo "[X] $REGRESSIONS_FOUND regression(s) found"
    exit 1
fi
