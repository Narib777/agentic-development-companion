## Breaking Change Protocol

### How to Propose a Breaking Change

1. Create a BC entry in this file with:
   - Description of the change
   - Affected projects
   - Migration path
   - Proposed timeline

2. Notify affected project owners

3. Wait for acknowledgment before scheduling

### How to Execute a Breaking Change

1. Update shared-types with backward-compatible change (optional field)
2. Update producers (backend-api)
3. Update consumers (mobile-app, admin-dashboard)
4. Make field required after all consumers updated
5. Deploy in dependency order

### Current Breaking Changes

#### BC-2026-01-25: User.avatarUrl field

**Status:** Scheduled for 2026-01-25
**Affects:** mobile-app, backend-api, admin-dashboard
**Owner:** @marcus

**Change:**
User type adds `avatarUrl` field (initially nullable, then required)

**Timeline:**
- 2026-01-20: shared-types adds optional field
- 2026-01-21: backend-api returns field (null for old users)
- 2026-01-22: mobile-app handles optional field
- 2026-01-23: admin-dashboard handles optional field
- 2026-01-25: shared-types makes field required, deploy all

**Rollback:**
If issues arise, revert shared-types to optional, redeploy all.
