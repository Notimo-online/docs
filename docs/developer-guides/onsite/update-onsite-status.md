# Update Onsite Status

Use `POST /onsite/onsites/status` to change only the active flag for an onsite.

## Request

```http
POST /onsite/onsites/status
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Body Fields

| Field | Required | Default | Notes |
|---|---:|---|---|
| `id` | Yes | - | Onsite identifier |
| `active` | Yes | - | New active state |

## Example Body

```json
{
  "id": "onsite_6a70ea264c9c2_1785784870",
  "active": true
}
```

## Response

`200 OK`

```json
{
  "data": {
    "id": "onsite_6a70ea264c9c2_1785784870",
    "active": true,
    "updated_at": "2026-08-21T12:00:00+00:00"
  },
  "message": "Onsite status updated successfully"
}
```

## Notes

- Both `id` and `active` are required.
- The endpoint updates only the active state.
