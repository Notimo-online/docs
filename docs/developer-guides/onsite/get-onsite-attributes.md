# Get Onsite Attributes

Use `GET /onsite/onsiteAttr` to retrieve the supported attribute keys.

## Request

```http
GET /onsite/onsiteAttr
Authorization: Bearer <token>
Accept: application/json
```

## Response

`200 OK`

```json
{
  "utm_source": "custom",
  "utm_medium": "custom",
  "utm_campaign": "custom",
  "utm_term": "custom",
  "utm_content": "custom",
  "countries": "fetch_from:/api/countries",
  "languages": "fetch_from:/api/languages",
  "custom": "custom"
}
```

## Notes

- No parameters are defined for this endpoint.
- The response maps each attribute key to its source or mode.
