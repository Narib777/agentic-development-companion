#!/bin/bash
# Web/JavaScript specific regression checks
# Chapter 8: Build Automation and Regression Prevention

# Check bundle size
BASELINE_BUNDLE=$(stat -f%z "baseline_dist/bundle.js")
CURRENT_BUNDLE=$(stat -f%z "dist/bundle.js")

# Check lighthouse scores
npx lighthouse --output=json http://localhost:3000 > current_lighthouse.json
CURRENT_PERF=$(jq '.categories.performance.score' current_lighthouse.json)
BASELINE_PERF=$(jq '.categories.performance.score' baseline_lighthouse.json)

if [ $(echo "$CURRENT_PERF < $BASELINE_PERF" | bc) -eq 1 ]; then
    echo "[!]  Performance score decreased"
fi
