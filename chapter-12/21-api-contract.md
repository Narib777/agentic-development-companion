## API Contracts

### Avatar API

**POST /api/v1/users/me/avatar**
- **Added:** 2026-01-19
- **Status:** Implemented
- **Consumers:** mobile-app, admin-dashboard

**Request:**
```
Content-Type: multipart/form-data
Field: avatar (image/jpeg, image/png)
Max size: 5MB
```

**Response (200):**
```json
{
  "avatarUrl": "https://cdn.example.com/avatars/user123.jpg",
  "thumbnailUrl": "https://cdn.example.com/avatars/user123_thumb.jpg"
}
```

**Errors:**
- 400: Invalid file type or size exceeded
- 401: Not authenticated
- 413: File too large

**Notes:**
- Images automatically resized to 400x400 (avatar) and 100x100 (thumbnail)
- Old avatar deleted when new one uploaded
- CDN cache TTL: 1 hour
