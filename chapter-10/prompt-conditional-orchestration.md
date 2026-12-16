# Conditional Orchestration Prompt Template

Check if the test suite passes:

- If ALL tests pass:
  Proceed with the refactoring plan we discussed

- If SOME tests fail (fewer than 5):
  Fix the failing tests first, then proceed with refactoring

- If MANY tests fail (5 or more):
  STOP and report what's failing. Something may be wrong with
  the test environment.
