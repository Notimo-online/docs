# Get Onsite Languages

Use `GET /onsite/languages` to retrieve the supported language list.

## Request

```http
GET /onsite/languages
Authorization: Bearer <token>
Accept: application/json
```

## Response

`200 OK`

```json
[
  {
    "code": "af",
    "name": "Afrikaans"
  },
  {
    "code": "am",
    "name": "Amharic"
  }
]
```

## Notes

- The response is a JSON array of `{ "code", "name" }` objects.
- Ordering is not guaranteed.
- The live server returned 49 records when this reference was written.
