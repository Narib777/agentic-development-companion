# AI-Generated Code Security Checklist

## Input Validation
- [ ] User inputs are validated before use
- [ ] SQL queries use parameterized statements (never string concatenation)
- [ ] Shell commands don't include unsanitized user input
- [ ] File paths are validated against path traversal attacks
- [ ] JSON/XML parsing handles malformed input gracefully

## Authentication & Authorization
- [ ] Authentication checks are present where required
- [ ] Authorization verifies user has permission for the action
- [ ] Session management follows secure patterns
- [ ] Passwords are hashed, never stored in plaintext
- [ ] API keys and secrets are not hardcoded

## Data Protection
- [ ] Sensitive data is not logged
- [ ] PII is handled according to policy
- [ ] Encryption is used for sensitive data at rest and in transit
- [ ] Error messages don't leak sensitive information
- [ ] Debug/verbose modes are disabled in production code

## Dependencies & External Calls
- [ ] External URLs are validated before fetching
- [ ] Dependencies are from trusted sources
- [ ] API calls include appropriate timeouts
- [ ] Third-party responses are validated before use
- [ ] No calls to deprecated or known-vulnerable libraries

## Logic & Control Flow
- [ ] Security-critical paths can't be bypassed
- [ ] Default-deny patterns are used for access control
- [ ] Race conditions in security checks are avoided
- [ ] Error handling doesn't create security holes
- [ ] Cryptographic operations use approved libraries
