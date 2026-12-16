## Dependencies

### Runtime Dependencies

**mobile-app depends on:**
- backend-api (all API endpoints)
- shared-types (type definitions)

**admin-dashboard depends on:**
- backend-api (admin API endpoints)
- shared-types (type definitions)

**backend-api depends on:**
- shared-types (type definitions)
- PostgreSQL (database)
- Redis (caching)
- S3 (file storage)

### Build-Time Dependencies

**Build Order (CI/CD):**
1. shared-types (no dependencies)
2. backend-api (after shared-types)
3. mobile-app (after shared-types)
4. admin-dashboard (after shared-types)

**Deploy Order (Production):**
1. shared-types (npm publish)
2. backend-api (requires new types)
3. admin-dashboard (requires new API)
4. mobile-app (app store review time)
