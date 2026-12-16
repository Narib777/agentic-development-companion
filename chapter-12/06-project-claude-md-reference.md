## Cross-Project Context

This project is part of a multi-project workspace.

**Coordination file:** /Users/me/workspace/CROSS_PROJECT_COORDINATION.md

**Always read the coordination file when:**
- Starting a new session
- Making API changes
- Updating shared types
- Making architectural decisions that could affect other projects
- Before implementing features that depend on other projects

**This project's role:**
- mobile-app consumes the backend-api
- mobile-app depends on shared-types for API contracts
- Changes here may require updates to admin-dashboard
