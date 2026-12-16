# Bounded Retry Prompt Template

Try to fix the failing tests. Maximum 3 attempts per test.

For each attempt:
1. Run the specific failing test
2. Analyze why it fails
3. Make a targeted fix
4. Retry

If a test still fails after 3 attempts:
- Move on to the next failing test
- Add the persistent failure to a summary at the end
- Don't spend more time on it without my input
