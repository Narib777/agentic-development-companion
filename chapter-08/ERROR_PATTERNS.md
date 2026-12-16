# Error Patterns & Resolutions

This document tracks recurring errors and their solutions.
Chapter 8: Build Automation and Regression Prevention

---

## Build Errors

### BE-001: Module not found after dependency update
**Pattern:** `Cannot find module 'X'` after `npm update`
**Root Cause:** Package hoisting changed, peer dependency missing
**Resolution:**
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install`
3. If persists, explicitly install peer dependency

**Prevention:** Pin dependency versions in package.json

---

### BE-002: Swift compiler segfault
**Pattern:** `Segmentation fault: 11` during Swift compilation
**Root Cause:** Complex generic type inference
**Resolution:**
1. Add explicit type annotations
2. Break complex expressions into steps

**Prevention:** Avoid deeply nested generics

---

## Test Failures

### TF-001: Flaky async test
**Pattern:** Test passes sometimes, fails randomly
**Root Cause:** Race condition in async setup/teardown
**Resolution:**
1. Add explicit waits/expectations
2. Ensure test isolation

**Prevention:** Use test factories with deterministic setup

---

## Runtime Errors

### RE-001: nil crash on UserDefaults
**Pattern:** `Unexpectedly found nil` when reading UserDefaults
**Root Cause:** Key doesn't exist on first launch
**Resolution:** Use `register(defaults:)` at app startup

**Prevention:** Always register defaults for UserDefaults keys
