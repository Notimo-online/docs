# Delete File

Use `POST /s3/files/delete` to remove a file from S3 and MongoDB.

## Request

```http
POST /s3/files/delete
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Body

| Field | Required | Notes |
|---|---:|---|
| `id` | Yes | Document identifier |

## Response

`200 OK`

```json
{
  "message": "File deleted successfully from S3 and database",
  "document_id": "6a883a06239806882e0fdc65"
}
```

## Error Handling

`400 Bad Request`

```json
{"message":"Document ID is required in body"}
```

`404 Not Found`

Returned for unknown or cross-tenant documents.

`500 Internal Server Error`

Returned when S3 deletion fails.
