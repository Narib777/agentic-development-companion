# Safety Guardrails

## Always Confirm Before

### Data Operations
- Deleting user data
- Modifying production database
- Clearing caches with user data

### External Operations
- Sending notifications to users
- Posting to social media
- Submitting to app stores

### Infrastructure
- Modifying deployment configurations
- Changing environment variables
- Scaling resources

### Financial
- Any operation involving payments
- Subscription modifications
- Refund processing

## Rate Limits

### API Calls
- Claude API: Max 10 requests/minute
- HealthKit queries: Max 1 query/5 seconds
- Location updates: Max 1/minute (battery)

### File Operations
- Bulk file creation: Max 20 files without confirmation
- Bulk deletion: Always confirm

### Git Operations
- Force push: Always confirm
- Branch deletion: Always confirm
- History rewriting: Always confirm
