# Create Simple Onsite

Use `POST /onsite/onsites/simple` to create a minimal onsite definition.

## Request

```http
POST /onsite/onsites/simple
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json
```

### Body Fields

| Field | Required | Default | Notes |
|---|---:|---|---|
| `html` | Yes | - | HTML content for the onsite |
| `active` | No | `true` | Onsite enabled flag |

## Example Body

```json
{
  "html": "<div>Simple onsite</div>",
  "active": true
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

The source confirms that an empty body returns `422` with `Html is required`.
