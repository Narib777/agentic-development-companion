# Retry Orchestration Prompt Template

Try to build the iOS project:

- If it succeeds: Run the test suite
- If it fails:
  1. Analyze the error message
  2. Attempt to fix the issue
  3. Retry the build
  4. Repeat up to 3 times

If the build still fails after 3 attempts:
- Report exactly what error persists
- List what you tried
- Don't attempt further fixes without my input
