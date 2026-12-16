# Parallel Execution Prompt Patterns

Prompt patterns that leverage AI's ability to dispatch multiple
operations simultaneously for faster results.

## Parallel Reading
```
In parallel:
- Read all files in src/services/
- Read the tests in tests/services/
- Read the API documentation in docs/api.md

Then summarize how the service layer is organized.
```

## Parallel Exploration
```
I need to understand the authentication system. In parallel:
- Find all files that import AuthService
- Find all API routes that require authentication
- Find all tests related to authentication

Summarize your findings.
```

## Parallel Operations
```
In parallel:
- Run the linter on src/
- Run the type checker
- Run unit tests

Report any issues found.
```

## When NOT to Parallelize (Sequential Dependencies)

### WRONG: These are dependent
```
In parallel:
- Create the database migration
- Update the model to use new fields
```

### RIGHT: Sequential (explicit ordering)
```
First, create the database migration for adding the 'avatar' field.
Then, update the User model to include the avatar property.
```

**Rule of thumb:** If the second task needs the output of the first,
use sequential. The time lost to unnecessary sequentiality is far less
than the time lost debugging a parallel write conflict.
