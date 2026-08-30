# Create Onsite

Use `POST /onsite/onsites` to create a full onsite definition.

## Request

```http
POST /onsite/onsites
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Required Body Fields

| Field | Required | Default | Notes |
|---|---:|---|---|
| `title` | Yes | - | Onsite title |
| `html` | No | - | HTML content |
| `url` | No | - | URL rules validated against tenant domains |
| `device` | No | - | Device targeting |
| `active` | No | `true` | Onsite enabled flag |
| `max_view_count` | No | `1000` | Maximum number of views |
| `autoTranslate` | No | `false` | Automatic translation flag |
| `position` | No | - | Placement settings |
| `show_time` | No | - | Day/time display rules |
| `template` | No | - | Template object |
| `active_period` | No | - | Start/end period |
| `attributes` | No | - | Attribute list |
| `timer` | No | - | Information not available in the OpenAPI source |
| `appearInClose` | No | - | Information not available in the OpenAPI source |
| `ScrollingPercent` | No | - | Information not available in the OpenAPI source |

> [!WARNING]
> The OpenAPI source does not define the full schema for several fields, including `template`, `timer`, `appearInClose`, and `ScrollingPercent`.

`url` is validated against domains registered for the authenticated tenant. A bare `*` is rejected.

## Example Body

```json
{
  "title": "Welcome banner",
  "html": "<div>Welcome</div>",
  "url": [
    {
      "operation": "wildcard",
      "value": "example.com/*"
    }
  ],
  "device": ["desktop", "mobile"],
  "active": true,
  "max_view_count": 1000,
  "position": {
    "desktop": "BR",
    "tablet": "BR",
    "mobile": "BR"
  },
  "show_time": [
    {
      "day": "monday",
      "start": "00:00:00",
      "end": "23:59:59"
    }
  ],
  "active_period": {
    "start": null,
    "end": null
  },
  "attributes": []
}
```

## Response

`201 Created`

```json
{
  "data": "<Onsite>",
  "message": "Onsite created successfully"
}
```

The source confirms that missing `title` and invalid tenant domains return `422`.
