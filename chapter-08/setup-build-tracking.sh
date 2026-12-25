#!/bin/bash
# Set up build tracking directory structure
# Chapter 8: Build Automation and Regression Prevention

# Create the directory structure
mkdir -p .build_tracking/{scripts,baselines,scans}

# Create placeholder scripts
touch .build_tracking/scripts/{capture_baseline.sh,check_regression.sh,scan_technical_debt.sh}

# Make scripts executable
chmod +x .build_tracking/scripts/*.sh

# Add scan outputs to .gitignore (baselines stay in version control)
# End the last line first, or the new entry would join onto it
if [ -s .gitignore ] && [ -n "$(tail -c 1 .gitignore)" ]; then echo >> .gitignore; fi
echo ".build_tracking/scans/" >> .gitignore

echo "[OK] Build tracking structure created at .build_tracking/"
echo ""
echo "Directory structure:"
echo ".build_tracking/"
echo "├── scripts/       # Automation scripts (version controlled)"
echo "├── baselines/     # Known-good snapshots (version controlled)"
echo "└── scans/         # Periodic check outputs (gitignored)"
