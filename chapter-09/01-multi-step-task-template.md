# Multi-Step Task Template

Use this template for any complex development task. The structure ensures
AI explores before implementing, verifies before completing, and respects
your constraints.

## Template

```
Task: [What you want accomplished]

Steps:
1. First, [analysis/exploration step]
2. Then, [planning step]
3. Next, [implementation step]
4. After that, [verification step]
5. Finally, [documentation/cleanup step]

Constraints:
- [Constraint 1]
- [Constraint 2]

Verification:
- [How to verify success]
```

## Example: Feature Implementation

```
Task: Add password reset functionality to the auth system.

Steps:
1. First, read the existing auth code in src/auth/ to understand
   current patterns
2. Then, propose a design for password reset (email flow)
3. Next, implement the backend API endpoint following existing patterns
4. After that, add the frontend form and state management
5. Then, write tests for both backend and frontend
6. Finally, update the API documentation

Constraints:
- Use the existing EmailService for sending emails
- Follow the validation patterns in the login form
- Rate limit reset requests to 3 per hour

Verification:
- All tests pass
- Manual test: request reset, receive email, complete reset
```

## Example: Bug Fix

```
Task: Fix the memory leak in the WebSocket service.

Steps:
1. First, read WebSocketService.ts and identify where connections
   are created but not cleaned up
2. Then, explain the leak and your proposed fix
3. Next, implement the fix
4. After that, add a test that verifies connections are cleaned up
5. Finally, verify no regressions in existing tests

Constraints:
- Don't change the public API
- Maintain backward compatibility

Verification:
- Memory usage stabilizes under sustained connection load
- Existing tests pass
```
