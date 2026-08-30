# Update Onsite

Use `PUT /onsite/onsites/{id}` to update an existing onsite.

This endpoint uses partial update semantics. Only the fields you send are changed.

## Request

```http
PUT /onsite/onsites/{id}
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Path Parameters

| Parameter | Required | Notes |
|---|---:|---|
| `id` | Yes | Onsite identifier |

### Body Fields

| Field | Required | Default | Notes |
|---|---:|---|---|
| `title` | No | - | Onsite title |
| `html` | No | - | HTML content |
| `url` | No | - | URL rules validated against tenant domains |
| `device` | No | - | Device targeting |
| `active` | No | - | Onsite enabled flag |
| `max_view_count` | No | - | Maximum number of views |
| `autoTranslate` | No | - | Automatic translation flag |
| `position` | No | - | Placement settings |
| `show_time` | No | - | Day/time display rules |
| `template` | No | - | Template object |
| `active_period` | No | - | Start/end period |
| `attributes` | No | - | Attribute list |
| `timer` | No | - | Information not available in the OpenAPI source |
| `appearInClose` | No | - | Information not available in the OpenAPI source |
| `ScrollingPercent` | No | - | Information not available in the OpenAPI source |

> [!WARNING]
> The OpenAPI source does not provide a complete update response example. The endpoint returns the updated onsite data with `200 OK`.

## Behavior

- Omit fields you do not want to change.
- Supply only the fields that need to be updated.
- The response uses the same onsite shape as the create and list endpoints.

## Response

`200 OK`

The API returns the updated onsite in `data`.
