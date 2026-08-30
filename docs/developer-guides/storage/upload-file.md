# Upload File

Use `POST /s3/files` to upload a file into tenant-scoped storage.

The request is multipart form data.

## Request

```http
POST /s3/files
Authorization: Bearer <token>
Accept: application/json
```

### Form Fields

| Field | Required | Default | Notes |
|---|---:|---|---|
| `file` | Yes | - | Binary file |
| `path` | No | `uploads/` | Tenant-relative directory |
| `file_name` | No | Generated from original name | Stored filename |
| `description` | No | Empty string | Description |
| `tags` | No | Empty | Comma-separated tags |

## Response

`201 Created`

The API returns the complete document detail shape shown in [Get Document](get-document.md).

### Validation and Errors

`422 Unprocessable Entity`

```json
{"message":"No valid file uploaded"}
```

`500 Internal Server Error`

The source says storage failures return a provider-specific `message`.

> [!WARNING]
> The OpenAPI source does not define the exact multipart schema for optional form fields beyond their names and defaults.
