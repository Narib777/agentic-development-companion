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
2. Copy `capture-baseline.sh` and `check-regression.sh` into `.build_tracking/scripts/`
3. Add platform-specific checks from `platform-checks-ios.sh` or `platform-checks-web.sh` as needed
4. Copy the appropriate GitHub Actions workflows to `.github/workflows/`
5. Start `ERROR_PATTERNS.md` in your `context/quality/` directory
6. Capture your first baseline: `.build_tracking/scripts/capture_baseline.sh`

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
