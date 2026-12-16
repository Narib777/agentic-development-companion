# ARIA - AI Personal Assistant

## Agentic Development System

### Architecture
- MVVM-C with SwiftUI
- Services injected via @Environment
- SwiftData for persistence
- HealthKit for health data

### Tool Registry
See: context/architecture/TOOL_REGISTRY.md

### Safety Guardrails
- No direct HealthKit API (use HealthKitService)
- No raw health data storage
- All user data changes require confirmation
- Feature flags for new features

### Testing Requirements
- All ViewModels need tests
- Services need mock implementations
- UI tests for critical flows
- 80% coverage minimum for new code
