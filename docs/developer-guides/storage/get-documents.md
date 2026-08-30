# Get Documents

Use `GET /s3/documents` to list active tenant documents.

The API returns the newest documents first.

## Request

```http
GET /s3/documents?limit=3&page=1
Authorization: Bearer <token>
Accept: application/json
```

### Query Parameters

| Parameter | Required | Default | Notes |
|---|---:|---:|---|
| `limit` | No | `50` | Clamped to `1-100` |
| `page` | No | `1` | Minimum `1` |

## Response

`200 OK`

```json
{
  "data": [
    {
      "id": "6a883a06239806882e0fdc65",
      "tenant_id": "ntm_XXXXX",
      "s3_key": "ntm_XXXXX/docs/openapi-smoke.txt",
      "original_key": "docs/openapi-smoke.txt",
      "bucket": null,
      "file_name": "openapi-smoke.txt",
      "original_file_name": "openapi-smoke.txt",
      "file_path": "docs/",
      "file_size": 6,
      "content_type": "text/plain",
      "etag": "\"7e7b47bcbb01d80725f1c0cfe8ec2ace\"",
      "version_id": "31af31b6-e05c-40dc-9d2a-22da2374066c",
      "s3_url": "https://images.notimo.online/c861598/ntm_XXXXX/docs/openapi-smoke.txt",
      "status": "active",
      "upload_method": "direct",
      "description": "Temporary OpenAPI documentation smoke test",
      "tags": ["openapi", "smoke"],
      "uploaded_by": "alish",
      "download_count": 0,
      "view_count": 1,
      "created_at": "2026-08-21T11:44:06+00:00",
      "updated_at": "2026-08-21T11:44:06+00:00"
    }
  ],
  "pagination": {
    "total": 1,
    "count": 1,
    "per_page": 3,
    "current_page": 1,
    "last_page": 1,
    "from": 1,
    "to": 1
  }
}
```

## Notes

- Empty results still include `pagination`.
- The source defines a separate detail shape for document lookups.
