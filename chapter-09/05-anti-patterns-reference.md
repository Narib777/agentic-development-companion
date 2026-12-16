# Prompt Anti-Patterns Reference

Quick reference for the five common anti-patterns that consistently
produce poor results, with before/after examples.

---

## Anti-Pattern 1: The Vague Request

**Bad:**
```
Make the app faster
```

**Better:**
```
The user list page loads slowly. Profile it to find the bottleneck,
then optimize the slowest operation. Target: load time under 200ms
for 100 users.
```

**Core Problem:** AI must guess everything.
**Fix:** Specify target, constraints, success criteria.

---

## Anti-Pattern 2: The Assumption Trap

**Bad:**
```
Add the feature we discussed
```

**Better:**
```
Add the user avatar upload feature. Requirements:
- Accept JPEG and PNG, max 5MB
- Resize to 200x200
- Store in S3 bucket (use existing S3Service)
- Update User model with avatarUrl field
```

**Core Problem:** AI lacks your context.
**Fix:** Make context explicit.

---

## Anti-Pattern 3: Context Amnesia

**Bad:**
```
Fix the bug in the login
```

**Better:**
```
Fix the bug in src/auth/login.ts:89 where empty email causes
a crash. The error is 'Cannot read property toLowerCase of undefined'.
Add validation before the toLowerCase call.
```

**Core Problem:** AI doesn't know what you know.
**Fix:** Share relevant details.

---

## Anti-Pattern 4: The Verification Skip

**Bad:**
```
Implement the payment integration
```

**Better:**
```
Implement the payment integration with Stripe:
1. Add Stripe SDK
2. Create PaymentService
3. Add checkout endpoint
4. Add tests for success and failure cases
5. Build and run tests before finishing
6. Describe manual testing steps
```

**Core Problem:** No quality check.
**Fix:** Include verification steps.

---

## Anti-Pattern 5: The Kitchen Sink

**Bad:**
```
Refactor the entire codebase to use TypeScript strict mode,
update all dependencies, add comprehensive tests, improve
performance, and add documentation
```

**Better:**
```
Enable TypeScript strict mode. Focus only on src/services/.
Fix type errors without changing functionality. Build after
each file to catch errors early.
```

**Core Problem:** Unverifiable scope.
**Fix:** Break into smaller tasks.

---

## Summary Table

| Anti-Pattern | Core Problem | Fix |
|--------------|--------------|-----|
| Vague Request | AI must guess everything | Specify target, constraints, success criteria |
| Assumption Trap | AI lacks your context | Make context explicit |
| Context Amnesia | AI doesn't know what you know | Share relevant details |
| Verification Skip | No quality check | Include verification steps |
| Kitchen Sink | Unverifiable scope | Break into smaller tasks |
