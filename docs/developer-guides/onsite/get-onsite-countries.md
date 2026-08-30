# Get Onsite Countries

Use `GET /onsite/countries` to retrieve the supported country list.

## Request

```http
GET /onsite/countries
Authorization: Bearer <token>
Accept: application/json
```

## Response

`200 OK`

```json
[
  {
    "code": "ZW",
    "name": "Zimbabwe"
  },
  {
    "code": "KI",
    "name": "Kiribati"
  }
]
```

## Notes

- The response is a JSON array of `{ "code", "name" }` objects.
- Ordering is not guaranteed.
- The live server returned 249 records when this reference was written.
