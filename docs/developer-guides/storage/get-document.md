# Get Document

Use `GET /s3/documents/{id}` to retrieve one document record.

## Request

```http
GET /s3/documents/{id}
Authorization: Bearer <token>
Accept: application/json
```

### Path Parameters

| Parameter | Required | Notes |
|---|---:|---|
| `id` | Yes | Document identifier |

## Response

`200 OK`

```json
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
  "s3_metadata": {
    "original_name": "openapi-smoke.txt",
    "uploaded_by": "alish",
    "description": "Temporary OpenAPI documentation smoke test",
    "tenant": "true"
  },
  "status": "active",
  "upload_method": "direct",
  "description": "Temporary OpenAPI documentation smoke test",
  "tags": ["openapi", "smoke"],
  "uploaded_by": "alish",
  "download_count": 0,
  "view_count": 0,
  "created_at": "2026-08-21T11:44:06+00:00",
  "updated_at": "2026-08-21T11:44:06+00:00",
  "last_downloaded_at": null,
  "last_viewed_at": null
}
```

## Error Handling

`404 Not Found`

```json
{"message":"Document not found"}
```
