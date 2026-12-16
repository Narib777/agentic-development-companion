# Security Code Review Prompt Template

Review [path/to/file] for security vulnerabilities. Check for:

1. Injection vulnerabilities (SQL, command, LDAP, XPath)
2. Authentication/authorization flaws
3. Sensitive data exposure
4. Broken access control
5. Security misconfigurations
6. Cryptographic failures
7. SSRF possibilities
8. Insecure deserialization

For each issue found:
- Describe the vulnerability
- Rate severity (Critical/High/Medium/Low)
- Show the vulnerable code
- Provide a secure alternative

Reference OWASP guidelines in your analysis.
