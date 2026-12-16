# Platform-Specific Test Generation Prompts

## TypeScript/JavaScript (Jest)
```
Generate Jest tests for [file]. Use:
- TypeScript strict mode
- describe blocks for organization
- Meaningful test names that describe behavior
- Factory functions for test data
```

## Python (pytest)
```
Generate pytest tests for [module]. Use:
- pytest fixtures for setup
- @pytest.mark.parametrize for edge cases
- Clear docstrings explaining each test
- conftest.py for shared fixtures
```

## Swift/iOS (XCTest)
```
Generate XCTest tests for [ViewModel]. Use:
- async test methods for async code
- XCTAssertEqual for value comparisons
- Mock dependencies via init injection
- Test state changes through published properties
```

## Go (testing)
```
Generate Go tests for [package]. Use:
- Table-driven tests with clear case names
- t.Run for subtests
- testify/assert for cleaner assertions
- Interface mocks for dependencies
```
