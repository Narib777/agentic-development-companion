#!/bin/bash
# Capture build baseline - run when build is known good
# Chapter 8: Build Automation and Regression Prevention

BASELINE_DIR=".build_tracking/baselines"
DATE=$(date +%Y-%m-%d_%H%M)

echo "=== Capturing Build Baseline ==="
echo "Date: $DATE"
echo ""

mkdir -p "$BASELINE_DIR"

# Detect project type and run appropriate build
if [ -f "Package.swift" ] || [ -f "*.xcodeproj" ]; then
    # Swift/iOS project
    echo "Detected: Swift/iOS project"

    # Build
    xcodebuild -scheme "${SCHEME:-App}" \
        -destination 'platform=iOS Simulator,name=iPhone 16' \
        clean build 2>&1 | tee "$BASELINE_DIR/build_output.txt"

    BUILD_STATUS=$?

    # Capture test results
    xcodebuild -scheme "${SCHEME:-App}" \
        -destination 'platform=iOS Simulator,name=iPhone 16' \
        test 2>&1 | tee "$BASELINE_DIR/test_output.txt"

    # Count tests
    TESTS_PASSED=$(grep -c "Test Case.*passed" "$BASELINE_DIR/test_output.txt")
    TESTS_FAILED=$(grep -c "Test Case.*failed" "$BASELINE_DIR/test_output.txt")

elif [ -f "package.json" ]; then
    # Node.js project
    echo "Detected: Node.js project"

    npm run build 2>&1 | tee "$BASELINE_DIR/build_output.txt"
    BUILD_STATUS=$?

    npm test 2>&1 | tee "$BASELINE_DIR/test_output.txt"

    TESTS_PASSED=$(grep -c "passing" "$BASELINE_DIR/test_output.txt")
    TESTS_FAILED=$(grep -c "failing" "$BASELINE_DIR/test_output.txt")

elif [ -f "requirements.txt" ] || [ -f "pyproject.toml" ]; then
    # Python project
    echo "Detected: Python project"

    python -m pytest --collect-only 2>&1 | tee "$BASELINE_DIR/build_output.txt"
    BUILD_STATUS=$?

    python -m pytest 2>&1 | tee "$BASELINE_DIR/test_output.txt"

    TESTS_PASSED=$(grep -c "passed" "$BASELINE_DIR/test_output.txt")
    TESTS_FAILED=$(grep -c "failed" "$BASELINE_DIR/test_output.txt")
fi

# Write baseline summary
cat > "$BASELINE_DIR/baseline.txt" << EOF
=== Build Baseline ===
Captured: $DATE
Build Status: $([ $BUILD_STATUS -eq 0 ] && echo "PASS" || echo "FAIL")
Tests Passed: $TESTS_PASSED
Tests Failed: $TESTS_FAILED
EOF

echo ""
cat "$BASELINE_DIR/baseline.txt"
echo ""
echo "[OK] Baseline captured to $BASELINE_DIR/"
