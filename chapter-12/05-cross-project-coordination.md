# Cross-Project Coordination

**Last Updated:** 2026-01-19
**Projects:** mobile-app, backend-api, shared-types, admin-dashboard

## Project Overview

| Project | Description | Tech Stack | Status |
|---------|-------------|------------|--------|
| mobile-app | iOS application | Swift/SwiftUI | Active development |
| backend-api | REST API server | Node.js/TypeScript | Active development |
| shared-types | Shared type definitions | TypeScript | Maintenance mode |
| admin-dashboard | Internal admin tool | React/TypeScript | Active development |

## Current Coordination Needs

### Avatar Feature (HIGH PRIORITY)
- **Status:** In Progress
- **Affects:** mobile-app, backend-api, shared-types
- **Lead Project:** backend-api (API must be ready first)
- **Sequence:** shared-types -> backend-api -> mobile-app
- **Current Blocker:** Waiting for shared-types update

**Progress:**
- [x] Design approved
- [x] API contract defined
- [ ] shared-types updated with Avatar type
- [ ] backend-api endpoint implemented
- [ ] mobile-app UI implemented

### Database Migration (MEDIUM PRIORITY)
- **Status:** Planning
- **Affects:** backend-api
- **Notes:** Adding indexes for search performance

## Cross-Project Decisions

Architectural decisions that affect multiple projects. Before making
a decision that could affect other projects, check here first.

### Authentication Pattern
- **Decision:** JWT with refresh tokens (15min access, 7day refresh)
- **Decided:** 2026-01-10
- **Affects:** mobile-app, backend-api, admin-dashboard
- **Details:** See backend-api/docs/architecture/auth.md
- **Rationale:** Balance security with UX; mobile apps need longer sessions

### API Versioning Strategy
- **Decision:** URL versioning (/v1/, /v2/)
- **Decided:** 2026-01-05
- **Affects:** All API consumers
- **Details:** Major breaking changes get new version; minor additions to current
- **Rationale:** Explicit versioning clearer than header-based for mobile clients

### Error Response Format
- **Decision:** Standardized error envelope
- **Decided:** 2026-01-03
- **Affects:** All projects
- **Format:**
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Human readable message",
    "correlationId": "request-trace-id",
    "details": {}
  }
}
```

## Shared Patterns

Patterns that must be consistent across all projects.

### Date/Time Handling
- All dates in ISO 8601 format: `2026-01-19T14:30:00Z`
- All timestamps in UTC
- Client responsible for local timezone display
- Use date-fns (JS/TS) or Foundation (Swift) for parsing

### ID Format
- All entity IDs are UUIDs
- Format: lowercase with hyphens (e.g., `550e8400-e29b-41d4-a716-446655440000`)
- Never expose database auto-increment IDs

### Pagination
- All list endpoints use cursor-based pagination
- Response format: `{ data: [], cursor: { next: "...", prev: "..." } }`
- Default page size: 20, max: 100

## Dependency Graph

```
shared-types -------------------------+
     |                                |
     |                                |
     v                                v
backend-api                admin-dashboard
     |                                |
     |                                |
     v                                |
mobile-app <--------------------------+
```

**Build Order:** shared-types -> backend-api -> (mobile-app, admin-dashboard)
**Deploy Order:** shared-types -> backend-api -> admin-dashboard -> mobile-app

## Pending Cross-Project Work

Tasks that require coordination across multiple projects:

- [ ] Update shared-types with Avatar type (@marcus)
- [ ] Implement avatar upload in backend-api (@jamie)
- [ ] Implement avatar display in mobile-app (@jamie)
- [ ] Add avatar editing to admin-dashboard (@alex)
- [ ] Update API documentation

## Breaking Change Log

### BC-001: User type avatar field (2026-01-25)
- **Status:** Scheduled
- **Affects:** mobile-app, backend-api, admin-dashboard
- **Change:** User type adds required `avatarUrl` field (nullable)
- **Migration:** See section in backend-api/CHANGELOG.md
