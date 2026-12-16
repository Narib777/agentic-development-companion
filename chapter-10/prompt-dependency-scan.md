# Dependency Vulnerability Scan Prompt Template

Analyze our project dependencies for known vulnerabilities:

1. Read package.json (or requirements.txt, Cargo.toml, etc.)
2. For each dependency, note the version we're using
3. Check if there are known CVEs for these versions
4. Prioritize by severity and exploitability
5. Suggest specific upgrade paths

Output as a prioritized remediation list.
