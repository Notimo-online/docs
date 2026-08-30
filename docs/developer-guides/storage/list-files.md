# List Files

Use `GET /s3/files/list` to list objects directly from S3.

The `path` query parameter is optional and defaults to an empty string.

## Request

```http
GET /s3/files/list?path=uploads/
Authorization: Bearer <token>
Accept: application/json
```

## Response

`200 OK`

```json
{
  "data": [
    {
      "type": "folder",
      "key": "ntm_XXXXX/uploads",
      "name": "uploads"
    },
    {
      "type": "file",
      "key": "ntm_XXXXX/uploads/a.jpg",
      "relative_key": "uploads/a.jpg",
      "name": "a.jpg",
      "size": "1234",
      "last_modified": "2026-08-21T12:00:00+00:00",
      "etag": "\"...\""
    }
  ]
}
```

## Notes

- The root path may return an empty array.
- Entries can be folders or files.
- The source does not guarantee ordering.
