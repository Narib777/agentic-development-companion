# Chapter 8: Build Automation and Regression Prevention

Companion code for Chapter 8 of *Agentic Development: The Complete Guide to AI-Assisted Coding* (Second Edition).

## Files

| File | Purpose | When to Use |
|------|---------|-------------|
| `setup-build-tracking.sh` | Creates the `.build_tracking/` directory structure | Once per project, at initial setup |
| `capture-baseline.sh` | Captures a build baseline (known-good snapshot) | After successful releases, before major features, weekly |
| `check-regression.sh` | Compares current build against baseline | Before commits, in CI on every push/PR |
| `platform-checks-ios.sh` | iOS/Swift specific regression checks | Add to `check-regression.sh` for iOS projects |
| `platform-checks-web.sh` | Web/JavaScript specific regression checks | Add to `check-regression.sh` for web projects |
| `scan-technical-debt.sh` | Comprehensive code health scan | Daily (lightweight) or weekly (comprehensive) |
| `daily-scan.yml` | GitHub Actions workflow for daily scans | Copy to `.github/workflows/` |
| `weekly-scan.yml` | GitHub Actions workflow for weekly scans | Copy to `.github/workflows/` |
| `build-and-test.yml` | CI pipeline with regression checking | Copy to `.github/workflows/` |
| `ERROR_PATTERNS.md` | Template for documenting recurring errors | Copy to `context/quality/` and grow as you fix issues |

## Quick Start

1. Run `setup-build-tracking.sh` in your project root to create the directory structure
2. Copy the scripts, workflows and error template (commands below)
3. Paste platform-specific checks from `platform-checks-ios.sh` or `platform-checks-web.sh` into `check_regression.sh` as needed
4. Keep only the GitHub Actions workflows you want
5. Grow `context/quality/ERROR_PATTERNS.md` as you fix issues
6. Capture your first baseline: `.build_tracking/scripts/capture_baseline.sh`

Run these from this directory. They never replace a file that has content:

Change the PROJECT line to your own folder first.

```bash
PROJECT=/path/to/your/project
if [ -n "$PROJECT" ] && [ -d "$PROJECT" ]; then
  mkdir -p "$PROJECT/.build_tracking/scripts" "$PROJECT/.github/workflows" "$PROJECT/context/quality"
  for pair in capture-baseline.sh:capture_baseline.sh check-regression.sh:check_regression.sh; do
    dest="$PROJECT/.build_tracking/scripts/${pair#*:}"
    if [ -s "$dest" ]; then echo "$dest exists: merge by hand"; else cp "${pair%:*}" "$dest"; chmod +x "$dest"; fi
  done
  for f in daily-scan.yml weekly-scan.yml build-and-test.yml; do
    if [ -e "$PROJECT/.github/workflows/$f" ]; then echo "$PROJECT/.github/workflows/$f exists: merge by hand"; else cp "$f" "$PROJECT/.github/workflows/$f"; fi
  done
  if [ -e "$PROJECT/context/quality/ERROR_PATTERNS.md" ]; then echo "$PROJECT/context/quality/ERROR_PATTERNS.md exists: merge by hand"; else cp ERROR_PATTERNS.md "$PROJECT/context/quality/ERROR_PATTERNS.md"; fi
else
  echo "Nothing done: set PROJECT to an existing folder first"
fi
```

## Customization

- **capture-baseline.sh**: Add project detection logic for your stack (Go, Rust, Java, etc.)
- **check-regression.sh**: Add metrics that matter for your project (performance, bundle size, coverage)
- **scan-technical-debt.sh**: Adjust thresholds (file length, complexity) to match your team standards
- **ERROR_PATTERNS.md**: Populate with your team's actual recurring issues as you encounter them

## Notes

- Baselines should be version-controlled (they represent your quality standard)
- Scan outputs should be gitignored (they are transient diagnostic data)
- The check script uses exit codes (0 = pass, 1 = fail) for CI integration
- Platform-specific checks are separate files meant to be merged into your main check script
