#!/bin/bash
# iOS/Swift specific regression checks
# Chapter 8: Build Automation and Regression Prevention

# Check for new Swift warnings
BASELINE_SWIFT_WARNINGS=$(grep -c "warning:" baseline_build.log)
CURRENT_SWIFT_WARNINGS=$(grep -c "warning:" current_build.log)

# Check for new deprecation warnings
BASELINE_DEPRECATIONS=$(grep -c "deprecated" baseline_build.log)
CURRENT_DEPRECATIONS=$(grep -c "deprecated" current_build.log)

# Check app binary size
BASELINE_SIZE=$(stat -f%z "baseline_app.ipa")
CURRENT_SIZE=$(stat -f%z "current_app.ipa")
SIZE_INCREASE=$(( (CURRENT_SIZE - BASELINE_SIZE) * 100 / BASELINE_SIZE ))

if [ $SIZE_INCREASE -gt 5 ]; then
    echo "[!]  Binary size increased by ${SIZE_INCREASE}%"
fi
