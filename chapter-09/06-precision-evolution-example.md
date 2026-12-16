# Precision Evolution Example

Demonstrates how a prompt evolves from vague to precise through
three iterations. Use this as a model for improving your own prompts.

---

## Version 1 (Too Vague)
```
Add error handling
```
**Why it fails:** Which errors? Where? What kind of handling?
This prompt could mean anything.

## Version 2 (Better, Still Insufficient)
```
Add error handling to the API endpoints
```
**Why it still fails:** Which endpoints? What should happen when
errors occur? How should errors be communicated?

## Version 3 (Precise)
```
Add error handling to the user API endpoints in src/api/users.ts:
- Wrap database operations in try/catch
- Return standardized error responses: { error: true, message: string, code: number }
- Log errors to our existing LogService
- For 4xx errors, return user-friendly messages
- For 5xx errors, return generic 'internal error' with internal logging
- Follow the pattern established in src/api/auth.ts
```
**Why it works:** Every ambiguity is resolved. The AI knows exactly
what to do, where to do it, and what patterns to follow.

---

## The Precision Checklist

Before submitting a prompt, verify:
- [ ] Have I specified *what* I want?
- [ ] Have I specified *where* it goes?
- [ ] Have I referenced existing patterns or files?
- [ ] Have I specified what I *don't* want (if relevant)?
- [ ] Have I included verification criteria?
