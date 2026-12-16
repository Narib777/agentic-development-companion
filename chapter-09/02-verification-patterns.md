# Verification and Testing Prompt Patterns

Prompt patterns that ensure AI verifies its own work before declaring
a task complete.

## Verification Patterns

### Build Verification
```
After making changes, build the project and confirm no errors.
```

### Test Verification
```
After implementing, run the existing tests to ensure no regressions.
```

### Manual Verification
```
After implementing, describe how I can manually verify this works.
```

### Complete Verification (Recommended)
```
After each step:
1. Build to catch compilation errors
2. Run related tests
3. If anything fails, fix before continuing
```

## Testing Patterns

### Standard Test Request
```
Implement the feature, then add unit tests covering:
- Happy path
- Edge cases (empty input, null values)
- Error conditions
```

### Test-First (TDD Pattern)
```
First, write failing tests for the password reset feature.
Then implement until all tests pass.
```

### Test Coverage Target
```
Add tests to achieve 80% coverage on the new code.
Focus on business logic, not getters/setters.
```

## Build-After-Change Pattern
```
Implement the feature in chunks of ~100 lines.
After each chunk, build and fix any errors before continuing.
```
