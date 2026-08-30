# Get File Content

Use `GET /s3/documents/{id}/content` to read the stored file content.

## Request

```http
GET /s3/documents/{id}/content?format=json
Authorization: Bearer <token>
Accept: application/json
```

### Path Parameters

| Parameter | Required | Notes |
|---|---:|---|
| `id` | Yes | Document identifier |

## Response

When JSON negotiation is used, the API returns a base64 payload.

```json
{
  "document_id": "6a883a06239806882e0fdc65",
  "file_name": "openapi-smoke.txt",
  "content_type": "application/octet-stream",
  "content_size": 6,
  "content_base64": "YnV6emUK",
  "metadata": []
}
```

Without JSON negotiation, the endpoint returns raw bytes with `Content-Disposition: inline`.

Add `download=true` to request an attachment filename.

## Error Handling

`404 Not Found`

```json
{"message":"Document not found or not active"}
```
