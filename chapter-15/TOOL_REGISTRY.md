# Tool Registry

This document maps common tasks to the correct tools and patterns.

## Development Tasks

### Creating a New Feature

**Tools:**
1. Xcode (create files)
2. Claude Code (generate code)
3. Simulator (test)

**Pattern:**
1. Create FeatureView.swift in Views/Feature/
2. Create FeatureViewModel.swift in ViewModels/Feature/
3. Create FeatureCoordinator.swift in Coordinators/
4. Wire up in AppCoordinator
5. Add tests in Tests/ViewModels/

**Example Prompt:**
"Create a new feature called 'Insights'. Follow the feature creation
pattern in TOOL_REGISTRY.md."

### Adding a New Service

**Tools:**
1. Claude Code (generate service)
2. Swift Package Manager (if external dependency)

**Pattern:**
1. Create Service protocol in Services/Protocols/
2. Create implementation in Services/
3. Register in DependencyContainer
4. Add @Environment key
5. Add tests with mock

**Files to modify:**
- Services/Protocols/NewService.swift
- Services/NewServiceImpl.swift
- DI/DependencyContainer.swift
- DI/EnvironmentKeys.swift
- Tests/Services/NewServiceTests.swift

### Working with HealthKit

**Tools:**
1. HealthKitService (never direct HealthKit API)
2. Simulator health data
3. Device testing (real HealthKit)

**Pattern:**
- Always use HealthKitService methods
- Handle authorization properly
- Cache queries to avoid rate limits
- Test with simulated data first

**Prohibited:**
- Direct HKHealthStore calls outside HealthKitService
- Storing raw HealthKit data (use aggregates)

## Debugging Tasks

### Memory Leak Investigation

**Tools:**
1. Instruments (Leaks template)
2. Xcode Memory Graph
3. Console logging

**Pattern:**
1. Reproduce the suspected leak
2. Open Instruments -> Leaks
3. Identify the leaked objects
4. Check retain cycles in closures
5. Add `[weak self]` as needed

### Network Debugging

**Tools:**
1. Charles Proxy (network inspection)
2. Console.app (system logs)
3. NetworkLogger in debug builds

**Pattern:**
1. Enable NetworkLogger.shared.verbose = true
2. Reproduce the issue
3. Check Console.app filtered to ARIA
4. If needed, use Charles for SSL inspection

## Deployment Tasks

### TestFlight Release

**Tools:**
1. Xcode (archive)
2. App Store Connect
3. fastlane (automation)

**Pattern:**
1. Update version in project settings
2. Run: `fastlane beta`
3. Monitor App Store Connect for processing
4. Add testers if new version
