# Error Handling Prompt Template

Implement the user settings feature. When you encounter errors:

1. For compilation errors: Analyze the error, fix the issue, retry
2. For import/module errors: Check if a package is missing, install it, retry
3. For test failures: Analyze what's failing and why, fix, retry
4. For unclear errors you can't diagnose: Describe what you see and ask me
5. For infrastructure issues (network, permissions): Report and wait

Never silently skip steps. If something fails and you can't fix it, tell me.
