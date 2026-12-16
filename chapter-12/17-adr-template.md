# ADR-007: Standard Error Response Format

## Status
Accepted

## Context
We have multiple API consumers (mobile app, admin dashboard, future
third-party integrations). Each handles errors differently because
we've never standardized the format.

## Decision
All API errors will use this format:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email address is invalid",
    "correlationId": "req-abc123",
    "details": { "field": "email" }
  }
}
```

## Consequences
**Positive:**
- Clients can implement one error handler
- Correlation IDs enable request tracing
- Consistent UX across platforms

**Negative:**
- Requires updating existing endpoints
- Migration period with mixed formats

## Affected Projects
- backend-api: Must implement format
- mobile-app: Must update error handling
- admin-dashboard: Must update error handling
