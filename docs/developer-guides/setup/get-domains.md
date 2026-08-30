# Get Active Domains

Use `GET /domains/active` to list the domains that are active for the authenticated tenant.

## Request

```bash
curl --location --request GET 'http://127.0.0.1:8001/v1/domains/active' \
  --header 'Authorization: Bearer <token>' \
  --header 'Accept: application/json'
```

## Response

`200 OK`

```json
{
  "data": [
    {
      "title": "exmaple",
      "domain": "example.com",
      "is_active": true,
      "created_at": "2026-08-01T00:35:48+00:00"
    }
  ],
  "message": "Active domains retrieved successfully"
}
```

## Response Fields

| Field | Type | Description |
|---|---|---|
| `title` | string | Domain label |
| `domain` | string | Registered domain name |
| `is_active` | boolean | Whether the domain is active |
| `created_at` | string | ISO-8601 creation timestamp |

## Notes

- No query parameters are defined in the provided request.
- The source provided by the user does not include error responses.
