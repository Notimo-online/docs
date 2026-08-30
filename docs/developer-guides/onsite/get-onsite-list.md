# Get Onsite List

Use `GET /onsite/onsites` to retrieve onsites for the authenticated tenant.

The API returns active and inactive onsites, ordered newest first.

## Request

```http
GET /onsite/onsites?limit=3&page=1
Authorization: Bearer <token>
Accept: application/json
```

### Query Parameters

| Parameter | Required | Default | Notes |
|---|---:|---:|---|
| `limit` | No | `50` | Page size, clamped to `1-100` |
| `page` | No | `1` | 1-based page number |

## Response

`200 OK`

```json
{
  "data": [
    {
      "id": "onsite_6a70ea264c9c2_1785784870",
      "title": "test etst tetssssst ",
      "url": [
        {
          "operation": "wildcard",
          "value": "example.com/*"
        }
      ],
      "position": {
        "desktop": "BL",
        "tablet": "BL",
        "mobile": "BR"
      },
      "device": ["desktop", "mobile", "tablet"],
      "active": false,
      "max_view_count": 1000,
      "views_count": 0,
      "created_at": "2026-08-03T19:21:10+00:00",
      "updated_at": "2026-08-03T19:21:16+00:00"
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
  },
  "message": "Onsites retrieved successfully"
}
```

## Response Fields

| Field | Description |
|---|---|
| `data[]` | Onsite list items |
| `pagination` | Paging metadata |
| `message` | Success message |

Each list item includes `views_count`. The API source also defines `views_statistic` on the detail response.
