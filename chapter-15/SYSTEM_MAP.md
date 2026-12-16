# System Architecture Map

**Project:** ARIA iOS App
**Updated:** 2026-01-19

## High-Level Architecture

```text
+---------------------------------------------------------+
                       ARIA iOS App
+---------------------------------------------------------+
  Presentation Layer (SwiftUI)
    Views/           Pure SwiftUI views
    ViewModels/      @Observable view models
    Coordinators/    Navigation coordinators
+---------------------------------------------------------+
  Domain Layer
    Models/          Data models
    Services/        Business logic
    UseCases/        Domain operations
+---------------------------------------------------------+
  Data Layer
    Repositories/    Data access abstraction
    Network/         API clients
    Persistence/     SwiftData, Keychain
+---------------------------------------------------------+
  Infrastructure
    DI/              Dependency injection
    Extensions/      Swift extensions
    Utilities/       Helpers
+---------------------------------------------------------+
```

## Component Catalog

### Views
| Component | Purpose | Dependencies |
|-----------|---------|--------------|
| HomeView | Main dashboard | HomeViewModel |
| HealthView | Health metrics | HealthViewModel, HealthKitService |
| ProfileView | User profile | ProfileViewModel, UserService |

### Services
| Service | Purpose | External Dependencies |
|---------|---------|----------------------|
| HealthKitService | HealthKit integration | HealthKit framework |
| AIService | Claude API | Anthropic SDK |
| LocationService | Location tracking | CoreLocation |

### Data Flow

```
User Action -> View -> ViewModel -> Service -> Repository -> External
     ^                                                      |
     +------------------------------------------------------+
```

## Key Patterns

### ViewModel Pattern
Every view has a corresponding @Observable ViewModel:
- View: `FeatureView.swift`
- ViewModel: `FeatureViewModel.swift`
- Tests: `FeatureViewModelTests.swift`

### Service Pattern
Services are injected via @Environment:
```swift
@Environment(\.healthKitService) private var healthKitService
```

### Error Handling
All errors flow through `AppError` enum:
```swift
enum AppError: LocalizedError {
    case network(underlying: Error)
    case validation(message: String)
    case unknown
}
```
