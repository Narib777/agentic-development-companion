# Sequential Orchestration Prompt Template

Complete these steps in order, verifying each before continuing:

1. Read all service files in src/services/ and understand the current
   error handling patterns
2. Based on what you find, propose a unified error handling pattern that
   improves consistency. Show me the pattern before implementing.
3. WAIT for my approval before continuing
4. Implement the new pattern in AuthService first
5. Run tests for AuthService
6. If tests pass, implement in UserService, then OrderService
7. Run full test suite
8. Update the error handling section in ARCHITECTURE.md

At each step, report what you did and what you're doing next.
