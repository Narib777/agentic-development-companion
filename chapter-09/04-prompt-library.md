# Development Prompt Library

Ready-to-use prompt templates for common development tasks.
Copy, customize, and use. Each encodes multi-step structure,
verification, explicit constraints, and reasonable scope.

---

## Session Start Prompt
```
Read CLAUDE.md and context/core/SESSION_STATE.md.
Summarize:
1. What this project does
2. What was done in the last session
3. What should be worked on next

Then ask what I want to focus on today.
```

## Session End Prompt
```
Update context/core/SESSION_STATE.md with:
1. Summary of what we accomplished today
2. Current status of in-progress work
3. Recommended next steps for tomorrow
4. Any blockers or issues to address

Commit the updated context file.
```

## Feature Implementation
```
Implement [FEATURE NAME]:

Requirements:
- [Requirement 1]
- [Requirement 2]
- [Requirement 3]

Steps:
1. Read existing related code to understand patterns
2. Propose implementation approach
3. Implement in chunks, building after each ~100 lines
4. Add unit tests
5. Update any relevant documentation

Constraints:
- Follow existing patterns in the codebase
- No new dependencies without asking
- All tests must pass
```

## Bug Fix
```
Fix bug: [DESCRIPTION]

Location: [FILE:LINE or "unknown"]
Symptoms: [WHAT HAPPENS]
Expected: [WHAT SHOULD HAPPEN]

Steps:
1. Locate and understand the bug
2. Explain root cause
3. Implement fix
4. Add test that would have caught this bug
5. Verify fix doesn't break existing tests
```

## Code Review
```
Review [FILE or PR]:

Check for:
1. Logic errors or bugs
2. Edge cases not handled
3. Security concerns
4. Performance issues
5. Code style inconsistencies
6. Missing tests

For each issue found, explain:
- What the problem is
- Why it matters
- How to fix it
```

## Refactoring
```
Refactor [AREA/FILE]:

Goal: [WHAT IMPROVEMENT]
Constraints:
- No behavior changes
- All existing tests must pass
- Build after each significant change

Steps:
1. Understand current implementation
2. Propose refactoring plan
3. Execute in small, verifiable steps
4. Run tests after each step
5. Update any affected documentation
```

## Debug Assistance
```
Help debug: [PROBLEM]

Error message: [ERROR]
When it happens: [TRIGGER]
What I've tried: [ATTEMPTS]

Steps:
1. Analyze the error and relevant code
2. Identify possible causes
3. Suggest diagnostic steps
4. Propose solutions ordered by likelihood
```

## Architecture Decision
```
Help me decide: [DECISION]

Context:
- [Current situation]
- [Constraints]
- [Goals]

Options I'm considering:
1. [Option A] - [Brief description]
2. [Option B] - [Brief description]
3. [Other options if relevant]

For each option, analyze:
- Pros and cons
- Implementation complexity
- Long-term maintenance implications
- Risks

Then recommend an option with justification.
```

## Performance Investigation
```
The [FEATURE] is slow. Help me investigate.

Observed behavior: [WHAT YOU SEE]
Expected behavior: [WHAT IT SHOULD BE]
Environment: [RELEVANT DETAILS]

Steps:
1. Identify potential bottlenecks in [RELEVANT FILES]
2. Suggest profiling approaches
3. Analyze results and identify root cause
4. Propose optimizations in order of impact
5. Implement the most promising optimization
6. Verify improvement
```

## Migration
```
Migrate [COMPONENT] from [OLD] to [NEW].

Requirements:
- No downtime during migration
- Ability to rollback if issues arise
- Data integrity maintained

Steps:
1. Analyze current implementation
2. Design migration strategy with rollback plan
3. Implement in phases, each independently deployable
4. Add monitoring for migration progress
5. Document migration process and rollback procedure
```
